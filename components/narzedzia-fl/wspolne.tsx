"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const POLE =
  "w-full min-h-11 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";
export const ETYKIETA =
  "block text-sm font-medium text-gray-900 dark:text-white";
export const KARTA =
  "rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50";

const FORMAT_ZL = new Intl.NumberFormat("pl-PL", {
  maximumFractionDigits: 0,
});
const FORMAT_ZL2 = new Intl.NumberFormat("pl-PL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function fmtZl(v: number): string {
  if (!Number.isFinite(v)) return "brak";
  return `${FORMAT_ZL.format(Math.round(v))} zł`;
}

export function fmtZl2(v: number): string {
  if (!Number.isFinite(v)) return "brak";
  return `${FORMAT_ZL2.format(v)} zł`;
}

export function fmtLiczba(v: number, miejsca = 0): string {
  if (!Number.isFinite(v)) return "brak";
  return new Intl.NumberFormat("pl-PL", {
    maximumFractionDigits: miejsca,
  }).format(v);
}

/** Liczba z pola tekstowego: przecinek lub kropka, spacje ignorowane. Pusty napis daje NaN. */
export function parsujLiczbe(tekst: string): number {
  const t = tekst.replace(/\s/g, "").replace(",", ".");
  if (t === "" || !/^-?\d*\.?\d+$|^-?\d+\.$/.test(t)) return Number.NaN;
  return Number(t);
}

export function useRuchOgraniczony(): boolean {
  const [ogr, setOgr] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setOgr(m.matches);
    const f = () => setOgr(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return ogr;
}

/** Płynnie dochodzi do wartości docelowej. Przy ograniczonym ruchu skacze od razu. */
export function useAnimowana(cel: number, czas = 650): number {
  const [wartosc, setWartosc] = useState(cel);
  const ref = useRef(cel);
  const pierwszy = useRef(true);
  useEffect(() => {
    if (!Number.isFinite(cel)) {
      ref.current = cel;
      setWartosc(cel);
      return;
    }
    const ograniczony = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (ograniczony) {
      ref.current = cel;
      setWartosc(cel);
      return;
    }
    const od = pierwszy.current ? 0 : ref.current;
    pierwszy.current = false;
    const start = performance.now();
    let id = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - start) / czas);
      const e = 1 - Math.pow(1 - p, 3);
      const v = od + (cel - od) * e;
      ref.current = v;
      setWartosc(v);
      if (p < 1) id = requestAnimationFrame(krok);
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [cel, czas]);
  return wartosc;
}

export function Zl({
  wartosc,
  className,
  miejsca = 0,
  jednostka = "zł",
}: {
  wartosc: number;
  className?: string;
  miejsca?: number;
  jednostka?: string;
}) {
  const a = useAnimowana(wartosc);
  const t = Number.isFinite(a)
    ? new Intl.NumberFormat("pl-PL", {
        minimumFractionDigits: miejsca,
        maximumFractionDigits: miejsca,
      }).format(miejsca ? a : Math.round(a))
    : "brak";
  return (
    <span className={`tabular-nums ${className ?? ""}`}>
      {t}
      {jednostka ? ` ${jednostka}` : ""}
    </span>
  );
}

export function PoleLiczba({
  id,
  etykieta,
  wartosc,
  onZmiana,
  jednostka,
  podpowiedz,
  blad,
}: {
  id: string;
  etykieta: string;
  wartosc: string;
  onZmiana: (v: string) => void;
  jednostka?: string;
  podpowiedz?: string;
  blad?: string | null;
}) {
  const opis = [podpowiedz ? `${id}-p` : "", blad ? `${id}-b` : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div>
      <label htmlFor={id} className={ETYKIETA}>
        {etykieta}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={wartosc}
          onChange={(e) => onZmiana(e.target.value)}
          aria-invalid={blad ? true : undefined}
          aria-describedby={opis || undefined}
          className={`${POLE} ${jednostka ? "pr-14" : ""} ${blad ? "!border-red-500" : ""}`}
        />
        {jednostka && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-gray-500 dark:text-gray-400">
            {jednostka}
          </span>
        )}
      </div>
      {podpowiedz && (
        <p
          id={`${id}-p`}
          className="mt-1 text-xs text-gray-500 dark:text-gray-400"
        >
          {podpowiedz}
        </p>
      )}
      {blad && (
        <p
          id={`${id}-b`}
          className="mt-1 text-xs text-red-700 dark:text-red-300"
        >
          {blad}
        </p>
      )}
    </div>
  );
}

export function PrzyciskiWyniku({
  tekst,
  adres,
}: {
  /** Podsumowanie do schowka. */
  tekst: () => string;
  /** Czy pokazać „Kopiuj link do tych ustawień”. */
  adres?: boolean;
}) {
  const [stan, setStan] = useState<"" | "wynik" | "link">("");
  const kopiuj = (co: "wynik" | "link", zawartosc: string) => {
    navigator.clipboard
      ?.writeText(zawartosc)
      .then(() => {
        setStan(co);
        setTimeout(() => setStan(""), 2000);
      })
      .catch(() => undefined);
  };
  const klasa = "btn-secondary !min-h-11 !px-4 !py-2.5 !rounded-xl";
  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <button type="button" className={klasa} onClick={() => window.print()}>
        Drukuj / zapisz PDF
      </button>
      <button
        type="button"
        className={klasa}
        onClick={() => kopiuj("wynik", tekst())}
      >
        {stan === "wynik" ? "Skopiowano" : "Kopiuj wynik"}
      </button>
      {adres && (
        <button
          type="button"
          className={klasa}
          onClick={() => kopiuj("link", window.location.href)}
        >
          {stan === "link" ? "Skopiowano" : "Kopiuj link do ustawień"}
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {stan ? "Skopiowano do schowka" : ""}
      </span>
    </div>
  );
}

export function Zalozenia({
  tytul,
  children,
}: {
  tytul: string;
  children: ReactNode;
}) {
  return (
    <details className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40 print:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-white focus-visible:ring-2 focus-visible:ring-accent rounded-xl">
        {tytul}
        <span
          aria-hidden="true"
          className="text-gray-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
        >
          ▾
        </span>
      </summary>
      <div className="border-t border-gray-200 dark:border-gray-800 p-4">
        {children}
      </div>
    </details>
  );
}

/** Odczyt i zapis ustawień w adresie (query string), bez psucia SSR. */
export function zapiszWAdresie(pary: Record<string, string | null>) {
  const u = new URL(window.location.href);
  Object.entries(pary).forEach(([k, v]) => {
    if (v === null) u.searchParams.delete(k);
    else u.searchParams.set(k, v);
  });
  window.history.replaceState(null, "", u.toString());
}

export function czytajZAdresu(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}
