"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { doFormularza } from "@/lib/doFormularza";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const UTM = "utm_source=narzedzie&utm_campaign=ile-kosztuje-sklep";

type Zakres = [number, number];
type DrogaId = "saas" | "free" | "agencja" | "fluxlab";
type Funkcja = "allegro" | "xml" | "jezyk" | "b2b";
type Produkty = 0 | 1 | 2 | 3;

export type Wejscie = {
  produkty: Produkty;
  funkcje: Funkcja[];
  opieka: boolean;
  stawka: number;
  zysk: number;
  brutto: boolean;
};

const PRODUKTY: { nazwa: string; reczne: Zakres }[] = [
  { nazwa: "do 100", reczne: [2, 6] },
  { nazwa: "100-1 000", reczne: [10, 30] },
  { nazwa: "1 000-10 000", reczne: [15, 40] },
  { nazwa: "ponad 10 000", reczne: [20, 50] },
];

const FUNKCJE: { id: Funkcja; nazwa: string; opis: string }[] = [
  {
    id: "allegro",
    nazwa: "Allegro i BaseLinker",
    opis: "stany i zamówienia w jednym miejscu",
  },
  {
    id: "xml",
    nazwa: "Import z hurtowni",
    opis: "produkty i ceny z pliku XML lub CSV",
  },
  { id: "jezyk", nazwa: "Druga wersja językowa", opis: "sprzedaż za granicę" },
  { id: "b2b", nazwa: "Sprzedaż B2B", opis: "ceny hurtowe dla firm" },
];

const DROGI: {
  id: DrogaId;
  nazwa: string;
  krotko: string;
  kto: string;
  kolor: string;
  linia: string;
}[] = [
  {
    id: "saas",
    krotko: "abonament",
    nazwa: "Abonament, robisz sam",
    kto: "Shoper, Shopify, IdoSell",
    kolor: "bg-sky-500",
    linia: "#0ea5e9",
  },
  {
    id: "free",
    krotko: "WooCommerce u freelancera",
    nazwa: "WooCommerce u freelancera",
    kto: "WordPress z wtyczkami",
    kolor: "bg-amber-400",
    linia: "#f59e0b",
  },
  {
    id: "agencja",
    krotko: "agencja",
    nazwa: "Agencja",
    kto: "projekt od zera",
    kolor: "bg-slate-500",
    linia: "#64748b",
  },
  {
    id: "fluxlab",
    krotko: "Fluxlab",
    nazwa: "Fluxlab",
    kto: "sklep z integracją w 7 dni",
    kolor: "bg-emerald-500",
    linia: "#10b981",
  },
];

const dodaj = (a: Zakres, b: Zakres): Zakres => [a[0] + b[0], a[1] + b[1]];
const razy = (a: Zakres, k: number): Zakres => [a[0] * k, a[1] * k];
const srodek = (a: Zakres) => (a[0] + a[1]) / 2;

