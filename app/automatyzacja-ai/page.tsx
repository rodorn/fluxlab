import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FormularzKrotki from "@/components/FormularzKrotki";
import ScenaLeada from "@/components/ScenaLeada";
import Breadcrumbs from "@/components/Breadcrumbs";
import KtoToWdrozy from "@/components/KtoToWdrozy";
import LandingForm from "@/components/LandingForm";
import Tabs from "@/components/Tabs";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automatyzacja AI dla firm: procesy, CRM, dokumenty | Fluxlab",
  description:
    "Automatyzacja AI dla firm: klasyfikacja zapytań, streszczenia maili i szkice odpowiedzi w procesach połączonych z CRM i innymi systemami.",
  openGraph: {
    title: "Automatyzacja AI dla firm: procesy, CRM, dokumenty | Fluxlab",
    description:
      "Automatyzacja AI dla firm: klasyfikacja zapytań, streszczenia maili i szkice odpowiedzi w procesach połączonych z CRM i innymi systemami.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/automatyzacja-ai",
  },
};

const useCases = [
  {
    nazwa: "Maile z zapytaniami",
    opis: "AI rozpoznaje temat i pilność, streszcza długą wiadomość i przygotowuje szkic odpowiedzi do zatwierdzenia.",
    cena: "od 900 zł netto",
    href: "#krotki-automatyzacja_ai",
  },
  {
    nazwa: "Faktury z poczty",
    opis: "Każda faktura w PDF trafia do folderu miesiąca na Dysku Google i jako wiersz do arkusza.",
    cena: "29 zł netto miesięcznie",
    href: "/faktury-z-maila-na-dysk",
  },
  {
    nazwa: "Przepisywanie faktur do Excela",
    opis: "Wgrywasz PDF-y i dostajesz tabelę z numerem, datami, NIP-ami i kwotami.",
    cena: "49 zł netto miesięcznie",
    href: "/faktury-pdf-do-excela",
  },
  {
    nazwa: "Załączniki od stałych nadawców",
    opis: "Pliki z maili same trafiają do folderów na Dysku Google, osobno dla każdego nadawcy.",
    cena: "19 zł netto miesięcznie",
    href: "/zalaczniki-z-maila-do-folderow",
  },
  {
    nazwa: "Raporty z kilku programów",
    opis: "Dane z CRM, sklepu albo arkusza zbierają się same w jeden raport.",
    cena: "od 790 zł netto",
    href: "/automatyzacja-raportowania",
  },
  {
    nazwa: "Pytania klientów na stronie",
    opis: "Asystent odpowiada z Twojego cennika i regulaminu, a trudne sprawy przekazuje człowiekowi.",
    cena: "od 790 zł netto",
    href: "/asystent-ai-na-stronie",
  },
];

const faqs = [
  {
    question: "Co obejmuje automatyzacja AI dla firm?",
    answer:
      "Sortowanie maili i zapytań, szkice odpowiedzi, odczyt faktur i innych dokumentów oraz raporty. Jeden proces automatyzujemy od 900 zł netto, w 5 dni roboczych.",
  },
  {
    question: "Czy automatyzacja AI B2B wymaga danych firmy?",
    answer:
      "Zwykle nie. Większość zastosowań działa na gotowych modelach.",
  },
  {
    question: "Jak działa automatyzacja CRM z AI?",
    answer:
      "AI czyta zapytanie, nadaje mu ocenę i rozpoznaje temat, a handlowiec dostaje w CRM gotowe zadanie. Niepewne sprawy trafiają do człowieka, nie do automatu. Działa to dobrze tylko na danych bez duplikatów i braków, dlatego najpierw porządkujemy pola i źródła leadów.",
  },
  {
    question: "Czy asystent AI na stronie może odpowiadać klientom i ile to kosztuje?",
    answer:
      "Tak. Asystent odpowiada z cennika, regulaminu i oferty firmy, a gdy nie zna odpowiedzi, przekazuje rozmowę człowiekowi. Wdrożenie jako przepływ w n8n od 790 zł, rozbudowane 1 500 do 3 500 zł, opieka 190 zł miesięcznie albo zero. Do tego opłata za model językowy zależna od liczby rozmów.",
  },
];

