"use client";

import { useState } from "react";
import FormularzKrotki from "@/components/FormularzKrotki";
import { wczytajArkusz } from "@/lib/arkusz-ksef";
import { sprawdzFakture, type WynikFaktury } from "@/lib/doplata-arkusz";
import type { OkresDpd } from "@/lib/stawki-dpd";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const zl = (n: number) =>
  `${n
    .toFixed(2)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?=,))/g, "\u00a0")}\u00a0zł`;
const dataPl = (d: string) => d.split("-").reverse().join(".");
const liczbaPl = (n: number) => String(n).replace(".", ",");

async function stawki(): Promise<OkresDpd[]> {
  const r = await fetch("/api/sprawdz-doplate");
  if (!r.ok) throw new Error();
  return r.json();
}

/** Dwanaście przesyłek z ostatniego okresu: jedna ze stawką z poprzedniego
 *  okresu, jedna ze stawką z wyższego progu wagowego. */
function przyklad(okresy: OkresDpd[]) {
  const o = okresy[okresy.length - 1];
  const stary = okresy[okresy.length - 2];
  const paczki = [
    [3, 16.5],
    [25, 30],
    [8, 18],
    [18, 24],
    [12, 19.5],
    [5, 17],
    [22, 28.5],
    [2, 16],
    [15, 21],
    [30, 33],
    [7, 17.5],
    [19, 24.5],
  ];
  return [
    [
      "Numer przesyłki",
      "Data nadania",
      "Waga",
      "Kwota bazowa",
      "Dopłata paliwowa",
    ],
    ...paczki.map(([kg, baza], i) => {
      const prog = kg <= 20 ? 2 : 3;
      const s = i === 1 ? stary[prog] : i === 3 ? o[3] : o[prog];
      return [
        `Przesyłka ${i + 1}`,
        o[0],
        kg,
        baza,
        Math.round(baza * (s as number)) / 100,
      ];
    }),
  ];
}