export function policz(w: Wejscie) {
  const f = new Set(w.funkcje);
  const duzo = w.produkty >= 2;
  const v = w.brutto ? 1.23 : 1;

  const saasAbonament: Zakres =
    duzo || f.has("b2b") || f.has("jezyk") ? [400, 750] : [150, 300];
  let saasAplikacje: Zakres = [0, 0];
  if (f.has("allegro")) saasAplikacje = dodaj(saasAplikacje, [0, 50]);
  if (f.has("xml")) saasAplikacje = dodaj(saasAplikacje, [50, 150]);
  if (f.has("jezyk")) saasAplikacje = dodaj(saasAplikacje, [0, 50]);
  if (f.has("b2b")) saasAplikacje = dodaj(saasAplikacje, [50, 150]);
  const reczne = f.has("xml")
    ? ([3, 8] as Zakres)
    : PRODUKTY[w.produkty].reczne;

  let free: Zakres = [8000, 20000];
  let agencja: Zakres = [20000, 60000];
  if (f.has("allegro")) {
    free = dodaj(free, [1500, 3000]);
    agencja = dodaj(agencja, [3000, 8000]);
  }
  if (f.has("xml")) {
    free = dodaj(free, [1000, 2500]);
    agencja = dodaj(agencja, [2000, 5000]);
  }
  if (f.has("b2b")) {
    free = dodaj(free, [2000, 4000]);
    agencja = dodaj(agencja, [4000, 10000]);
  }
  if (f.has("jezyk")) {
    free = razy(free, 1.35);
    agencja = razy(agencja, 1.4);
  }
  const hostingWoo: Zakres = duzo ? [150, 350] : [50, 150];

  const drogi: Record<
    DrogaId,
    {
      start: Zakres;
      mies: Zakres;
      godziny: Zakres;
      tygodnie: Zakres;
      od?: boolean;
    }
  > = {
    saas: {
      start: [0, 1500],
      mies: dodaj(saasAbonament, saasAplikacje),
      godziny: dodaj([40, 80], reczne),
      tygodnie: [2, 6],
    },
    free: {
      start: free,
      mies: dodaj(dodaj(hostingWoo, [80, 200]), w.opieka ? [200, 500] : [0, 0]),
      godziny: dodaj([15, 30], [2, 10]),
      tygodnie: [6, 12],
    },
    agencja: {
      start: agencja,
      mies: dodaj([100, 300], w.opieka ? [500, 1500] : [0, 0]),
      godziny: dodaj([25, 50], [2, 10]),
      tygodnie: [10, 20],
    },
    fluxlab: {
      start: [9900, 9900],
      mies: w.opieka ? [300, 300] : [0, 0],
      godziny: [5, 10],
      tygodnie: [1, 1],
      od: true,
    },
  };

  const poRozmowie = duzo || f.has("xml") || f.has("jezyk") || f.has("b2b");
  const wynik = DROGI.map((d) => {
    const x = drogi[d.id];
    const start = razy(x.start, v);
    const mies = razy(x.mies, v);
    const czas = srodek(x.godziny) * w.stawka;
    const naStart = srodek(start) + czas;
    const m = srodek(mies);
    return {
      ...d,
      ...x,
      start,
      mies,
      czas,
      rok: naStart + 12 * m,
      trzyLata: naStart + 36 * m,
      wMiesiacu: (k: number) => naStart + k * m,
      czekanie: (srodek(x.tygodnie) / 4.33) * w.zysk,
      sumaOd: d.id === "fluxlab",
      poRozmowie: d.id === "fluxlab" && poRozmowie,
    };
  });
  const najtansza = [...wynik].sort((a, b) => a.trzyLata - b.trzyLata)[0];
  return { drogi: wynik, najtansza, poRozmowie };
}

