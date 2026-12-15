"use client";

import { useEffect, useState } from "react";

export type KategoriaWyniku = { nazwa: string; punkty: number };

function odcien(p: number) {
  if (p >= 75) return { pasek: "bg-emerald-500", liczba: "text-emerald-400", blask: "rgba(16,185,129,0.22)" };
  if (p >= 45) return { pasek: "bg-amber-500", liczba: "text-amber-400", blask: "rgba(217,119,6,0.22)" };
  return { pasek: "bg-red-500", liczba: "text-red-400", blask: "rgba(220,38,38,0.22)" };
}

/** Wspólna karta wyniku narzędzi: duża liczba na ciemnym tle i słupki punktów per kategoria. */
export default function KartaWyniku({
  punkty,
  maks = 100,
  podpis,
  kategorie = [],
}: {
  punkty: number;
  maks?: number;
  podpis: string;
  kategorie?: KategoriaWyniku[];
}) {
  const [pokazane, setPokazane] = useState(0);
  const o = odcien(punkty);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPokazane(punkty);
      return;
    }
    const start = Date.now();
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / 900);
      setPokazane(Math.round(punkty * (1 - Math.pow(1 - t, 3))));
      if (t >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [punkty]);

  return (
    <div
      className="rounded-2xl border border-gray-800 bg-gray-950 p-6 text-white sm:p-8"
      style={{ boxShadow: `0 0 60px -10px ${o.blask}` }}
    >
      <p className="text-center text-xs font-bold uppercase tracking-wider text-gray-400 sm:text-left">{podpis}</p>
      <p className="mt-2 text-center sm:text-left" aria-label={`${punkty} na ${maks} punktów`}>
        <span className={`text-6xl font-extrabold tabular-nums sm:text-7xl ${o.liczba}`}>{pokazane}</span>
        <span className="ml-1 text-2xl font-semibold text-gray-500">/{maks}</span>
      </p>
      {kategorie.length > 0 && (
        <ul className="mt-6 space-y-3" aria-label="Punkty w kategoriach">
          {kategorie.map((k) => (
            <li key={k.nazwa}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-gray-300">{k.nazwa}</span>
                <span className="font-semibold tabular-nums text-white">{k.punkty}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-800">
                <div
                  className={`h-full rounded-full ${odcien(k.punkty).pasek}`}
                  style={{ width: `${Math.max(2, Math.min(100, (k.punkty / maks) * 100))}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
