"use client";
import { useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const DZIELNICE: [string, string][] = [
  ["Mokotów", "na Mokotowie"],
  ["Śródmieście", "w Śródmieściu"],
  ["Wola", "na Woli"],
  ["Ursynów", "na Ursynowie"],
  ["Praga-Południe", "na Pradze-Południe"],
  ["Bielany", "na Bielanach"],
  ["Bemowo", "na Bemowie"],
  ["Targówek", "na Targówku"],
  ["Białołęka", "na Białołęce"],
  ["Ochota", "na Ochocie"],
  ["Żoliborz", "na Żoliborzu"],
  ["Wilanów", "w Wilanowie"],
  ["Ursus", "na Ursusie"],
  ["Włochy", "we Włochach"],
  ["Praga-Północ", "na Pradze-Północ"],
  ["Wawer", "w Wawrze"],
  ["Rembertów", "w Rembertowie"],
  ["Wesoła", "w Wesołej"],
];

const ascii = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function PodgladWGoogle({
  miasto = "Warszawa",
  wMiescie = "W Warszawie",
  dzielnice = DZIELNICE,
  przyklad = "„fryzjer mokotów”, „mechanik bemowo”",
  zdarzenie = "warszawa_podglad",
}: {
  miasto?: string;
  wMiescie?: string;
  dzielnice?: [string, string][];
  przyklad?: string;
  zdarzenie?: string;
}) {
  const [branza, setBranza] = useState("Fryzjer");
  const [d, setD] = useState(0);
  const ruszyl = useRef(false);
  const ruch = () => {
    if (ruszyl.current) return;
    ruszyl.current = true;
    zglosZdarzenie(zdarzenie);
  };

  const b = branza.trim() || "Twoja usługa";
  const [nazwa, loc] = dzielnice[d];
  const domena = `${ascii(b) || "twoja-firma"}-${ascii(nazwa)}.pl`;
  const tytul = `${b} ${nazwa}, ${miasto}: cennik i zapis online`;
  const opis = `${b} ${loc}: cennik, wolne terminy i zapis online. Dojazd, godziny otwarcia i opinie klientów z okolicy. Zadzwoń albo napisz.`;

  return (
    <section className="container-wide pb-14 md:pb-20">
      <div className="rounded-3xl border border-accent/40 bg-accent/5 p-6 dark:bg-accent/10 md:p-10">
        <p className="section-label">Klienci z Twojej dzielnicy</p>
        <h2 className="h2-sekcji mt-3 text-balance">
          Tak Twoja firma może wyglądać w Google
        </h2>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
          {wMiescie} ludzie szukają usług razem z dzielnicą: {przyklad}. Wpisz
          swoją branżę i wybierz dzielnicę. Tytuł i opis pod taką frazę piszemy
          dla każdej podstrony.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
              Twoja branża
              <input
                value={branza}
                maxLength={40}
                onChange={(e) => {
                  setBranza(e.target.value);
                  ruch();
                }}
                className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base font-normal text-gray-900 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                placeholder="np. Fryzjer, Mechanik, Dentysta"
              />
            </label>
            <p className="mt-5 text-sm font-semibold text-gray-900 dark:text-white">
              Dzielnica
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {dzielnice.map(([n], i) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setD(i);
                    ruch();
                  }}
                  className={`rounded-full border px-3 py-1.5 text-sm transition ${
                    i === d
                      ? "border-accent bg-accent text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:border-accent dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#202124]">
              <div className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 dark:border-gray-600 dark:text-gray-200">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <span className="truncate">
                  {b.toLowerCase()} {nazwa.toLowerCase()}
                </span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-white">
                  {b[0]?.toUpperCase()}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm text-gray-900 dark:text-gray-100">
                    {b} {nazwa}
                  </span>
                  <span className="block truncate text-xs text-gray-600 dark:text-gray-400">
                    https://{domena}
                  </span>
                </span>
              </div>
              <p className="mt-2 text-lg leading-snug text-[#1a0dab] dark:text-[#99c3ff]">
                {tytul}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {opis}
              </p>
              <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-[#1a0dab] dark:text-[#99c3ff]">
                <span>Cennik</span>
                <span>Wolne terminy</span>
                <span>Dojazd</span>
                <span>Kontakt</span>
              </p>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li>Dzielnica i miasto w tytule, opisie i nagłówku strony.</li>
              <li>Mapa dojazdu i dane firmy zgodne z wizytówką Google.</li>
              <li>Szybkość 97-99 na 100 w teście Google na telefonie.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
