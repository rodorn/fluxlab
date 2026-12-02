"use client";

import KalkulatorWyceny from "@/components/KalkulatorWyceny";

const POZYCJE = [
  { nazwa: "Przegląd dachu", cena: 350 },
  { nazwa: "Naprawa rynien", cena: 900 },
  { nazwa: "Wymiana obróbek blacharskich", cena: 1800 },
  { nazwa: "Malowanie dachu", cena: 4200 },
];

export default function PodgladKalkulatoraWyceny() {
  return (
    <section aria-labelledby="podglad-kalkulatora">
      <h2 id="podglad-kalkulatora" className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
        Tak wygląda to na stronie Twojej firmy
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
        Zaznacz usługi i zobacz sumę. To podgląd na przykładowych pozycjach, nic nie wysyłamy ani nie zapisujemy. W abonamencie wpisujesz własne usługi i ceny.
      </p>
      <div className="relative mt-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 blur-3xl"
          style={{
            background:
              "radial-gradient(60% 55% at 25% 30%, rgb(99 102 241 / 0.28), transparent 70%), radial-gradient(55% 50% at 80% 75%, rgb(16 185 129 / 0.2), transparent 70%)",
          }}
        />
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_80px_-24px_rgb(15_23_42/0.45)] ring-1 ring-black/5 dark:border-white/10">
          <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-100 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <i className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <i className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-gray-500">
              studio-dachy-kowalski.pl/wycena
            </span>
          </div>
          <div className="grid gap-0 md:grid-cols-[1fr_1.2fr]">
            <div
              className="flex flex-col justify-end p-6 text-white md:p-8"
              style={{ background: "linear-gradient(160deg, #1e293b 0%, #334155 55%, #4f46e5 140%)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">Studio Dachy Kowalski</p>
              <p className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">Wycena dachu w minutę</p>
              <p className="mt-3 text-sm text-slate-300">Zaznacz, czego potrzebujesz. Cenę widzisz od razu, bez czekania na telefon.</p>
            </div>
            <div className="bg-white p-5 md:p-8">
              <KalkulatorWyceny firma="Studio Dachy Kowalski" pozycje={POZYCJE} demo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
