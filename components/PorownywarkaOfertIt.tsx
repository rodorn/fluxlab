"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import FormularzKrotki from "@/components/FormularzKrotki";
import {
  LISTA,
  LICZBA_POZYCJI,
  ocen,
  pytaniaDoWykonawcy,
  sprawdzUstawienia,
  stanPozycji,
  wykryj,
  type Model,
  type Oferta,
  type OcenaOferty,
  type Prawa,
  type PozycjaId,
} from "@/lib/narzedzia-fl/porownywarka-ofert-it";
import {
  ETYKIETA,
  KARTA,
  POLE,
  PoleLiczba,
  PrzyciskiWyniku,
  Zalozenia,
  Zl,
  czytajZAdresu,
  fmtLiczba,
  fmtZl,
  parsujLiczbe,
  zapiszWAdresie,
} from "@/components/narzedzia-fl/wspolne";

type Pola = {
  id: number;
  nazwa: string;
  model: Model;
  cena: string;
  godziny: string;
  mies: string;
  stawka: string;
  tyg: string;
  gw: string;
  zal: string;
  prawa: Prawa;
  ma: Partial<Record<PozycjaId, boolean>>;
  tekst: string;
};

type Ust = { godzinyZmian: string; bufor: string; horyzont: string };

const KOLORY = [
  {
    linia: "stroke-indigo-600 dark:stroke-indigo-400",
    kropka: "bg-indigo-600 dark:bg-indigo-400",
    fill: "fill-indigo-600 dark:fill-indigo-400",
  },
  { linia: "stroke-amber-500", kropka: "bg-amber-500", fill: "fill-amber-500" },
  { linia: "stroke-teal-500", kropka: "bg-teal-500", fill: "fill-teal-500" },
  { linia: "stroke-rose-500", kropka: "bg-rose-500", fill: "fill-rose-500" },
];

const pusta = (id: number): Pola => ({
  id,
  nazwa: "",
  model: "stala",
  cena: "",
  godziny: "",
  mies: "",
  stawka: "",
  tyg: "",
  gw: "",
  zal: "",
  prawa: "brak",
  ma: {},
  tekst: "",
});

const PRZYKLAD: Pola[] = [
  {
    ...pusta(1),
    nazwa: "Agencja A",
    cena: "28000",
    mies: "450",
    stawka: "150",
    tyg: "8",
    gw: "12",
    zal: "30",
    prawa: "pelne",
    ma: {
      zakres: true,
      kod: true,
      utrzymanie: true,
      hosting: true,
      platnosci: true,
      wylaczenia: true,
      odbior: true,
    },
  },
  {
    ...pusta(2),
    nazwa: "Studio B",
    cena: "21500",
    mies: "99",
    tyg: "6",
    zal: "50",
    prawa: "licencja",
    ma: { zakres: true, hosting: true },
  },
  {
    ...pusta(3),
    nazwa: "Freelancer C",
    cena: "24000",
    stawka: "120",
    tyg: "10",
    gw: "24",
    zal: "20",
    prawa: "pelne",
    ma: { zakres: true, kod: true },
  },
];

const UST_DOMYSLNE: Ust = { godzinyZmian: "24", bufor: "2", horyzont: "36" };

const num = (t: string): number | null => {
  if (t.trim() === "") return null;
  const v = parsujLiczbe(t);
  return Number.isFinite(v) ? v : null;
};

const doOferty = (p: Pola): Oferta => ({
  id: p.id,
  nazwa: p.nazwa.trim() || `Oferta ${p.id}`,
  model: p.model,
  cena: num(p.cena),
  godzinyProjektu: num(p.godziny),
  miesiecznie: num(p.mies),
  stawka: num(p.stawka),
  tygodnie: num(p.tyg),
  gwarancja: num(p.gw),
  zaliczka: num(p.zal),
  prawa: p.prawa,
  ma: p.ma,
});

const bladPola = (t: string, max: number, nazwa: string): string | null => {
  if (t.trim() === "") return null;
  const v = parsujLiczbe(t);
  if (!Number.isFinite(v)) return `${nazwa}: wpisz liczbę.`;
  if (v < 0 || v > max) return `${nazwa}: wartość od 0 do ${fmtLiczba(max)}.`;
  return null;
};

