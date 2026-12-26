"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  DOMYSLNE,
  DOMYSLNE_KROKI,
  doParametrow,
  kluczeParametrow,
  ladnaGorna,
  liczba,
  policz,
  sprawdz,
  zParametrow,
  zl,
  type Dane,
  type Skladniki,
} from "@/lib/narzedzia-fl/koszt-obslugi-zamowienia";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import FormularzKrotki from "@/components/FormularzKrotki";

type Pola = Record<string, string>;

const POLE =
  "w-full min-h-[44px] rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 aria-[invalid=true]:border-red-600";
const ETYKIETA = "block text-sm font-medium text-gray-900 dark:text-white";
const PODPOWIEDZ = "mt-1 text-xs text-gray-500 dark:text-gray-400";

const KOLORY: Record<keyof Skladniki, string> = {
  praca: "#0f766e",
  opakowanie: "#ca8a04",
  platnosc: "#1d4ed8",
  prowizja: "#be123c",
  kurier: "#64748b",
  zwroty: "#c2410c",
};
const NAZWY: Record<keyof Skladniki, string> = {
  praca: "Praca przy zamówieniu",
  opakowanie: "Opakowanie",
  platnosc: "Opłata za płatność",
  prowizja: "Prowizja platformy",
  kurier: "Kurier (po dopłacie klienta)",
  zwroty: "Zwroty",
};
const KOLEJNOSC = Object.keys(KOLORY) as (keyof Skladniki)[];

const KROTKIE = [
  "Przyjęcie",
  "Pakowanie",
  "Etykieta",
  "Faktura",
  "Klient",
  "Zwroty",
];

function pola0(): Pola {
  const p: Pola = {
    w: String(DOMYSLNE.wartosc),
    m: String(DOMYSLNE.marzaProc),
    s: String(DOMYSLNE.stawka),
    op: String(DOMYSLNE.opakowanie),
    pr: String(DOMYSLNE.prowizjaProc),
    pl: String(DOMYSLNE.platnoscProc),
    ps: String(DOMYSLNE.platnoscStala),
    k: String(DOMYSLNE.kurier),
    kk: String(DOMYSLNE.kurierKlient),
    zw: String(DOMYSLNE.zwrotyProc),
    zk: String(DOMYSLNE.zwrotKurier),
    n: String(DOMYSLNE.zamowien),
    st: String(DOMYSLNE.stale),
    ab: String(DOMYSLNE.abonament),
  };
  DOMYSLNE_KROKI.forEach((k, i) => {
    p[`t${i}`] = String(k.min);
    p[`z${i}`] = String(k.zostaje);
  });
  return p;
}

