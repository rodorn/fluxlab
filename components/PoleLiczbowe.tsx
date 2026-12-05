"use client";

import { useEffect, useId, useState } from "react";

type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
  className?: string;
};

const fmt = (v: number) => String(v).replace(".", ",");

/**
 * Pole liczbowe z walidacją: błędna lub pusta wartość nie trafia do stanu,
 * a pod polem pojawia się komunikat. Przecinek i kropka dziesiętna działają.
 */
export default function PoleLiczbowe({ label, value, onChange, min = 0, max, step = 1, unit, hint, className }: Props) {
  const id = useId();
  const [tekst, setTekst] = useState(fmt(value));
  const [blad, setBlad] = useState("");

  useEffect(() => {
    // Zewnętrzna zmiana (np. odczyt z adresu) nadpisuje pole tylko, gdy różni się od wpisanego.
    const wpisane = Number(tekst.replace(",", "."));
    if (tekst !== "" && wpisane === value) return;
    if (blad) return;
    setTekst(fmt(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function zmiana(t: string) {
    setTekst(t);
    const s = t.trim().replace(",", ".");
    if (s === "") return setBlad("Wpisz liczbę.");
    const v = Number(s);
    if (!Number.isFinite(v)) return setBlad("To nie jest liczba.");
    if (v < min) return setBlad(`Najmniej: ${fmt(min)}.`);
    if (max !== undefined && v > max) return setBlad(`Najwyżej: ${fmt(max)}.`);
    setBlad("");
    onChange(v);
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-900 dark:text-white">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={tekst}
          step={step}
          aria-invalid={blad ? true : undefined}
          aria-describedby={blad || hint ? `${id}-i` : undefined}
          onChange={(e) => zmiana(e.target.value)}
          onBlur={() => {
            if (blad) {
              setBlad("");
              setTekst(fmt(value));
            }
          }}
          className={`min-h-[44px] w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-gray-950 dark:text-white ${
            blad ? "border-rose-500" : "border-gray-300 focus:border-accent dark:border-gray-700"
          } ${unit ? "pr-14" : ""}`}
        />
        {unit && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-gray-500 dark:text-gray-400">
            {unit}
          </span>
        )}
      </div>
      <p
        id={`${id}-i`}
        className={`mt-1 min-h-[1rem] text-xs ${blad ? "text-rose-600 dark:text-rose-400" : "text-gray-500 dark:text-gray-400"}`}
      >
        {blad || hint || ""}
      </p>
    </div>
  );
}
