"use client";

import { useEffect, useState } from "react";
import { przedzialOdWejscia, zglosZdarzenie } from "@/lib/zdarzenie";
import { OFERTA, brutto, etykietaKup, poZaplacie, zlGr } from "@/lib/sprzedaz";
import ZaufanieZakupu from "@/components/ZaufanieZakupu";
import { DNI_PROBY, LIMIT_BEZ_KARTY } from "@/lib/stripe-opcje";
import { zl } from "@/lib/wycena";

export default function KupOnline({
  id,
  className = "btn-primary",
  etykieta,
}: {
  id: string;
  className?: string;
  etykieta?: string;
}) {
  const o = OFERTA[id];
  const [kupuje, setKupuje] = useState(false);
  const [blad, setBlad] = useState("");
  const [email, setEmail] = useState("");
  const [przerwana, setPrzerwana] = useState("");
  const [powod, setPowod] = useState("");

  useEffect(() => {
    const wroc = (e: PageTransitionEvent) => {
      if (e.persisted) setKupuje(false);
    };
    window.addEventListener("pageshow", wroc);
    try {
      setEmail(sessionStorage.getItem("fl-email") ?? "");
      if (new URLSearchParams(location.search).get("platnosc") === "przerwana") {
        const z = JSON.parse(sessionStorage.getItem("fl-platnosc") ?? "null");
        if (z?.id === id && z.url && Date.now() - z.t < 23 * 3600 * 1000)
          setPrzerwana(z.url);
      }
    } catch {}
    return () => window.removeEventListener("pageshow", wroc);
  }, [id]);

  async function kup() {
    const adres = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(adres)) {
      setBlad("Podaj adres e-mail, na który wyślemy potwierdzenie i fakturę.");
      return;
    }
    zglosZdarzenie(`kup_${id}`);
    zglosZdarzenie(`kup_czas_${przedzialOdWejscia()}`);
    setKupuje(true);
    setBlad("");
    try {
      const q = new URLSearchParams(location.search);
      let ref = "";
      try {
        const h = new URL(document.referrer).hostname;
        if (h && h !== location.hostname) ref = h;
      } catch {}
      sessionStorage.setItem("fl-email", adres);
      const r = await fetch("/api/zakup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          email: adres,
          kanal: q.get("utm_source") || ref,
          kampania: q.get("utm_campaign") || "",
          wejscie: location.pathname,
        }),
      });
      const d = await r.json();
      if (!d.url) throw new Error(d.error);
      try {
        sessionStorage.setItem(
          "fl-platnosc",
          JSON.stringify({ id, url: d.url, t: Date.now() }),
        );
      } catch {}
      zglosZdarzenie(`checkout_wejscie_${id}`.slice(0, 40));
      window.location.href = d.url;
    } catch (e) {
      setBlad(
        (e as Error).message || "Płatność chwilowo niedostępna. Napisz do nas.",
      );
      setKupuje(false);
    }
  }

  return (
    <span className="flex flex-col">
      {przerwana && (
        <span
          role="status"
          className="mb-3 block rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-gray-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-white"
        >
          Płatność przerwana. Zamówienie czeka na Ciebie do 24 godzin.
          <a
            href={przerwana}
            className="mt-2 block font-semibold underline underline-offset-2"
          >
            Wróć do płatności
          </a>
          {!powod ? (
            <span className="mt-3 block text-xs">
              Dlaczego nie zapłacono?
              <span className="mt-1 flex flex-wrap gap-2">
                {[
                  ["cena", "Za drogo"],
                  ["zakres", "Niejasny zakres"],
                  ["czas", "Nie teraz"],
                  ["zaufanie", "Brak zaufania"],
                  ["inne", "Inny powód"],
                ].map(([k, t]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setPowod(k);
                      zglosZdarzenie(`porzuc_${k}`);
                    }}
                    className="rounded-full border border-gray-300 px-3 py-1 hover:border-accent dark:border-gray-600"
                  >
                    {t}
                  </button>
                ))}
              </span>
            </span>
          ) : (
            <span className="mt-3 block text-xs">Dziękujemy za odpowiedź.</span>
          )}
        </span>
      )}
      <label className="mb-2 block text-left text-xs text-gray-600 dark:text-gray-400">
        Adres e-mail do potwierdzenia i faktury
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="twoj@email.pl"
          className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </label>
      <button
        type="button"
        onClick={kup}
        disabled={kupuje}
        className={`${className} disabled:opacity-60`}
      >
        {kupuje
          ? "Przechodzimy do płatności…"
          : (etykieta ?? etykietaKup(id, o))}
      </button>
      <span className="mt-2 block text-center text-xs leading-snug text-gray-600 dark:text-gray-400">
        {o.miesiecznie && (
          <b className="block text-gray-900 dark:text-white">
            {DNI_PROBY} dni za darmo,{" "}
            {o.netto <= LIMIT_BEZ_KARTY
              ? "bez podawania karty"
              : "płacisz dopiero po okresie próbnym"}
          </b>
        )}
        <b className="text-gray-900 dark:text-white">
          {zlGr(brutto(o.netto))} z VAT 23%
        </b>{" "}
        ({zl(o.netto)} netto){o.miesiecznie ? " miesięcznie" : ""}.{" "}
        {o.miesiecznie
          ? o.netto <= LIMIT_BEZ_KARTY
            ? "Po okresie próbnym płacisz kartą przez Stripe, także Apple Pay."
            : "Płatność przez Stripe: karta, także Apple Pay."
          : "Płatność przez Stripe: BLIK, karta, Apple Pay."}{" "}
        {id === "wlamanie-diagnoza"
          ? "Dostępów nie podajesz przy płatności, przysyłasz je po ustaleniu zakresu. "
          : ""}
        {poZaplacie(id, o)}
        {o.wgraj
          ? " Pliki usuwamy po 30 dniach i nie uczymy na nich modeli."
          : ""}{" "}
        <a
          href="/regulamin"
          className="underline underline-offset-2 hover:text-accent"
        >
          Zasady zakupu i odstąpienia od umowy
        </a>
        <ZaufanieZakupu id={id} />
      </span>
      {blad && (
        <span
          role="alert"
          className="mt-2 text-sm text-red-600 dark:text-red-400"
        >
          {blad}{" "}
          <a
            href={`mailto:pawel@fluxlab.pl?subject=${encodeURIComponent(`Zamówienie: ${o.nazwa}`)}&body=${encodeURIComponent(`Dzień dobry, chcę zamówić: ${o.nazwa}. Płatność online nie zadziałała, proszę o link do zakupu.`)}`}
            className="font-semibold underline underline-offset-2"
          >
            Napisz do nas: {o.nazwa}
          </a>
        </span>
      )}
    </span>
  );
}
