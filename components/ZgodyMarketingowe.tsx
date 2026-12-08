"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { TRESC_ZGODY_EMAIL, TRESC_ZGODY_TELEFON } from "@/lib/zgoda-marketingowa";

type Wpis = { form: HTMLFormElement; kontener: HTMLElement; tel: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const POMIN = ["/panel", "/formularz/", "/admin"];

function szukajPola(form: HTMLFormElement, typ: "email" | "tel"): HTMLInputElement | null {
  return form.querySelector<HTMLInputElement>(`input[type="${typ}"]:not([data-bez-zgody])`);
}

function znajdzFormularze(): Wpis[] {
  const wynik: Wpis[] = [];
  document.querySelectorAll<HTMLFormElement>("form").forEach((form) => {
    if (form.closest("[data-bez-zgody]")) return;
    const ma = szukajPola(form, "email");
    const tel = !!szukajPola(form, "tel");
    if (!ma && !tel) return;
    let kontener = form.querySelector<HTMLElement>(":scope [data-zgody-kontener]");
    if (!kontener) {
      kontener = document.createElement("div");
      kontener.setAttribute("data-zgody-kontener", "");
      const przyciski = Array.from(form.querySelectorAll<HTMLElement>('button[type="submit"], button:not([type])'));
      const przycisk = przyciski[przyciski.length - 1];
      if (przycisk && przycisk.parentElement && form.contains(przycisk.parentElement)) {
        przycisk.parentElement.insertBefore(kontener, przycisk);
      } else {
        form.appendChild(kontener);
      }
    }
    wynik.push({ form, kontener, tel });
  });
  return wynik;
}

function okazjaFormularza(form: HTMLFormElement): string {
  return (form.getAttribute("data-okazja") || `formularz ${location.pathname}`).slice(0, 60);
}

function Zgody({ form, tel }: { form: HTMLFormElement; tel: boolean }) {
  const [mail, setMail] = useState(false);
  const [telefon, setTelefon] = useState(false);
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
      const email = (szukajPola(form, "email")?.value ?? "").trim().toLowerCase();
      const numer = (szukajPola(form, "tel")?.value ?? "").trim();
      const cyfry = numer.replace(/\D/g, "");
      const numerOk = cyfry.length === 9 || (cyfry.length === 11 && cyfry.startsWith("48"));
      const baza = {
        okazja: okazjaFormularza(form),
        szczegol: `${document.title.slice(0, 120)} (${location.pathname})`,
        zrodlo: location.href.split("#")[0].slice(0, 200),
      };
      const w = wyslane.current;
      const chceMail = stan.current.mail && EMAIL.test(email);
      if (w.email && (!chceMail || w.email !== email)) {
        wolaj({ kanal: "email", email: w.email, wycofaj: true });
        w.email = "";
      }
      if (chceMail && w.email !== email) {
        wolaj({ ...baza, kanal: "email", email });
        w.email = email;
      }
      const chceTel = stan.current.telefon && numerOk;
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
      <label className={etykieta}>
        <input type="checkbox" checked={mail} onChange={(e) => setMail(e.target.checked)} className={pole} data-bez-zgody />
        <span>{TRESC_ZGODY_EMAIL}</span>
      </label>
      {tel && (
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
        stare.length === nowe.length && stare.every((s, i) => s.form === nowe[i].form && s.kontener === nowe[i].kontener && s.tel === nowe[i].tel)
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
      {wpisy.map((w, i) => createPortal(<Zgody form={w.form} tel={w.tel} />, w.kontener, `${i}`))}
    </>
  );
}
