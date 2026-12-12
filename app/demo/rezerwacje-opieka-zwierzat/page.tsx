import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import DemoOpieki from "./DemoOpieki";

export const metadata: Metadata = {
  title: "Demo rezerwacji opieki nad zwierzętami | Fluxlab",
  description:
    "Wersja demonstracyjna: osobne kalendarze spacerów, petsittingu i zleceń specjalnych, automatyczna wycena z dopłatami i zniżkami, zaliczka 40%, napiwek, karta pupila.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/rezerwacje-opieka-zwierzat" },
};

const KROKI = [
  "Klient wybiera usługę: spacer (godziny), petsitting (zakres dat od–do) albo zlecenie specjalne. Każda usługa ma własny kalendarz, zajęte terminy są zablokowane.",
  "Cena liczy się sama: usługa, liczba dni i zwierząt, dopłata za święta i podawanie leków, zniżka za długi pobyt, za liczbę rezerwacji w roku i kod indywidualny.",
  "Klient płaci całość albo 40% zaliczki online, może dodać napiwek 10, 20 lub 30%. Odwołanie jest możliwe najpóźniej 7 dni przed terminem.",
  "Przy rezerwacji wypełnia kartę pupila. Opiekun widzi ją w panelu razem z kalendarzem.",
  "W trakcie opieki opiekun wysyła zdjęcia i krótkie wiadomości, a klient dostaje powiadomienie.",
  "Strona ma galerię, formularz kontaktowy i kursor w kształcie łapki.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 pb-6">
          <div className="container-wide max-w-5xl mx-auto">
            <p className="section-label mb-3">Wersja demonstracyjna</p>
            <h1 className="h1-strony">Rezerwacje opieki nad zwierzętami z wyceną na żywo</h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Wybierz usługę i termin, ustaw szczegóły i zobacz, ile zapłaci klient.
            </p>
            <Link href="/kontakt?temat=Rezerwacje%20opieki%20nad%20zwierz%C4%99tami" className="btn-primary mt-4 inline-block">
              Chcę to u siebie
            </Link>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoOpieki />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Demo działa w przeglądarce i nigdzie nie wysyła wpisanych danych. Ceny są przykładowe i ustawia je właściciel w panelu.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak to działa</h2>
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
