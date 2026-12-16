"use client";

import { useEffect, useRef, useState } from "react";

const ZGLOSZENIA = [
  [
    ["Firma", "Gabinet fizjoterapii, Wola"],
    ["Potrzeba", "Strona z zapisami online"],
    ["Źródło", "Google, „fizjoterapia wola”"],
    ["Etap", "Nowy lead, przypisany: Paweł"],
  ],
  [
    ["Firma", "Warsztat samochodowy, Ursus"],
    ["Potrzeba", "Wolny termin na przegląd"],
    ["Źródło", "Mapy Google, wizytówka"],
    ["Etap", "Nowy lead, oddzwonić dziś"],
  ],
  [
    ["Firma", "Kancelaria prawna, Mokotów"],
    ["Potrzeba", "Oferta obsługi dla spółki"],
    ["Źródło", "Google, „kancelaria dla firm”"],
    ["Etap", "Nowy lead, przypisany: Anna"],
  ],
  [
    ["Firma", "Catering, Bemowo"],
    ["Potrzeba", "Obiad dla 40 osób, piątek"],
    ["Źródło", "Formularz na stronie"],
    ["Etap", "Nowy lead, wycena w toku"],
  ],
  [
    ["Firma", "Szkoła językowa, Białołęka"],
    ["Potrzeba", "Zapisy na kurs od lutego"],
    ["Źródło", "Facebook, reklama"],
    ["Etap", "Nowy lead, przypisany: Marta"],
  ],
];

/** Karta pod hero: co kilka sekund wpada kolejne zapytanie (w steampunku po każdej kopercie z maszyny, bez niej co kilka sekund). */
export default function ZgloszenieCrm() {
  const ref = useRef<HTMLElement>(null);
  const [nr, setNr] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let widoczne = false;
    let ostatnie = 0;
    const dalej = () => {
      ostatnie = performance.now();
      setNr((n) => n + 1);
    };
    const obs = new IntersectionObserver(([w]) => {
      widoczne = w.isIntersecting;
    });
    obs.observe(el);
    const t = window.setInterval(() => {
      if (
        widoczne &&
        !document.hidden &&
        (document.documentElement.dataset.motyw !== "steampunk" ||
          performance.now() - ostatnie > 6000)
      )
        dalej();
    }, 4800);
    window.addEventListener("fl:zapytanie", dalej);
    return () => {
      obs.disconnect();
      clearInterval(t);
      window.removeEventListener("fl:zapytanie", dalej);
    };
  }, []);

  const pola = ZGLOSZENIA[nr % ZGLOSZENIA.length];

  return (
    <figure
      ref={ref}
      className="animate-fade-up-1 mx-auto mt-8 w-full max-w-md rounded-2xl border border-gray-200 bg-white/90 p-5 text-left shadow-lg shadow-indigo-500/10 backdrop-blur dark:border-white/10 dark:bg-white/[0.06]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
          <span key={nr} className="zgloszenie-kropka" aria-hidden="true" />
          Nowe zapytanie ze strony
        </span>
        <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          w CRM po 4 s
        </span>
      </div>
      <dl
        key={nr}
        className="zgloszenie-pola mt-3 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm"
      >
        {pola.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-gray-500 dark:text-white/50">{k}</dt>
            <dd className="text-gray-800 dark:text-white/85">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-xs text-gray-400 dark:text-white/40">
        Przykład zgłoszenia z formularza strony, dane zmienione
      </figcaption>
    </figure>
  );
}