function zDanych(d: Dane): { pola: Pola; auto: boolean[] } {
  const p = pola0();
  p.w = String(d.wartosc);
  p.m = String(d.marzaProc);
  p.s = String(d.stawka);
  p.op = String(d.opakowanie);
  p.pr = String(d.prowizjaProc);
  p.pl = String(d.platnoscProc);
  p.ps = String(d.platnoscStala);
  p.k = String(d.kurier);
  p.kk = String(d.kurierKlient);
  p.zw = String(d.zwrotyProc);
  p.zk = String(d.zwrotKurier);
  p.n = String(d.zamowien);
  p.st = String(d.stale);
  p.ab = String(d.abonament);
  d.kroki.forEach((k, i) => {
    p[`t${i}`] = String(k.min);
    p[`z${i}`] = String(k.zostaje);
  });
  return { pola: p, auto: d.kroki.map((k) => k.auto) };
}

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Płynnie dochodzi do nowej wartości; przy prefers-reduced-motion skacze od razu. */
function useAnimowana(cel: number, ms = 550): number {
  const [v, setV] = useState(cel);
  const aktualna = useRef(cel);
  useEffect(() => {
    if (reducedMotion()) {
      aktualna.current = cel;
      setV(cel);
      return;
    }
    const od = aktualna.current;
    const start = performance.now();
    let id = 0;
    const tick = (t: number) => {
      const x = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - x, 3);
      aktualna.current = od + (cel - od) * e;
      setV(aktualna.current);
      if (x < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [cel, ms]);
  return v;
}

function Liczba({
  value,
  miejsca = 2,
  sufiks = " zł",
  className,
}: {
  value: number;
  miejsca?: number;
  sufiks?: string;
  className?: string;
}) {
  const v = useAnimowana(value);
  const znak = v < -0.005 ? "-" : "";
  const txt = Math.abs(v).toLocaleString("pl-PL", {
    minimumFractionDigits: miejsca,
    maximumFractionDigits: miejsca,
  });
  return (
    <span className={className}>
      {znak}
      {txt}
      {sufiks}
    </span>
  );
}

function Pole({
  id,
  etykieta,
  podpowiedz,
  wartosc,
  onChange,
  sufiks,
  blad,
}: {
  id: string;
  etykieta: string;
  podpowiedz?: string;
  wartosc: string;
  onChange: (v: string) => void;
  sufiks?: string;
  blad?: string;
}) {
  return (
    <div>
      <label htmlFor={`kz-${id}`} className={ETYKIETA}>
        {etykieta}
      </label>
      <div className="mt-1 flex items-center gap-2">
        <input
          id={`kz-${id}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={wartosc}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={blad ? true : undefined}
          aria-describedby={
            blad ? `kz-${id}-b` : podpowiedz ? `kz-${id}-p` : undefined
          }
          className={POLE}
        />
        {sufiks && (
          <span className="w-8 shrink-0 text-sm text-gray-500 dark:text-gray-400">
            {sufiks}
          </span>
        )}
      </div>
      {blad ? (
        <p
          id={`kz-${id}-b`}
          className="mt-1 text-xs font-medium text-red-700 dark:text-red-400"
        >
          {blad}
        </p>
      ) : podpowiedz ? (
        <p id={`kz-${id}-p`} className={PODPOWIEDZ}>
          {podpowiedz}
        </p>
      ) : null}
    </div>
  );
}

/** Schemat przepływu zamówienia: węzeł rośnie z czasem kroku, zielony = automat, paczka jedzie szybciej. */
function Przeplyw({
  minuty,
  auto,
  onToggle,
  razem,
}: {
  minuty: number[];
  auto: boolean[];
  onToggle: (i: number) => void;
  razem: number;
}) {
  const dur = Math.min(10, Math.max(2.5, razem * 0.4));
  const xs = minuty.map((_, i) => 30 + i * 60);
  const sciezka = `M${xs[0]} 52 L${xs[xs.length - 1]} 52`;
  return (
    <svg
      viewBox="0 0 360 112"
      className="block h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={sciezka}
        className="stroke-gray-300 dark:stroke-gray-700"
        strokeWidth="3"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      {minuty.map((m, i) => {
        const r = Math.max(11, Math.min(24, 10 + m * 2.4));
        const a = auto[i];
        return (
          <g
            key={i}
            onClick={() => onToggle(i)}
            className="cursor-pointer [&_circle]:transition-all [&_circle]:duration-300 hover:[&_circle]:opacity-80"
          >
            <circle
              cx={xs[i]}
              cy={52}
              r={r}
              fill={a ? "#0f766e" : "#fbbf24"}
              stroke={a ? "#115e59" : "#b45309"}
              strokeWidth="2"
            />
            <text
              x={xs[i]}
              y={56}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={a ? "#ffffff" : "#451a03"}
            >
              {m < 10
                ? m.toLocaleString("pl-PL", { maximumFractionDigits: 1 })
                : Math.round(m)}
            </text>
            <text
              x={xs[i]}
              y={95}
              textAnchor="middle"
              fontSize="10.5"
              className="fill-gray-700 dark:fill-gray-300"
            >
              {KROTKIE[i]}
            </text>
            <text
              x={xs[i]}
              y={108}
              textAnchor="middle"
              fontSize="9"
              className="fill-gray-500 dark:fill-gray-400"
            >
              {a ? "automat" : "ręcznie"}
            </text>
          </g>
        );
      })}
      <g className="motion-reduce:hidden">
        <rect
          x="-6"
          y="-6"
          width="12"
          height="12"
          rx="2"
          fill="#92400e"
          stroke="#fef3c7"
          strokeWidth="1.5"
        >
          <animateMotion
            key={dur.toFixed(1)}
            dur={`${dur}s`}
            repeatCount="indefinite"
            path={sciezka}
          />
        </rect>
      </g>
    </svg>
  );
}

function WykresStruktury({
  bez,
  z,
  maks,
  czyAuto,
}: {
  bez: Skladniki;
  z: Skladniki;
  maks: number;
  czyAuto: boolean;
}) {
  const W = 360;
  const x0 = 76;
  const szer = W - x0 - 8;
  const wiersze = czyAuto
    ? [
        { nazwa: "Dziś", s: bez },
        { nazwa: "Z automatem", s: z },
      ]
    : [{ nazwa: "Dziś", s: bez }];
  const h = 34 + wiersze.length * 38;
  return (
    <svg
      viewBox={`0 0 ${W} ${h}`}
      className="block h-auto w-full"
      role="img"
      aria-label="Struktura kosztu jednego zamówienia: praca, opakowanie, płatność, prowizja, kurier i zwroty"
    >
      {wiersze.map((w, r) => {
        let x = x0;
        const y = 14 + r * 38;
        const suma = KOLEJNOSC.reduce((a, k) => a + w.s[k], 0);
        return (
          <g key={w.nazwa}>
            <text
              x={0}
              y={y + 18}
              fontSize="11"
              fontWeight="600"
              className="fill-gray-800 dark:fill-gray-200"
            >
              {w.nazwa}
            </text>
            {KOLEJNOSC.map((k) => {
              const sz = maks > 0 ? (w.s[k] / maks) * szer : 0;
              const el = (
                <rect
                  key={k}
                  x={x}
                  y={y}
                  width={Math.max(0, sz)}
                  height={26}
                  fill={KOLORY[k]}
                  className="stroke-white transition-all duration-500 motion-reduce:transition-none dark:stroke-gray-900"
                  strokeWidth="1"
                >
                  <title>{`${NAZWY[k]}: ${zl(w.s[k])}`}</title>
                </rect>
              );
              x += sz;
              return el;
            })}
            <text
              x={Math.min(x + 4, W - 40)}
              y={y + 18}
              fontSize="10.5"
              fontWeight="700"
              className="fill-gray-900 dark:fill-white"
              style={{ display: x + 50 > W ? "none" : undefined }}
            >
              {zl(suma)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WykresProgu({
  d,
  w,
  nMax,
  n,
}: {
  d: Dane;
  w: ReturnType<typeof policz>;
  nMax: number;
  n: number;
}) {
  const W = 360;
  const H = 210;
  const L = 46;
  const R = 10;
  const T = 14;
  const B = 34;
  const abon = w.ileAuto > 0 ? d.abonament : 0;
  const f0 = (x: number) => x * w.bez.marzaPo - d.stale;
  const f1 = (x: number) => x * w.z.marzaPo - d.stale - abon;
  const wart = [f0(0), f0(nMax), f1(0), f1(nMax), 0];
  let lo = Math.min(...wart);
  let hi = Math.max(...wart);
  if (hi - lo < 1) {
    hi += 1;
    lo -= 1;
  }
  const px = (x: number) => L + (Math.min(x, nMax) / nMax) * (W - L - R);
  const py = (y: number) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  const kr = (v: number) => {
    const a = Math.abs(v);
    const s =
      a >= 1000
        ? `${(a / 1000).toLocaleString("pl-PL", { maximumFractionDigits: 1 })} tys.`
        : String(Math.round(a));
    return (v < 0 ? "-" : "") + s;
  };
  const nc = Math.min(n, nMax);
  const kropki = (f: (x: number) => number, kolor: string, nazwa: string) => (
    <circle
      cx={px(nc)}
      cy={py(f(nc))}
      r="4.5"
      fill={kolor}
      className="stroke-white dark:stroke-gray-900"
      strokeWidth="2"
      style={{ transition: "cx .15s, cy .15s" }}
    >
      <title>{`${nazwa}: ${zl(f(n), 0)} miesięcznie`}</title>
    </circle>
  );
  const prog = (p: number | null, kolor: string) =>
    p !== null && p <= nMax ? (
      <circle
        cx={px(p)}
        cy={py(0)}
        r="3.5"
        fill="none"
        stroke={kolor}
        strokeWidth="2"
      />
    ) : null;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="block h-auto w-full"
      role="img"
      aria-label="Wynik miesiąca w zależności od liczby zamówień, bez automatyzacji i z automatyzacją"
    >
      {[lo, 0, hi].map((v, i) => (
        <g key={i}>
          <line
            x1={L}
            x2={W - R}
            y1={py(v)}
            y2={py(v)}
            className={
              v === 0
                ? "stroke-gray-500 dark:stroke-gray-400"
                : "stroke-gray-200 dark:stroke-gray-800"
            }
            strokeWidth={v === 0 ? 1.5 : 1}
          />
          <text
            x={L - 5}
            y={py(v) + 3.5}
            textAnchor="end"
            fontSize="10"
            className="fill-gray-600 dark:fill-gray-400"
          >
            {kr(v)}
          </text>
        </g>
      ))}
      {[0, nMax / 2, nMax].map((v, i) => (
        <text
          key={i}
          x={px(v)}
          y={H - 16}
          textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
          fontSize="10"
          className="fill-gray-600 dark:fill-gray-400"
        >
          {Math.round(v)}
        </text>
      ))}
      <text
        x={(L + W - R) / 2}
        y={H - 3}
        textAnchor="middle"
        fontSize="10"
        className="fill-gray-600 dark:fill-gray-400"
      >
        zamówień w miesiącu
      </text>
      <line
        x1={px(0)}
        y1={py(f0(0))}
        x2={px(nMax)}
        y2={py(f0(nMax))}
        stroke="#64748b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {w.ileAuto > 0 && (
        <line
          x1={px(0)}
          y1={py(f1(0))}
          x2={px(nMax)}
          y2={py(f1(nMax))}
          stroke="#0f766e"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {prog(w.progSklepuBez, "#64748b")}
      {w.ileAuto > 0 && prog(w.progSklepuZ, "#0f766e")}
      <line
        x1={px(nc)}
        x2={px(nc)}
        y1={T}
        y2={H - B}
        className="stroke-gray-900 dark:stroke-white"
        strokeWidth="1"
        strokeDasharray="3 3"
        style={{ transition: "x1 .15s, x2 .15s" }}
      />
      {kropki(f0, "#64748b", "Dziś")}
      {w.ileAuto > 0 && kropki(f1, "#0f766e", "Z automatyzacją")}
    </svg>
  );
}

export default function KosztObslugiZamowienia() {
  const [pola, setPola] = useState<Pola>(pola0);
  const [auto, setAuto] = useState<boolean[]>(() =>
    DOMYSLNE_KROKI.map(() => false),
  );
  const [gotowe, setGotowe] = useState(false);
  const [skopiowano, setSkopiowano] = useState(false);
  const uzyto = useRef(false);

  useEffect(() => {
    const q = window.location.search;
    if (q) {
      const p = new URLSearchParams(q);
      if (kluczeParametrow().some((k) => p.has(k))) {
        const s = zDanych(zParametrow(q));
        setPola(s.pola);
        setAuto(s.auto);
      }
    }
    setGotowe(true);
  }, []);

  const { dane, bledy } = useMemo(() => {
    const b: Record<string, string> = {};
    const n: Record<string, number> = {};
    for (const [k, v] of Object.entries(pola)) {
      const x = liczba(v);
      if (x === null)
        b[k] = v.trim() === "" ? "Uzupełnij pole." : "Wpisz liczbę, np. 12,5.";
      else n[k] = x;
    }
    if (Object.keys(b).length) return { dane: null as Dane | null, bledy: b };
    const d: Dane = {
      wartosc: n.w,
      marzaProc: n.m,
      stawka: n.s,
      opakowanie: n.op,
      prowizjaProc: n.pr,
      platnoscProc: n.pl,
      platnoscStala: n.ps,
      kurier: n.k,
      kurierKlient: n.kk,
      zwrotyProc: n.zw,
      zwrotKurier: n.zk,
      zamowien: n.n,
      stale: n.st,
      abonament: n.ab,
      kroki: DOMYSLNE_KROKI.map((k, i) => ({
        ...k,
        min: n[`t${i}`],
        zostaje: Math.min(100, n[`z${i}`]),
        auto: auto[i],
      })),
    };
    return { dane: d, bledy: b };
  }, [pola, auto]);

  const problemy = dane ? sprawdz(dane) : [];
  const wynik = dane && problemy.length === 0 ? policz(dane) : null;

  useEffect(() => {
    if (!gotowe || !dane) return;
    const t = setTimeout(() => {
      const p = new URLSearchParams(window.location.search);
      kluczeParametrow().forEach((k) => p.delete(k));
      new URLSearchParams(doParametrow(dane)).forEach((v, k) => p.set(k, v));
      const s = p.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (s ? `?${s}` : "") + window.location.hash,
      );
    }, 400);
    return () => clearTimeout(t);
  }, [gotowe, dane]);

  function ustaw(k: string, v: string) {
    if (!uzyto.current) {
      uzyto.current = true;
      zglosZdarzenie("koszt_zamowienia_zmiana");
    }
    setPola((p) => ({ ...p, [k]: v }));
  }
  function przelacz(i: number) {
    zglosZdarzenie("koszt_zamowienia_przelacznik");
    setAuto((a) => a.map((x, j) => (j === i ? !x : x)));
  }
  function wszystko(v: boolean) {
    setAuto(DOMYSLNE_KROKI.map(() => v));
  }

  const pokaz = wynik ? (wynik.ileAuto > 0 ? wynik.z : wynik.bez) : null;
  const minutyWykres = DOMYSLNE_KROKI.map((k, i) => {
    if (!dane) return k.min;
    const st = dane.kroki[i];
    const baza = st.id === "zwroty" ? (st.min * dane.zwrotyProc) / 100 : st.min;
    return st.auto ? (baza * st.zostaje) / 100 : baza;
  });

  const nMax = useMemo(() => {
    if (!wynik) return 100;
    const p = [
      wynik.progSklepuBez,
      wynik.progSklepuZ,
      wynik.progAutomatyzacji,
    ].filter((x): x is number => x !== null);
    return ladnaGorna(
      Math.max(
        50,
        (p.length ? Math.max(...p) : 0) * 1.7,
        dane ? dane.zamowien : 0,
      ),
    );
  }, [wynik]);

  const maksKoszt = wynik ? Math.max(wynik.bez.koszt, wynik.z.koszt) : 0;

  const podsumowanie =
    wynik && pokaz
      ? `Jedno zamówienie kosztuje ${zl(pokaz.koszt)}, a po kosztach zostaje z niego ${zl(pokaz.marzaPo)} (${pokaz.marzaProcPo.toLocaleString("pl-PL", { maximumFractionDigits: 1 })}% wartości).` +
        (wynik.ileAuto > 0
          ? ` Automatyzacja ${wynik.ileAuto} z 6 kroków obniża koszt o ${zl(wynik.oszczednoscZamowienie)} na zamówieniu.`
          : "")
      : "";

  async function kopiuj() {
    if (!wynik || !dane || !pokaz) return;
    zglosZdarzenie("koszt_zamowienia_kopiuj");
    const linie = [
      "Koszt obsługi zamówienia (kalkulator Fluxlab)",
      podsumowanie,
      wynik.progSklepuZ !== null || wynik.progSklepuBez !== null
        ? `Próg opłacalności sklepu: ${Math.ceil((wynik.ileAuto > 0 ? wynik.progSklepuZ : wynik.progSklepuBez) ?? 0)} zamówień miesięcznie.`
        : "Przy tych założeniach zamówienie nie zarabia po kosztach obsługi.",
      window.location.href,
    ];
    try {
      await navigator.clipboard.writeText(linie.join("\n"));
      setSkopiowano(true);
      setTimeout(() => setSkopiowano(false), 2500);
    } catch {
      setSkopiowano(false);
    }
  }

  const nBlad = Object.keys(bledy).length;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6 md:p-8 print:border-0 print:p-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Ile kosztuje Cię jedno zamówienie
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
            Wartości na starcie są przykładowe i orientacyjne. Zamień je na
            swoje z faktur i umów, a włączniki przy krokach pokażą, ile da
            automatyzacja.
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button
            type="button"
            onClick={kopiuj}
            disabled={!wynik}
            className="btn-secondary !px-3 !py-2 min-h-[44px] text-sm disabled:opacity-50"
          >
            {skopiowano ? "Skopiowano" : "Kopiuj wynik"}
          </button>
          <button
            type="button"
            onClick={() => {
              zglosZdarzenie("koszt_zamowienia_druk");
              window.print();
            }}
            disabled={!wynik}
            className="btn-secondary !px-3 !py-2 min-h-[44px] text-sm disabled:opacity-50"
          >
            Drukuj / zapisz PDF
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50 p-3 sm:p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Droga jednego zamówienia, liczby to minuty pracy
        </p>
        <div className="mx-auto max-w-[560px]">
          <Przeplyw
            minuty={minutyWykres}
            auto={auto}
            onToggle={przelacz}
            razem={minutyWykres.reduce((a, b) => a + b, 0)}
          />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 print:hidden">
          Kliknij kółko, żeby przełączyć krok na automat. Paczka jedzie tym
          szybciej, im mniej pracy zostaje.
        </p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="space-y-7 print:hidden">
          <fieldset>
            <legend className="text-base font-bold text-gray-900 dark:text-white">
              Zamówienie
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Pole
                id="w"
                etykieta="Średnia wartość zamówienia"
                sufiks="zł"
                wartosc={pola.w}
                onChange={(v) => ustaw("w", v)}
                blad={bledy.w}
                podpowiedz="Netto, bez VAT."
              />
              <Pole
                id="m"
                etykieta="Marża na towarze"
                sufiks="%"
                wartosc={pola.m}
                onChange={(v) => ustaw("m", v)}
                blad={bledy.m}
                podpowiedz="Cena sprzedaży minus zakup, przed kosztami obsługi."
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-base font-bold text-gray-900 dark:text-white">
              Praca i automatyzacja
            </legend>
            <div className="mt-3">
              <Pole
                id="s"
                etykieta="Koszt godziny pracy"
                sufiks="zł/h"
                wartosc={pola.s}
                onChange={(v) => ustaw("s", v)}
                blad={bledy.s}
                podpowiedz="Z narzutami pracodawcy. Orientacyjnie, policz własną stawkę."
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => wszystko(true)}
                className="btn-secondary !px-3 !py-2 min-h-[40px] text-xs"
              >
                Zautomatyzuj wszystko
              </button>
              <button
                type="button"
                onClick={() => wszystko(false)}
                className="btn-secondary !px-3 !py-2 min-h-[40px] text-xs"
              >
                Wyłącz automaty
              </button>
            </div>
            <ul className="mt-3 space-y-3">
              {DOMYSLNE_KROKI.map((k, i) => (
                <li
                  key={k.id}
                  className="rounded-xl border border-gray-200 dark:border-gray-800 p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {k.nazwa}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {k.opis}
                      </p>
                    </div>
                    <label className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 text-xs font-medium text-gray-900 dark:text-white">
                      <input
                        type="checkbox"
                        checked={auto[i]}
                        onChange={() => przelacz(i)}
                        className="h-5 w-5 rounded border-gray-400 accent-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      />
                      Automat
                    </label>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <Pole
                      id={`t${i}`}
                      etykieta={
                        k.id === "zwroty" ? "Minut na zwrot" : "Minut ręcznie"
                      }
                      sufiks="min"
                      wartosc={pola[`t${i}`]}
                      onChange={(v) => ustaw(`t${i}`, v)}
                      blad={bledy[`t${i}`]}
                    />
                    <div className={auto[i] ? "" : "opacity-50"}>
                      <Pole
                        id={`z${i}`}
                        etykieta="Czasu zostaje"
                        sufiks="%"
                        wartosc={pola[`z${i}`]}
                        onChange={(v) => ustaw(`z${i}`, v)}
                        blad={bledy[`z${i}`]}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className={PODPOWIEDZ}>
              „Czasu zostaje” to założenie, ile pracy człowieka pozostaje po
              automatyzacji kroku (kontrola wyjątków). Pakowania nie zastąpi
              skrypt, więc domyślnie zostaje 90%.
            </p>
          </fieldset>

          <fieldset>
            <legend className="text-base font-bold text-gray-900 dark:text-white">
              Koszty na jedno zamówienie
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Pole
                id="op"
                etykieta="Opakowanie"
                sufiks="zł"
                wartosc={pola.op}
                onChange={(v) => ustaw("op", v)}
                blad={bledy.op}
                podpowiedz="Karton, wypełnienie, taśma."
              />
              <Pole
                id="k"
                etykieta="Kurier, koszt dla sklepu"
                sufiks="zł"
                wartosc={pola.k}
                onChange={(v) => ustaw("k", v)}
                blad={bledy.k}
              />
              <Pole
                id="kk"
                etykieta="Dopłata klienta do wysyłki"
                sufiks="zł"
                wartosc={pola.kk}
                onChange={(v) => ustaw("kk", v)}
                blad={bledy.kk}
                podpowiedz="Ile klient zwraca w koszyku."
              />
              <Pole
                id="pl"
                etykieta="Płatność online"
                sufiks="%"
                wartosc={pola.pl}
                onChange={(v) => ustaw("pl", v)}
                blad={bledy.pl}
                podpowiedz="Z umowy z operatorem."
              />
              <Pole
                id="ps"
                etykieta="Płatność, stała opłata"
                sufiks="zł"
                wartosc={pola.ps}
                onChange={(v) => ustaw("ps", v)}
                blad={bledy.ps}
              />
              <Pole
                id="pr"
                etykieta="Prowizja platformy"
                sufiks="%"
                wartosc={pola.pr}
                onChange={(v) => ustaw("pr", v)}
                blad={bledy.pr}
                podpowiedz="Marketplace; 0 dla własnego sklepu."
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-base font-bold text-gray-900 dark:text-white">
              Zwroty
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Pole
                id="zw"
                etykieta="Odsetek zwrotów"
                sufiks="%"
                wartosc={pola.zw}
                onChange={(v) => ustaw("zw", v)}
                blad={bledy.zw}
                podpowiedz="Zakładamy, że towar wraca na półkę."
              />
              <Pole
                id="zk"
                etykieta="Przesyłka zwrotna"
                sufiks="zł"
                wartosc={pola.zk}
                onChange={(v) => ustaw("zk", v)}
                blad={bledy.zk}
                podpowiedz="Tyle, ile płaci sklep."
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-base font-bold text-gray-900 dark:text-white">
              Skala
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Pole
                id="n"
                etykieta="Zamówień w miesiącu"
                wartosc={pola.n}
                onChange={(v) => ustaw("n", v)}
                blad={bledy.n}
              />
              <Pole
                id="st"
                etykieta="Koszty stałe sklepu miesięcznie"
                sufiks="zł"
                wartosc={pola.st}
                onChange={(v) => ustaw("st", v)}
                blad={bledy.st}
                podpowiedz="Wynagrodzenia, lokal, abonamenty, reklama."
              />
              <Pole
                id="ab"
                etykieta="Koszt automatyzacji miesięcznie"
                sufiks="zł"
                wartosc={pola.ab}
                onChange={(v) => ustaw("ab", v)}
                blad={bledy.ab}
                podpowiedz="Narzędzia i utrzymanie. Liczone, gdy włączysz choć jeden krok."
              />
            </div>
          </fieldset>
        </div>

        <div className="min-w-0">
          <div
            aria-live="polite"
            className="min-h-[7rem] rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-4 sm:p-5"
          >
            {!dane ? (
              <p className="text-sm text-red-700 dark:text-red-400">
                Popraw{" "}
                {nBlad === 1 ? "oznaczone pole" : `oznaczone pola (${nBlad})`},
                żeby zobaczyć wynik. Dopuszczamy liczby z przecinkiem lub
                kropką, bez liter.
              </p>
            ) : problemy.length > 0 ? (
              <ul className="space-y-1 text-sm text-red-700 dark:text-red-400">
                {problemy.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : wynik && pokaz ? (
              <>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Koszt obsługi jednego zamówienia
                  {wynik.ileAuto > 0 ? ", po automatyzacji" : ""}
                </p>
                <p className="mt-1 text-4xl font-extrabold tabular-nums text-gray-900 dark:text-white sm:text-5xl">
                  <Liczba value={pokaz.koszt} />
                </p>
                {wynik.ileAuto > 0 && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    bez automatyzacji <s>{zl(wynik.bez.koszt)}</s>, taniej o{" "}
                    <strong className="text-teal-800 dark:text-teal-300">
                      {zl(wynik.oszczednoscZamowienie)}
                    </strong>{" "}
                    na zamówieniu
                  </p>
                )}
                <p className="mt-3 text-sm text-gray-800 dark:text-gray-200">
                  {podsumowanie}
                </p>
              </>
            ) : null}
          </div>

          {wynik && pokaz && (
            <>
              <dl className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-3">
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Marża po kosztach
                  </dt>
                  <dd className="mt-1 text-xl font-bold tabular-nums text-gray-900 dark:text-white">
                    <Liczba value={pokaz.marzaPo} />
                  </dd>
                  <dd className="text-xs text-gray-500 dark:text-gray-400">
                    {pokaz.marzaProcPo.toLocaleString("pl-PL", {
                      maximumFractionDigits: 1,
                    })}
                    % wartości, z {zl(pokaz.marzaTowar)} na towarze
                  </dd>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-3">
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Praca na zamówienie
                  </dt>
                  <dd className="mt-1 text-xl font-bold tabular-nums text-gray-900 dark:text-white">
                    <Liczba
                      value={pokaz.minutyRazem}
                      miejsca={1}
                      sufiks=" min"
                    />
                  </dd>
                  <dd className="text-xs text-gray-500 dark:text-gray-400">
                    {wynik.ileAuto > 0
                      ? `zamiast ${wynik.bez.minutyRazem.toLocaleString("pl-PL", { maximumFractionDigits: 1 })} min`
                      : "ręcznie, wszystkie kroki"}
                  </dd>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-3">
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Oszczędność miesięcznie
                  </dt>
                  <dd className="mt-1 text-xl font-bold tabular-nums text-gray-900 dark:text-white">
                    {wynik.ileAuto > 0 ? (
                      <Liczba value={wynik.oszczednoscMiesiac} miejsca={0} />
                    ) : (
                      "brak"
                    )}
                  </dd>
                  <dd className="text-xs text-gray-500 dark:text-gray-400">
                    {wynik.ileAuto > 0
                      ? `po odjęciu ${zl(dane!.abonament, 0)} za automatyzację, rocznie ${zl(wynik.oszczednoscRok, 0)}`
                      : "włącz automat przy kroku"}
                  </dd>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-3">
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Odzyskany czas
                  </dt>
                  <dd className="mt-1 text-xl font-bold tabular-nums text-gray-900 dark:text-white">
                    <Liczba
                      value={wynik.godzinyMiesiac}
                      miejsca={1}
                      sufiks=" h"
                    />
                  </dd>
                  <dd className="text-xs text-gray-500 dark:text-gray-400">
                    miesięcznie przy {dane!.zamowien.toLocaleString("pl-PL")}{" "}
                    zamówieniach
                  </dd>
                </div>
              </dl>

              <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Próg opłacalności
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-800 dark:text-gray-200">
                  <li>
                    {(() => {
                      const p =
                        wynik.ileAuto > 0
                          ? wynik.progSklepuZ
                          : wynik.progSklepuBez;
                      return p === null
                        ? "Sklep: przy tych założeniach zamówienie po kosztach obsługi nie zarabia, więc koszty stałe nigdy się nie zwrócą. Obniż koszty albo podnieś marżę."
                        : `Sklep pokrywa koszty stałe od ${Math.ceil(p).toLocaleString("pl-PL")} zamówień miesięcznie.` +
                            (wynik.ileAuto > 0 && wynik.progSklepuBez !== null
                              ? ` Bez automatyzacji: ${Math.ceil(wynik.progSklepuBez).toLocaleString("pl-PL")}.`
                              : "");
                    })()}
                  </li>
                  {wynik.ileAuto > 0 && (
                    <li>
                      {wynik.progAutomatyzacji === null
                        ? "Automatyzacja: wybrane kroki nie oszczędzają pieniędzy przy tych założeniach."
                        : `Automatyzacja zwraca swój koszt od ${Math.ceil(wynik.progAutomatyzacji).toLocaleString("pl-PL")} zamówień miesięcznie. Teraz masz ${dane!.zamowien.toLocaleString("pl-PL")}.`}
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Z czego składa się koszt zamówienia
                </h3>
                <div className="mx-auto mt-2 max-w-[560px]">
                  <WykresStruktury
                    bez={wynik.bez.skladniki}
                    z={wynik.z.skladniki}
                    maks={maksKoszt}
                    czyAuto={wynik.ileAuto > 0}
                  />
                </div>
                <ul className="mt-2 grid gap-x-4 gap-y-1 text-xs text-gray-700 dark:text-gray-300 sm:grid-cols-2">
                  {KOLEJNOSC.map((k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block h-3 w-3 shrink-0 rounded-sm"
                        style={{ background: KOLORY[k] }}
                      />
                      <span className="min-w-0 flex-1">{NAZWY[k]}</span>
                      <span className="tabular-nums font-semibold text-gray-900 dark:text-white">
                        {zl(pokaz.skladniki[k])}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Wynik miesiąca zależnie od liczby zamówień
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Linia przecina zero w progu opłacalności.{" "}
                  <span className="print:hidden">
                    Przesuń suwak, żeby zobaczyć inną skalę.
                  </span>
                </p>
                <div className="mx-auto mt-2 max-w-[560px]">
                  <WykresProgu
                    d={dane!}
                    w={wynik}
                    nMax={nMax}
                    n={dane!.zamowien}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-700 dark:text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1 w-5 rounded"
                      style={{ background: "#64748b" }}
                    />{" "}
                    dziś
                  </span>
                  {wynik.ileAuto > 0 && (
                    <span className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1 w-5 rounded"
                        style={{ background: "#0f766e" }}
                      />{" "}
                      z automatyzacją
                    </span>
                  )}
                  <span className="tabular-nums">
                    przy {dane!.zamowien.toLocaleString("pl-PL")} zam.:{" "}
                    {zl(
                      wynik.ileAuto > 0
                        ? wynik.wynikMiesiacZ
                        : wynik.wynikMiesiacBez,
                      0,
                    )}{" "}
                    miesięcznie
                  </span>
                </div>
                <div className="mt-3 print:hidden">
                  <label htmlFor="kz-suwak" className="sr-only">
                    Liczba zamówień w miesiącu
                  </label>
                  <input
                    id="kz-suwak"
                    type="range"
                    min={0}
                    max={nMax}
                    step={Math.max(1, Math.round(nMax / 200))}
                    value={Math.min(dane!.zamowien, nMax)}
                    onChange={(e) => ustaw("n", e.target.value)}
                    className="h-10 w-full cursor-pointer accent-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                </div>
              </div>

              <div className="print:hidden">
                <FormularzKrotki
                  formId="koszt_zamowienia"
                  zawsze
                  bezTelefonu
                  naglowek="Podłączymy faktury albo kuriera, integracja od 299 zł netto"
                  opisPlaceholder="Na czym stoi sklep?"
                  przycisk="Wyślij, odpiszemy z ceną"
                  dolacz={() =>
                    uzyto.current || wynik.ileAuto > 0
                      ? `Kalkulator kosztu zamówienia: ${dane!.zamowien} zamówień miesięcznie. ${podsumowanie}${
                          wynik.ileAuto > 0
                            ? ` Kroki do automatyzacji: ${dane!.kroki
                                .filter((k) => k.auto)
                                .map((k) => k.nazwa)
                                .join(", ")}.`
                            : ""
                        }`
                      : ""
                  }
                />
                <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
                  Do wiadomości dołączymy Twój wynik z kalkulatora.
                </p>
              </div>

              <div className="mt-4 hidden text-xs text-gray-700 print:block">
                <p className="font-bold">Założenia</p>
                <p>
                  Wartość zamówienia {zl(dane!.wartosc)} netto, marża na towarze{" "}
                  {dane!.marzaProc}%, godzina pracy {zl(dane!.stawka)}, zwroty{" "}
                  {dane!.zwrotyProc}%, kurier {zl(dane!.kurier)} (klient dopłaca{" "}
                  {zl(dane!.kurierKlient)}), opakowanie {zl(dane!.opakowanie)},
                  płatność {dane!.platnoscProc}% + {zl(dane!.platnoscStala)},
                  prowizja platformy {dane!.prowizjaProc}%, {dane!.zamowien}{" "}
                  zamówień miesięcznie, koszty stałe {zl(dane!.stale, 0)}.
                  Wartości orientacyjne, fluxlab.pl.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
