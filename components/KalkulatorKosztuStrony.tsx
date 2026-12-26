"use client";

import { useEffect, useRef, useState } from "react";
import FormularzKrotki from "@/components/FormularzKrotki";
import { terminTekst, wycenStrone } from "@/lib/opcjeStrony";
import { zl as kwota } from "@/lib/wycena";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Rodzaj = "landing" | "firmowa" | "rozbudowana" | "sklep";
type Dodatek = "panel" | "blog" | "teksty" | "rezerwacje" | "jezyk" | "crm";
type Zakres = [number, number];

const RODZAJE: Record<
  Rodzaj,
  {
    nazwa: string;
    opis: string;
    free: Zakres;
    agencja: Zakres;
    kreator: Zakres;
    tygodnie: [string, string];
  }
> = {
  landing: {
    nazwa: "Landing",
    opis: "1 strona sprzedażowa",
    free: [900, 2500],
    agencja: [2500, 6000],
    kreator: [2500, 5400],
    tygodnie: ["1-3 tyg.", "3-6 tyg."],
  },
  firmowa: {
    nazwa: "Strona firmowa",
    opis: "do 5 podstron",
    free: [2500, 6000],
    agencja: [6000, 14000],
    kreator: [2500, 5400],
    tygodnie: ["2-6 tyg.", "4-10 tyg."],
  },
  rozbudowana: {
    nazwa: "Rozbudowana",
    opis: "do 15 podstron, blog, panel",
    free: [6000, 12000],
    agencja: [12000, 30000],
    kreator: [3600, 7200],
    tygodnie: ["4-8 tyg.", "8-16 tyg."],
  },
  sklep: {
    nazwa: "Sklep",
    opis: "katalog, płatności, kurier",
    free: [8000, 20000],
    agencja: [20000, 60000],
    kreator: [5400, 10800],
    tygodnie: ["6-12 tyg.", "10-20 tyg."],
  },
};

const DODATKI: {
  id: Dodatek;
  nazwa: string;
  free: number;
  agencja: number;
  procent?: boolean;
}[] = [
  { id: "panel", nazwa: "Panel do edycji tekstów", free: 1500, agencja: 3000 },
  { id: "blog", nazwa: "Blog", free: 800, agencja: 2000 },
  { id: "teksty", nazwa: "Teksty napisane za mnie", free: 1000, agencja: 2500 },
  { id: "rezerwacje", nazwa: "Rezerwacje online", free: 600, agencja: 1500 },
  { id: "crm", nazwa: "Formularz prosto do CRM", free: 800, agencja: 2000 },
  {
    id: "jezyk",
    nazwa: "Druga wersja językowa",
    free: 35,
    agencja: 40,
    procent: true,
  },
];

/** Nasza cena z tego samego cennika co konfigurator na /strony-www. */
function pakiet(r: Rodzaj, d: Set<Dodatek>) {
  const id =
    r === "sklep"
      ? "sklep"
      : r === "rozbudowana"
        ? "firmowa"
        : r === "landing" &&
            !d.has("panel") &&
            !d.has("blog") &&
            !d.has("rezerwacje")
          ? "lp"
          : "landing";
  const w = wycenStrone({
    r: id,
    o: [
      ...(d.has("panel") || d.has("blog") ? ["cms"] : []),
      ...(d.has("blog") ? ["blog"] : []),
    ],
    j: d.has("jezyk") ? 1 : 0,
    tr: d.has("teksty") ? "piszemy" : "mam",
  })!;
  return {
    nazwa: w.rodzaj.nazwa,
    cena: w.suma,
    od: id === "lp" || id === "sklep",
    dni: terminTekst(w.dni),
    gotowyPakiet: id === "landing" && w.pozycje.length === 1,
  };
}

