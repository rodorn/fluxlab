"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import FormularzKrotki from "@/components/FormularzKrotki";

const UTM = "utm_source=narzedzie&utm_campaign=prog-darmowej-dostawy";
const PROBKI = 400;
const ROZRZUT = 0.55;
const STREFA = 0.3;

export type Dane = {
  koszyk: number;
  marza: number;
  koszt: number;
  oplata: number;
  zamowien: number;
  dobierze: number;
  wiecej: number;
};

function odwrotnaNormalna(p: number): number {
  const a = [
    -39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269,
    -30.6647980661472, 2.50662827745924,
  ];
  const b = [
    -54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197,
    -13.2806815528857,
  ];
  const c = [
    -0.00778489400243029, -0.322396458041136, -2.40075827716184,
    -2.54973253934373, 4.37466414146497, 2.93816398269878,
  ];
  const d = [
    0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742,
  ];
  const q0 = 0.02425;
  if (p < q0) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p > 1 - q0) return -odwrotnaNormalna(1 - p);
  const q = p - 0.5;
  const r = q * q;
  return (
    ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) *
      q) /
    (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  );
}

const Z = Array.from({ length: PROBKI }, (_, i) =>
  Math.exp(
    ROZRZUT * odwrotnaNormalna((i + 0.5) / PROBKI) - (ROZRZUT * ROZRZUT) / 2,
  ),
);

export function prog(d: Dane, T: number) {
  const m = d.marza / 100;
  const p = d.dobierze / 100;
  const k = d.zamowien / PROBKI;
  let utraconeOplaty = 0;
  let zyskDobieranie = 0;
  let darmowych = 0;
  let sumaDarmowych = 0;
  for (const z of Z) {
    const B = z * d.koszyk;
    if (B >= T) {
      utraconeOplaty += d.oplata;
      darmowych += 1;
      sumaDarmowych += B;
    } else if (B >= T * (1 - STREFA)) {
      utraconeOplaty += p * d.oplata;
      zyskDobieranie += p * m * (T - B);
      darmowych += p;
      sumaDarmowych += p * T;
    }
  }
  const sredniDarmowy = darmowych > 0 ? sumaDarmowych / darmowych : T;
  const zyskNowego = m * sredniDarmowy - d.koszt;
  const bilansBez = k * (zyskDobieranie - utraconeOplaty);
  const nowych = d.oplata > 0 ? k * darmowych * (d.wiecej / 100) : 0;
  const potrzeba =
    bilansBez < 0 && zyskNowego > 0 ? -bilansBez / zyskNowego : null;
  return {
    T,
    utracone: k * utraconeOplaty,
    dobieranie: k * zyskDobieranie,
    udzial: darmowych / PROBKI,
    bilansBez,
    nowych,
    zyskNowego,
    potrzeba,
    bilans: bilansBez + nowych * zyskNowego,
  };
}

const ladna = (v: number) =>
  v < 60 ? Math.round(v / 10) * 10 - 1 : Math.round(v / 50) * 50 - 1;

export function policz(d: Dane) {
  const krzywa = Array.from({ length: 121 }, (_, i) =>
    prog(d, d.koszyk * (0.5 + (3.5 * i) / 120)),
  );
  const zero = krzywa.find((k) => k.bilans >= 0);
  const propozycja = Math.max(ladna(d.koszyk * 1.25), 9);
  return {
    krzywa,
    propozycja: prog(d, propozycja),
    odProgu: zero ? (zero === krzywa[0] ? 0 : Math.ceil(zero.T)) : null,
  };
}

