"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { stawki } from "@/lib/podatki/stawki";
import { liczJdg } from "@/lib/podatki/pit";
import type { Forma, Wariant } from "@/lib/podatki/zus";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const ROK = 2027;

const ETAPY: Record<Wariant, { nazwa: string; kolor: string; opis: string }> = {
  "ulga-na-start": {
    nazwa: "Ulga na start",
    kolor: "#10b981",
    opis: "bez składek społecznych, płacisz tylko zdrowotną",
  },
  preferencyjny: {
    nazwa: "Preferencyjny ZUS",
    kolor: "#0ea5e9",
    opis: "społeczne od 30% minimalnego wynagrodzenia",
  },
  "maly-zus-plus": {
    nazwa: "Mały ZUS Plus",
    kolor: "#8b5cf6",
    opis: "społeczne od połowy dochodu, do 36 miesięcy",
  },
  duzy: {
    nazwa: "Duży ZUS",
    kolor: "#f43f5e",
    opis: "społeczne od 60% przeciętnego wynagrodzenia",
  },
};

const FORMY: { v: Forma; nazwa: string }[] = [
  { v: "skala", nazwa: "Skala 12/32%" },
  { v: "liniowy", nazwa: "Liniowy 19%" },
  { v: "ryczalt", nazwa: "Ryczałt" },
];

const pole =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent";

const zl = (v: number) =>
  Math.round(v).toLocaleString("pl-PL", { maximumFractionDigits: 0 }) + " zł";

const liczba = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(v) ? Math.max(0, v) : 0;
};

type Etap = {
  wariant: Wariant;
  od: number;
  miesiace: number;
  spoleczne: number;
  zdrowotna: number;
  podatek: number;
  koszty: number;
  razem: number;
  naReke: number;
};

function plan(
  pierwsza: boolean,
  malyZusMozliwy: boolean,
): { wariant: Wariant; miesiace: number }[] {
  const p: { wariant: Wariant; miesiace: number }[] = [];
  let zostalo = 60;
  const dodaj = (wariant: Wariant, m: number) => {
    const ile = Math.min(m, zostalo);
    if (ile > 0) p.push({ wariant, miesiace: ile });
    zostalo -= ile;
  };
  if (pierwsza) {
    dodaj("ulga-na-start", 6);
    dodaj("preferencyjny", 24);
  } else dodaj("duzy", 12);
  if (malyZusMozliwy) dodaj("maly-zus-plus", 36);
  dodaj("duzy", 60);
  return p;
}

