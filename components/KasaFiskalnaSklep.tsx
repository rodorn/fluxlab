"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const UTM = "utm_source=narzedzie&utm_campaign=kasa-fiskalna";
const LIMIT = 20000;

type Kto = "prywatni" | "oba" | "firmy";
type Sposob = "wysylka" | "pobranie" | "odbior" | "cyfrowe";
type Werdykt = "nie" | "do" | "czesc" | "tak";

const WYLACZENIA: [string, string, string][] = [
  [
    "elektronika",
    "Telefony, smartwatche, RTV, głośniki, monitory, nawigacje",
    "elektronika",
  ],
  [
    "komputery",
    "Komputery, laptopy, tablety, konsole, części i peryferia",
    "komputery",
  ],
  ["foto", "Aparaty, obiektywy, kamery, lornetki, rzutniki", "sprzęt foto"],
  [
    "nosniki",
    "Płyty, pendrive'y, karty pamięci, dyski (też z grami i filmami)",
    "nośniki danych",
  ],
  ["perfumy", "Perfumy i wody toaletowe", "perfumy"],
  ["alkohol", "Alkohol powyżej 1,2%", "alkohol"],
  [
    "tyton",
    "Tytoń, e-papierosy, liquidy, wkłady do podgrzewania",
    "tytoń i e-papierosy",
  ],
  [
    "auto",
    "Części i akcesoria samochodowe, silniki, przyczepy",
    "części samochodowe",
  ],
  [
    "zloto",
    "Wyroby ze złota, srebra i platyny",
    "wyroby z metali szlachetnych",
  ],
  ["paliwa", "Paliwa, gaz płynny, węgiel i brykiety", "paliwa i węgiel"],
  [
    "chemia",
    "Płyny z alkoholem powyżej 50% (rozpuszczalniki, odmrażacze)",
    "płyny z alkoholem",
  ],
  [
    "silniki",
    "Silniki elektryczne, prądnice, transformatory",
    "silniki elektryczne",
  ],
];

const SPOSOBY: [Sposob, string, string][] = [
  [
    "wysylka",
    "Wysyłka opłacona online",
    "BLIK, karta, szybki przelew, przelew tradycyjny, raty",
  ],
  ["pobranie", "Wysyłka za pobraniem", "kurier, paczkomat, poczta"],
  ["odbior", "Odbiór osobisty", "w sklepie albo punkcie, każda płatność"],
  ["cyfrowe", "Pliki, kursy i usługi online", "opłacone online"],
];

const MIES = [
  "sty",
  "lut",
  "mar",
  "kwi",
  "maj",
  "cze",
  "lip",
  "sie",
  "wrz",
  "paź",
  "lis",
  "gru",
];
const MIES_D = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];
const MIES_W = [
  "w styczniu",
  "w lutym",
  "w marcu",
  "w kwietniu",
  "w maju",
  "w czerwcu",
  "w lipcu",
  "w sierpniu",
  "we wrześniu",
  "w październiku",
  "w listopadzie",
  "w grudniu",
];

const zl = (v: number) =>
  `${Math.round(v)
    .toLocaleString("pl-PL")
    .replace(/\u00a0/g, " ")} zł`;
const liczba = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;
const dniRoku = (r: number) => (r % 4 === 0 ? 366 : 365);
const dniOd = (r: number, m: number) =>
  Math.round((Date.UTC(r + 1, 0, 1) - Date.UTC(r, m - 1, 1)) / 864e5);

type Wynik = {
  werdykt: Werdykt;
  tytul: string;
  opis: string;
  podstawa: string;
  powodGotowki: boolean;
  limit?: number;
  slupki?: { m: number; suma: number }[];
  dalej?: string;
};