const zl = (v: number) =>
  `${Math.round(v)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
const okolo = (v: number, od = false) =>
  `${od ? "od" : "ok."} ${zl(Math.round(v / 100) * 100)}`;
const krag = (v: number) =>
  v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10;
const zakres = (z: Zakres, od?: boolean) =>
  od
    ? `od ${zl(z[0])}`
    : z[0] === z[1]
      ? zl(krag(z[0]))
      : `${zl(krag(z[0])).replace("\u00a0zł", "")}-${zl(krag(z[1]))}`;
const tygodni = (z: Zakres) =>
  z[0] === 1 && z[1] === 1 ? "7 dni" : `${z[0]}-${z[1]} tyg.`;

const pole =
  "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none tabular-nums";

function Pytanie({ nr, children }: { nr: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white dark:bg-white dark:text-gray-900">
        {nr}
      </span>
      {children}
    </p>
  );
}

function Pole({
  etykieta,
  wartosc,
  ustaw,
  jedn,
}: {
  etykieta: string;
  wartosc: string;
  ustaw: (v: string) => void;
  jedn: string;
}) {
  return (
    <label className="block text-xs text-gray-600 dark:text-gray-400">
      {etykieta}
      <span className="relative block">
        <input
          inputMode="numeric"
          value={wartosc}
          onChange={(e) => ustaw(e.target.value)}
          className={`${pole} pr-14`}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-xs text-gray-400">
          {jedn}
        </span>
      </span>
    </label>
  );
}

function Wykres({ w }: { w: ReturnType<typeof policz> }) {
  const W = 360;
  const H = 200;
  const L = 8;
  const P = 8;
  const max = Math.max(...w.drogi.map((d) => d.trzyLata)) * 1.05;
  const x = (k: number) => L + (k / 36) * (W - L - P);
  const y = (v: number) => H - 18 - (v / max) * (H - 30);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label="Koszt sklepu narastająco przez 36 miesięcy"
    >
      {[0, 12, 24, 36].map((k) => (
        <g key={k}>
          <line
            x1={x(k)}
            x2={x(k)}
            y1={8}
            y2={H - 18}
            className="stroke-gray-200 dark:stroke-gray-700"
            strokeDasharray={k ? "3 3" : undefined}
          />
          <text
            x={x(k)}
            y={H - 4}
            textAnchor={k === 0 ? "start" : k === 36 ? "end" : "middle"}
            className="fill-gray-500 text-[10px]"
          >
            {k === 0 ? "start" : `${k / 12} ${k === 12 ? "rok" : "lata"}`}
          </text>
        </g>
      ))}
      {w.drogi.map((d) => (
        <g key={d.id}>
          <polyline
            fill="none"
            stroke={d.linia}
            strokeWidth={d.id === "fluxlab" ? 3 : 2}
            strokeLinejoin="round"
            points={[0, 36]
              .map((k) => `${x(k)},${y(d.wMiesiacu(k))}`)
              .join(" ")}
            className="transition-all duration-500"
          />
          <circle
            cx={x(36)}
            cy={y(d.trzyLata)}
            r={3.5}
            fill={d.linia}
            className="transition-all duration-500"
          />
        </g>
      ))}
    </svg>
  );
}

export default function KalkulatorKosztuSklepu() {
  const [produkty, setProdukty] = useState<Produkty>(1);
  const [funkcje, setFunkcje] = useState<Funkcja[]>(["allegro"]);
  const [opieka, setOpieka] = useState(false);
  const [stawka, setStawka] = useState("100");
  const [zysk, setZysk] = useState("3000");
  const [brutto, setBrutto] = useState(false);

  const ruszony = useRef(false);
  const zgloszony = useRef(false);
  const ruszyl = () => {
    if (!ruszony.current) {
      ruszony.current = true;
      zglosZdarzenie("narzedzie_start");
    }
  };
  const liczba = (s: string) => {
    const v = parseInt(s.replace(/\D/g, ""), 10);
    return Number.isFinite(v) ? v : 0;
  };

  const w = useMemo(
    () =>
      policz({
        produkty,
        funkcje,
        opieka,
        stawka: liczba(stawka),
        zysk: liczba(zysk),
        brutto,
      }),
    [produkty, funkcje, opieka, stawka, zysk, brutto],
  );
  const fl = w.drogi.find((d) => d.id === "fluxlab")!;

  useEffect(() => {
    if (!ruszony.current || zgloszony.current) return;
    const t = setTimeout(() => {
      zgloszony.current = true;
      zglosZdarzenie(`sklep_koszt_${w.najtansza.id}`);
    }, 1500);
    return () => clearTimeout(t);
  }, [w]);

  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      on
        ? "border-accent bg-accent/10 text-accent"
        : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
    }`;

  const przelacz = (id: Funkcja) => {
    ruszyl();
    setFunkcje((f) =>
      f.includes(id) ? f.filter((x) => x !== id) : [...f, id],
    );
  };

  const inne = w.drogi.filter((d) => d.id !== "fluxlab");
  const taniejOd = inne.filter((d) => d.trzyLata > fl.trzyLata);

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 space-y-7">
        <div>
          <Pytanie nr={1}>Ile produktów</Pytanie>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PRODUKTY.map((p, i) => (
              <button
                key={p.nazwa}
                type="button"
                aria-pressed={produkty === i}
                onClick={() => (ruszyl(), setProdukty(i as Produkty))}
                className={chip(produkty === i)}
              >
                {p.nazwa}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Pytanie nr={2}>Co sklep ma umieć</Pytanie>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Katalog, koszyk, BLIK i szybkie przelewy, kurier i paczkomaty,
            faktury są w każdej drodze.
          </p>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {FUNKCJE.map((x) => {
              const on = funkcje.includes(x.id);
              return (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => przelacz(x.id)}
                  className={`flex items-start gap-2 rounded-xl border p-3 text-left transition ${
                    on
                      ? "border-accent bg-accent/5"
                      : "border-gray-200 hover:border-accent dark:border-gray-800"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                      on
                        ? "border-accent bg-accent text-white"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                  >
                    {on ? "✓" : ""}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-gray-900 dark:text-white">
                      {x.nazwa}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      {x.opis}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <Pytanie nr={3}>Twój czas i plan</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Godzina Twojej pracy"
              wartosc={stawka}
              ustaw={(v) => (ruszyl(), setStawka(v))}
              jedn="zł/h"
            />
            <Pole
              etykieta="Zysk ze sklepu miesięcznie"
              wartosc={zysk}
              ustaw={(v) => (ruszyl(), setZysk(v))}
              jedn="zł"
            />
          </div>
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            Godzina pracy liczy czas, który sam włożysz w konfigurację, produkty
            i akceptacje. Wpisz 0, jeśli nie chcesz go liczyć. Zysk służy tylko
            do policzenia, ile kosztuje czekanie na start.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={opieka}
              onClick={() => (ruszyl(), setOpieka(!opieka))}
              className={chip(opieka)}
            >
              Dolicz stałą opiekę i aktualizacje
            </button>
            <button
              type="button"
              aria-pressed={brutto}
              onClick={() => (ruszyl(), setBrutto(!brutto))}
              className={chip(brutto)}
            >
              Nie jestem VAT-owcem, pokaż brutto
            </button>
          </div>
        </div>
      </div>

      <div
        className="min-w-0 lg:sticky lg:top-24 lg:self-start"
        aria-live="polite"
      >
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <p className="bez-szeryfu text-lg font-semibold leading-snug text-gray-900 dark:text-white">
            {`Przez 3 lata najmniej wydasz: ${w.najtansza.krotko}, ${okolo(w.najtansza.trzyLata, w.najtansza.sumaOd)}`}
          </p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Koszt startu, Twoich godzin i utrzymania narastająco,{" "}
            {brutto ? "brutto" : "netto"}.
          </p>
          <div className="mt-3">
            <Wykres w={w} />
          </div>

          <div className="mt-3 space-y-2">
            {w.drogi.map((d) => (
              <div
                key={d.id}
                className={`rounded-xl border p-3 ${
                  d.id === "fluxlab"
                    ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30"
                    : "border-gray-200 dark:border-gray-800"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="flex min-w-0 items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${d.kolor}`}
                    />
                    <span>{d.nazwa}</span>
                  </p>
                  <p className="shrink-0 text-sm font-semibold tabular-nums text-gray-900 dark:text-white">
                    {okolo(d.trzyLata, d.sumaOd)}
                    <span className="font-normal text-gray-500"> / 3 lata</span>
                  </p>
                </div>
                <p className="ml-[18px] text-xs text-gray-500 dark:text-gray-400">
                  {d.kto}
                </p>
                <dl className="ml-[18px] mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs sm:grid-cols-4">
                  {(
                    [
                      ["Na start", zakres(d.start, d.od)],
                      [
                        "Miesięcznie",
                        d.mies[1] === 0 ? "0\u00a0zł" : zakres(d.mies),
                      ],
                      ["Twój czas", `${d.godziny[0]}-${d.godziny[1]}\u00a0h`],
                      ["Do startu", tygodni(d.tygodnie)],
                    ] as [string, string][]
                  ).map(([t, v]) => (
                    <div key={t}>
                      <dt className="text-gray-500 dark:text-gray-400">{t}</dt>
                      <dd className="font-medium tabular-nums text-gray-900 dark:text-white">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                {d.poRozmowie && (
                  <p className="ml-[18px] mt-1.5 text-xs text-gray-600 dark:text-gray-400">
                    Import, języki, B2B i duży katalog wyceniamy po rozmowie,
                    według zakresu.
                  </p>
                )}
                {d.czekanie > 0 && d.id !== "fluxlab" && (
                  <p className="ml-[18px] mt-1.5 text-xs text-gray-600 dark:text-gray-400">
                    Dłuższe czekanie na start to{" "}
                    {okolo(d.czekanie - fl.czekanie)} zysku, którego nie
                    zarobisz.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">
            Sklep z integracją w 7 dni, od 9 900 zł netto
          </p>
          <p className="mt-1 text-sm text-white/75">
            {taniejOd.length > 0
              ? `Przez 3 lata wychodzi taniej niż ${taniejOd
                  .map((d) => d.krotko)
                  .join(", ")}. `
              : ""}
            Hosting w cenie, bez prowizji od sprzedaży i bez abonamentu
            platformy. Katalog, płatności, kurier i faktury robimy my, Ty dajesz
            produkty i akceptujesz.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                zglosZdarzenie("klik_po_wyniku");
                doFormularza(
                  [
                    `Wycena sklepu. Produkty: ${PRODUKTY[produkty].nazwa}`,
                    ...FUNKCJE.filter((x) => funkcje.includes(x.id)).map((x) => x.nazwa),
                  ].join(", "),
                );
              }}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Wyceń mój sklep
            </button>
            <Link
              href={`/narzedzia/kalkulator-marzy-sklepu-internetowego?${UTM}`}
              className="inline-block rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium text-white hover:border-white"
            >
              Policz marżę na produkcie
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Widełki to typowe ceny rynkowe z grudnia 2026, nie cennik konkretnej
          firmy. Suma za 3 lata liczy środek widełek. Abonament zależy od planu:
          większy katalog, języki i B2B zwykle wymagają droższego. Bramka
          płatności kosztuje podobnie w każdej drodze, więc jej nie liczymy.
        </p>
      </div>
    </div>
  );
}