export default function DoplataArkusz() {
  const [tekst, setTekst] = useState("");
  const [wynik, setWynik] = useState<WynikFaktury | null>(null);
  const [blad, setBlad] = useState("");
  const [trwa, setTrwa] = useState(false);
  const [pokaz, setPokaz] = useState(false);

  async function licz(skad: "plik" | "tekst" | "przyklad", plik?: File) {
    zglosZdarzenie(`kurier_arkusz_${skad}`);
    setBlad("");
    setWynik(null);
    setTrwa(true);
    setPokaz(skad === "przyklad");
    try {
      const okresy = await stawki().catch(() => {
        throw new Error(
          "Nie udało się pobrać stawek. Spróbuj ponownie za chwilę.",
        );
      });
      const wiersze = plik ? await wczytajArkusz(plik) : przyklad(okresy);
      const w = sprawdzFakture(wiersze, okresy);
      setWynik(w);
      if (skad !== "przyklad")
        zglosZdarzenie(
          w.zawyzone.length ? "kurier_arkusz_nadplata" : "kurier_arkusz_ok",
        );
    } catch (e) {
      setBlad(
        e instanceof Error && /^(To|Nie|Przyj)/.test(e.message)
          ? e.message
          : "Nie udało się odczytać pliku. Zapisz go jako .xlsx albo .csv i spróbuj ponownie.",
      );
    } finally {
      setTrwa(false);
    }
  }

  function pobierz() {
    if (!wynik) return;
    zglosZdarzenie("kurier_arkusz_csv");
    const wiersze = [
      "wiersz;przesylka;data_nadania;waga_kg;kwota_bazowa;doplata_z_faktury;stawka_proc;doplata_wg_stawki;roznica",
      ...wynik.zawyzone.map((p) =>
        [
          p.wiersz,
          /[;"\n]/.test(p.nr) ? `"${p.nr.replace(/"/g, '""')}"` : p.nr,
          p.data,
          ...[p.waga, p.baza, p.naliczona, p.stawka, p.powinna, p.roznica].map(
            liczbaPl,
          ),
        ].join(";"),
      ),
    ];
    const url = URL.createObjectURL(
      new Blob([`\ufeff${wiersze.join("\r\n")}\r\n`], { type: "text/csv" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "zawyzone-doplaty-paliwowe.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const link = "font-semibold text-accent underline underline-offset-2";

  return (
    <div className="mt-6 rounded-2xl border border-gray-200/80 bg-white/70 p-6 dark:border-gray-800/80 dark:bg-gray-900/50 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź całą fakturę DPD naraz
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Potrzebne kolumny: data nadania, waga, kwota bazowa i dopłata paliwowa.
        Plik zostaje w Twojej przeglądarce.
      </p>
      <label className="mt-4 flex min-h-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-4 text-center transition-colors focus-within:border-accent hover:border-accent dark:border-gray-600">
        <span className="font-semibold text-accent">
          Wybierz plik z przesyłkami
        </span>
        <span className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          Excel (.xlsx) albo CSV
        </span>
        <input
          type="file"
          accept=".xlsx,.csv"
          className="sr-only"
          onChange={(e) => {
            const p = e.target.files?.[0];
            if (p) licz("plik", p);
            e.target.value = "";
          }}
        />
      </label>
      <label className="mt-4 block text-sm font-medium text-gray-900 dark:text-white">
        Albo wklej wiersze skopiowane z Excela
        <textarea
          rows={3}
          value={tekst}
          spellCheck={false}
          onChange={(e) => setTekst(e.target.value)}
          placeholder="2026-12-20  18  24,00  9,14"
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white"
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        <button
          type="button"
          disabled={trwa || !tekst.trim()}
          onClick={() =>
            licz(
              "tekst",
              new File(
                [
                  tekst
                    .trim()
                    .split(/\r?\n/)
                    .map((l) =>
                      l.includes("\t")
                        ? l.replace(/\t/g, ";")
                        : l.includes(";")
                          ? l
                          : l
                              .trim()
                              .replace(
                                / {2,}/.test(l.trim()) ? / {2,}/g : / /g,
                                ";",
                              ),
                    )
                    .join("\n"),
                ],
                "wklejone.csv",
              ),
            )
          }
          className="btn-primary disabled:opacity-50"
        >
          {trwa ? "Liczymy..." : "Sprawdź wiersze"}
        </button>
        <button
          type="button"
          disabled={trwa}
          onClick={() => licz("przyklad")}
          className={link}
        >
          Pokaż na przykładzie
        </button>
      </div>

      <div aria-live="polite">
        {blad && (
          <p
            role="alert"
            className="mt-4 text-sm text-red-700 dark:text-red-400"
          >
            {blad}
          </p>
        )}
        {wynik && (
          <div className="mt-5 border-t border-gray-200 pt-4 dark:border-gray-700">
            {pokaz && (
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Dane przykładowe, prawdziwe stawki DPD
              </p>
            )}
            <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
              {wynik.zawyzone.length
                ? `Naliczono o ${zl(wynik.nadplata)} za dużo`
                : "Dopłata paliwowa się zgadza"}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Sprawdzone przesyłki: {wynik.pozycje.length}, zawyżone:{" "}
              {wynik.zawyzone.length}.
              {wynik.pominiete.length > 0 &&
                ` Nieodczytane wiersze: ${wynik.pominiete.slice(0, 8).join(", ")}${wynik.pominiete.length > 8 ? ` i ${wynik.pominiete.length - 8} innych` : ""}.`}
            </p>
            {wynik.kolumny.length > 0 && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Liczymy z kolumn:{" "}
                {wynik.kolumny.map((k) => `„${k}”`).join(", ")}.
              </p>
            )}
            {wynik.zawyzone.length > 0 && (
              <>
                <ul className="mt-3 divide-y divide-gray-200 text-sm dark:divide-gray-700">
                  {wynik.zawyzone.slice(0, 8).map((p) => (
                    <li
                      key={p.wiersz}
                      className="flex items-baseline justify-between gap-3 py-2"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-gray-900 dark:text-white">
                          {p.nr || `Wiersz ${p.wiersz}`}
                        </span>
                        <span className="block text-gray-600 dark:text-gray-400">
                          {dataPl(p.data)}, {liczbaPl(p.waga)} kg: jest{" "}
                          {zl(p.naliczona)}, powinno być {zl(p.powinna)}
                        </span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-red-700 dark:text-red-400">
                        +{zl(p.roznica)}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={pobierz}
                  className={`mt-2 text-sm ${link}`}
                >
                  Pobierz listę do Excela
                </button>
              </>
            )}
            <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
              Liczymy według publicznej tabeli DPD. Jeśli masz w umowie własną
              stawkę paliwową, obowiązuje umowa.
            </p>
            <div className="mt-5">
              <FormularzKrotki
                formId="doplata_arkusz"
                zawsze
                bezTelefonu
                naglowek="Sprawdzimy też korekty wagi i usługi naliczone dwa razy, pierwsza faktura 0 zł"
                opisPlaceholder="Ile paczek nadajesz miesięcznie?"
                przycisk="Sprawdźcie moją fakturę"
                dolacz={() =>
                  `${pokaz ? "Wynik na danych przykładowych" : "Wynik sprawdzenia faktury DPD"}: przesyłki ${wynik.pozycje.length}, zawyżone ${wynik.zawyzone.length}, nadpłata ${zl(wynik.nadplata)}.`
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
