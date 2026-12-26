"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { TRESC_ZGODY_EMAIL, TRESC_ZGODY_TELEFON } from "@/lib/zgoda-marketingowa";

type Wpis = { form: HTMLFormElement; kontener: HTMLElement };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Widżety i strony klientów (/embed, /l, /w, /ankieta) zbierają dane dla nich, nie dla FluxLab.
const POMIN = ["/panel", "/formularz/", "/admin", "/embed/", "/l/", "/w/", "/ankieta/"];

const NIE = ":not([data-bez-zgody])";
const SEL_MAIL = `input[type="email"]${NIE}, input[autocomplete="email"]${NIE}, input[name="email"]${NIE}`;
const SEL_TEL = `input[type="tel"]${NIE}, input[autocomplete="tel"]${NIE}, input[name="phone"]${NIE}, input[name="telefon"]${NIE}`;
const SEL_DUAL = `input[name="kontakt"]${NIE}`;

type Pola = { email: string; numer: string; maMail: boolean; maTel: boolean };

function pierwsze(form: HTMLFormElement, sel: string): HTMLInputElement[] {
  return Array.from(form.querySelectorAll<HTMLInputElement>(sel)).filter((i) => i.type !== "hidden");
}

/** Pola kontaktowe formularza. Pole „kontakt” przyjmuje e-mail albo telefon, więc o rodzaju zgody decyduje jego treść. */
function czytajPola(form: HTMLFormElement): Pola {
  const maile = pierwsze(form, SEL_MAIL);
  const tele = pierwsze(form, SEL_TEL).filter((i) => !maile.includes(i));
  const duale = pierwsze(form, SEL_DUAL).filter((i) => !maile.includes(i) && !tele.includes(i));
  let email = "";
  let numer = "";
  for (const i of maile) if (EMAIL.test(i.value.trim())) email = email || i.value.trim().toLowerCase();
  for (const i of tele) numer = numer || i.value.trim();
  let dualMail = false;
  let dualTel = false;
  for (const i of duale) {
    const v = i.value.trim();
    if (v.includes("@")) {
      dualMail = true;
      if (EMAIL.test(v)) email = email || v.toLowerCase();
    } else if (/\d/.test(v)) {
      dualTel = true;
      numer = numer || v;
    } else {
      dualMail = true;
      dualTel = true;
    }
  }
  return { email, numer, maMail: maile.length > 0 || dualMail, maTel: tele.length > 0 || dualTel };
}

function znajdzFormularze(): Wpis[] {
  const wynik: Wpis[] = [];
  document.querySelectorAll<HTMLFormElement>("form").forEach((form) => {
    if (form.closest("[data-bez-zgody]")) return;
    const p = czytajPola(form);
    if (!p.maMail && !p.maTel) return;
    let kontener = form.querySelector<HTMLElement>("[data-zgody-kontener]") ?? (form.nextElementSibling?.hasAttribute("data-zgody-kontener") ? (form.nextElementSibling as HTMLElement) : null);
    if (!kontener) {
      kontener = document.createElement("div");
      kontener.setAttribute("data-zgody-kontener", "");
      const przyciski = Array.from(form.querySelectorAll<HTMLElement>('button[type="submit"], button:not([type])'));
      let wezel: HTMLElement | null = przyciski[przyciski.length - 1] ?? null;
      while (wezel && wezel.parentElement !== form) wezel = wezel.parentElement;
      const stylForm = getComputedStyle(form);
      const wRzedzie = stylForm.display.includes("flex") && stylForm.flexDirection.startsWith("row");
      if (wRzedzie) {
        form.insertAdjacentElement("afterend", kontener);
      } else if (wezel) {
        form.insertBefore(kontener, wezel);
      } else {
        form.appendChild(kontener);
      }
    }
    wynik.push({ form, kontener });
  });
  return wynik;
}

function okazjaFormularza(form: HTMLFormElement): string {
  return (form.getAttribute("data-okazja") || `formularz ${location.pathname}`).slice(0, 60);
}

