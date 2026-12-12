"use client";

import { useEffect, useState } from "react";

const KROKI = [
  {
    nazwa: "Klient wysyła formularz",
    opis: "Na Twojej stronie, bez zmiany wyglądu.",
  },
  {
    nazwa: "Lead jest w CRM",
    opis: "Karta w kolumnie „Nowy” z danymi i źródłem.",
  },
  {
    nazwa: "Klient dostaje mail",
    opis: "Potwierdzenie z Twojego adresu, w kilka sekund.",
  },
  {
    nazwa: "Ty dostajesz powiadomienie",
    opis: "Mail z linkiem do karty, możesz od razu oddzwonić albo odpisać.",
  },
];

export default function PakietCrmFilm() {
  const [krok, setKrok] = useState(0);
  const [gra, setGra] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGra(false);
      return;
    }
    if (!gra) return;
    const t = setInterval(() => setKrok((k) => (k + 1) % KROKI.length), 3200);
    return () => clearInterval(t);
  }, [gra]);

  const wybierz = (i: number) => {
    setGra(false);
    setKrok(i);
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <ol className="space-y-2" aria-label="Kroki działania">
          {KROKI.map((k, i) => (
            <li key={k.nazwa}>
              <button
                type="button"
                onClick={() => wybierz(i)}
                aria-current={i === krok}
                className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                  i === krok
                    ? "border-accent bg-accent/10"
                    : "border-gray-100 hover:border-gray-300 dark:border-gray-700"
                }`}
              >
                <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                  {i + 1}. {k.nazwa}
                </span>
                <span className="block text-sm text-gray-600 dark:text-gray-300">
                  {k.opis}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div
          className="relative min-h-[260px] overflow-hidden rounded-xl bg-gray-50 p-4 dark:bg-gray-900"
          aria-live="polite"
        >
          {krok === 0 && (
            <div className="mx-auto max-w-xs rounded-lg bg-white p-4 shadow dark:bg-gray-800">
              <p className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                Zapytaj o ofertę
              </p>
              {["Anna Kowalska", "anna@firma.pl", "Chcę wycenę montażu"].map(
                (t) => (
                  <div
                    key={t}
                    className="mb-2 rounded border border-gray-200 px-3 py-2 text-sm text-gray-700 dark:border-gray-600 dark:text-gray-200"
                  >
                    {t}
                  </div>
                ),
              )}
              <div className="mt-3 rounded bg-accent px-3 py-2 text-center text-sm font-semibold text-white">
                Wyślij
              </div>
            </div>
          )}
          {krok === 1 && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                ["Nowy", true],
                ["W kontakcie", false],
                ["Oferta", false],
              ].map(([n, ma]) => (
                <div
                  key={String(n)}
                  className="rounded-lg bg-gray-100 p-2 dark:bg-gray-800"
                >
                  <p className="mb-2 font-semibold text-gray-700 dark:text-gray-200">
                    {n as string}
                  </p>
                  {ma && (
                    <div className="animate-pulse rounded-md border border-accent bg-white p-2 shadow dark:bg-gray-700">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        Anna Kowalska
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        formularz, strona
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">teraz</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {krok === 2 && (
            <div className="rounded-lg bg-white p-4 text-sm shadow dark:bg-gray-800">
              <p className="text-xs text-gray-500">Do: anna@firma.pl</p>
              <p className="mb-2 font-semibold text-gray-900 dark:text-white">
                Dziękujemy za wiadomość
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                Dzień dobry, dostaliśmy Twoje zapytanie o wycenę montażu.
                Odpiszemy do końca następnego dnia roboczego.
              </p>
            </div>
          )}
          {krok === 3 && (
            <div className="rounded-lg bg-white p-4 text-sm shadow dark:bg-gray-800">
              <p className="text-xs text-gray-500">Do: Ty</p>
              <p className="mb-2 font-semibold text-gray-900 dark:text-white">
                Nowy lead: Anna Kowalska
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                Chcę wycenę montażu. anna@firma.pl, źródło: formularz na
                stronie.
              </p>
              <p className="mt-3 inline-block rounded bg-accent px-3 py-1.5 text-xs font-semibold text-white">
                Otwórz kartę w CRM
              </p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        Ilustracja przepływu. Wygląd formularza i CRM dopasowujemy do Twoich.
      </p>
    </div>
  );
}
