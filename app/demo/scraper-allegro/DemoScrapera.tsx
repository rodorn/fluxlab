"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const PROBKA = [
  "5901234123457",
  "5900672300217",
  "5906425121342",
  "5903760401012",
  "5902837112233",
  "5907512980014",
  "5900017304007",
  "5901088012345",
  "5908235945016",
  "5905669103217",
  "5904215148726",
  "5900334006071",
  "5906995170016",
  "5902180040013",
  "5909990635585",
  "5901785309018",
  "5903548002113",
  "5900512350924",
  "5907609471125",
  "5902047011209",
];

const NAZWY = [
  "Ekspres kolbowy 15 bar",
  "Odkurzacz pionowy 2w1",
  "Słuchawki bezprzewodowe ANC",
  "Blender kielichowy 1,5 l",
  "Frytkownica beztłuszczowa 5 l",
  "Lampka biurkowa LED",
  "Czajnik elektryczny 1,7 l",
  "Mysz bezprzewodowa",
  "Waga łazienkowa smart",
  "Szczoteczka soniczna",
  "Powerbank 20000 mAh",
  "Klawiatura mechaniczna",
  "Robot planetarny 1000 W",
  "Golarka rotacyjna",
  "Kamera samochodowa 4K",
  "Termos stalowy 1 l",
  "Ładowarka GaN 65 W",
  "Głośnik przenośny",
  "Toster 2 kromki",
  "Żelazko parowe 2400 W",
];

const SPRZEDAWCY = [
  "Elektro24",
  "TopSklep",
  "MegaRTV",
  "SmartDom",
  "HurtPL",
  "ProfiShop",
];

type Wiersz = {
  ean: string;
  nazwa: string;
  cena: string;
  oferty: number;
  sprzedawca: string;
  proby: number;
};
type Log = { t: string; tekst: string; rodzaj: "ok" | "blad" | "info" };