export default function KosztyJdg() {
  const [przychod, setPrzychod] = useState("9000");
  const [koszty, setKoszty] = useState("700");
  const [forma, setForma] = useState<Forma>("skala");
  const [ryczalt, setRyczalt] = useState(12);
  const [pierwsza, setPierwsza] = useState(true);
  const [chorobowa, setChorobowa] = useState(false);
  const [wybrany, setWybrany] = useState(0);
  const ruszyl = useRef(false);

  const s = stawki(ROK);
  const przychodMies = liczba(przychod);
  const kosztyMies = liczba(koszty);
  const malyZusMozliwy =
    przychodMies * 12 <= s.malyZusPlusLimitPrzychodu.v &&
    przychodMies > kosztyMies;

  const etapy = useMemo<Etap[]>(() => {
    let od = 1;
    return plan(pierwsza, malyZusMozliwy).map(({ wariant, miesiace }) => {
      const w = liczJdg({
        rok: ROK,
        forma,
        przychodRoczny: przychodMies * 12,
        kosztyRoczne: kosztyMies * 12,
        stawkaRyczaltu: ryczalt,
        wariant,
        chorobowa: wariant === "ulga-na-start" ? false : chorobowa,
        dochodPoprzedni: Math.max(0, przychodMies - kosztyMies) * 12,
        dniPoprzedni: 365,
        wspolneZMalzonkiem: false,
        dochodMalzonka: 0,
      });
      const e: Etap = {
        wariant,
        od,
        miesiace,
        spoleczne: w.spoleczne / 12,
        zdrowotna: w.zdrowotna / 12,
        podatek: (w.podatek + w.danina) / 12,
        koszty: kosztyMies,
        razem: (w.spoleczne + w.zdrowotna + w.podatek + w.danina) / 12,
        naReke: w.naReke / 12,
      };
      od += miesiace;
      return e;
    });
  }, [
    pierwsza,
    malyZusMozliwy,
    forma,
    przychodMies,
    kosztyMies,
    ryczalt,
    chorobowa,
  ]);

  useEffect(() => {
    setWybrany((i) => Math.min(i, etapy.length - 1));
  }, [etapy.length]);

  const ruch = () => {
    if (ruszyl.current) return;
    ruszyl.current = true;
    zglosZdarzenie("narzedzie_start");
  };

  const maks = Math.max(1, ...etapy.map((e) => e.razem + e.koszty));
  const lata = [0, 1, 2, 3, 4].map((r) => {
    let suma = 0;
    let reka = 0;
    for (const e of etapy) {
      const a = Math.max(e.od, r * 12 + 1);
      const b = Math.min(e.od + e.miesiace - 1, r * 12 + 12);
      if (b >= a) {
        suma += (b - a + 1) * (e.razem + e.koszty);
        reka += (b - a + 1) * e.naReke;
      }
    }
    return { suma, reka };
  });
  const pierwszyRok = lata[0];
  const piecLat = lata.reduce((a, l) => a + l.suma, 0);
  const duzyEtap = etapy.find((x) => x.wariant === "duzy");
  const oszczednosc =
    pierwsza && duzyEtap
      ? etapy
          .filter((x) => x.wariant !== "duzy")
          .reduce((a, x) => a + (duzyEtap.razem - x.razem) * x.miesiace, 0)
      : 0;
  const e = etapy[wybrany] ?? etapy[0];

  return (
    <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form
        className="space-y-5"
        onSubmit={(ev) => ev.preventDefault()}
        onInput={ruch}
        onClick={ruch}
      >
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="text-sm text-gray-700 dark:text-gray-300">
            Przychód netto / mies.
            <input
              className={`${pole} mt-1`}
              inputMode="decimal"
              value={przychod}
              onChange={(ev) => setPrzychod(ev.target.value)}
            />
          </label>
          <label className="text-sm text-gray-700 dark:text-gray-300">
            Koszty firmy / mies.
            <input
              className={`${pole} mt-1`}
              inputMode="decimal"
              value={koszty}
              onChange={(ev) => setKoszty(ev.target.value)}
            />
          </label>
          <p className="col-span-2 -mt-1 text-xs text-gray-500 dark:text-gray-400">
            Koszty bez ZUS i podatku: księgowa (zwykle 200–400 zł), telefon,
            paliwo, programy, sprzęt.
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Forma opodatkowania
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {FORMY.map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setForma(o.v)}
                aria-pressed={forma === o.v}
                className={`rounded-lg border px-4 py-2 text-sm transition-colors ${
                  forma === o.v
                    ? "border-accent bg-accent text-white"
                    : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-accent"
                }`}
              >
                {o.nazwa}
              </button>
            ))}
          </div>
        </fieldset>

        {forma === "ryczalt" && (
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Stawka ryczałtu
            <select
              className={`${pole} mt-1`}
              value={ryczalt}
              onChange={(ev) => setRyczalt(Number(ev.target.value))}
            >
              {s.ryczaltStawki.v.map((r) => {
                const p = Math.round(r.stawka * 1000) / 10;
                return (
                  <option key={r.stawka} value={p}>
                    {p.toLocaleString("pl-PL")}%: {r.przyklady}
                  </option>
                );
              })}
            </select>
          </label>
        )}

        <label className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={pierwsza}
            onChange={(ev) => setPierwsza(ev.target.checked)}
            className="mt-0.5 h-4 w-4 accent-accent"
          />
          <span>
            Pierwsza firma od 5 lat i nie pracuję dla byłego pracodawcy
            <span className="block text-xs text-gray-500 dark:text-gray-400">
              Wtedy przysługuje ulga na start i preferencyjny ZUS.
            </span>
          </span>
        </label>
        <label className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={chorobowa}
            onChange={(ev) => setChorobowa(ev.target.checked)}
            className="h-4 w-4 accent-accent"
          />
          Płacę dobrowolną chorobową (zasiłek na L4)
        </label>
        {!malyZusMozliwy && przychodMies > 0 && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Przy przychodzie powyżej {zl(s.malyZusPlusLimitPrzychodu.v)} rocznie
            Mały ZUS Plus nie przysługuje, więc po preferencyjnym od razu duży
            ZUS.
          </p>
        )}
      </form>

      <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-gray-50/60 dark:bg-gray-900/40 p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Pierwszy rok, średnio miesięcznie
            </p>
            <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white tabular-nums">
              {zl(pierwszyRok.suma / 12)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ZUS, zdrowotna, podatek i koszty
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Zostaje Ci na rękę
            </p>
            <p className="mt-1 text-3xl font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {zl(pierwszyRok.reka / 12)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              średnio co miesiąc w 1. roku
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Miesięczne koszty przez 5 lat
          </p>
          <div
            className="mt-3 flex h-40 items-end gap-px"
            role="img"
            aria-label="Wykres kosztów miesięcznych w kolejnych etapach"
          >
            {etapy.map((et, i) => {
              const h = ((et.razem + et.koszty) / maks) * 100;
              const k = ETAPY[et.wariant].kolor;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setWybrany(i)}
                  onMouseEnter={() => setWybrany(i)}
                  aria-pressed={wybrany === i}
                  className="group relative flex h-full flex-col justify-end outline-none"
                  style={{ flexGrow: et.miesiace, flexBasis: 0, minWidth: "3rem" }}
                >
                  <span
                    className="block w-full rounded-t-md transition-[height,opacity] duration-500 ease-out"
                    style={{
                      height: `${Math.max(4, h)}%`,
                      background: `linear-gradient(180deg, ${k}, ${k}b3)`,
                      opacity: wybrany === i ? 1 : 0.55,
                    }}
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-1 truncate px-1 text-center text-[11px] font-semibold text-gray-900 dark:text-white">
                    {zl(et.razem + et.koszty)}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-1 flex gap-px text-[10px] text-gray-500 dark:text-gray-400">
            {etapy.map((et, i) => (
              <span
                key={i}
                className="truncate text-center"
                style={{ flexGrow: et.miesiace, flexBasis: 0, minWidth: "3rem" }}
              >
                {et.miesiace} mies.
              </span>
            ))}
          </div>
        </div>

        {e && (
          <div
            className="mt-5 rounded-xl border p-4"
            style={{ borderColor: `${ETAPY[e.wariant].kolor}66` }}
          >
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              <span
                className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
                style={{ background: ETAPY[e.wariant].kolor }}
              />
              {ETAPY[e.wariant].nazwa}: miesiące {e.od}–{e.od + e.miesiace - 1}
            </p>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              {ETAPY[e.wariant].opis}
            </p>
            <table className="mt-3 w-full text-sm tabular-nums">
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {[
                  ["Składki społeczne", e.spoleczne],
                  ["Składka zdrowotna", e.zdrowotna],
                  ["Podatek (zaliczki)", e.podatek],
                  ["Koszty firmy", e.koszty],
                ].map(([n, v]) => (
                  <tr key={n as string}>
                    <td className="py-1.5 text-gray-700 dark:text-gray-300">
                      {n}
                    </td>
                    <td className="py-1.5 text-right text-gray-900 dark:text-white">
                      {zl(v as number)}
                    </td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td className="py-1.5 text-gray-900 dark:text-white">
                    Na rękę miesięcznie
                  </td>
                  <td className="py-1.5 text-right text-emerald-600 dark:text-emerald-400">
                    {zl(e.naReke)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <table className="mt-5 w-full text-sm tabular-nums">
          <thead>
            <tr className="text-xs text-gray-500 dark:text-gray-400">
              <th className="pb-1 text-left font-normal">Rok działalności</th>
              <th className="pb-1 text-right font-normal">Koszty razem</th>
              <th className="pb-1 text-right font-normal">Na rękę</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {lata.map((l, i) => (
              <tr key={i}>
                <td className="py-1.5 text-gray-700 dark:text-gray-300">
                  {i + 1}. rok
                </td>
                <td className="py-1.5 text-right text-gray-900 dark:text-white">
                  {zl(l.suma)}
                </td>
                <td className="py-1.5 text-right text-gray-900 dark:text-white">
                  {zl(l.reka)}
                </td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td className="py-1.5 text-gray-900 dark:text-white">5 lat</td>
              <td className="py-1.5 text-right text-gray-900 dark:text-white">
                {zl(piecLat)}
              </td>
              <td className="py-1.5 text-right text-gray-900 dark:text-white">
                {zl(lata.reduce((a, l) => a + l.reka, 0))}
              </td>
            </tr>
          </tbody>
        </table>
        {oszczednosc > 0 && (
          <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
            Ulgi dla nowej firmy oszczędzają Ci {zl(oszczednosc)} w porównaniu z
            dużym ZUS od pierwszego dnia.
          </p>
        )}
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Liczymy według stawek na {ROK} rok dla wszystkich lat. Kolejne lata
          zmienią się razem z minimalnym i przeciętnym wynagrodzeniem.
        </p>

        <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            Żeby zostało {zl(pierwszyRok.reka / 12)} na rękę, potrzebujesz{" "}
            {zl(przychodMies)} przychodu co miesiąc. Klienci muszą Cię znaleźć
            od pierwszego dnia.
          </p>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            Strona firmowa do 5 podstron z formularzem, gotowa w 2 dni: 1 050 zł
            netto jednorazowo, koszt uzyskania przychodu.
          </p>
          <a
            href="/strony-www?utm_source=narzedzie&utm_campaign=koszty-jdg"
            onClick={() => zglosZdarzenie("klik_po_wyniku")}
            className="btn-primary mt-3 inline-block text-sm"
          >
            Zobacz, jak wyglądałaby Twoja strona
          </a>
        </div>
      </div>
    </div>
  );
}
