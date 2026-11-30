import type { Metadata } from "next";
import Header from "@/components/Header";
import DemoScrapera from "./DemoScrapera";

export const metadata: Metadata = {
  title: "Demo: test odbioru naprawionego scrapera Allegro | Fluxlab",
  description:
    "Wersja demonstracyjna: przebieg testu odbioru scrapera na próbce EAN, obsługa błędu 403, wydajność EAN/min i eksport wyników do CSV.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/scraper-allegro" },
};

const KROKI = [
  "Na start dostaję kod scrapera i Pana próbkę EAN. Najpierw odtwarzam błąd 403 na tej próbce, żeby wiedzieć, co dokładnie blokuje Allegro.",
  "Naprawiam istniejący kod, bez przepisywania na API: nagłówki i odcisk przeglądarki, tempo zapytań, ponowienia, a przy proxy rotacja adresów po 403.",
  "Odbiór wygląda jak ten test: ta sama próbka EAN, na Pana środowisku, z raportem błędów i wydajności. Kryterium ustalamy przed startem.",
  "Pieniądze leżą w depozycie Useme i trafiają do mnie dopiero po Pana akceptacji wyniku.",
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
              Test odbioru naprawionego scrapera Allegro
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Uruchom test na próbce EAN i zobacz raport, na podstawie którego
              odbiera Pan naprawę.
            </p>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoScrapera />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Demo działa w przeglądarce i nie łączy się z Allegro. Produkty,
              ceny i czasy są przykładowe, pokazują format raportu odbioru.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak wygląda naprawa</h2>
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