const zl = (v: number) =>
  `${v < 0 ? "−" : ""}${Math.round(Math.abs(v))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
const zlPlus = (v: number) => `${v > 0 ? "+" : ""}${zl(v)}`;
const proc = (v: number) => `${Math.round(v * 100)}%`;
const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(v) && v > 0 ? v : 0;
};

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
          inputMode="decimal"
          value={wartosc}
          onChange={(e) => ustaw(e.target.value)}
          className={`${pole} pr-12`}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-xs text-gray-400">
          {jedn}
        </span>
      </span>
    </label>
  );
}

function Wykres({
  krzywa,
  T,
  ustaw,
}: {
  krzywa: ReturnType<typeof prog>[];
  T: number;
  ustaw: (v: number) => void;
}) {
  const W = 360;
  const H = 180;
  const x0 = krzywa[0].T;
  const x1 = krzywa[krzywa.length - 1].T;
  const ys = krzywa.map((k) => k.bilans);
  const lo = Math.min(0, ...ys);
  const hi = Math.max(0, ...ys);
  const zakres = hi - lo || 1;
  const x = (v: number) => 6 + ((v - x0) / (x1 - x0)) * (W - 12);
  const y = (v: number) => 10 + ((hi - v) / zakres) * (H - 34);
  const tx = Math.min(Math.max(T, x0), x1);
  const punkt = krzywa.reduce((a, b) =>
    Math.abs(b.T - tx) < Math.abs(a.T - tx) ? b : a,
  );
  const etykiety = [x0, (x0 + x1) / 2, x1];
  const klik = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const v =
      x0 + ((((e.clientX - r.left) / r.width) * W - 6) / (W - 12)) * (x1 - x0);
    ustaw(Math.round(Math.min(Math.max(v, x0), x1)));
  };
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full cursor-crosshair touch-manipulation"
      role="img"
      aria-label="Zmiana zysku miesięcznie zależnie od progu darmowej dostawy"
      onClick={klik}
    >
      <rect
        x={6}
        y={y(0)}
        width={W - 12}
        height={Math.max(0, y(lo) - y(0))}
        className="fill-rose-50 dark:fill-rose-950/30"
      />
      <line
        x1={6}
        x2={W - 6}
        y1={y(0)}
        y2={y(0)}
        className="stroke-gray-300 dark:stroke-gray-600"
      />
      <polyline
        fill="none"
        strokeWidth={2.5}
        strokeLinejoin="round"
        className="stroke-accent transition-all duration-300"
        points={krzywa.map((k) => `${x(k.T)},${y(k.bilans)}`).join(" ")}
      />
      <line
        x1={x(tx)}
        x2={x(tx)}
        y1={10}
        y2={H - 24}
        strokeDasharray="3 3"
        className="stroke-gray-400"
      />
      <circle
        cx={x(tx)}
        cy={y(punkt.bilans)}
        r={5}
        className={
          punkt.bilans >= 0
            ? "fill-emerald-500 stroke-white"
            : "fill-rose-500 stroke-white"
        }
        strokeWidth={2}
      />
      {etykiety.map((v, i) => (
        <text
          key={i}
          x={x(v)}
          y={H - 8}
          textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
          className="fill-gray-500 text-[10px]"
        >
          {`próg ${Math.round(v)} zł`}
        </text>
      ))}
    </svg>
  );
}

export default function KalkulatorDarmowejDostawy() {
  const [koszyk, setKoszyk] = useState("120");
  const [marza, setMarza] = useState("35");
  const [koszt, setKoszt] = useState("14");
  const [oplata, setOplata] = useState("14,99");
  const [zamowien, setZamowien] = useState("300");
  const [dobierze, setDobierze] = useState("30");
  const [wiecej, setWiecej] = useState("10");
  const [wlasny, setWlasny] = useState<number | null>(null);

  const ruszony = useRef(false);
  const zgloszony = useRef(false);
  const ruszyl = () => {
    if (!ruszony.current) {
      ruszony.current = true;
      zglosZdarzenie("narzedzie_start");
    }
  };

  const d: Dane = useMemo(
    () => ({
      koszyk: num(koszyk),
      marza: num(marza),
      koszt: num(koszt),
      oplata: num(oplata),
      zamowien: num(zamowien),
      dobierze: Math.min(num(dobierze), 100),
      wiecej: num(wiecej),
    }),
    [koszyk, marza, koszt, oplata, zamowien, dobierze, wiecej],
  );
  const gotowe = d.koszyk > 0 && d.marza > 0;
  const w = useMemo(() => (gotowe ? policz(d) : null), [d, gotowe]);
  const r = w ? (wlasny !== null ? prog(d, wlasny) : w.propozycja) : null;
  const stan = !r ? null : r.bilans >= 0 ? "zysk" : "strata";

  useEffect(() => {
    if (!ruszony.current || zgloszony.current || !stan) return;
    const t = setTimeout(() => {
      zgloszony.current = true;
      zglosZdarzenie(`dostawa_${stan}`);
    }, 1500);
    return () => clearTimeout(t);
  }, [stan, d, wlasny]);

  const zmien = (ustaw: (v: string) => void) => (v: string) => {
    ruszyl();
    ustaw(v);
  };

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 space-y-7">
        <div>
          <Pytanie nr={1}>Twoje zamówienia</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Średni koszyk brutto"
              wartosc={koszyk}
              ustaw={zmien(setKoszyk)}
              jedn="zł"
            />
            <Pole
              etykieta="Zamówień miesięcznie"
              wartosc={zamowien}
              ustaw={zmien(setZamowien)}
              jedn="szt."
            />
            <Pole
              etykieta="Marża na produktach"
              wartosc={marza}
              ustaw={zmien(setMarza)}
              jedn="%"
            />
          </div>
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            Marża to część ceny, która zostaje po zakupie towaru, prowizjach i
            podatku. Nie znasz jej? Policz w{" "}
            <Link
              href={`/narzedzia/kalkulator-marzy-sklepu-internetowego?${UTM}`}
              className="text-accent underline underline-offset-2"
            >
              kalkulatorze marży
            </Link>
            .
          </p>
        </div>

        <div>
          <Pytanie nr={2}>Dostawa dziś</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Płacisz kurierowi"
              wartosc={koszt}
              ustaw={zmien(setKoszt)}
              jedn="zł"
            />
            <Pole
              etykieta="Klient płaci za dostawę"
              wartosc={oplata}
              ustaw={zmien(setOplata)}
              jedn="zł"
            />
          </div>
        </div>

        <div>
          <Pytanie nr={3}>Jak zareagują klienci</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Dobierze produkt do progu"
              wartosc={dobierze}
              ustaw={zmien(setDobierze)}
              jedn="%"
            />
            <Pole
              etykieta="Więcej zamówień nad progiem"
              wartosc={wiecej}
              ustaw={zmien(setWiecej)}
              jedn="%"
            />
          </div>
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            Pierwsze pole: jaka część klientów z koszykiem do 30% poniżej progu
            dołoży coś, żeby dostać darmową dostawę. Drugie: o ile więcej osób
            kupi zamiast porzucić koszyk przez koszt dostawy. Wynik pokaże też,
            ile nowych zamówień potrzeba, żeby wyjść na zero.
          </p>
        </div>
      </div>

      <div
        className="min-w-0 lg:sticky lg:top-24 lg:self-start"
        aria-live="polite"
      >
        {w && r ? (
          <div
            className={`rounded-2xl border p-5 ${
              r.bilans >= 0
                ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40"
                : "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40"
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {wlasny === null
                ? "Typowy próg: 25% nad średnim koszykiem"
                : "Twój próg"}
            </p>
            <p className="bez-szeryfu mt-1 text-2xl font-semibold leading-snug text-gray-900 dark:text-white">
              {`Darmowa dostawa od ${zl(r.T)}`}
            </p>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {r.bilans >= 0
                ? `Zysk rośnie o ok. ${zl(r.bilans)} miesięcznie przy Twoich założeniach.`
                : `Zysk spada o ok. ${zl(-r.bilans)} miesięcznie. Przy tych założeniach darmowa dostawa od tej kwoty kosztuje więcej, niż przynosi.`}
              {d.oplata <= 0 &&
                " Dziś dostawa jest darmowa dla wszystkich, więc próg działa tylko przez dobieranie produktów."}
            </p>

            <div className="mt-4 rounded-xl bg-white/70 p-2 dark:bg-gray-900/60">
              <Wykres
                krzywa={w.krzywa}
                T={r.T}
                ustaw={(v) => (ruszyl(), setWlasny(v))}
              />
              <p className="px-1 text-[11px] text-gray-500 dark:text-gray-400">
                Zmiana zysku miesięcznie przy różnych progach. Dotknij wykresu,
                żeby sprawdzić inny próg.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <label className="text-xs text-gray-600 dark:text-gray-400">
                Sprawdź próg
                <input
                  inputMode="numeric"
                  value={wlasny ?? ""}
                  placeholder={String(w.propozycja.T)}
                  onChange={(e) => {
                    ruszyl();
                    const v = parseInt(e.target.value.replace(/\D/g, ""), 10);
                    setWlasny(Number.isFinite(v) ? v : null);
                  }}
                  className="ml-2 w-24 rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm tabular-nums text-gray-900 focus:border-accent focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                />
              </label>
              {wlasny !== null && (
                <button
                  type="button"
                  onClick={() => setWlasny(null)}
                  className="rounded-full border border-accent px-3 py-1 text-xs text-accent"
                >
                  Wróć do {zl(w.propozycja.T)}
                </button>
              )}
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {(
                [
                  ["Opłaty za dostawę, które znikną", zl(-r.utracone)],
                  ["Zysk z dobranych produktów", zlPlus(r.dobieranie)],
                  [
                    "Nowe zamówienia",
                    `${Math.round(r.nowych)} szt., ${zlPlus(r.nowych * r.zyskNowego)}`,
                  ],
                  [
                    "Opłaca się od progu",
                    w.odProgu === null
                      ? `powyżej ${zl(w.krzywa[w.krzywa.length - 1].T)}`
                      : w.odProgu === 0
                        ? "każdego"
                        : zl(w.odProgu),
                  ],
                  ["Darmowa dostawa dla", `${proc(r.udzial)} zamówień`],
                  [
                    "Na zero potrzeba",
                    r.bilansBez >= 0
                      ? "0 nowych, zarabia od razu"
                      : r.potrzeba !== null
                        ? `${Math.ceil(r.potrzeba)} nowych zam./mies.`
                        : "nieosiągalne",
                  ],
                ] as [string, string][]
              ).map(([t, v]) => (
                <div key={t}>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">
                    {t}
                  </dt>
                  <dd className="font-semibold tabular-nums text-gray-900 dark:text-white">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            {r.potrzeba !== null && d.zamowien > 0 && (
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                {`To ${proc(r.potrzeba / d.zamowien)} więcej zamówień niż dziś. Sprawdź w sklepie, ilu klientów rezygnuje na etapie wyboru dostawy: jeśli więcej, próg się opłaci.`}
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 p-5 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-300">
            Wpisz średni koszyk i marżę, żeby zobaczyć próg.
          </div>
        )}

        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">
            Pasek „do darmowej dostawy brakuje 23 zł” w koszyku
          </p>
          <p className="mt-1 text-sm text-white/75">
            Dobieranie do progu działa, gdy klient widzi, ile mu brakuje, i
            dostaje propozycję produktu. Robimy sklepy z takim koszykiem,
            paczkomatami i BLIK, gotowe w 7 dni, od 9 900 zł netto.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/audyt-marz?${UTM}`}
              onClick={() => zglosZdarzenie("klik_po_wyniku")}
              className="inline-block rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium text-white hover:border-white"
            >
              Audyt marż za 49 zł
            </Link>
          </div>
        </div>
        <FormularzKrotki
          formId="prog_dostawy"
          zawsze
          bezTelefonu
          naglowek="Wycenimy Twój sklep, od 9 900 zł netto, 7 dni"
          opisPlaceholder="Co sprzedajesz?"
          przycisk="Wyślij, odpiszemy z ceną"
          dolacz={() =>
            ruszony.current && w
              ? `Kalkulator progu dostawy: koszyk ${zl(d.koszyk)}, ${d.zamowien} zamówień miesięcznie, proponowany próg ${zl(w.propozycja.T)}.`
              : ""
          }
        />
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Koszyki rozkładają się wokół średniej jak w typowym sklepie: dużo
          małych zamówień i coraz mniej dużych. Kwoty brutto. Klient, który
          dobiera produkt, dochodzi dokładnie do progu.
        </p>
      </div>
    </div>
  );
}
