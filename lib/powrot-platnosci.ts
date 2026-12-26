"use client";

import { useEffect, useState } from "react";

const KLUCZ = "fl-checkout";
const WAZNE_MS = 23 * 3600 * 1000;

type Zapis = {
  id: string;
  url: string;
  t: number;
  wybor?: Record<string, unknown>;
};

function odczytaj(id: string): Zapis | null {
  try {
    const z = JSON.parse(
      sessionStorage.getItem(KLUCZ) ?? "null",
    ) as Zapis | null;
    return z?.id === id && z.url && Date.now() - z.t < WAZNE_MS ? z : null;
  } catch {
    return null;
  }
}

/** Przed przejściem do Stripe: zapamiętuje produkt, link do płatności i wybór klienta. */
export function zapiszWyjscie(
  id: string,
  url: string,
  wybor?: Record<string, unknown>,
) {
  try {
    sessionStorage.setItem(
      KLUCZ,
      JSON.stringify({ id, url, t: Date.now(), wybor } satisfies Zapis),
    );
  } catch {}
}

/** Po udanym zakupie: powrót na ofertę nie ma już mówić o przerwanej płatności. */
export function wyczyscWyjscie() {
  try {
    sessionStorage.removeItem(KLUCZ);
  } catch {}
}

/** Zapis płatności, z której klient wrócił bez zapłaty: przyciskiem Stripe albo cofnięciem w przeglądarce. */
export function usePowrotZPlatnosci(id: string): Zapis | null {
  const [z, setZ] = useState<Zapis | null>(null);
  useEffect(() => {
    const wroc = (e: PageTransitionEvent) => {
      if (e.persisted) setZ(odczytaj(id));
    };
    window.addEventListener("pageshow", wroc);
    const nawigacja = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (
      new URLSearchParams(location.search).get("platnosc") === "przerwana" ||
      nawigacja?.type === "back_forward" ||
      /(^|\.)stripe\.com\//.test(document.referrer.replace(/^https?:\/\//, ""))
    )
      setZ(odczytaj(id));
    return () => window.removeEventListener("pageshow", wroc);
  }, [id]);
  return z;
}

/** Nasze urządzenie albo test: wejście w płatność nie ma budzić alertu ani wchodzić do statystyk. */
export function naszeUrzadzenie(): boolean {
  try {
    return (
      navigator.webdriver ||
      localStorage.getItem("fl_nie_licz") === "1" ||
      /[?&]utm_source=test_fl\b/.test(location.search)
    );
  } catch {
    return false;
  }
}