function koduj(oferty: Pola[], u: Ust): string {
  const o = oferty.map((p) => [
    p.nazwa,
    p.model,
    p.cena,
    p.godziny,
    p.mies,
    p.stawka,
    p.tyg,
    p.gw,
    p.zal,
    p.prawa,
    Object.keys(p.ma)
      .filter((k) => p.ma[k as PozycjaId])
      .join("."),
  ]);
  return JSON.stringify({ o, u: [u.godzinyZmian, u.bufor, u.horyzont] });
}

function dekoduj(t: string): { oferty: Pola[]; u: Ust } | null {
  try {
    const d = JSON.parse(t);
    if (!Array.isArray(d.o) || d.o.length < 2 || d.o.length > 4) return null;
    const oferty: Pola[] = d.o.map((w: string[], i: number) => {
      const ma: Partial<Record<PozycjaId, boolean>> = {};
      String(w[10] ?? "")
        .split(".")
        .forEach((k) => {
          if (LISTA.some((p) => p.id === k && !p.pochodna))
            ma[k as PozycjaId] = true;
        });
      return {
        ...pusta(i + 1),
        nazwa: String(w[0] ?? "").slice(0, 60),
        model: w[1] === "godziny" ? "godziny" : "stala",
        cena: String(w[2] ?? "").slice(0, 14),
        godziny: String(w[3] ?? "").slice(0, 14),
        mies: String(w[4] ?? "").slice(0, 14),
        stawka: String(w[5] ?? "").slice(0, 14),
        tyg: String(w[6] ?? "").slice(0, 14),
        gw: String(w[7] ?? "").slice(0, 14),
        zal: String(w[8] ?? "").slice(0, 14),
        prawa: w[9] === "pelne" || w[9] === "licencja" ? w[9] : "brak",
        ma,
      };
    });
    const u = d.u ?? [];
    return {
      oferty,
      u: {
        godzinyZmian: String(u[0] ?? UST_DOMYSLNE.godzinyZmian).slice(0, 8),
        bufor: String(u[1] ?? UST_DOMYSLNE.bufor).slice(0, 8),
        horyzont: String(u[2] ?? UST_DOMYSLNE.horyzont).slice(0, 8),
      },
    };
  } catch {
    return null;
  }
}