function policz(r: Rodzaj, d: Set<Dodatek>) {
  const t = RODZAJE[r];
  const wlaczone = r === "rozbudowana" || r === "sklep";
  let free: Zakres = [...t.free];
  let agencja: Zakres = [...t.agencja];
  for (const x of DODATKI) {
    if (!d.has(x.id) || x.procent) continue;
    if (wlaczone && (x.id === "panel" || x.id === "blog")) continue;
    free = [free[0] + x.free, free[1] + x.free * 1.6];
    agencja = [agencja[0] + x.agencja, agencja[1] + x.agencja * 1.6];
  }
  if (d.has("jezyk")) {
    free = [free[0] * 1.35, free[1] * 1.35];
    agencja = [agencja[0] * 1.4, agencja[1] * 1.4];
  }
  const z = (a: Zakres): Zakres => [
    Math.round(a[0] / 100) * 100,
    Math.round(a[1] / 100) * 100,
  ];
  return { free: z(free), agencja: z(agencja), kreator: t.kreator };
}

const zl = (n: number) => kwota(Math.round(n));

function Licznik({ wartosc }: { wartosc: number }) {
  const [v, setV] = useState(wartosc);
  const od = useRef(wartosc);
  useEffect(() => {
    const start = od.current;
    const t0 = performance.now();
    let raf = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 650);
      const e = 1 - Math.pow(1 - p, 3);
      setV(start + (wartosc - start) * e);
      if (p < 1) raf = requestAnimationFrame(krok);
      else od.current = wartosc;
    };
    raf = requestAnimationFrame(krok);
    return () => {
      cancelAnimationFrame(raf);
      od.current = wartosc;
    };
  }, [wartosc]);
  return <>{zl(v)}</>;
}

