import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import Tabs from "@/components/Tabs";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "Jak zautomatyzować raportowanie w firmie: 6 kroków",
  description:
    "6 kroków do raportu, który składa się sam: dane z CRM, kampanii i arkuszy w jednym miejscu, co poniedziałek na mailu, bez ręcznego sklejania w Excelu.",
  openGraph: {
    title: "Jak zautomatyzować raportowanie w firmie: 6 kroków",
    description:
      "6 kroków do raportu, który składa się sam: dane z CRM, kampanii i arkuszy w jednym miejscu, co poniedziałek na mailu, bez ręcznego sklejania w Excelu.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/jak-zautomatyzowac-raportowanie-w-firmie.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie",
  },
};

const RAPORTY = [
  ["Sprzedaż w tygodniu: nowe szanse, wygrane i przegrane", "CRM", "790 do 1 500 zł"],
  ["Koszt leada z każdej reklamy", "CRM i system reklamowy", "1 180 do 2 200 zł"],
  ["Sprzedaż, faktury i zaległości razem", "CRM, program do faktur i bank", "1 570 do 2 900 zł"],
];

export default function AutomatyzacjaRaportowaniaArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs href="/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Jak zautomatyzować raportowanie w firmie" },
          ]}
        />
        {/* Kompaktowy nagłówek */}
        <section className="pt-16 pb-6">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Jak zautomatyzować raportowanie w firmie
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Ustal jedno źródło każdej liczby, połącz je w jednym miejscu i
              ustaw wysyłkę raportu o stałej godzinie. Przykład:{" "}
              <Link href="/automatyzacja-raportowania" className="text-accent hover:underline">automatyzacja raportowania</Link>.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <Tabs
            ariaLabel="Rozdziały artykułu o automatyzacji raportowania"
            tabs={[
              {
                label: "Od czego zacząć",
                content: (
                  <div className="py-6 lg:py-8 max-w-3xl mx-auto">
                    <h2 className="mb-6 h2-sekcji">
                      Od czego zacząć
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      <Link
                        href="/automatyzacja-raportowania"
                        className="text-accent hover:underline"
                      >
                        Automatyzacja raportowania
                      </Link>{" "}
                      zaczyna się od definicji, nie od wykresu. Jeśli nie
                      wiadomo, co znaczy lead czy sprzedaż, żaden dashboard tego
                      nie uratuje.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Trzy raporty, które firmy automatyzują najpierw
                    </h3>
                    <dl className="mb-3 divide-y divide-gray-200 rounded-2xl border border-gray-200 dark:divide-white/10 dark:border-white/10">
                      {RAPORTY.map(([raport, zrodla, cena]) => (
                        <div
                          key={raport}
                          className="grid gap-1 px-5 py-4 sm:grid-cols-[3fr_2fr] sm:gap-4"
                        >
                          <dt>
                            <span className="block font-semibold text-gray-900 dark:text-white">
                              {raport}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Źródła: {zrodla}
                            </span>
                          </dt>
                          <dd className="font-semibold text-accent sm:text-right">
                            {cena}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
                      Ceny netto, płatne raz, z{" "}
                      <Link
                        href="/automatyzacja-raportowania"
                        className="text-accent hover:underline"
                      >
                        cennika automatyzacji raportów
                      </Link>
                      : jedno źródło 790 do 1 500 zł, każde kolejne 390 do 700 zł.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      1. Ustal, co mierzysz
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Wybierz wskaźniki, które naprawdę są ważne, i ustal, dla
                      kogo oraz jak często powstaje raport.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      2. Zmapuj źródła danych
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      CRM, formularze, kampanie, arkusze. Przy kilku źródłach
                      zwykle potrzebne są{" "}
                      <Link
                        href="/integracje-api"
                        className="text-accent hover:underline"
                      >
                        integracje API
                      </Link>
                      . Jak dobrać{" "}
                      <Link
                        href="/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen"
                        className="text-accent hover:underline"
                      >
                        narzędzie do rozliczeń
                      </Link>
                      , opisujemy osobno.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      3. Ustal jedno źródło prawdy
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Np. CRM dla statusów sprzedaży, system reklamowy dla
                      kosztu kampanii. Każda liczba ma jedno nadrzędne źródło.
                    </p>
                  </div>
                ),
              },
              {
                label: "Wdrożenie krok po kroku",
                content: (
                  <div className="py-6 lg:py-8 max-w-3xl mx-auto">
                    <h2 className="mb-6 h2-sekcji">
                      Jak wdrażać raportowanie krok po kroku
                    </h2>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 1: wybierz jeden raport o wysokiej wartości
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Np. tygodniowy raport sprzedaży albo raport źródeł leadów.
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 2: ustal definicje
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Co liczysz, z jakiego źródła i według jakiej logiki.
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 3: uporządkuj dane wejściowe
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Jeżeli CRM lub źródła są nieuporządkowane, popraw to
                      najpierw.
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 4: zautomatyzuj pobieranie i łączenie
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Dopiero teraz podpinasz narzędzia i logikę.
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 5: testuj wyjątki
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Brak pola, zdublowany rekord, zmienione źródło.
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Krok 6: dopiero potem rozbudowuj
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Gdy pierwszy raport działa i jest zaufany, dopinaj
                      kolejne.
                    </p>

                  </div>
                ),
              },
              {
                label: "Najczęstsze błędy",
                content: (
                  <div className="py-6 lg:py-8 max-w-3xl mx-auto">
                    <h2 className="mb-6 h2-sekcji">
                      Najczęstsze błędy
                    </h2>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Dashboard przed definicjami
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Firma chce mieć raport, a później okazuje się, że{" "}
                      <Link
                        href="/strefa-wiedzy/najczestsze-bledy-w-raportowaniu-sprzedazy"
                        className="text-accent hover:underline"
                      >
                        nikt nie uzgodnił, jak liczyć najważniejsze wskaźniki
                      </Link>
                      .
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Liczby łatwe zamiast ważnych
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Raportuje się to, co łatwo policzyć, a nie to, co pomaga
                      zarządzać wynikiem.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Za duży projekt na start
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Lepiej zautomatyzować jeden raport, który naprawdę pomaga.
                    </p>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-6 lg:py-8 max-w-3xl mx-auto">
                    <h2 className="mb-6 h2-sekcji">
                      FAQ
                    </h2>
                    <div className="space-y-4">
                      <details className="group rounded-2xl border border-gray-200 dark:border-gray-700">
                        <summary className="flex cursor-pointer items-center justify-between p-6 text-gray-900 dark:text-white font-medium">
                          Czy automatyzacja raportowania oznacza od razu BI i
                          rozbudowane dashboardy?
                          <span className="ml-4 shrink-0 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <line x1="10" y1="4" x2="10" y2="16" />
                              <line x1="4" y1="10" x2="16" y2="10" />
                            </svg>
                          </span>
                        </summary>
                        <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                          Nie. Czasem wystarczy dobry raport w arkuszu albo
                          automatycznie wysyłane podsumowanie.
                        </p>
                      </details>
                      <details className="group rounded-2xl border border-gray-200 dark:border-gray-700">
                        <summary className="flex cursor-pointer items-center justify-between p-6 text-gray-900 dark:text-white font-medium">
                          Jakie raporty warto automatyzować jako pierwsze?
                          <span className="ml-4 shrink-0 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <line x1="10" y1="4" x2="10" y2="16" />
                              <line x1="4" y1="10" x2="16" y2="10" />
                            </svg>
                          </span>
                        </summary>
                        <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                          Te, które są częste, ręczne i realnie wpływają na
                          decyzje.
                        </p>
                      </details>
                      <details className="group rounded-2xl border border-gray-200 dark:border-gray-700">
                        <summary className="flex cursor-pointer items-center justify-between p-6 text-gray-900 dark:text-white font-medium">
                          Co jeśli dane w firmie są dziś niespójne?
                          <span className="ml-4 shrink-0 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <line x1="10" y1="4" x2="10" y2="16" />
                              <line x1="4" y1="10" x2="16" y2="10" />
                            </svg>
                          </span>
                        </summary>
                        <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                          Najpierw trzeba uporządkować definicje i źródła
                          prawdy.
                        </p>
                      </details>
                      <details className="group rounded-2xl border border-gray-200 dark:border-gray-700">
                        <summary className="flex cursor-pointer items-center justify-between p-6 text-gray-900 dark:text-white font-medium">
                          Czy mała firma też potrzebuje automatyzacji
                          raportowania?
                          <span className="ml-4 shrink-0 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <line x1="10" y1="4" x2="10" y2="16" />
                              <line x1="4" y1="10" x2="16" y2="10" />
                            </svg>
                          </span>
                        </summary>
                        <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                          Tak, jeśli właściciel lub zespół traci czas na ręczne
                          składanie danych.
                        </p>
                      </details>
                    </div>

                    <div className="mt-12">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Zobacz też
                      </h3>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
                        <li>
                          <Link
                            href="/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac"
                            className="text-accent hover:underline"
                          >
                            Automatyzacja CRM, od czego zacząć
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji"
                            className="text-accent hover:underline"
                          >
                            Jak policzyć ROI z automatyzacji
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/automatyzacja-raportowania"
                            className="text-accent hover:underline"
                          >
                            Automatyzacja raportowania
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                ),
              },
            ]}
          />

          {/* Prev / Next */}
          <div className="max-w-3xl mx-auto mt-16">
            <PrevNextArticle currentHref="/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie" />
          </div>
        </div>
        <CTA naglowek="Masz dane w kilku miejscach i nie ufasz raportom?" />
      </main>
      <Footer />

      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Jak zautomatyzować raportowanie w firmie",
            description:
              "6 kroków do raportu, który składa się sam: dane z CRM, kampanii i arkuszy w jednym miejscu, co poniedziałek na mailu, bez ręcznego sklejania w Excelu.",
            datePublished: "2026-03-30",
            dateModified: dataZmiany("/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie", "2026-03-30"),
            author: {
              "@type": "Organization",
              name: "Fluxlab",
              url: "https://fluxlab.pl",
            },
            publisher: {
              "@type": "Organization",
              name: "Fluxlab",
              url: "https://fluxlab.pl",
            },
          }),
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Czy automatyzacja raportowania oznacza od razu BI i rozbudowane dashboardy?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Nie. Czasem wystarczy dobry raport w arkuszu albo automatycznie wysyłane podsumowanie.",
                },
              },
              {
                "@type": "Question",
                name: "Jakie raporty warto automatyzować jako pierwsze?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Te, które są częste, ręczne i realnie wpływają na decyzje.",
                },
              },
              {
                "@type": "Question",
                name: "Co jeśli dane w firmie są dziś niespójne?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Najpierw trzeba uporządkować definicje i źródła prawdy.",
                },
              },
              {
                "@type": "Question",
                name: "Czy mała firma też potrzebuje automatyzacji raportowania?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Tak, jeśli właściciel lub zespół traci czas na ręczne składanie danych.",
                },
              },
            ],
          }),
        }}
      />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "Jak zautomatyzować raportowanie w firmie krok po kroku",
            step: [
              {
                "@type": "HowToStep",
                name: "Krok 1: wybierz jeden raport o wysokiej wartości",
                text: "Np. tygodniowy raport sprzedaży albo raport źródeł leadów.",
              },
              {
                "@type": "HowToStep",
                name: "Krok 2: ustal definicje",
                text: "Co liczysz, z jakiego źródła i według jakiej logiki.",
              },
              {
                "@type": "HowToStep",
                name: "Krok 3: uporządkuj dane wejściowe",
                text: "Jeżeli CRM lub źródła są nieuporządkowane, popraw to najpierw.",
              },
              {
                "@type": "HowToStep",
                name: "Krok 4: zautomatyzuj pobieranie i łączenie",
                text: "Dopiero teraz podpinasz narzędzia i logikę.",
              },
              {
                "@type": "HowToStep",
                name: "Krok 5: testuj wyjątki",
                text: "Brak pola, zdublowany rekord, zmienione źródło.",
              },
              {
                "@type": "HowToStep",
                name: "Krok 6: dopiero potem rozbudowuj",
                text: "Gdy pierwszy raport działa i jest zaufany, dopinaj kolejne.",
              },
            ],
          }),
        }}
      />
    </>
  );
}
