import type { Metadata } from "next";
import Header from "@/components/Header";
import DemoAudytu from "./DemoAudytu";

export const metadata: Metadata = {
  title: "Demo: raport z audytu wielu kont Google Ads e-commerce | Fluxlab",
  description:
    "Wersja demonstracyjna: raport z audytu startowego kont Google Ads (UE i USA), ROAS względem celu, problemy z pomiarem, feedem Merchant Center i Performance Max, z priorytetem i kwotą do odzyskania.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/audyt-google-ads" },
};

const KROKI = [
  "Po NDA dostajemy dostęp do odczytu kont, GA4 i Merchant Center. Niczego nie zmieniamy przed oddaniem raportu.",
  "Każde konto przechodzi tę samą listę kontrolną: pomiar i wartości konwersji, feed, struktura Shopping i Performance Max, strategie stawek, wykluczenia, rynki i języki.",
  "Raport wygląda jak ten przykład: ROAS konta względem celu, problemy z priorytetem i szacunkiem kwoty do odzyskania miesięcznie.",
  "Na tej podstawie podajemy stałą miesięczną kwotę i liczbę godzin dla każdego konta.",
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
              Raport z audytu startowego kont Google Ads
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Wybierz konto i zobacz, co znajdujemy w audycie i ile to kosztuje
              miesięcznie.
            </p>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoAudytu />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Konta, kwoty i problemy są przykładowe, pokazują format raportu.
              Prawdziwe liczby podajemy po wglądzie w konta.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak przebiega audyt</h2>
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
