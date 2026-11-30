import type { Metadata } from "next";
import Header from "@/components/Header";
import DemoCzolowki from "./DemoCzolowki";

export const metadata: Metadata = {
  title: "Demo: czołówka z ujęciem z drona i logo, 4K | Fluxlab",
  description:
    "Wersja demonstracyjna: podgląd czołówki z ujęciem z drona, odsłonięciem logo i tytułem, oś czasu ujęć i lista plików oddawanych w 4K z projektem After Effects.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/czolowka-4k" },
};

const KROKI = [
  "Odtwarzam Pana czołówkę klatka po klatce: czasy wejść, ruch kamery, krzywe animacji i przejścia, tak żeby wynik był identyczny ze wzorem.",
  "Pracuję w After Effects na Pana nagraniu z drona w oryginalnej rozdzielczości, logo w wektorze i Pana czcionce.",
  "Oddaję render 3840×2160 i plik projektu .aep z nazwanymi warstwami, więc tekst albo logo zmieni Pan później sam.",
  "Cena 300 zł, termin do 7 dni od kompletu materiałów, poprawki do zgodności ze wzorem w cenie.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 pb-6">
          <div className="container-wide max-w-5xl mx-auto">
            <p className="section-label mb-3">Wersja demonstracyjna</p>
            <h1 className="h1-strony">
              Czołówka: ujęcie z drona, logo i tytuł w 4K
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Zobacz podgląd układu ujęć i to, co dostaje Pan na koniec.
            </p>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoCzolowki />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Podgląd jest animacją w przeglądarce na przykładowym krajobrazie i
              logo. Finalna czołówka powstaje w After Effects na Pana
              materiałach.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak pracuję</h2>
            <ol className="mt-3 space-y-2 text-gray-600 dark:text-gray-400 list-decimal pl-5">
              {KROKI.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}
