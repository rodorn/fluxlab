import type { Metadata } from "next";
import Header from "@/components/Header";
import DemoCV from "./DemoCV";

export const metadata: Metadata = {
  title: "Demo: CV jako strona one page z PL/EN i zapisem do PDF | Fluxlab",
  description:
    "Wersja demonstracyjna: strona-CV z przełącznikiem języka PL/EN i zapisem do PDF jednym przyciskiem, na darmowym hostingu z własną domeną.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/cv-one-page" },
};

const KROKI = [
  "Kod z Gemini wklejam bez zmian wyglądu, poprawiam tylko to, co psuje się na telefonie i przy druku.",
  "Przełącznik PL/EN zmienia wszystkie teksty bez przeładowania strony, a przycisk PDF zapisuje CV na jednej stronie A4, bez menu i przycisków.",
  "Strona stoi na darmowym hostingu GitHub Pages pod Pani domeną. Teksty są w jednym pliku, więc zmianę stanowiska czy telefonu wpisuje Pani sama.",
  "Cena 240 zł netto obejmuje wdrożenie, podłączenie domeny i krótką instrukcję edycji.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 pb-6 print:hidden">
          <div className="container-wide max-w-5xl mx-auto">
            <p className="section-label mb-3">Wersja demonstracyjna</p>
            <h1 className="h1-strony">CV jako strona: PL/EN i zapis do PDF</h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Przełącz język i zapisz CV do PDF, tak będzie działać Pani strona.
            </p>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoCV />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 print:hidden">
              Osoba i doświadczenie są przykładowe. Na Pani stronie będzie
              projekt z Gemini, 1:1.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16 print:hidden">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak to wdrażam</h2>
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