function WykresCzasu({
  wyniki,
  horyzont,
  onHoryzont,
}: {
  wyniki: OcenaOferty[];
  horyzont: number;
  onHoryzont: (m: number) => void;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [przeciaga, setPrzeciaga] = useState(false);
  const W = 640;
  const H = 280;
  const L = 64;
  const P = 16;
  const G = 18;
  const D = 36;
  const maxM = Math.max(36, Math.min(120, Math.ceil(horyzont / 12) * 12));
  const maxK = Math.max(1, ...wyniki.map((w) => w.kosztPo(maxM)));
  const x = (m: number) => L + (m / maxM) * (W - L - P);
  const y = (k: number) => H - D - (k / maxK) * (H - D - G);
  const m = Math.min(maxM, Math.max(1, horyzont));

  const ustaw = (e: PointerEvent<SVGSVGElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = ((e.clientX - r.left) / r.width) * W;
    const mm = Math.round(((px - L) / (W - L - P)) * maxM);
    onHoryzont(Math.min(120, Math.max(1, mm)));
  };

  const osieX = Array.from({ length: maxM / 12 + 1 }, (_, i) => i * 12).filter(
    (_, i, a) => a.length <= 6 || i % 2 === 0,
  );

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      className="w-full select-none"
      style={{ touchAction: "pan-y" }}
      role="img"
      aria-label={`Wykres kosztu ofert w czasie, horyzont ${m} miesięcy`}
      onPointerDown={(e) => {
        (e.target as Element).setPointerCapture?.(e.pointerId);
        setPrzeciaga(true);
        ustaw(e);
      }}
      onPointerMove={(e) => przeciaga && ustaw(e)}
      onPointerUp={() => setPrzeciaga(false)}
      onPointerCancel={() => setPrzeciaga(false)}
    >
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line
            x1={L}
            x2={W - P}
            y1={y(maxK * f)}
            y2={y(maxK * f)}
            className="stroke-gray-200 dark:stroke-gray-800"
          />
          <text
            x={L - 6}
            y={y(maxK * f) + 4}
            textAnchor="end"
            className="fill-gray-500 text-[10px] dark:fill-gray-400"
          >
            {fmtLiczba(Math.round((maxK * f) / 1000))} tys.
          </text>
        </g>
      ))}
      {osieX.map((mm) => (
        <text
          key={mm}
          x={x(mm)}
          y={H - 16}
          textAnchor="middle"
          className="fill-gray-500 text-[10px] dark:fill-gray-400"
        >
          {mm} mies.
        </text>
      ))}
      {wyniki.map((w, i) => {
        const pts = Array.from(
          { length: maxM + 1 },
          (_, k) => `${x(k).toFixed(1)},${y(w.kosztPo(k)).toFixed(1)}`,
        ).join(" ");
        const kol = KOLORY[i % KOLORY.length];
        return (
          <g key={w.oferta.id}>
            <polyline
              points={pts}
              fill="none"
              strokeWidth={2.5}
              className={kol.linia}
              strokeLinejoin="round"
            />
            <circle cx={x(m)} cy={y(w.kosztPo(m))} r={5} className={kol.fill} />
          </g>
        );
      })}
      <line
        x1={x(m)}
        x2={x(m)}
        y1={G}
        y2={H - D}
        className="stroke-gray-500 dark:stroke-gray-400"
        strokeDasharray="4 3"
      />
      <rect
        x={x(m) - 12}
        y={G - 12}
        width={24}
        height={24}
        rx={6}
        className="fill-gray-900 dark:fill-white"
        style={{ cursor: "ew-resize" }}
      />
      <text
        x={x(m)}
        y={G + 4}
        textAnchor="middle"
        className="pointer-events-none fill-white text-[10px] font-semibold dark:fill-gray-900"
      >
        {m}
      </text>
    </svg>
  );
}