export default function AutomatyzacjaAI() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/automatyzacja-ai" items={[{ label: "Automatyzacja AI" }]} />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Usługa</p>
            <h1 className="h1-strony mb-6">
              Automatyzacja AI dla firm
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Wdrażamy AI w firmach: obsługa maili i dokumentów, klasyfikacja
              zapytań, szkice odpowiedzi. Pierwszy krok od 900 zł netto, gotowy
              w 5 dni roboczych.
            </p>
            <FormularzKrotki
              formId="automatyzacja_ai"
              zawsze
              bezTelefonu
              opisOpcjonalny
              naglowek="Bezpłatna wycena, pierwszy etap od 900 zł netto"
              opisPlaceholder="Co dziś robicie ręcznie?"
              przycisk="Wyślij, odpiszemy z ceną"
            />
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              Chcesz zobaczyć AI w działaniu?{" "}
              <Link
                href="/asystent-ai-na-stronie#narzedzie"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Porozmawiaj z asystentem swojej strony
              </Link>
            </p>
          </div>
        </section>


        <section id="demo" className="container-wide scroll-mt-20 pb-16">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="h2-sekcji">AI czyta zapytanie i pisze odpowiedź</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Wyślij wiadomość jak klient. AI wyciągnie z niej dane, oceni
              pilność i przygotuje odpowiedź do zatwierdzenia.
            </p>
          </div>
          <ScenaLeada />
          <p className="mt-8 text-center">
            <a href="#krotki-automatyzacja_ai" className="btn-primary">
              Chcę takiego automatu u siebie
            </a>
          </p>
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje usługi automatyzacji AI"
            tabs={[
              {
                label: "Co automatyzujemy",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8">
                        Automatyzacja biura: maile, dokumenty i raporty
                      </h2>
                      <ul className="grid gap-4 sm:grid-cols-2">
                        {useCases.map((x) => (
                          <li key={x.nazwa}>
                            <Link
                              href={x.href}
                              className="card-lift block h-full rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-6"
                            >
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {x.nazwa}
                              </h3>
                              <p className="mt-1 text-gray-700 dark:text-gray-300">
                                {x.opis}
                              </p>
                              <p className="mt-2 text-sm font-semibold text-accent">
                                {x.cena} →
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-8 text-gray-600 dark:text-gray-400 leading-relaxed">
                        Więcej w artykule{" "}
                        <Link
                          href="/strefa-wiedzy/ai-w-automatyzacji-firm"
                          className="text-accent hover:underline"
                        >
                          AI w automatyzacji firm
                        </Link>
                        . Bot już odpowiada klientom? Zacznij od{" "}
                        <Link
                          href="/audyt-chatbota"
                          className="text-accent hover:underline"
                        >
                          audyt chatbota na 150 pytaniach klienta
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8">
                        Najczęstsze pytania
                      </h2>
                      <div className="space-y-4">
                        {faqs.map((faq) => (
                          <details
                            key={faq.question}
                            className="group rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60"
                          >
                            <summary className="flex items-center justify-between cursor-pointer p-6 text-gray-900 dark:text-white font-medium list-none">
                              {faq.question}
                              <svg
                                className="shrink-0 ml-4 w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M10 4v12M4 10h12"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </summary>
                            <div className="px-6 pb-6 text-sm text-gray-600 dark:text-gray-400">
                              {faq.answer}
                            </div>
                          </details>
                        ))}
                      </div>
                      <p className="mt-8 text-gray-600 dark:text-gray-400 leading-relaxed">
                        Zobacz też{" "}
                        <Link
                          href="/automatyzacja-leadow-crm"
                          className="text-accent hover:underline"
                        >
                          automatyzację CRM z AI
                        </Link>{" "}
                        i{" "}
                        <Link
                          href="/asystent-ai-na-stronie"
                          className="text-accent hover:underline"
                        >
                          asystenta AI na stronie
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Diagnoza",
                content: (
                  <div id="diagnoza" className="scroll-mt-20 py-10 lg:py-12">
                    <div className="container-wide">
                      <LandingForm
                        formId="diagnosis_ai"
                        heading="Sprawdźmy, gdzie AI ma sens"
                        intro="Opisz, co dziś robi człowiek ręcznie, na jakich danych i w jakiej skali. Odpowiemy, czy AI to rozwiąże."
                        submitLabel="Sprawdźmy, gdzie AI ma sens"
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
<KtoToWdrozy pytanie="Szukasz firmy, która zautomatyzuje maile i dokumenty z AI?">
<p>Robimy to w FluxLab: AI sortuje maile i zapytania, przygotowuje szkice odpowiedzi i odczytuje dane z faktur oraz innych dokumentów. Pracujemy zdalnie z firmami w całej Polsce.</p>
<p>Jeden proces kosztuje od 900 zł netto i jest gotowy w 5 dni roboczych. Wdrożenie prowadzi Paweł Iwanek, a działanie AI wypróbujesz na tej stronie przed rozmową.</p>
</KtoToWdrozy>
      <CTA naglowek="Sprawdź, gdzie AI w Twojej firmie da wynik, a gdzie tylko koszt" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatyzacja AI",
            description:
              "Automatyzacja AI dla firm: klasyfikacja zapytań, streszczenia maili i szkice odpowiedzi w procesach połączonych z CRM i innymi systemami.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/automatyzacja-ai",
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
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