function licz(d: {
  kto: Kto;
  wyl: string[];
  sposoby: Sposob[];
  pobranieOk: boolean;
  rok: number;
  start: "wczesniej" | "teraz";
  miesStart: number;
  zeszly: number;
  miesiecznie: number;
  mialKase: boolean;
}): Wynik {
  if (d.kto === "firmy")
    return {
      werdykt: "nie",
      tytul: "Kasa fiskalna nie jest potrzebna",
      opis: "Kasa rejestruje tylko sprzedaż osobom prywatnym i rolnikom ryczałtowym. Sprzedaż firmom dokumentujesz fakturą z NIP nabywcy. Gdy kupi osoba bez firmy, ta sprzedaż już się liczy.",
      podstawa: "art. 111 ust. 1 ustawy o VAT",
      powodGotowki: false,
    };
  if (d.wyl.length)
    return {
      werdykt: "tak",
      tytul: "Kasa fiskalna od pierwszej sprzedaży osobie prywatnej",
      opis: `${WYLACZENIA.filter(([k]) => d.wyl.includes(k))
        .map(([, , n]) => n)
        .join(", ")
        .replace(/^./, (c) =>
          c.toUpperCase(),
        )}: tych towarów nie zwalnia ani płatność online, ani obrót poniżej 20 000 zł. Kasa obejmuje wtedy całą sprzedaż osobom prywatnym, nie tylko te towary.`,
      podstawa: "§ 4 ust. 1 i § 5 ust. 2 rozporządzenia MF z 17.12.2024",
      powodGotowki: false,
    };

  const niezwolnione = d.sposoby.filter(
    (s) => s === "odbior" || (s === "pobranie" && !d.pobranieOk),
  );
  if (!niezwolnione.length)
    return {
      werdykt: "nie",
      tytul: "Kasa fiskalna nie jest potrzebna",
      opis: "Każde zamówienie wysyłasz albo dostarczasz online i dostajesz za nie zapłatę przez bank, więc mieści się w zwolnieniu bez limitu obrotu. Pilnuj tylko, żeby z zamówienia i wpłaty dało się odczytać, kto zapłacił i za co.",
      podstawa:
        d.sposoby.includes("cyfrowe") && d.sposoby.length === 1
          ? "poz. 42 załącznika do rozporządzenia MF z 17.12.2024"
          : "poz. 41 i 42 załącznika do rozporządzenia MF z 17.12.2024",
      powodGotowki: false,
    };

  const co = niezwolnione
    .map((s) => (s === "odbior" ? "odbiorem osobistym" : "pobraniem"))
    .join(" i ");
  const czesc: Omit<Wynik, "podstawa"> = {
    werdykt: "czesc",
    tytul: `Kasa potrzebna do zamówień z ${co}`,
    opis: `Zamówienia wysłane i opłacone online dalej sprzedajesz bez kasy. Zwolnienie z limitem 20 000 zł już Ci nie przysługuje, więc każde zamówienie z ${co} musi przejść przez kasę.`,
    powodGotowki: true,
  };

  const miesiace = d.start === "teraz" ? 13 - d.miesStart : 12;
  const odM = d.start === "teraz" ? d.miesStart : 1;
  const limit =
    d.start === "teraz"
      ? (LIMIT * dniOd(d.rok, d.miesStart)) / dniRoku(d.rok)
      : LIMIT;
  const slupki = Array.from({ length: 12 }, (_, i) => ({
    m: i + 1,
    suma: i + 1 < odM ? 0 : d.miesiecznie * (i + 2 - odM),
  }));
  const rokSuma = d.miesiecznie * miesiace;
  const koniec =
    "Zwolnienia z rozporządzenia obowiązują do 31 grudnia 2027 r. Na 2028 r. Minister Finansów wyda nowe.";
  const dalej =
    d.rok >= 2027
      ? koniec
      : rokSuma > limit
        ? `W ${d.rok + 1} r. zwolnienie z limitu już nie przysługuje, bo sprzedaż osobom prywatnym w ${d.rok} r. przekroczy ${zl(limit)}.`
        : `W ${d.rok + 1} r. zwolnienie z limitem zostaje, jeśli sprzedaż z ${d.rok} r. nie przekroczy ${zl(limit)} (prognoza: ${zl(rokSuma)}).`;

  if (d.start === "wczesniej" && (d.mialKase || d.zeszly > LIMIT))
    return {
      ...czesc,
      opis: d.mialKase
        ? `Kto raz stracił zwolnienie albo prowadził kasę, nie wraca do zwolnienia z limitem 20 000 zł. Każde zamówienie z ${co} przechodzi przez kasę, wysyłki opłacone online nie.`
        : `Sprzedaż osobom prywatnym w ${d.rok - 1} r. (${zl(d.zeszly)}) przekroczyła 20 000 zł, więc zwolnienie z limitu nie przysługuje od 1 stycznia ${d.rok} r. Każde zamówienie z ${co} przechodzi przez kasę, wysyłki opłacone online nie.`,
      podstawa:
        "§ 3 ust. 1 pkt 1 i ust. 2 pkt 1 oraz poz. 41 załącznika do rozporządzenia MF z 17.12.2024",
      dalej: d.rok >= 2027 ? koniec : undefined,
    };

  if (d.start === "teraz" && rokSuma > limit)
    return {
      ...czesc,
      opis: `Przewidywana sprzedaż osobom prywatnym (${zl(rokSuma)} od ${MIES_D[d.miesStart - 1]}) przekracza limit liczony proporcjonalnie do dni działalności: ${zl(limit)}. Przy takiej prognozie zwolnienie nie przysługuje od początku, więc kasa jest potrzebna przy pierwszym zamówieniu z ${co}.`,
      podstawa:
        "§ 3 ust. 1 pkt 2 i poz. 41 załącznika do rozporządzenia MF z 17.12.2024",
      limit,
      slupki,
      dalej,
    };

  const przekr = slupki.find((s) => s.suma > limit);
  if (d.start === "wczesniej" && przekr) {
    const m = przekr.m + 3;
    const od =
      m <= 12 ? `1 ${MIES_D[m - 1]} ${d.rok}` : `1 stycznia ${d.rok + 1}`;
    return {
      werdykt: "do",
      tytul: `Bez kasy do końca ${MIES_D[Math.min(m, 13) - 2]}, kasa od ${od} r.`,
      opis: `Przy ${zl(d.miesiecznie)} miesięcznie sprzedaż osobom prywatnym przekroczy 20 000 zł ${MIES_W[przekr.m - 1]}. Zwolnienie wygasa po dwóch kolejnych miesiącach, więc od ${od} r. zamówienia z ${co} przechodzą przez kasę. Do limitu liczy się cała sprzedaż osobom prywatnym, także opłacona online, bez VAT.`,
      podstawa:
        "§ 3 ust. 1 pkt 1 i § 5 ust. 1 pkt 1 rozporządzenia MF z 17.12.2024",
      powodGotowki: true,
      limit,
      slupki,
      dalej,
    };
  }

  return {
    werdykt: "nie",
    tytul: `Kasa fiskalna nie jest potrzebna w ${d.rok} r.`,
    opis: `Sprzedaż osobom prywatnym (${zl(rokSuma)}${d.start === "teraz" ? ` od ${MIES_D[d.miesStart - 1]}` : " w roku"}) zmieści się w limicie ${zl(limit)}${d.start === "teraz" ? ", liczonym proporcjonalnie do dni działalności" : ""}. Gdy go przekroczysz, kasa będzie potrzebna od pierwszego dnia trzeciego miesiąca po przekroczeniu, ale tylko do zamówień z ${co}.`,
    podstawa:
      d.start === "teraz"
        ? "§ 3 ust. 1 pkt 2 i § 5 ust. 1 pkt 2 rozporządzenia MF z 17.12.2024"
        : "§ 3 ust. 1 pkt 1 i § 5 ust. 1 pkt 1 rozporządzenia MF z 17.12.2024",
    powodGotowki: true,
    limit,
    slupki,
    dalej,
  };
}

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

