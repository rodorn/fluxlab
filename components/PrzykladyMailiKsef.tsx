"use client";

import { useState, type ReactNode } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

/** Dane przykładowe. Tematy, układ i teksty maili jak w automatach
 *  (fluxlab-produkty/ksef/ksef-worker: przypomnienia.py, zestawienie.py, kontrola.py). */

const zl = (v: number) =>
  `${v
    .toFixed(2)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?=,))/g, "\u00a0")}\u00a0PLN`;

function Ramka({
  id,
  naglowek,
  temat,
  podpis,
  przed,
  children,
}: {
  id: string;
  naglowek: string;
  temat: string;
  podpis: string;
  przed?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mx-auto mt-10 max-w-2xl text-left">
      <h2 id={id} className="h2-sekcji scroll-mt-24 text-center">
        {naglowek}
      </h2>
      {przed}
      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-950 sm:px-6">
          <p className="font-semibold text-gray-900 dark:text-white">{temat}</p>
          <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
            Fluxlab do: Ty i, jeśli chcesz, księgowa. Dane przykładowe.
          </p>
        </div>
        <div className="space-y-3 px-4 py-5 text-sm text-gray-800 dark:text-gray-200 sm:px-6">
          {children}
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-gray-600 dark:text-gray-400">
        {podpis}
      </p>
    </section>
  );
}

const CZERWONY = "font-semibold text-red-700 dark:text-red-400";
const POLE =
  "mt-1 w-full min-w-0 rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 dark:border-gray-600 dark:bg-gray-900 dark:text-white";

const ETAPY = [
  {
    id: "przed",
    dni: -3,
    przycisk: "3 dni przed",
    etykieta: "termin za 3 dni",
  },
  {
    id: "po1",
    dni: 1,
    przycisk: "1 dzień po",
    etykieta: "1 dzień po terminie",
  },
  { id: "po7", dni: 7, przycisk: "7 dni po", etykieta: "7 dni po terminie" },
  {
    id: "po14",
    dni: 14,
    przycisk: "14 dni po",
    etykieta: "14 dni po terminie",
  },
] as const;

function tekst(etap: string, n: string, kw: string, t: string) {
  if (etap === "przed")
    return [
      `Przypomnienie: termin płatności faktury ${n}`,
      `Uprzejmie przypominam, że w dniu ${t} mija termin płatności faktury ${n} na kwotę ${kw}. Jeśli płatność jest już zlecona, proszę zignorować tę wiadomość.`,
    ];
  if (etap === "po1")
    return [
      `Przypomnienie o płatności faktury ${n}`,
      `Uprzejmie przypominam, że w dniu ${t} minął termin płatności faktury ${n} na kwotę ${kw}. Proszę o jej uregulowanie. Jeśli płatność została już zrealizowana, proszę zignorować tę wiadomość.`,
    ];
  if (etap === "po7")
    return [
      `Faktura ${n} po terminie: prośba o płatność`,
      `Faktura ${n} na kwotę ${kw} jest po terminie płatności od 7 dni (termin: ${t}). Proszę o wpłatę albo o informację, kiedy możemy się jej spodziewać.`,
    ];
  return [
    `Faktura ${n}: nieopłacona od 14 dni`,
    `Faktura ${n} na kwotę ${kw} nadal jest nieopłacona, a termin płatności (${t}) minął 14 dni temu. Proszę o pilną wpłatę albo kontakt w sprawie terminu.`,
  ];
}