export default function PorownywarkaOfertIt() {
  const [oferty, setOferty] = useState<Pola[]>(PRZYKLAD);
  const [ust, setUst] = useState<Ust>(UST_DOMYSLNE);
  const [przyklad, setPrzyklad] = useState(true);
  const [gotowe, setGotowe] = useState(false);
  const [info, setInfo] = useState<Record<number, string>>({});
  const [skopiowano, setSkopiowano] = useState<number | null>(null);
  const ostatni = useRef<ReturnType<typeof ocen> | null>(null);

  useEffect(() => {
    const d = czytajZAdresu().get("d");
    if (d) {
      const w = dekoduj(d);
      if (w) {
        setOferty(w.oferty);
        setUst(w.u);
        setPrzyklad(false);
      }
    }
    setGotowe(true);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    zapiszWAdresie({ d: przyklad ? null : koduj(oferty, ust) });
  }, [oferty, ust, przyklad, gotowe]);

  const zmien = (id: number, z: Partial<Pola>) => {
    setPrzyklad(false);
    setOferty((o) => o.map((p) => (p.id === id ? { ...p, ...z } : p)));
  };

  const bledyUst = useMemo(
    () =>
      sprawdzUstawienia({
        godzinyZmian: num(ust.godzinyZmian) ?? NaN,
        bufor: num(ust.bufor) ?? NaN,
        horyzont: num(ust.horyzont) ?? NaN,
      }),
    [ust],
  );

  const wynik = useMemo(() => {
    if (bledyUst.length) return null;
    return ocen(oferty.map(doOferty), {
      godzinyZmian: num(ust.godzinyZmian) ?? 0,
      bufor: num(ust.bufor) ?? 0,
      horyzont: num(ust.horyzont) ?? 36,
    });
  }, [oferty, ust, bledyUst]);

  if (wynik) ostatni.current = wynik;
  const pokaz = wynik ?? ostatni.current;
  const horyzont = num(ust.horyzont) ?? 36;
  const kompletne = pokaz ? pokaz.ranking.length : 0;

  const wykryjTekst = (p: Pola) => {
    const w = wykryj(p.tekst);
    const ma = { ...p.ma };
    (Object.keys(w.ma) as PozycjaId[]).forEach((k) => (ma[k] = true));
    const z: Partial<Pola> = { ma };
    const t = (v?: number) =>
      v === undefined ? undefined : String(v).replace(".", ",");
    if (w.cena !== undefined) z.cena = t(w.cena);
    if (w.miesiecznie !== undefined) z.mies = t(w.miesiecznie);
    if (w.stawka !== undefined) z.stawka = t(w.stawka);
    if (w.tygodnie !== undefined) z.tyg = t(w.tygodnie);
    if (w.gwarancja !== undefined) z.gw = t(w.gwarancja);
    if (w.zaliczka !== undefined) z.zal = t(w.zaliczka);
    if (w.prawa) z.prawa = w.prawa;
    const ile = Object.keys(z).length - 1 + Object.keys(w.ma).length;
    zmien(p.id, z);
    setInfo((s) => ({
      ...s,
      [p.id]: p.tekst.trim()
        ? ile
          ? `Wykryto ${ile} elementów. Sprawdź pola i zaznaczenia, bo narzędzie czyta tylko słowa kluczowe.`
          : "Nic nie wykryto. Uzupełnij pola ręcznie."
        : "Wklej najpierw tekst oferty.",
    }));
  };

  const tekstWyniku = () => {
    if (!pokaz) return "";
    const l = [
      `Porównanie ofert IT, horyzont ${horyzont} mies.`,
      ...pokaz.ranking.map(
        (w, i) =>
          `${i + 1}. ${w.oferta.nazwa}: ${fmtZl(w.kosztHoryzont)} netto w ${horyzont} mies. (12 mies.: ${fmtZl(w.koszt12)}, lista kontrolna ${w.punkty}/100)`,
      ),
      ...pokaz.wnioski,
    ];
    return l.join("\n");
  };

  const kopiujPytania = (w: OcenaOferty) => {
    navigator.clipboard
      ?.writeText(pytaniaDoWykonawcy(w))
      .then(() => {
        setSkopiowano(w.oferta.id);
        setTimeout(() => setSkopiowano(null), 2000);
      })
      .catch(() => undefined);
  };

  const dodaj = () => {
    setPrzyklad(false);
    setOferty((o) => {
      if (o.length >= 4) return o;
      const id = Math.max(...o.map((p) => p.id)) + 1;
      return [...o, pusta(id)];
    });
  };
  const usun = (id: number) => {
    setPrzyklad(false);
    setOferty((o) => (o.length <= 2 ? o : o.filter((p) => p.id !== id)));
  };
  const wyczysc = () => {
    setOferty([pusta(1), pusta(2)]);
    setUst(UST_DOMYSLNE);
    setInfo({});
    setPrzyklad(false);
  };

  const przyciskDrugi = "btn-secondary !min-h-11 !px-4 !py-2.5 !rounded-xl";

  return (
    <div className="space-y-6">
      {przyklad && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-100 print:hidden">
          <p>
            To dane przykładowe. Zmień dowolne pole albo zacznij od pustych
            ofert.
          </p>
          <button type="button" className={przyciskDrugi} onClick={wyczysc}>
            Wyczyść przykład
          </button>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {oferty.map((p, i) => {
          const kol = KOLORY[i % KOLORY.length];
          const idp = `of${p.id}`;
          return (
            <section
              key={p.id}
              className={`${KARTA} p-4 sm:p-5`}
              aria-label={`Oferta ${i + 1}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ${kol.kropka}`}
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                    Oferta {i + 1}
                  </h2>
                </div>
                {oferty.length > 2 && (
                  <button
                    type="button"
                    onClick={() => usun(p.id)}
                    className="min-h-11 rounded-lg px-3 text-sm text-gray-600 underline hover:text-red-700 dark:text-gray-300 print:hidden"
                  >
                    Usuń
                  </button>
                )}
              </div>
              <div className="mt-3 space-y-3">
                <div>
                  <label htmlFor={`${idp}-n`} className={ETYKIETA}>
                    Nazwa wykonawcy
                  </label>
                  <input
                    id={`${idp}-n`}
                    className={`${POLE} mt-1.5`}
                    value={p.nazwa}
                    maxLength={60}
                    placeholder={`Oferta ${p.id}`}
                    onChange={(e) => zmien(p.id, { nazwa: e.target.value })}
                  />
                </div>
                <fieldset>
                  <legend className={ETYKIETA}>Model ceny</legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(
                      [
                        ["stala", "Stała cena"],
                        ["godziny", "Godzinowa"],
                      ] as const
                    ).map(([v, t]) => (
                      <label
                        key={v}
                        className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm ${p.model === v ? "border-accent bg-accent/10 font-semibold text-gray-900 dark:text-white" : "border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300"}`}
                      >
                        <input
                          type="radio"
                          name={`${idp}-m`}
                          className="sr-only"
                          checked={p.model === v}
                          onChange={() => zmien(p.id, { model: v })}
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="grid grid-cols-2 gap-3">
                  {p.model === "stala" ? (
                    <PoleLiczba
                      id={`${idp}-c`}
                      etykieta="Cena projektu"
                      jednostka="zł netto"
                      wartosc={p.cena}
                      onZmiana={(v) => zmien(p.id, { cena: v })}
                      blad={bladPola(p.cena, 100_000_000, "Cena")}
                    />
                  ) : (
                    <PoleLiczba
                      id={`${idp}-g`}
                      etykieta="Godziny projektu"
                      jednostka="h"
                      wartosc={p.godziny}
                      onZmiana={(v) => zmien(p.id, { godziny: v })}
                      blad={bladPola(p.godziny, 100_000, "Godziny")}
                    />
                  )}
                  <PoleLiczba
                    id={`${idp}-s`}
                    etykieta="Stawka za prace dodatkowe"
                    jednostka="zł/h"
                    wartosc={p.stawka}
                    onZmiana={(v) => zmien(p.id, { stawka: v })}
                    blad={bladPola(p.stawka, 10_000, "Stawka")}
                  />
                  <PoleLiczba
                    id={`${idp}-mi`}
                    etykieta="Opłata miesięczna"
                    jednostka="zł/mies."
                    wartosc={p.mies}
                    onZmiana={(v) => zmien(p.id, { mies: v })}
                    podpowiedz="Utrzymanie, hosting, licencje"
                    blad={bladPola(p.mies, 1_000_000, "Opłata")}
                  />
                  <PoleLiczba
                    id={`${idp}-t`}
                    etykieta="Termin"
                    jednostka="tyg."
                    wartosc={p.tyg}
                    onZmiana={(v) => zmien(p.id, { tyg: v })}
                    blad={bladPola(p.tyg, 520, "Termin")}
                  />
                  <PoleLiczba
                    id={`${idp}-gw`}
                    etykieta="Gwarancja"
                    jednostka="mies."
                    wartosc={p.gw}
                    onZmiana={(v) => zmien(p.id, { gw: v })}
                    blad={bladPola(p.gw, 120, "Gwarancja")}
                  />
                  <PoleLiczba
                    id={`${idp}-z`}
                    etykieta="Zaliczka"
                    jednostka="%"
                    wartosc={p.zal}
                    onZmiana={(v) => zmien(p.id, { zal: v })}
                    blad={bladPola(p.zal, 100, "Zaliczka")}
                  />
                </div>
                <div>
                  <label htmlFor={`${idp}-p`} className={ETYKIETA}>
                    Prawa autorskie
                  </label>
                  <select
                    id={`${idp}-p`}
                    className={`${POLE} mt-1.5`}
                    value={p.prawa}
                    onChange={(e) =>
                      zmien(p.id, { prawa: e.target.value as Prawa })
                    }
                  >
                    <option value="brak">Nie ma w ofercie</option>
                    <option value="licencja">
                      Tylko licencja na korzystanie
                    </option>
                    <option value="pelne">
                      Przeniesienie praw majątkowych
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`${idp}-x`} className={ETYKIETA}>
                    Wklej tekst oferty (opcjonalnie)
                  </label>
                  <textarea
                    id={`${idp}-x`}
                    rows={3}
                    maxLength={8000}
                    className={`${POLE} mt-1.5`}
                    value={p.tekst}
                    placeholder="Wklej treść oferty, a narzędzie podpowie pola i zaznaczenia."
                    onChange={(e) => zmien(p.id, { tekst: e.target.value })}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      className={przyciskDrugi}
                      onClick={() => wykryjTekst(p)}
                    >
                      Wykryj
                    </button>
                    <p
                      className="text-xs text-gray-600 dark:text-gray-300"
                      role="status"
                    >
                      {info[p.id]}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {oferty.length < 4 && (
        <button
          type="button"
          className={`${przyciskDrugi} print:hidden`}
          onClick={dodaj}
        >
          Dodaj ofertę ({oferty.length}/4)
        </button>
      )}

      <section className={`${KARTA} p-4 sm:p-5`} aria-labelledby="lk">
        <h2
          id="lk"
          className="text-base font-semibold text-gray-900 dark:text-white"
        >
          Lista kontrolna oferty
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Zaznacz, co oferta wyraźnie zawiera. Pozycje oznaczone gwiazdką
          wynikają z pól powyżej. Krytyczne mają największą wagę.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th
                  scope="col"
                  className="py-2 pr-3 font-semibold text-gray-900 dark:text-white"
                >
                  Pozycja
                </th>
                {oferty.map((p, i) => (
                  <th
                    key={p.id}
                    scope="col"
                    className="px-2 py-2 text-center font-semibold text-gray-900 dark:text-white"
                  >
                    {p.nazwa.trim() || `Oferta ${i + 1}`}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LISTA.map((poz) => (
                <tr
                  key={poz.id}
                  className="border-b border-gray-100 dark:border-gray-800/60"
                >
                  <th
                    scope="row"
                    className="py-1 pr-3 font-normal text-gray-800 dark:text-gray-200"
                  >
                    {poz.nazwa}
                    {poz.pochodna && <span aria-hidden="true"> *</span>}
                    {poz.waga === 3 && (
                      <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-red-800 dark:bg-red-950 dark:text-red-200">
                        krytyczne
                      </span>
                    )}
                  </th>
                  {oferty.map((p) => {
                    const st = stanPozycji(doOferty(p), poz.id);
                    return (
                      <td key={p.id} className="px-2 text-center">
                        {poz.pochodna ? (
                          <span
                            className={
                              st === "tak"
                                ? "text-green-700 dark:text-green-400"
                                : st === "czesciowo"
                                  ? "text-amber-700 dark:text-amber-400"
                                  : "text-red-700 dark:text-red-400"
                            }
                          >
                            {st === "tak"
                              ? "jest"
                              : st === "czesciowo"
                                ? "częściowo"
                                : "brak"}
                          </span>
                        ) : (
                          <label className="inline-flex h-11 w-11 cursor-pointer items-center justify-center">
                            <input
                              type="checkbox"
                              className="h-5 w-5 accent-indigo-600"
                              checked={!!p.ma[poz.id]}
                              onChange={(e) =>
                                zmien(p.id, {
                                  ma: { ...p.ma, [poz.id]: e.target.checked },
                                })
                              }
                              aria-label={`${poz.nazwa}: ${p.nazwa.trim() || `oferta ${p.id}`}`}
                            />
                          </label>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Zalozenia tytul="Założenia kosztów ukrytych">
        <div className="grid gap-3 sm:grid-cols-3">
          <PoleLiczba
            id="u-g"
            etykieta="Godziny zmian rocznie"
            jednostka="h/rok"
            wartosc={ust.godzinyZmian}
            onZmiana={(v) => {
              setPrzyklad(false);
              setUst((u) => ({ ...u, godzinyZmian: v }));
            }}
            podpowiedz="Liczone po stawce z oferty"
          />
          <PoleLiczba
            id="u-b"
            etykieta="Bufor na lukę krytyczną"
            jednostka="%"
            wartosc={ust.bufor}
            onZmiana={(v) => {
              setPrzyklad(false);
              setUst((u) => ({ ...u, bufor: v }));
            }}
            podpowiedz="Procent ceny za każdy brak krytyczny"
          />
          <PoleLiczba
            id="u-h"
            etykieta="Horyzont"
            jednostka="mies."
            wartosc={ust.horyzont}
            onZmiana={(v) => {
              setPrzyklad(false);
              setUst((u) => ({ ...u, horyzont: v }));
            }}
            podpowiedz="Od 1 do 120"
          />
        </div>
        {bledyUst.length > 0 && (
          <ul
            className="mt-3 space-y-1 text-sm text-red-700 dark:text-red-300"
            role="alert"
          >
            {bledyUst.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
      </Zalozenia>

      <div aria-live="polite" className="space-y-6">
        {pokaz && kompletne < 2 && (
          <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-600 dark:border-gray-700 dark:text-gray-300">
            Uzupełnij cenę przynajmniej dwóch ofert (dla modelu godzinowego:
            stawkę i godziny), a pojawi się ranking.
          </div>
        )}

        {pokaz && kompletne >= 2 && (
          <>
            <div className="rounded-xl border border-gray-300 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900/60">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Najtaniej po {horyzont} mies.
              </p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                {pokaz.ranking[0].oferta.nazwa}:{" "}
                <Zl wartosc={pokaz.ranking[0].kosztHoryzont} />
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-700 dark:text-gray-200">
                {pokaz.wnioski.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>

            <section className={`${KARTA} p-4 sm:p-5`} aria-labelledby="rk">
              <h2
                id="rk"
                className="text-base font-semibold text-gray-900 dark:text-white"
              >
                Tabela porównawcza
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[40rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white">
                      <th scope="col" className="py-2 pr-3">
                        Miejsce i oferta
                      </th>
                      <th scope="col" className="px-2 py-2 text-right">
                        Cena na starcie
                      </th>
                      <th scope="col" className="px-2 py-2 text-right">
                        Koszt 12 mies.
                      </th>
                      <th scope="col" className="px-2 py-2 text-right">
                        Koszt 36 mies.
                      </th>
                      <th scope="col" className="px-2 py-2 text-right">
                        Lista kontrolna
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pokaz.ranking.map((w, i) => (
                      <tr
                        key={w.oferta.id}
                        className="border-b border-gray-100 dark:border-gray-800/60"
                      >
                        <th
                          scope="row"
                          className="py-2 pr-3 font-semibold text-gray-900 dark:text-white"
                        >
                          {i + 1}. {w.oferta.nazwa}
                        </th>
                        <td className="px-2 text-right tabular-nums">
                          {fmtZl(w.jednorazowo)}
                        </td>
                        <td className="px-2 text-right tabular-nums">
                          {fmtZl(w.koszt12)}
                        </td>
                        <td className="px-2 text-right tabular-nums">
                          {fmtZl(w.koszt36)}
                        </td>
                        <td className="px-2 text-right tabular-nums">
                          {w.punkty}/100
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Koszt zawiera cenę, opłaty miesięczne, godziny zmian po stawce z
                oferty i bufor na braki krytyczne. Kwoty netto.
              </p>
            </section>

            <section className={`${KARTA} p-4 sm:p-5`} aria-labelledby="wk">
              <h2
                id="wk"
                className="text-base font-semibold text-gray-900 dark:text-white"
              >
                Koszt w czasie
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                Przeciągnij uchwyt, żeby zmienić horyzont. Tania oferta z wysoką
                opłatą miesięczną zwykle w pewnym momencie przestaje być tania.
              </p>
              <div className="mt-3">
                <WykresCzasu
                  wyniki={pokaz.ranking}
                  horyzont={horyzont}
                  onHoryzont={(m) => {
                    setPrzyklad(false);
                    setUst((u) => ({ ...u, horyzont: String(m) }));
                  }}
                />
              </div>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 dark:text-gray-200">
                {pokaz.oceny.map((w, i) => (
                  <li key={w.oferta.id} className="flex items-center gap-2">
                    <span
                      className={`h-3 w-3 rounded-full ${KOLORY[i % KOLORY.length].kropka}`}
                      aria-hidden="true"
                    />
                    {w.oferta.nazwa}: {fmtZl(w.kosztPo(horyzont))}
                  </li>
                ))}
              </ul>
              {pokaz.zmianyLidera.length > 0 && (
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                  Zmiany lidera:{" "}
                  {pokaz.zmianyLidera
                    .map((z) => {
                      const a = pokaz.oceny.find((o) => o.oferta.id === z.z)
                        ?.oferta.nazwa;
                      const b = pokaz.oceny.find((o) => o.oferta.id === z.na)
                        ?.oferta.nazwa;
                      return `od miesiąca ${z.miesiac} ${b} wyprzedza ${a}`;
                    })
                    .join("; ")}
                  .
                </p>
              )}
            </section>

            <section aria-labelledby="ll" className="space-y-3">
              <h2
                id="ll"
                className="text-base font-semibold text-gray-900 dark:text-white"
              >
                Ranking, luki i ukryte koszty
              </h2>
              {pokaz.ranking.map((w, i) => (
                <article key={w.oferta.id} className={`${KARTA} p-4 sm:p-5`}>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    {i + 1}. {w.oferta.nazwa}
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-200">
                    {(pokaz.wyjasnienia[w.oferta.id] ?? []).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {w.ukryte.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Ukryte koszty
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-700 dark:text-gray-200">
                        {w.ukryte.map((u) => (
                          <li key={u.tekst}>
                            {u.tekst}
                            {u.kwota !== null ? `: ${fmtZl(u.kwota)}` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {w.ostrzezenia.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-amber-800 dark:text-amber-300">
                      {w.ostrzezenia.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  {w.luki.length > 0 ? (
                    <details className="mt-3 rounded-lg border border-gray-200 dark:border-gray-800">
                      <summary className="flex min-h-11 cursor-pointer items-center px-3 text-sm font-semibold text-gray-900 dark:text-white">
                        Luki: {w.luki.length} z {LICZBA_POZYCJI}
                      </summary>
                      <ul className="space-y-2 border-t border-gray-200 p-3 text-sm dark:border-gray-800">
                        {w.luki.map((l) => (
                          <li key={l.pozycja.id}>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {l.pozycja.nazwa}
                            </span>
                            <span className="block text-gray-600 dark:text-gray-300">
                              {l.pozycja.ryzyko}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="border-t border-gray-200 p-3 dark:border-gray-800 print:hidden">
                        <button
                          type="button"
                          className={przyciskDrugi}
                          onClick={() => kopiujPytania(w)}
                        >
                          {skopiowano === w.oferta.id
                            ? "Skopiowano"
                            : "Kopiuj pytania do wykonawcy"}
                        </button>
                      </div>
                    </details>
                  ) : (
                    <p className="mt-3 text-sm text-green-700 dark:text-green-400">
                      Oferta obejmuje wszystkie pozycje listy.
                    </p>
                  )}
                </article>
              ))}
            </section>

            <PrzyciskiWyniku tekst={tekstWyniku} adres />
            <div className="print:hidden">
              <FormularzKrotki
                formId="porownywarka_ofert"
                zawsze
                bezTelefonu
                naglowek="Dołóż naszą wycenę do porównania"
                opisPlaceholder="Co ma powstać?"
                przycisk="Wyślij, bezpłatna wycena"
                dolacz={() =>
                  przyklad
                    ? ""
                    : `Porównywarka ofert: liczba ofert klienta: ${pokaz.ranking.length}, ceny na starcie ${pokaz.ranking.map((w) => fmtZl(w.jednorazowo)).join(", ")}.`
                }
              />
              <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
                Do wiadomości dołączymy same ceny z porównania, bez nazw
                wykonawców.
              </p>
            </div>
          </>
        )}

        {pokaz && pokaz.oceny.some((w) => !w.kompletna) && (
          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
            {pokaz.oceny
              .filter((w) => !w.kompletna)
              .map((w) => (
                <li key={w.oferta.id}>
                  {w.oferta.nazwa}: pominięta w rankingu. {w.powod}
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
}
