"use client";

import { useEffect, useRef, useState } from "react";

const POZYCJE = [
  { nazwa: "Przegląd dachu", opis: "Oględziny i raport ze zdjęciami", stala: 350, m2: 0 },
  { nazwa: "Naprawa rynien", opis: "Wymiana uszkodzonych odcinków", stala: 0, m2: 8 },
  { nazwa: "Wymiana obróbek blacharskich", opis: "Kominy, okna dachowe, wiatrownice", stala: 0, m2: 15 },
  { nazwa: "Malowanie dachu", opis: "Czyszczenie i dwie warstwy farby", stala: 0, m2: 35 },
];

const MIASTA = [
  { nazwa: "Warszawa", mn: 1.2 },
  { nazwa: "Kraków", mn: 1.1 },
  { nazwa: "Poznań", mn: 1.05 },
  { nazwa: "Inna lokalizacja", mn: 1 },
];

const zl = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`;

function Licznik({ wartosc }: { wartosc: number }) {
  const [v, setV] = useState(wartosc);
  const od = useRef(wartosc);
  useEffect(() => {
    const start = od.current;
    const t0 = performance.now();
    let r = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const e = 1 - Math.pow(1 - p, 3);
      setV(start + (wartosc - start) * e);
      if (p < 1) r = requestAnimationFrame(krok);
      else od.current = wartosc;
    };
    r = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(r);
  }, [wartosc]);
  return <>{zl(v)}</>;
}

export default function PodgladKalkulatoraWyceny() {
  const [wybrane, setWybrane] = useState<number[]>([0, 1]);
  const [wyslane, setWyslane] = useState(false);
  const [m2, setM2] = useState(120);
  const [miasto, setMiasto] = useState(0);
  const cenaPozycji = (i: number) => (POZYCJE[i].stala + POZYCJE[i].m2 * m2) * MIASTA[miasto].mn;
  const suma = wybrane.reduce((s, i) => s + cenaPozycji(i), 0);
  const przelacz = (i: number) => {
    setWyslane(false);
    setWybrane((w) => (w.includes(i) ? w.filter((x) => x !== i) : [...w, i]));
  };

  return (
    <section aria-labelledby="podglad-kalkulatora" className="relative">
      <h2
        id="podglad-kalkulatora"
        className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl"
      >
        Tak wygląda to na stronie Twojej firmy
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
        Przesuń suwak powierzchni, wybierz miasto i usługi, a cena policzy się sama. To podgląd na przykładowych pozycjach, nic
        nie wysyłamy ani nie zapisujemy. W abonamencie wpisujesz własne usługi i
        ceny.
      </p>

      <div className="relative mt-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(40% 50% at 15% 30%, rgba(99,102,241,.55), transparent 70%), radial-gradient(40% 50% at 85% 75%, rgba(16,185,129,.40), transparent 70%)",
          }}
        />
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_30px_80px_-20px_rgba(79,70,229,.55)] ring-1 ring-black/5">
          <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-100 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-gray-500">
              🔒 studio-dachy-kowalski.pl/wycena
            </span>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[1fr_1.25fr]">
            <div
              className="relative flex flex-col justify-between gap-10 overflow-hidden p-7 text-white sm:p-9"
              style={{
                background:
                  "linear-gradient(150deg,#0f172a 0%,#1e1b4b 55%,#4338ca 100%)",
              }}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-50 blur-2xl"
                style={{
                  background: "radial-gradient(circle,#818cf8,transparent 70%)",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full opacity-30 blur-2xl"
                style={{
                  background: "radial-gradient(circle,#34d399,transparent 70%)",
                }}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg ring-1 ring-white/25 backdrop-blur"
                  aria-hidden
                >
                  🏠
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-100">
                  Studio Dachy Kowalski
                </span>
              </div>
              <div className="relative">
                <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                  Wycena dachu w&nbsp;minutę
                </h3>
                <p className="mt-3 max-w-xs text-sm text-indigo-100/90">
                  Zaznacz, czego potrzebujesz. Cenę widzisz od razu, bez
                  czekania na telefon.
                </p>
                <ul className="mt-5 space-y-1.5 text-sm text-indigo-50">
                  {[
                    "Ceny netto, bez ukrytych kosztów",
                    "Odpowiedź w ciągu jednego dnia roboczego",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400/90 text-[10px] font-bold text-emerald-950"
                        aria-hidden
                      >
                        ✓
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-b from-white to-slate-50 p-6 text-gray-900 sm:p-8">
              <div className="flex items-end justify-between">
                <p className="text-sm font-semibold text-gray-500">Powierzchnia dachu</p>
                <p className="text-2xl font-extrabold tabular-nums text-indigo-700">{m2} m²</p>
              </div>
              <input
                type="range"
                min={40}
                max={300}
                step={5}
                value={m2}
                onChange={(e) => {
                  setWyslane(false);
                  setM2(Number(e.target.value));
                }}
                aria-label="Powierzchnia dachu w metrach kwadratowych"
                className="mt-2 w-full accent-indigo-600"
              />
              <p className="mt-4 text-sm font-semibold text-gray-500">Lokalizacja</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Lokalizacja">
                {MIASTA.map((m, i) => (
                  <button
                    key={m.nazwa}
                    type="button"
                    role="radio"
                    aria-checked={miasto === i}
                    onClick={() => {
                      setWyslane(false);
                      setMiasto(i);
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      miasto === i ? "border-indigo-600 bg-indigo-600 text-white shadow" : "border-gray-300 bg-white text-gray-700 hover:border-indigo-400"
                    }`}
                  >
                    {m.nazwa}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm font-semibold text-gray-500">Zakres prac</p>
              <div
                className="mt-2 space-y-2"
                role="group"
                aria-label="Usługi"
              >
                {POZYCJE.map((p, i) => {
                  const on = wybrane.includes(i);
                  return (
                    <button
                      key={p.nazwa}
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => przelacz(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                        on
                          ? "border-indigo-500 bg-indigo-50 shadow-md shadow-indigo-500/15 ring-1 ring-indigo-500"
                          : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-all ${
                          on
                            ? "scale-110 border-indigo-600 bg-indigo-600 text-white"
                            : "border-gray-300 text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-gray-900">
                          {p.nazwa}
                        </span>
                        <span className="block truncate text-xs text-gray-500">
                          {p.opis}
                        </span>
                      </span>
                      <span
                        className={`whitespace-nowrap text-sm font-bold ${on ? "text-indigo-700" : "text-gray-700"}`}
                      >
                        {zl(cenaPozycji(i))}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-end justify-between gap-4 rounded-xl bg-gray-900 px-5 py-4 text-white shadow-lg">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Razem netto
                  </p>
                  <p
                    className="text-3xl font-extrabold tabular-nums"
                    aria-live="polite"
                  >
                    <Licznik wartosc={suma} />
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!wybrane.length}
                  onClick={() => setWyslane(true)}
                  className="rounded-lg bg-gradient-to-r from-indigo-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-40"
                >
                  {wyslane ? "Wysłano (przykład) ✓" : "Poproś o wycenę"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