export default function KalkulatorKosztuStrony() {
  const [rodzaj, setRodzaj] = useState<Rodzaj>("firmowa");
  const [dodatki, setDodatki] = useState<Set<Dodatek>>(new Set(["crm"]));
  const ruszony = useRef(false);

  const ruch = () => {
    if (ruszony.current) return;
    ruszony.current = true;
    zglosZdarzenie("koszt_strony_zmiana");
  };

  const w = policz(rodzaj, dodatki);
  const p = pakiet(rodzaj, dodatki);
  const t = RODZAJE[rodzaj];
  const max = Math.max(w.agencja[1], w.free[1], w.kreator[1], p.cena) * 1.05;
  const srodekFree = (w.free[0] + w.free[1]) / 2;
  const oszczednosc = Math.max(0, srodekFree - p.cena);

  const paski: {
    nazwa: string;
    zakres: Zakres;
    czas: string;
    kolor: string;
  }[] = [
    {
      nazwa: "Agencja",
      zakres: w.agencja,
      czas: t.tygodnie[1],
      kolor: "bg-gray-400 dark:bg-gray-600",
    },
    {
      nazwa: "Freelancer",
      zakres: w.free,
      czas: t.tygodnie[0],
      kolor: "bg-gray-300 dark:bg-gray-700",
    },
    {
      nazwa: "Kreator typu Wix, abonament 3 lata",
      zakres: w.kreator,
      czas: "Twój czas: 20-40 h",
      kolor: "bg-gray-200 dark:bg-gray-800",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="rounded-3xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-5 sm:p-6 shadow-sm">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          1. Jaka strona?
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(Object.keys(RODZAJE) as Rodzaj[]).map((k) => {
            const on = k === rodzaj;
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  ruch();
                  setRodzaj(k);
                }}
                aria-pressed={on}
                className={`rounded-2xl border px-3 py-3 text-left transition-all duration-200 ${
                  on
                    ? "border-accent bg-accent/10 shadow-[0_0_0_3px] shadow-accent/15 scale-[1.02]"
                    : "border-gray-200 dark:border-gray-800 hover:border-accent/50"
                }`}
              >
                <span className="block font-semibold text-gray-900 dark:text-white">
                  {RODZAJE[k].nazwa}
                </span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">
                  {RODZAJE[k].opis}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm font-semibold text-gray-900 dark:text-white">
          2. Co ma umieć?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DODATKI.map((x) => {
            const on = dodatki.has(x.id);
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  ruch();
                  const n = new Set(dodatki);
                  if (on) n.delete(x.id);
                  else n.add(x.id);
                  setDodatki(n);
                }}
                className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${
                  on
                    ? "border-accent bg-accent text-white"
                    : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-accent/60"
                }`}
              >
                {on ? "✓ " : "+ "}
                {x.nazwa}
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
          Widełki rynkowe to nasz szacunek z typowych ofert freelancerów i
          agencji w Polsce w 2026 roku, kwoty netto. Kreator: plan z własną
          domeną 70-150 zł miesięcznie przez 3 lata.
        </p>
      </div>

      <div className="rounded-3xl border border-gray-200/80 dark:border-gray-800/80 bg-gray-50/70 dark:bg-gray-900/40 p-5 sm:p-6">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Ile kosztuje taka strona na rynku
        </p>
        <p className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          <Licznik wartosc={w.free[0]} />{" "}
          <span className="text-gray-400 font-normal">do</span>{" "}
          <Licznik wartosc={w.agencja[1]} />
        </p>

        <div className="mt-6 space-y-4">
          {paski.map((b) => (
            <div key={b.nazwa}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-gray-700 dark:text-gray-300">
                  {b.nazwa}
                </span>
                <span className="text-gray-900 dark:text-white font-medium whitespace-nowrap">
                  {zl(b.zakres[0])} - {zl(b.zakres[1])}
                </span>
              </div>
              <div className="relative mt-1.5 h-3 rounded-full bg-gray-200/60 dark:bg-gray-800/60 overflow-hidden">
                <div
                  className={`absolute inset-y-0 rounded-full ${b.kolor} transition-all duration-700 ease-out`}
                  style={{
                    left: `${(b.zakres[0] / max) * 100}%`,
                    width: `${((b.zakres[1] - b.zakres[0]) / max) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {b.czas}
              </p>
            </div>
          ))}
          <div>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-semibold text-accent">
                Fluxlab, {p.nazwa}
              </span>
              <span className="font-bold text-accent whitespace-nowrap">
                {p.od ? "od " : ""}
                {zl(p.cena)}
              </span>
            </div>
            <div className="relative mt-1.5 h-3 rounded-full bg-gray-200/60 dark:bg-gray-800/60 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-accent transition-all duration-700 ease-out"
                style={{ width: `${Math.max(2, (p.cena / max) * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Gotowa w {p.dni}, stała cena w ofercie
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-accent/10 border border-accent/30 p-4">
          {oszczednosc > 0 ? (
            <p className="text-gray-900 dark:text-white">
              Względem średniej oferty freelancera zostaje Ci{" "}
              <strong className="text-accent text-xl">
                <Licznik wartosc={oszczednosc} />
              </strong>
              , a strona działa w {p.dni} zamiast {t.tygodnie[0]}
            </p>
          ) : (
            <p className="text-gray-900 dark:text-white">
              Sklep zawsze wyceniamy po rozmowie, ale zaczynamy od {zl(p.cena)}{" "}
              i oddajemy go w {p.dni}.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="#krotki-koszt_strony"
              onClick={() => zglosZdarzenie("klik_po_wyniku")}
              className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Wyślij ten zakres
            </a>
            {p.gotowyPakiet && (
              <a
                href="/strony-www#kup-strone"
                onClick={() => zglosZdarzenie("koszt_strony_kup")}
                className="inline-flex items-center rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent hover:bg-accent/10"
              >
                Zamów od razu
              </a>
            )}
            <a
              href="#kreator"
              onClick={() => zglosZdarzenie("koszt_strony_kreator")}
              className="inline-flex items-center rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent hover:bg-accent/10"
            >
              Zobacz podgląd za darmo
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-xl lg:col-span-2">
        <FormularzKrotki
          formId="koszt_strony"
          zawsze
          bezTelefonu
          naglowek={`Wyślij ten zakres: ${p.od ? "od " : ""}${zl(p.cena)} netto, ${p.dni}`}
          opisPlaceholder="Czym zajmuje się firma?"
          przycisk="Wyślij, odpiszemy z ceną"
          dolacz={() =>
            `Zakres z kalkulatora: ${[
              t.nazwa,
              ...DODATKI.filter((x) => dodatki.has(x.id)).map((x) => x.nazwa),
              `${p.od ? "od " : ""}${zl(p.cena)} netto`,
            ].join("; ")}`
          }
        />
      </div>
    </div>
  );
}