function Zgody({ form }: { form: HTMLFormElement }) {
  const [mail, setMail] = useState(false);
  const [telefon, setTelefon] = useState(false);
  const [widok, setWidok] = useState<{ maMail: boolean; maTel: boolean }>(() => {
    const p = czytajPola(form);
    return { maMail: p.maMail, maTel: p.maTel };
  });
  const wyslane = useRef<{ email: string; telefon: string }>({ email: "", telefon: "" });
  const stan = useRef({ mail: false, telefon: false });
  const czasomierz = useRef<ReturnType<typeof setTimeout> | null>(null);

  stan.current = { mail, telefon };

  useEffect(() => {
    function wolaj(dane: Record<string, unknown>) {
      fetch("/api/zgoda-marketingowa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dane),
        keepalive: true,
      }).catch(() => {});
    }
    function synchronizuj() {
      const p = czytajPola(form);
      setWidok((w) => (w.maMail === p.maMail && w.maTel === p.maTel ? w : { maMail: p.maMail, maTel: p.maTel }));
      const email = p.email;
      const numer = p.numer;
      const cyfry = numer.replace(/\D/g, "");
      const numerOk = cyfry.length === 9 || (cyfry.length === 11 && cyfry.startsWith("48"));
      const baza = {
        okazja: okazjaFormularza(form),
        szczegol: `${document.title.slice(0, 120)} (${location.pathname})`,
        zrodlo: location.href.split("#")[0].slice(0, 200),
      };
      const w = wyslane.current;
      const chceMail = stan.current.mail && p.maMail && EMAIL.test(email);
      if (w.email && (!chceMail || w.email !== email)) {
        wolaj({ kanal: "email", email: w.email, wycofaj: true });
        w.email = "";
      }
      if (chceMail && w.email !== email) {
        wolaj({ ...baza, kanal: "email", email });
        w.email = email;
      }
      const chceTel = stan.current.telefon && p.maTel && numerOk;
      if (w.telefon && (!chceTel || w.telefon !== numer)) {
        wolaj({ kanal: "telefon", telefon: w.telefon, wycofaj: true });
        w.telefon = "";
      }
      if (chceTel && w.telefon !== numer) {
        wolaj({ ...baza, kanal: "telefon", telefon: numer });
        w.telefon = numer;
      }
    }
    function opozniona() {
      if (czasomierz.current) clearTimeout(czasomierz.current);
      czasomierz.current = setTimeout(synchronizuj, 1200);
    }
    function przyWyslaniu() {
      if (czasomierz.current) clearTimeout(czasomierz.current);
      synchronizuj();
    }
    form.addEventListener("input", opozniona);
    form.addEventListener("change", opozniona);
    form.addEventListener("submit", przyWyslaniu, true);
    form.addEventListener("click", opozniona);
    synchronizuj();
    return () => {
      form.removeEventListener("input", opozniona);
      form.removeEventListener("change", opozniona);
      form.removeEventListener("submit", przyWyslaniu, true);
      form.removeEventListener("click", opozniona);
      if (czasomierz.current) clearTimeout(czasomierz.current);
    };
  }, [form, mail, telefon]);

  const pole = "mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--accent-solid))]";
  const etykieta = "flex items-start gap-2 text-xs leading-snug text-gray-600 dark:text-gray-400";
  return (
    <div className="my-3 space-y-2" data-zgody>
      {widok.maMail && (
      <label className={etykieta}>
        <input type="checkbox" checked={mail} onChange={(e) => setMail(e.target.checked)} className={pole} data-bez-zgody />
        <span>{TRESC_ZGODY_EMAIL}</span>
      </label>
      )}
      {widok.maTel && (
        <label className={etykieta}>
          <input type="checkbox" checked={telefon} onChange={(e) => setTelefon(e.target.checked)} className={pole} data-bez-zgody />
          <span>{TRESC_ZGODY_TELEFON}</span>
        </label>
      )}
    </div>
  );
}

/**
 * Dwa opcjonalne checkboxy zgody marketingowej przy każdym formularzu ze
 * stroną e-mail lub telefonem. Formularz wysyła się bez nich. Zaznaczona
 * zgoda trafia do kolektora przez /api/zgoda-marketingowa.
 */
export default function ZgodyMarketingowe() {
  const [wpisy, setWpisy] = useState<Wpis[]>([]);

  useEffect(() => {
    if (POMIN.some((p) => location.pathname.startsWith(p))) return;
    let ramka = 0;
    function skanuj() {
      ramka = 0;
      const nowe = znajdzFormularze();
      setWpisy((stare) =>
        stare.length === nowe.length && stare.every((s, i) => s.form === nowe[i].form && s.kontener === nowe[i].kontener)
          ? stare
          : nowe,
      );
    }
    const obserwator = new MutationObserver(() => {
      if (!ramka) ramka = requestAnimationFrame(skanuj);
    });
    obserwator.observe(document.body, { childList: true, subtree: true });
    skanuj();
    return () => {
      obserwator.disconnect();
      if (ramka) cancelAnimationFrame(ramka);
    };
  }, []);

  return (
    <>
      {wpisy.map((w, i) => createPortal(<Zgody form={w.form} />, w.kontener, `${i}`))}
    </>
  );
}
