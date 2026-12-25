import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import Tabs from "@/components/Tabs";
import RamkaOferty from "@/components/RamkaOferty";
import ZakresWyceny from "@/components/ZakresWyceny";
import { WYCENA_INTEGRACJE } from "@/lib/wycena";

export const metadata: Metadata = {
  title: "Integracje API i łączenie systemów od 299 zł | Fluxlab",
  description:
    "Spinamy CRM, ERP, sklep i hurtownie tak, żeby dane przechodziły same. Spięcie dwóch systemów od 299 zł, zakres wyliczysz na stronie.",
  openGraph: {
    title: "Integracje API i łączenie systemów od 299 zł | Fluxlab",
    description:
      "Spinamy CRM, ERP, sklep i hurtownie tak, żeby dane przechodziły same. Spięcie dwóch systemów od 299 zł, zakres wyliczysz na stronie.",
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
    canonical: "/integracje-api",
  },
};

const useCases = [
  "CRM z formularzami i źródłami leadów.",
  <>
    <Link href="/integracja-crm-z-erp" className="text-accent hover:underline">
      Systemy operacyjne i finansowe
    </Link>
    : statusy, klienci, zamówienia.
  </>,
  <>
    Bazy danych i raporty z jednego przepływu danych. Gdy API odpowiada błędem,
    zajrzyj do{" "}
    <Link href="/strefa-wiedzy/bledy-api-401-403-429" className="text-accent hover:underline">
      opisu kodów 401, 403 i 429
    </Link>
    .
  </>,
];

const faq = [
  {
    question: "Ile kosztuje integracja?",
    answer:
      "Spięcie dwóch systemów w jedną stronę to 299 do 990 zł. Kolejne systemy i praca w obie strony podnoszą kwotę. Wiążącą cenę podajemy po bezpłatnej diagnozie.",
  },
  {
    question: "Ile kosztuje wpięcie formularza lub czatu ze strony w CRM?",
    answer:
      "Wpięcie formularza, kalkulatora, przycisku zapytania albo czatu ze strony w Twój CRM: 299 zł netto jednorazowo.",
  },
  {
    question: "Czym różni się integracja API od zwykłej automatyzacji?",
    answer:
      "Integracja API wymienia dane bezpośrednio między systemami, stabilniej niż proste automaty.",
  },
  {
    question: "Czy da się połączyć systemy bez otwartego API?",
    answer:
      "Zwykle tak: przez eksport pliku, skrzynkę pocztową albo pobieranie ze strony. W wycenie to osobna pozycja, 890 do 1 900 zł.",
  },
  {
    question: "Czy integracje API są tylko dla dużych firm?",
    answer:
      "Nie. Małe zespoły zwykle najszybciej odczuwają brak ręcznej pracy.",
  },
];

export default function IntegracjeApi() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/integracje-api" items={[{ label: "Integracje API" }]} />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Usługa</p>
            <h1 className="h1-strony mb-6">
              Integracje API
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Łączymy systemy tak, żeby dane przechodziły same, bez ręcznego
              przepisywania. Spięcie dwóch systemów od 299 zł.
            </p>
            <FormularzKrotki
              formId="krotki_api"
              zawsze
              bezTelefonu
              opisOpcjonalny
              naglowek="Zapytaj o integrację"
              opisPlaceholder="Jakie systemy połączyć?"
              przycisk="Wyślij, odpiszemy z ceną"
            />
            <div className="text-left">
              <RamkaOferty
                tytul="Wpięcie formularza w CRM: 299 zł netto"
                tekst="Formularz, kalkulator, przycisk zapytania albo czat z Twojej strony zapisuje zgłoszenia w Twoim CRM. Płacisz raz, bez abonamentu."
                kup="wpiecie-formularza-crm"
                href="#diagnoza"
                przycisk="Opisz inny zakres"
              />
            </div>
          </div>
        </section>


        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje usługi integracji API"
            tabs={[
              {
                label: "Ile to kosztuje",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-3">
                        Ile to kosztuje
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300 mb-8">
                        Zaznacz, co u ciebie występuje, a zobaczysz rząd
                        wielkości.
                      </p>
                      <ZakresWyceny wycena={WYCENA_INTEGRACJE} />
                    </div>
                  </div>
                ),
              },
              {
                label: "Co łączymy",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8">
                        Co łączymy
                      </h2>
                      <ul className="grid gap-4">
                        {useCases.map((item, i) => (
                          <li
                            key={i}
                            className="card-lift rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-6 text-gray-700 dark:text-gray-300"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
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
                        {faq.map((item, i) => (
                          <details
                            key={i}
                            className="group bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden"
                          >
                            <summary className="cursor-pointer px-6 py-5 flex items-center justify-between gap-4 text-gray-900 dark:text-white font-medium list-none">
                              {item.question}
                              <svg
                                className="shrink-0 w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45"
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
                            <div className="px-6 pb-5 text-sm text-gray-500 dark:text-gray-400">
                              {item.answer}
                            </div>
                          </details>
                        ))}
                      </div>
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
                        formId="diagnosis_api"
                        heading="Sprawdźmy Twój stack integracji"
                        intro="Napisz, jakie systemy chcesz połączyć. Odpowiemy, od czego zacząć."
                        submitLabel="Chcemy diagnozę integracji"
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      <CTA naglowek="Sprawdź, czy Twoje systemy mogą wymieniać dane bez przepisywania" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Integracje API",
            description:
              "Spinamy CRM, ERP, sklep i hurtownie tak, żeby dane przechodziły same. Spięcie dwóch systemów od 299 zł, zakres wyliczysz na stronie.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/integracje-api",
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
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
