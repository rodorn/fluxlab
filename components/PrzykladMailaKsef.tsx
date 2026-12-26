"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

/** Dane przykładowe. Układ maila, nazwy plików i kolumny jak w automacie
 *  (fluxlab-produkty/ksef/ksef-worker/paczka.py). */
const FAKTURY = [
  {
    ksef: "2222222222-20270107-A1B2C3D4E5F6-B8",
    numer: "FV/118/01/2027",
    data: "2027-01-07",
    nip: "2222222222",
    firma: "Hurtownia Przykładowa Sp. z o.o.",
    netto: "1840,00",
    vat: "423,20",
    brutto: "2263,20",
  },
  {
    ksef: "1234563218-20270107-0F1E2D3C4B5A-91",
    numer: "2027/01/0045",
    data: "2027-01-07",
    nip: "1234563218",
    firma: "Kurier Wzorcowy S.A.",
    netto: "312,50",
    vat: "71,88",
    brutto: "384,38",
  },
  {
    ksef: "2222222222-20270108-77AA10C2D3E4-6E",
    numer: "FV/121/01/2027",
    data: "2027-01-08",
    nip: "2222222222",
    firma: "Hurtownia Przykładowa Sp. z o.o.",
    netto: "96,00",
    vat: "22,08",
    brutto: "118,08",
  },
];
const NIP = "1111111111";
const ZIP = `faktury-kosztowe-${NIP}-20270108.zip`;

const zl = (k: string) =>
  `${k.replace(/\B(?=(\d{3})+(?=,))/g, "\u00a0")}\u00a0zł`;

function pobierzCsv() {
  zglosZdarzenie("mail_ksef_csv");
  const wiersze = [
    "rodzaj;numer KSeF;numer faktury;data wystawienia;sprzedawca NIP;sprzedawca;nabywca NIP;nabywca;netto;VAT;brutto;waluta",
    ...FAKTURY.map((f) =>
      [
        "koszt",
        f.ksef,
        f.numer,
        f.data,
        f.nip,
        f.firma,
        NIP,
        "Twoja Firma (przykład)",
        f.netto,
        f.vat,
        f.brutto,
        "PLN",
      ].join(";"),
    ),
  ];
  const url = URL.createObjectURL(
    new Blob([`\ufeff${wiersze.join("\r\n")}\r\n`], { type: "text/csv" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "zestawienie-przyklad.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PrzykladMailaKsef() {
  const [otwarty, setOtwarty] = useState(false);
  return (
    <section
      aria-labelledby="przyklad-maila"
      className="mx-auto mt-10 max-w-2xl text-left"
    >
      <h2 id="przyklad-maila" className="h2-sekcji scroll-mt-24 text-center">
        Taki mail dostajesz rano
      </h2>
      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-gray-700 dark:bg-gray-950 sm:px-6">
          <p className="font-semibold text-gray-900 dark:text-white">
            Faktury kosztowe z KSeF, 3 nowych, 08.01.2027
          </p>
          <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
            Fluxlab do: Ty i, jeśli chcesz, księgowa. Dane przykładowe.
          </p>
        </div>
        <div className="space-y-3 px-4 py-5 text-sm text-gray-800 dark:text-gray-200 sm:px-6">
          <p>Nowe faktury kosztowe z KSeF dla NIP {NIP}: 3.</p>
          <p>
            W załączniku ZIP: pliki XML i PDF faktur oraz zestawienie.csv
            (separator średnik, do otwarcia w Excelu).
          </p>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              Dane do przelewu
            </p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700">
              {[
                ["Odbiorca", FAKTURY[0].firma],
                ["Konto", "00 1111 2222 3333 4444 5555 6666"],
                ["Kwota", zl(FAKTURY[0].brutto)],
                ["Termin", "21.01.2027"],
                ["Numer KSeF", FAKTURY[0].ksef],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-gray-600 dark:text-gray-400">{k}</dt>
                  <dd className="min-w-0 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              i tak samo dla dwóch pozostałych faktur
            </p>
          </div>
          <button
            type="button"
            aria-expanded={otwarty}
            onClick={() => {
              if (!otwarty) zglosZdarzenie("mail_ksef_zip");
              setOtwarty((o) => !o);
            }}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3 text-left dark:bg-accent/10"
          >
            <span className="min-w-0 break-all font-semibold text-gray-900 dark:text-white">
              {ZIP}
            </span>
            <span className="shrink-0 font-semibold text-accent">
              {otwarty ? "Zwiń" : "Zajrzyj"}
            </span>
          </button>
          {otwarty && (
            <div>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {FAKTURY.map((f) => (
                  <li
                    key={f.ksef}
                    className="flex items-baseline justify-between gap-3 py-2.5"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold text-gray-900 dark:text-white">
                        {f.firma}
                      </span>
                      <span className="block text-xs text-gray-600 dark:text-gray-400">
                        {f.numer}, XML i PDF
                      </span>
                      <span className="block break-all text-xs text-gray-600 dark:text-gray-400">
                        {f.ksef}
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
                onClick={pobierzCsv}
                className="mt-2 font-semibold text-accent underline underline-offset-2"
              >
                Pobierz przykładowe zestawienie do Excela
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-gray-600 dark:text-gray-400">
        Nie ma nowych faktur, nie ma maila.
      </p>
    </section>
  );
}
