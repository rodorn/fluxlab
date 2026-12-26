import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import KtoToWdrozy from "@/components/KtoToWdrozy";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import Tabs from "@/components/Tabs";
import WybierzBranze from "@/components/WybierzBranze";
import SkladajAutomatyzacje from "@/components/SkladajAutomatyzacje";

export const metadata: Metadata = {
  title: "Automatyzacja procesów biznesowych dla firm | Fluxlab",
  description:
    "Projektujemy i wdrażamy automatyzację procesów biznesowych w firmach B2B. Mniej ręcznej pracy, mniej błędów, szybsze działanie i realny zwrot z wdrożenia.",
  openGraph: {
    title: "Automatyzacja procesów biznesowych dla firm | Fluxlab",
    description:
      "Projektujemy i wdrażamy automatyzację procesów biznesowych w firmach B2B. Mniej ręcznej pracy, mniej błędów, szybsze działanie i realny zwrot z wdrożenia.",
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
    canonical: "/automatyzacja-procesow-biznesowych",
  },
};

const OFERTA = [
  {
    nazwa: "Zapytanie ze strony trafia do CRM",
    opis: "Formularz zapisuje klienta w CRM, a klient od razu dostaje mail. Gotowe w 5 dni.",
    cena: "1 200 zł netto",
    href: "/pakiet-formularz-crm-mail",
  },
  {
    nazwa: "Przypomnienia po wysłanej ofercie",
    opis: "Handlowiec dostaje zadanie po 2, 5 i 10 dniach, aż klient odpowie.",
    cena: "od 1 800 zł netto",
    href: "/automatyzacja-follow-up",
  },
  {
    nazwa: "Raport, który robi się sam",
    opis: "Dane z CRM, sklepu albo arkusza trafiają do jednego zestawienia.",
    cena: "od 790 zł netto",
    href: "/automatyzacja-raportowania",
  },
  {
    nazwa: "Faktury z poczty",
    opis: "PDF trafia do folderu miesiąca na Dysku Google i jako wiersz do arkusza.",
    cena: "29 zł netto miesięcznie",
    href: "/faktury-z-maila-na-dysk",
  },
  {
    nazwa: "Dwa programy wymieniają dane",
    opis: "Sklep z kurierem, Allegro, hurtownią albo programem do faktur.",
    cena: "299 do 990 zł netto",
    href: "/integracje-api",
  },
  {
    nazwa: "Inny proces",
    opis: "Opisujesz, co robicie ręcznie, a my podajemy cenę jednego etapu.",
    cena: "900, 1 200 albo 1 500 zł netto",
    href: "#krotki-krotki_procesy_gora",
  },
];

const faqs = [
  {
    question: "Czy automatyzacja ma sens w małej firmie?",
    answer:
      "Tak, jeśli to samo robicie ręcznie co tydzień. Przy kilku sprawach w miesiącu taniej zostać przy arkuszu.",
  },
  {
    question: "Od czego zacząć automatyzację?",
    answer:
      "Od jednego zadania, które wraca co tydzień i ma stałą regułę, na przykład przepisywanie zapytań do CRM. Kolejne dokładamy, gdy pierwsze działa.",
  },
  {
    question: "Czy trzeba wymieniać obecne narzędzia?",
    answer: "Nie. Łączymy systemy, które już masz.",
  },
  {
    question: "Ile to kosztuje?",
    answer:
      "Pierwszy krok automatyzacji, czyli jeden etap procesu z diagnozą przed wyceną: 900, 1 200 albo 1 500 zł netto, gotowe w 5 dni. Diagnoza: 0 zł. Pojedynczy przepływ n8n bez diagnozy procesu to osobna usługa: od 790 zł netto.",
    link: { href: "/wdrozenie-n8n-cena", label: "Cennik przepływów n8n" },
  },
];

export default function AutomatyzacjaProcesowBiznesowych() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/automatyzacja-procesow-biznesowych"
          items={[{ label: "Automatyzacja procesów biznesowych" }]}
        />

        {/* Hero */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Usługa</p>
            <h1 className="h1-strony mb-6">
              Automatyzacja procesów biznesowych
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Zastępujemy ręczne przepisywanie, przypominanie i raporty{" "}
              <Link
                href="/strefa-wiedzy/co-to-jest-automatyzacja-procesow-biznesowych"
                className="text-accent hover:underline"
              >
                procesami
              </Link>
              , które działają same. Pierwszy etap od 900 zł netto, gotowy w 5
              dni roboczych.
            </p>
            <FormularzKrotki
              formId="krotki_procesy_gora"
              zawsze
              bezTelefonu
              opisOpcjonalny
              naglowek="Bezpłatna wycena, od 900 zł netto"
              opisPlaceholder="Jaki proces chcesz usprawnić?"
              przycisk="Wyślij, odpiszemy z ceną"
            />
            <a
              href="#branza"
              data-poza-reklama=""
              className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Sprawdź, co pochłania czas w Twojej branży
            </a>
          </div>
        </section>

        {/* Treść w zakładkach */}
        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje usługi automatyzacji procesów biznesowych"
            tabs={[
              {
                label: "Co oferujemy",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-10">
                        Co obejmuje automatyzacja firmy
                      </h2>
                      <ul className="grid gap-4 sm:grid-cols-2">
                        {OFERTA.map((x) => (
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
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-10">Częste pytania</h2>
                      <div className="space-y-4">
                        {faqs.map((faq) => (
                          <details
                            key={faq.question}
                            className="group card-lift rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60"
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
                              {faq.link && (
                                <>
                                  {" "}
                                  <Link
                                    href={faq.link.href}
                                    className="text-accent hover:underline"
                                  >
                                    {faq.link.label}
                                  </Link>
                                </>
                              )}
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
                kotwica: "diagnoza",
                content: (
                  <div id="diagnoza" className="scroll-mt-20 py-10 lg:py-12">
                    <div className="container-wide">
                      <LandingForm
                        formId="diagnosis_procesy"
                        heading="Sprawdźmy, który proces warto zautomatyzować"
                        intro="Opisz, co zabiera Ci najwięcej czasu. Wskażemy proces, który da największy efekt."
                        submitLabel="Sprawdźmy, który proces zautomatyzować"
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <div
          id="branza"
          className="scroll-mt-20 container-wide max-w-4xl mx-auto pb-14"
        >
          <WybierzBranze wariant="filar" />
        </div>

        <div className="container-wide pb-14">
          <SkladajAutomatyzacje />
        </div>

<KtoToWdrozy pytanie="Komu zlecić automatyzację procesów w firmie?">
<p>FluxLab z Lublina automatyzuje procesy w małych i średnich firmach, zdalnie w całej Polsce. Najczęściej łączymy formularze, pocztę, CRM i program do faktur, które dziś działają osobno.</p>
<p>Pierwszy etap to jeden proces za 900 do 1 500 zł netto, gotowy w 5 dni roboczych. Sprawdzasz nas na nim, zanim zlecisz resztę. Projekt od rozmowy do odbioru prowadzi Paweł Iwanek.</p>
</KtoToWdrozy>
        <CTA naglowek="Sprawdź, ile godzin w tygodniu zwróci Ci automatyzacja" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatyzacja procesów biznesowych",
            description:
              "Projektujemy i wdrażamy automatyzację procesów biznesowych w firmach B2B. Mniej ręcznej pracy, mniej błędów, szybsze działanie i realny zwrot z wdrożenia.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/automatyzacja-procesow-biznesowych",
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
