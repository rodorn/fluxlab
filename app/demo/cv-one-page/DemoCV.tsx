"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Jezyk = "pl" | "en";

const T = {
  pl: {
    rola: "Specjalistka ds. marketingu i komunikacji",
    o_mnie_t: "O mnie",
    o_mnie:
      "Od 6 lat prowadzę komunikację marek B2B i e-commerce. Łączę strategię z wykonaniem: od planu kampanii, przez treści, po raport z wyników.",
    dosw_t: "Doświadczenie",
    dosw: [
      {
        okres: "2023 – obecnie",
        firma: "Nordic Home sp. z o.o.",
        rola: "Kierowniczka marketingu",
        opis: "Budżet 1,2 mln zł rocznie, zespół 4 osób, wzrost sprzedaży online o 38% r/r.",
      },
      {
        okres: "2020 – 2023",
        firma: "Agencja Pryzmat",
        rola: "Starsza specjalistka ds. kampanii",
        opis: "Kampanie dla 12 klientów, Meta i Google Ads, newslettery, strony docelowe.",
      },
      {
        okres: "2019 – 2020",
        firma: "Kwadrat Media",
        rola: "Copywriterka",
        opis: "Treści na blogi i social media, 40 tekstów miesięcznie.",
      },
    ],
    eduk_t: "Wykształcenie",
    eduk: "Uniwersytet Warszawski, Dziennikarstwo i komunikacja społeczna, mgr",
    umiej_t: "Umiejętności",
    umiej: [
      "Strategia komunikacji",
      "Meta i Google Ads",
      "GA4",
      "Copywriting",
      "Canva i Figma",
      "Angielski C1",
    ],
    kontakt_t: "Kontakt",
    pdf: "Zapisz jako PDF",
  },
  en: {
    rola: "Marketing and Communications Specialist",
    o_mnie_t: "About me",
    o_mnie:
      "For 6 years I have led communication for B2B and e-commerce brands. I connect strategy with execution: from the campaign plan, through content, to the results report.",
    dosw_t: "Experience",
    dosw: [
      {
        okres: "2023 – present",
        firma: "Nordic Home sp. z o.o.",
        rola: "Marketing Manager",
        opis: "PLN 1.2M annual budget, team of 4, online sales up 38% YoY.",
      },
      {
        okres: "2020 – 2023",
        firma: "Pryzmat Agency",
        rola: "Senior Campaign Specialist",
        opis: "Campaigns for 12 clients, Meta and Google Ads, newsletters, landing pages.",
      },
      {
        okres: "2019 – 2020",
        firma: "Kwadrat Media",
        rola: "Copywriter",
        opis: "Blog and social media content, 40 pieces a month.",
      },
    ],
    eduk_t: "Education",
    eduk: "University of Warsaw, Journalism and Social Communication, MA",
    umiej_t: "Skills",
    umiej: [
      "Communication strategy",
      "Meta and Google Ads",
      "GA4",
      "Copywriting",
      "Canva and Figma",
      "Polish (native)",
    ],
    kontakt_t: "Contact",
    pdf: "Save as PDF",
  },
};

export default function DemoCV() {
  const [jezyk, setJezyk] = useState<Jezyk>("pl");
  const t = T[jezyk];

  function zmien(j: Jezyk) {
    if (j === jezyk) return;
    zglosZdarzenie("demo_cv_jezyk");
    setJezyk(j);
    document.documentElement.lang = j;
  }

  function pdf() {
    zglosZdarzenie("demo_cv_pdf");
    window.print();
  }

  return (
    <div>
      <style>{`@media print { @page { size: A4; margin: 12mm; } body { background: #fff !important; } .cv-karta { box-shadow: none !important; border: 0 !important; padding: 0 !important; } }`}</style>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
          Demo: dane przykładowe
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <div
            className="inline-flex shrink-0 overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700"
            role="group"
            aria-label="Język"
          >
            {(["pl", "en"] as Jezyk[]).map((j) => (
              <button
                key={j}
                type="button"
                onClick={() => zmien(j)}
                aria-pressed={jezyk === j}
                className={`cursor-pointer px-3 py-1.5 text-sm font-semibold ${jezyk === j ? "bg-indigo-600 text-white" : "bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-300"}`}
              >
                {j.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={pdf} className="btn-primary whitespace-nowrap text-sm">
            {t.pdf}
          </button>
        </div>
      </div>

      <article className="cv-karta rounded-2xl border border-gray-200 bg-white p-8 text-gray-900 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-5">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Anna Nowak</h2>
            <p className="mt-1 text-lg text-indigo-700">{t.rola}</p>
          </div>
          <div className="text-sm text-gray-600">
            <p className="font-semibold text-gray-900">{t.kontakt_t}</p>
            <p>anna.nowak@przyklad.pl</p>
            <p>+48 600 000 000</p>
            <p>Warszawa</p>
          </div>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_220px] print:grid-cols-[1fr_200px]">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700">
              {t.o_mnie_t}
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-700">{t.o_mnie}</p>

            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-indigo-700">
              {t.dosw_t}
            </h3>
            <ul className="mt-2 space-y-4">
              {t.dosw.map((d) => (
                <li key={d.okres}>
                  <p className="text-xs text-gray-500">{d.okres}</p>
                  <p className="font-semibold">
                    {d.rola}, {d.firma}
                  </p>
                  <p className="text-sm text-gray-700">{d.opis}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside>
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700">
              {t.umiej_t}
            </h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {t.umiej.map((u) => (
                <li
                  key={u}
                  className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs text-indigo-800"
                >
                  {u}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-indigo-700">
              {t.eduk_t}
            </h3>
            <p className="mt-2 text-sm text-gray-700">{t.eduk}</p>
          </aside>
        </div>
      </article>
    </div>
  );
}