export function PrzykladPrzypomnienia() {
  const [etap, setEtap] = useState<(typeof ETAPY)[number]>(ETAPY[2]);
  const [numer, setNumer] = useState("FV/12/01/2027");
  const [kwota, setKwota] = useState("4920,00");
  const [termin, setTermin] = useState("2027-01-15");
  const [skopiowano, setSkopiowano] = useState(false);

  const n = numer.trim() || "FV/12/01/2027";
  const liczba = Number(kwota.replace(/\s/g, "").replace(",", "."));
  const kw = zl(Number.isFinite(liczba) && liczba > 0 ? liczba : 4920);
  const t = /^\d{4}-\d{2}-\d{2}$/.test(termin) ? termin : "2027-01-15";
  const dzien = new Date(`${t}T12:00:00Z`);
  dzien.setUTCDate(dzien.getUTCDate() + etap.dni);
  const data = dzien.toISOString().slice(0, 10).split("-").reverse().join(".");
  const [temat, zdania] = tekst(etap.id, n, kw, t);
  const tresc = `Dzień dobry,\n\n${zdania}\n\nPozdrawiam\nTwoja Firma`;

  async function kopiuj() {
    try {
      await navigator.clipboard.writeText(tresc);
      setSkopiowano(true);
      setTimeout(() => setSkopiowano(false), 2500);
      zglosZdarzenie("mail_przyp_kopia");
    } catch {}
  }

  return (
    <Ramka
      id="przyklad-maila"
      naglowek="Wzór przypomnienia o płatności faktury"
      temat={`Przypomnienia o płatnościach: 1 do wysłania, ${data}`}
      podpis="W usłudze numer, kwotę i termin bierzemy z KSeF, niczego nie wpisujesz. Gdy żadna faktura nie wymaga przypomnienia, nie ma maila."
      przed={
        <div className="mt-6">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Wpisz swoją fakturę i skopiuj gotowy tekst dla klienta:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="col-span-2 block text-sm font-semibold sm:col-span-1">
              Numer faktury
              <input
                className={POLE}
                value={numer}
                maxLength={40}
                autoComplete="off"
                onChange={(e) => setNumer(e.target.value)}
              />
            </label>
            <label className="block min-w-0 text-sm font-semibold">
              Kwota brutto
              <input
                className={POLE}
                value={kwota}
                maxLength={14}
                inputMode="decimal"
                autoComplete="off"
                onChange={(e) => setKwota(e.target.value)}
              />
            </label>
            <label className="block min-w-0 text-sm font-semibold">
              Termin płatności
              <input
                type="date"
                className={POLE}
                value={termin}
                onChange={(e) => setTermin(e.target.value)}
              />
            </label>
          </div>
          <div
            role="group"
            aria-label="Etap przypomnienia"
            className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {ETAPY.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={e.id === etap.id}
                onClick={() => {
                  setEtap(e);
                  zglosZdarzenie(`mail_przyp_${e.id}`);
                }}
                className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold ${
                  e.id === etap.id
                    ? "border-accent bg-accent/10 text-gray-900 dark:text-white"
                    : "border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300"
                }`}
              >
                {e.przycisk}
              </button>
            ))}
          </div>
          <h3 className="mt-8 text-center font-semibold text-gray-900 dark:text-white">
            Taki mail dostajesz od nas, gdy klient nie płaci
          </h3>
        </div>
      }
    >
      <p>
        <b className="break-words">{n}</b> · Studio Wzorcowe
        <br />
        {kw}, termin {t}, <span className={CZERWONY}>{etap.etykieta}</span>
      </p>
      <p className="text-xs text-gray-600 dark:text-gray-400">
        Gotowy tekst dla nabywcy (temat: {temat}):
      </p>
      <div
        aria-live="polite"
        className="whitespace-pre-wrap break-words rounded-lg bg-gray-100 p-3 dark:bg-gray-800"
      >
        {tresc}
      </div>
      <button
        type="button"
        onClick={kopiuj}
        className="font-semibold text-accent underline underline-offset-2"
      >
        {skopiowano ? "Skopiowano" : "Kopiuj tekst"}
      </button>
    </Ramka>
  );
}

const NALEZNOSCI = [
  {
    numer: "FV/96/11/2026",
    data: "2026-11-20",
    firma: "Biuro Projektowe Wzór",
    brutto: 6150,
    termin: "2026-12-04",
    dni: 38,
  },
  {
    numer: "FV/104/12/2026",
    data: "2026-12-10",
    firma: "Sklep Przykładowy",
    brutto: 1230,
    termin: "2026-12-24",
    dni: 18,
  },
  {
    numer: "FV/3/01/2027",
    data: "2027-01-05",
    firma: "Studio Wzorcowe",
    brutto: 2460,
    termin: "2027-01-19",
    dni: 0,
  },
  {
    numer: "FV/5/01/2027",
    data: "2027-01-08",
    firma: "Biuro Projektowe Wzór",
    brutto: 984,
    termin: "2027-01-22",
    dni: 0,
  },
];
const suma = (l: typeof NALEZNOSCI) => zl(l.reduce((s, f) => s + f.brutto, 0));

function pobierzNaleznosci() {
  zglosZdarzenie("mail_nalez_csv");
  const wiersze = [
    "numer;data_wystawienia;nabywca;brutto;waluta;termin_platnosci;stan;dni_po_terminie",
    ...NALEZNOSCI.map((f) =>
      [
        f.numer,
        f.data,
        f.firma,
        f.brutto.toFixed(2).replace(".", ","),
        "PLN",
        f.termin,
        f.dni ? "po_terminie" : "w_terminie",
        f.dni || "",
      ].join(";"),
    ),
  ];
  const url = URL.createObjectURL(
    new Blob([`\ufeff${wiersze.join("\r\n")}\r\n`], { type: "text/csv" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "naleznosci-przyklad.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PrzykladNaleznosci() {
  const po = NALEZNOSCI.filter((f) => f.dni);
  const tydzien = NALEZNOSCI.filter((f) => f.data >= "2027-01-04");
  return (
    <Ramka
      id="przyklad-maila"
      naglowek="Taki mail dostajesz w poniedziałek"
      temat="Należności z KSeF: 2 po terminie, niezapłacone 4, 11.01.2027"
      podpis="Pierwsze zestawienie przychodzi od razu po włączeniu, za ostatnie 90 dni."
    >
      <p>
        <b>Wystawione w ostatnim tygodniu:</b> {tydzien.length}, razem{" "}
        {suma(tydzien)} brutto.
      </p>
      <p>
        <b>Niezapłacone:</b> {NALEZNOSCI.length}, razem {suma(NALEZNOSCI)}{" "}
        brutto.
      </p>
      <p>
        <b>Po terminie:</b> {po.length}, razem {suma(po)} brutto.
      </p>
      <ul className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
        {po.map((f) => (
          <li
            key={f.numer}
            className="flex items-baseline justify-between gap-3 py-2.5"
          >
            <span className="min-w-0">
              <span className="block font-semibold">{f.numer}</span>
              <span className="block text-xs text-gray-600 dark:text-gray-400">
                {f.firma}, termin {f.termin}
              </span>
              <span className={`block ${CZERWONY}`}>
                {f.dni} dni po terminie
              </span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">
              {zl(f.brutto)}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={pobierzNaleznosci}
        className="text-left font-semibold text-accent underline underline-offset-2"
      >
        Pobierz przykładowy załącznik do Excela
      </button>
    </Ramka>
  );
}

const KONTROLA = [
  {
    numer: "FV/118/01/2027",
    firma: "Hurtownia Przykładowa Sp. z o.o., NIP 2222222222",
    brutto: 18450,
    wynik: "NIE PŁAĆ",
    opis: "rachunku nie ma na białej liście tego sprzedawcy",
    zly: true,
  },
  {
    numer: "2027/01/0045",
    firma: "Kurier Wzorcowy S.A., NIP 1234563218",
    brutto: 384.38,
    wynik: "do sprawdzenia",
    opis: "w fakturze nie ma numeru rachunku",
    zly: false,
  },
];

export function PrzykladKontroli() {
  return (
    <Ramka
      id="przyklad-maila"
      naglowek="Taki mail dostajesz przed przelewem"
      temat="Faktura kosztowa: rachunek niezgodny z białą listą (1)"
      podpis="Wszystkie rachunki się zgadzają, nie ma maila."
    >
      <p>
        Przed zapłatą sprawdź te faktury. Rachunek z faktury porównaliśmy z
        Białą Listą podatników VAT na dzień pobrania faktury.
      </p>
      <ul className="divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-700 dark:border-gray-700">
        {KONTROLA.map((f) => (
          <li key={f.numer} className="py-3">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{f.numer}</span>
              <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">
                {zl(f.brutto)}
              </span>
            </span>
            <span className="block text-xs text-gray-600 dark:text-gray-400">
              {f.firma}
            </span>
            <span className="mt-1 block">
              <span
                className={
                  f.zly
                    ? CZERWONY
                    : "font-semibold text-amber-700 dark:text-amber-400"
                }
              >
                {f.wynik}
              </span>
              : {f.opis}
            </span>
          </li>
        ))}
      </ul>
    </Ramka>
  );
}