export default function KasaFiskalnaSklep() {
  const [kto, setKto] = useState<Kto>("prywatni");
  const [wyl, setWyl] = useState<string[]>([]);
  const [sposoby, setSposoby] = useState<Sposob[]>(["wysylka", "pobranie"]);
  const [pobranieOk, setPobranieOk] = useState(false);
  const [rok, setRok] = useState(2026);
  const [start, setStart] = useState<"wczesniej" | "teraz">("wczesniej");
  const [miesStart, setMiesStart] = useState(1);
  const [zeszly, setZeszly] = useState("12000");
  const [miesiecznie, setMiesiecznie] = useState("2500");
  const [mialKase, setMialKase] = useState(false);
  const ruszony = useRef(false);
  const zgloszone = useRef(new Set<Werdykt>());

  useEffect(() => {
    const d = new Date();
    if (d.getFullYear() === 2027) setRok(2027);
    if (d.getFullYear() >= 2026) setMiesStart(Math.min(d.getMonth() + 2, 12));
  }, []);

  const ruszyl = () => {
    if (!ruszony.current) {
      ruszony.current = true;
      zglosZdarzenie("narzedzie_start");
    }
  };

  const w = useMemo(
    () =>
      licz({
        kto,
        wyl,
        sposoby,
        pobranieOk,
        rok,
        start,
        miesStart,
        zeszly: liczba(zeszly),
        miesiecznie: liczba(miesiecznie),
        mialKase,
      }),
    [
      kto,
      wyl,
      sposoby,
      pobranieOk,
      rok,
      start,
      miesStart,
      zeszly,
      miesiecznie,
      mialKase,
    ],
  );

  useEffect(() => {
    if (!ruszony.current || zgloszone.current.has(w.werdykt)) return;
    const t = setTimeout(() => {
      zgloszone.current.add(w.werdykt);
      zglosZdarzenie(`kasa_${w.werdykt}`);
    }, 1500);
    return () => clearTimeout(t);
  }, [w.werdykt]);

  const przelacz = <T,>(lista: T[], v: T) =>
    lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v];

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none tabular-nums";
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      on
        ? "border-accent bg-accent/10 text-accent"
        : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
    }`;
  const kafel = (on: boolean) =>
    `flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${
      on
        ? "border-accent bg-accent/5 dark:bg-accent/10"
        : "border-gray-200 hover:border-accent/60 dark:border-gray-800"
    }`;
  const znacznik = (on: boolean, okragly = false) => (
    <span
      aria-hidden
      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border text-[10px] ${
        okragly ? "rounded-full" : "rounded"
      } ${on ? "border-accent bg-accent text-white" : "border-gray-300 dark:border-gray-600"}`}
    >
      {on ? "✓" : ""}
    </span>
  );

  const prywatni = kto !== "firmy";
  const bezWyl = prywatni && wyl.length === 0;
  const potrzebnyLimit =
    bezWyl &&
    sposoby.some((s) => s === "odbior" || (s === "pobranie" && !pobranieOk));

  const kolor = {
    nie: "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40",
    do: "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40",
    czesc:
      "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40",
    tak: "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40",
  }[w.werdykt];
  const znak = { nie: "✓", do: "!", czesc: "!", tak: "×" }[w.werdykt];
  const kolorZnaku = {
    nie: "bg-emerald-600",
    do: "bg-amber-500",
    czesc: "bg-amber-500",
    tak: "bg-rose-600",
  }[w.werdykt];
  const maks = w.slupki
    ? Math.max(w.limit ?? LIMIT, ...w.slupki.map((s) => s.suma)) * 1.08
    : 1;

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
      <div className="min-w-0 space-y-7">
        <div>
          <Pytanie nr={1}>Komu sprzedajesz?</Pytanie>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(
              [
                ["prywatni", "Osobom prywatnym"],
                ["oba", "Osobom prywatnym i firmom"],
                ["firmy", "Tylko firmom, na fakturę z NIP"],
              ] as [Kto, string][]
            ).map(([v, n]) => (
              <button
                key={v}
                type="button"
                aria-pressed={kto === v}
                onClick={() => (ruszyl(), setKto(v))}
                className={chip(kto === v)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {prywatni && (
          <div>
            <Pytanie nr={2}>Czy sprzedajesz coś z tej listy?</Pytanie>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Tych towarów nie zwalnia ani płatność online, ani mały obrót. Etui
              i folie ochronne to nie elektronika.
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {WYLACZENIA.map(([k, n]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={wyl.includes(k)}
                  onClick={() => (ruszyl(), setWyl(przelacz(wyl, k)))}
                  className={`${kafel(wyl.includes(k))} py-2 text-xs`}
                >
                  {znacznik(wyl.includes(k))}
                  <span className="text-gray-800 dark:text-gray-200">{n}</span>
                </button>
              ))}
            </div>
            {wyl.length === 0 && (
              <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Nic z listy: przechodzimy do płatności.
              </p>
            )}
          </div>
        )}

        {bezWyl && (
          <div>
            <Pytanie nr={3}>Jak klienci płacą i odbierają zamówienia?</Pytanie>
            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {SPOSOBY.map(([k, n, o]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={sposoby.includes(k)}
                  onClick={() => {
                    ruszyl();
                    const nowe = przelacz(sposoby, k);
                    if (nowe.length) setSposoby(nowe);
                  }}
                  className={kafel(sposoby.includes(k))}
                >
                  {znacznik(sposoby.includes(k))}
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">
                      {n}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      {o}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            {sposoby.includes("pobranie") && (
              <label className="mt-3 flex items-start gap-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-900 dark:text-gray-300">
                <input
                  type="checkbox"
                  checked={pobranieOk}
                  onChange={(e) => (ruszyl(), setPobranieOk(e.target.checked))}
                  className="mt-0.5"
                />
                <span>
                  Moja księgowa albo interpretacja podatkowa uznaje pobranie za
                  zapłatę przez pocztę. Domyślnie liczymy je ostrożnie, jak
                  gotówkę: kupujący płaci kurierowi, a interpretacje skarbówki
                  są tu niejednolite.
                </span>
              </label>
            )}
          </div>
        )}

        {potrzebnyLimit && (
          <div>
            <Pytanie nr={4}>Ile sprzedajesz osobom prywatnym?</Pytanie>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Kwoty bez VAT. Do limitu 20 000 zł liczy się cała sprzedaż osobom
              prywatnym, także opłacona online.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs text-gray-600 dark:text-gray-400">
                Rok:
              </span>
              {[2026, 2027].map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={rok === r}
                  onClick={() => (ruszyl(), setRok(r))}
                  className={chip(rok === r)}
                >
                  {r}
                </button>
              ))}
              <span className="mx-1 h-4 w-px bg-gray-200 dark:bg-gray-800" />
              <button
                type="button"
                aria-pressed={start === "wczesniej"}
                onClick={() => (ruszyl(), setStart("wczesniej"))}
                className={chip(start === "wczesniej")}
              >
                Sprzedaję przed {rok}
              </button>
              <button
                type="button"
                aria-pressed={start === "teraz"}
                onClick={() => (ruszyl(), setStart("teraz"))}
                className={chip(start === "teraz")}
              >
                Zaczynam w {rok}
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {start === "wczesniej" ? (
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Sprzedaż w {rok - 1} r.
                  <input
                    value={zeszly}
                    onChange={(e) => (ruszyl(), setZeszly(e.target.value))}
                    inputMode="numeric"
                    className={pole}
                  />
                </label>
              ) : (
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Pierwsza sprzedaż od
                  <select
                    value={miesStart}
                    onChange={(e) => (
                      ruszyl(),
                      setMiesStart(Number(e.target.value))
                    )}
                    className={pole}
                  >
                    {MIES_D.map((m, i) => (
                      <option key={m} value={i + 1}>
                        1 {m} {rok}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
                Miesięcznie w {rok} r.
                <input
                  value={miesiecznie}
                  onChange={(e) => (ruszyl(), setMiesiecznie(e.target.value))}
                  inputMode="numeric"
                  className={pole}
                />
              </label>
            </div>
            {start === "wczesniej" && (
              <label className="mt-3 flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  checked={mialKase}
                  onChange={(e) => (ruszyl(), setMialKase(e.target.checked))}
                  className="mt-0.5"
                />
                Mam już kasę albo w {rok - 1} r. straciłem zwolnienie
              </label>
            )}
          </div>
        )}
      </div>

      <div
        className="min-w-0 lg:sticky lg:top-24 lg:self-start"
        aria-live="polite"
      >
        <div className={`rounded-2xl border p-5 ${kolor}`}>
          <div className="flex items-start gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${kolorZnaku}`}
            >
              {znak}
            </span>
            <div className="min-w-0">
              <p className="bez-szeryfu text-lg font-semibold leading-snug text-gray-900 dark:text-white">
                {w.tytul}
              </p>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                {w.opis}
              </p>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Podstawa: {w.podstawa}
              </p>
            </div>
          </div>

          {w.slupki && w.limit && (
            <div className="mt-5">
              <div className="flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>Sprzedaż narastająco w {rok} r.</span>
                <span>limit {zl(w.limit)}</span>
              </div>
              <div className="relative mt-2 flex h-32 items-end gap-1">
                <div
                  className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-rose-400"
                  style={{ bottom: `${(w.limit / maks) * 100}%` }}
                />
                {w.slupki.map((s) => (
                  <div
                    key={s.m}
                    className="flex h-full min-w-0 flex-1 flex-col justify-end"
                  >
                    <div
                      className={`w-full rounded-t transition-all duration-500 ${
                        s.suma > (w.limit ?? LIMIT)
                          ? "bg-rose-500"
                          : s.suma
                            ? "bg-emerald-500"
                            : "bg-gray-200 dark:bg-gray-800"
                      }`}
                      style={{
                        height: `${Math.max((s.suma / maks) * 100, 2)}%`,
                      }}
                      title={`${MIES[s.m - 1]}: ${zl(s.suma)}`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-1 flex gap-1">
                {MIES.map((m) => (
                  <span
                    key={m}
                    className="min-w-0 flex-1 text-center text-[10px] text-gray-500 dark:text-gray-400"
                  >
                    {m}
                  </span>
                ))}
              </div>
              {w.dalej && (
                <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                  {w.dalej}
                </p>
              )}
            </div>
          )}
        </div>

        {w.powodGotowki && (
          <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Bez kasy, bez względu na obrót: same wysyłki opłacone online
            </p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
              Zamień pobranie na BLIK i szybki przelew, a odbiór osobisty na
              paczkomat. Wtedy każde zamówienie mieści się w zwolnieniu dla
              sprzedaży wysyłkowej, a kasa i jej serwis nie są potrzebne.
            </p>
            <Link
              href={`/naprawa-strony?${UTM}`}
              onClick={() => zglosZdarzenie("klik_po_wyniku")}
              className="btn-primary mt-3 inline-block px-5 py-2.5 text-sm"
            >
              Przestawimy płatności w sklepie, od 250 zł
            </Link>
          </div>
        )}

        {w.werdykt === "tak" && (
          <div className="mt-4 rounded-2xl border border-gray-200 p-4 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-300">
            <p className="font-semibold text-gray-900 dark:text-white">
              Jak kupić kasę i odzyskać do 700 zł
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Kasa musi być online. Przed jej uruchomieniem zgłoś do urzędu
                skarbowego liczbę kas i miejsce ich używania.
              </li>
              <li>
                Za pierwszą kasę odliczysz 90% ceny netto, najwyżej 700 zł (art.
                111 ust. 4 ustawy o VAT).
              </li>
              <li>
                Sklep powinien wysyłać paragon razem z paczką albo e-paragon za
                zgodą klienta.
              </li>
            </ul>
          </div>
        )}

        {(w.werdykt === "nie" || w.werdykt === "do") && kto !== "firmy" && (
          <div className="mt-4 rounded-2xl border border-gray-200 p-4 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-300">
            <p className="font-semibold text-gray-900 dark:text-white">
              Warunki, których skarbówka szuka przy kontroli
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Zapłata w całości przez bank, pocztę albo SKOK na Twój rachunek.
                Bramki płatności, BLIK i raty się liczą.
              </li>
              <li>
                Z ewidencji i potwierdzenia wpłaty widać, za co i kto zapłacił,
                z adresem. Wystarczy numer zamówienia w tytule i eksport
                zamówień ze sklepu.
              </li>
              <li>
                Bez kasy nie wystawiasz paragonu, ale fakturę na żądanie klienta
                tak.
              </li>
            </ul>
          </div>
        )}

        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">Sklep, w którym każdy płaci online</p>
          <p className="mt-1 text-sm text-white/75">
            BLIK, szybkie przelewy, paczkomaty i zapis danych kupującego,
            którego wymaga zwolnienie z kasy. Gotowy sklep w 7 dni, od 9 900 zł
            netto.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/strony-www?${UTM}`}
              onClick={() => zglosZdarzenie("klik_po_wyniku")}
              className="btn-primary inline-block px-5 py-2.5 text-sm"
            >
              Zobacz, jak wyglądałby Twój sklep
            </Link>
            <Link
              href={`/narzedzia/generator-regulaminu-sklepu?${UTM}`}
              className="inline-block rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium text-white hover:border-white"
            >
              Regulamin sklepu za darmo
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Według rozporządzenia Ministra Finansów z 17 grudnia 2024 r. (Dz.U.
          poz. 1902), zwolnienia do 31 grudnia 2027 r. To nie porada podatkowa:
          przy nietypowej sprzedaży zapytaj księgową albo wystąp o
          interpretację.
        </p>
      </div>
    </div>
  );
}
