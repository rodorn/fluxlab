"use client";
import { useEffect, useRef, useState } from "react";
import PoleAudytu from "@/components/PoleAudytu";

const POMIARY: {
  t: string;
  przed: number;
  po: number;
  jedn: string;
  lepiej: "wiecej" | "mniej";
}[] = [
  { t: "Wynik audytu", przed: 45, po: 97, jedn: "/100", lepiej: "wiecej" },
  {
    t: "Waga na telefonie",
    przed: 6.2,
    po: 0.96,
    jedn: " MB",
    lepiej: "mniej",
  },
  {
    t: "Pobranie na łączu komórkowym",
    przed: 32.5,
    po: 4.9,
    jedn: " s",
    lepiej: "mniej",
  },
  { t: "Największy plik", przed: 4.5, po: 0.17, jedn: " MB", lepiej: "mniej" },
  {
    t: "Obrazy bez wersji mobilnej",
    przed: 39,
    po: 2,
    jedn: "",
    lepiej: "mniej",
  },
];

const liczba = (v: number) =>
  v.toLocaleString("pl-PL", { maximumFractionDigits: 2 });

export default function PrzedPoPrzebudowie() {
  const ref = useRef<HTMLDivElement>(null);
  const [widac, setWidac] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWidac(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="container-wide pb-14 md:pb-20">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div ref={ref}>
          <p className="section-label">Przed i po przebudowie</p>
          <h2 className="h2-sekcji mt-3">
            finreal.pl: ta sama treść, nowa strona
          </h2>
          <div className="mt-6 space-y-5">
            {POMIARY.map((p, i) => {
              const max = Math.max(p.przed, p.po);
              const zmiana =
                p.lepiej === "wiecej"
                  ? `+${Math.round(((p.po - p.przed) / p.przed) * 100)}%`
                  : `${Math.round(p.przed / p.po)}× mniej`;
              return (
                <div key={p.t}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {p.t}
                    </span>
                    <span className="font-bold tabular-nums text-accent">
                      {zmiana}
                    </span>
                  </div>
                  {(["przed", "po"] as const).map((k) => (
                    <div key={k} className="mt-1.5 flex items-center gap-3">
                      <span className="w-10 shrink-0 text-xs text-gray-500 dark:text-gray-400">
                        {k === "przed" ? "Przed" : "Po"}
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-white/5">
                        <div
                          className={`h-full rounded-full transition-[width] duration-1000 ease-out ${
                            k === "przed"
                              ? "bg-gray-400 dark:bg-gray-500"
                              : "bg-accent"
                          }`}
                          style={{
                            width: widac
                              ? `${Math.max(3, (p[k] / max) * 100)}%`
                              : "0%",
                            transitionDelay: `${i * 120 + (k === "po" ? 300 : 0)}ms`,
                          }}
                        />
                      </div>
                      <span className="w-20 shrink-0 text-right text-sm tabular-nums text-gray-700 dark:text-gray-300">
                        {liczba(p[k])}
                        {p.jedn}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Strona główna finreal.pl, pomiar narzędziem audytu Fluxlab przed i
            po przebudowie (12 dni, 27 starych adresów przekierowanych na
            stałe).
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white/60 p-6 text-center dark:border-gray-700 dark:bg-gray-900/40 md:p-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Zmierz tak samo swoją stronę
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Zobaczysz, co poprawi przebudowa, zanim cokolwiek zamówisz.
          </p>
          <PoleAudytu
            zdarzenie="audyt_z_przebudowy"
            poczatek=""
            przycisk="Sprawdź moją stronę"
            opis="Szybkość, certyfikat, widoczność w Google. Wynik w minutę, bez rejestracji."
          />
        </div>
      </div>
    </section>
  );
}