function losowy(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function DemoScrapera() {
  const [tekst, setTekst] = useState(PROBKA.join("\n"));
  const [proxy, setProxy] = useState(true);
  const [trwa, setTrwa] = useState(false);
  const [wiersze, setWiersze] = useState<Wiersz[]>([]);
  const [logi, setLogi] = useState<Log[]>([]);
  const [koniec, setKoniec] = useState<{
    eanMin: number;
    bledy: number;
    ponowienia: number;
  } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const eany = tekst
    .split(/\s+/)
    .map((s) => s.trim())
    .filter((s) => /^\d{8,14}$/.test(s))
    .slice(0, 50);

  function uruchom() {
    if (trwa || eany.length === 0) return;
    zglosZdarzenie("demo_scraper_test");
    setTrwa(true);
    setWiersze([]);
    setLogi([
      {
        t: "00:00.0",
        tekst: `Start testu: ${eany.length} EAN, ${proxy ? "pula proxy (5 adresów)" : "jedno IP"}`,
        rodzaj: "info",
      },
    ]);
    setKoniec(null);
    let i = 0;
    let czas = 0;
    let bledy = 0;
    let ponowienia = 0;
    const krok = () => {
      if (i >= eany.length) {
        const eanMin = Math.round((eany.length / (czas / 1000)) * 60);
        setKoniec({ eanMin, bledy, ponowienia });
        setLogi((l) => [
          ...l,
          {
            t: fmt(czas),
            tekst: `Koniec: ${eany.length} EAN w ${(czas / 1000).toFixed(1)} s, ${eanMin} EAN/min`,
            rodzaj: "info",
          },
        ]);
        setTrwa(false);
        return;
      }
      const ean = eany[i];
      const r = losowy(i + ean.length + Number(ean.slice(-3)));
      const blokada = r < 0.18;
      let proby = 1;
      const nowe: Log[] = [];
      let dt = 280 + Math.round(r * 70);
      if (blokada) {
        nowe.push({
          t: fmt(czas + dt),
          tekst: `${ean}: HTTP 403, ${proxy ? "zmiana adresu proxy" : "pauza 4 s"} i ponowienie`,
          rodzaj: "blad",
        });
        ponowienia++;
        proby = 2;
        dt += proxy ? 260 : 4000;
        if (!proxy && r < 0.06) {
          nowe.push({
            t: fmt(czas + dt),
            tekst: `${ean}: ponownie HTTP 403, EAN odłożony na koniec kolejki`,
            rodzaj: "blad",
          });
          bledy++;
        }
      }
      czas += dt;
      const nazwa = NAZWY[i % NAZWY.length];
      const cena = (49 + Math.round(r * 900) + 0.99)
        .toFixed(2)
        .replace(".", ",");
      nowe.push({
        t: fmt(czas),
        tekst: `${ean}: 200 OK, ${3 + Math.round(r * 40)} ofert`,
        rodzaj: "ok",
      });
      setLogi((l) => [...l, ...nowe].slice(-14));
      setWiersze((w) => [
        ...w,
        {
          ean,
          nazwa,
          cena,
          oferty: 3 + Math.round(r * 40),
          sprzedawca: SPRZEDAWCY[Math.floor(r * SPRZEDAWCY.length)],
          proby,
        },
      ]);
      i++;
      timer.current = setTimeout(krok, 140);
    };
    timer.current = setTimeout(krok, 300);
  }

  function csv() {
    zglosZdarzenie("demo_scraper_csv");
    const naglowek =
      "ean;nazwa;najnizsza_cena_zl;liczba_ofert;sprzedawca;proby\n";
    const tresc = wiersze
      .map((w) =>
        [w.ean, w.nazwa, w.cena, w.oferty, w.sprzedawca, w.proby].join(";"),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob(["﻿" + naglowek + tresc], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "test-odbioru-scrapera.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const spelnione = koniec && koniec.bledy === 0 && koniec.eanMin >= 155;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: produkty i ceny są przykładowe
      </p>

      <div className="mt-4 grid gap-5 md:grid-cols-[220px_1fr]">
        <div>
          <label
            className="text-sm font-semibold text-gray-900 dark:text-white"
            htmlFor="eany"
          >
            Próbka EAN (do 50)
          </label>
          <textarea
            id="eany"
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            rows={9}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 font-mono text-xs dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
          <label className="mt-2 flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={proxy}
              onChange={(e) => setProxy(e.target.checked)}
            />
            pula proxy
          </label>
          <button
            onClick={uruchom}
            disabled={trwa || eany.length === 0}
            className="btn-primary mt-3 w-full disabled:opacity-50"
          >
            {trwa ? "Test trwa…" : "Uruchom test odbioru"}
          </button>
        </div>

        <div className="min-w-0">
          <div className="grid grid-cols-3 gap-2 text-center">
            <Kafel
              etykieta="Pobrane EAN"
              wartosc={`${wiersze.length}/${eany.length}`}
            />
            <Kafel
              etykieta="Ponowienia po 403"
              wartosc={
                koniec
                  ? String(koniec.ponowienia)
                  : String(logi.filter((l) => l.rodzaj === "blad").length)
              }
            />
            <Kafel
              etykieta="Wydajność"
              wartosc={koniec ? `${koniec.eanMin} EAN/min` : "…"}
            />
          </div>

          <div
            className="mt-3 h-40 overflow-y-auto rounded-lg bg-gray-950 p-3 font-mono text-[11px] leading-5"
            aria-live="polite"
          >
            {logi.length === 0 && (
              <p className="text-gray-500">
                Dziennik zapytań pojawi się po uruchomieniu testu.
              </p>
            )}
            {logi.map((l, k) => (
              <p
                key={k}
                className={
                  l.rodzaj === "blad"
                    ? "text-amber-400"
                    : l.rodzaj === "ok"
                      ? "text-emerald-400"
                      : "text-sky-300"
                }
              >
                [{l.t}] {l.tekst}
              </p>
            ))}
          </div>

          {koniec && (
            <div
              className={`mt-3 rounded-lg p-3 text-sm ${spelnione ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200" : "bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200"}`}
            >
              <p className="font-semibold">
                Kryterium odbioru: {spelnione ? "spełnione" : "niespełnione"}
              </p>
              <p className="mt-1">
                Pobrane bez błędu: {wiersze.length - koniec.bledy} z{" "}
                {eany.length} EAN, wydajność {koniec.eanMin} EAN/min (próg 155).
                {!proxy &&
                  " Na jednym IP Allegro blokuje częściej, dlatego przy dużych listach zalecam pulę proxy."}
              </p>
            </div>
          )}
        </div>
      </div>

      {wiersze.length > 0 && (
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Wyniki
            </h3>
            <button
              onClick={csv}
              disabled={trwa}
              className="btn-secondary text-sm disabled:opacity-50"
            >
              Pobierz CSV
            </button>
          </div>
          <div className="mt-2 max-h-64 overflow-auto rounded-lg border border-gray-200 dark:border-gray-800">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="p-2">EAN</th>
                  <th className="p-2">Produkt</th>
                  <th className="p-2 text-right">Najniższa cena</th>
                  <th className="p-2 text-right">Oferty</th>
                  <th className="p-2">Sprzedawca</th>
                  <th className="p-2 text-right">Próby</th>
                </tr>
              </thead>
              <tbody>
                {wiersze.map((w) => (
                  <tr
                    key={w.ean}
                    className="border-t border-gray-100 dark:border-gray-800"
                  >
                    <td className="p-2 font-mono">{w.ean}</td>
                    <td className="p-2">{w.nazwa}</td>
                    <td className="p-2 text-right">{w.cena} zł</td>
                    <td className="p-2 text-right">{w.oferty}</td>
                    <td className="p-2">{w.sprzedawca}</td>
                    <td
                      className={`p-2 text-right ${w.proby > 1 ? "text-amber-600" : ""}`}
                    >
                      {w.proby}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function Kafel({ etykieta, wartosc }: { etykieta: string; wartosc: string }) {
  return (
    <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-800">
      <p className="text-[11px] text-gray-500 dark:text-gray-400">{etykieta}</p>
      <p className="text-base font-bold text-gray-900 dark:text-white">
        {wartosc}
      </p>
    </div>
  );
}

function fmt(ms: number) {
  const s = ms / 1000;
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;
}
