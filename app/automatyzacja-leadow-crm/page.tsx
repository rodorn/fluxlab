import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import KtoToWdrozy from "@/components/KtoToWdrozy";
import TrackedCTA from "@/components/TrackedCTA";
import LandingForm from "@/components/LandingForm";
import Tabs from "@/components/Tabs";
import Link from "next/link";
import DrogaLeada from "@/components/DrogaLeada";
import FormularzKrotki from "@/components/FormularzKrotki";

export const metadata: Metadata = {
  title: "Automatyzacja CRM z AI: lead w minutę | Fluxlab",
  description:
    "Automatyzacja CRM z AI: lead w minutę trafia do Pipedrive albo HubSpot, AI ocenia zapytanie, a handlowiec dostaje zadanie. Bez przepisywania.",
  openGraph: {
    title: "Automatyzacja CRM z AI: lead w minutę | Fluxlab",
    description:
      "Automatyzacja CRM z AI: lead w minutę trafia do Pipedrive albo HubSpot, AI ocenia zapytanie, a handlowiec dostaje zadanie. Bez przepisywania.",
    locale: "pl_PL",
    type: "website",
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
    canonical: "/automatyzacja-leadow-crm",
  },
};

const offer = [
  "Leady z formularzy, reklam i maili trafiają do jednego CRM.",
  "Każdy lead dostaje handlowca, zadanie i follow-up automatycznie.",
  "Spójne dane: osoba, firma, deal, źródło, etap.",
  "Raport pokazuje czas reakcji, status i wąskie gardła.",
];

const steps = [
  {
    title: "Diagnoza",
    description: "Mapa procesu i wąskie gardła, bezpłatnie.",
  },
  {
    title: "Wdrożenie",
    description: "Budujemy i testujemy na realnych danych.",
  },
  {
    title: "Dokumentacja",
    description: "Instrukcja i opis działania.",
  },
];

const pricing = [
  { name: "Diagnoza procesu", price: "0 zł" },
  { name: "Pierwszy krok automatyzacji", price: "900 / 1 200 / 1 500 zł" },
  { name: "CRM + raportowanie", price: "od 2 500 zł" },
  { name: "Połączenie CRM z drugim programem, w jedną stronę", price: "299 do 990 zł" },
];

const faq = [
  {
    question: "Z czym działa integracja CRM?",
    answer: "Z Pipedrive, HubSpot i każdym CRM-em z API.",
  },
  {
    question: "Ile to kosztuje?",
    answer:
      "Pierwszy krok 900, 1 200 albo 1 500 zł, gotowy w 5 dni, płatny z góry. Cała ścieżka od 2 500 zł. Diagnoza jest bezpłatna.",
  },
  {
    question: "Jak zautomatyzować obsługę leadów w CRM?",
    answer:
      "Lead z formularza, maila albo telefonu trafia sam do CRM, do handlowca, z zadaniem i terminem follow-upu. Zacznij od tego, co handlowcy przepisują i pilnują ręcznie każdego dnia.",
  },
  {
    question: "Jak AI ocenia leady w CRM?",
    answer:
      "AI czyta zapytanie, ocenia je i zakłada handlowcowi zadanie, a niepewne sprawy trafiają do człowieka. Najpierw porządkujemy pola i duplikaty, bo bez tego ocena zawodzi.",
  },
];

const DO_AUTOMATYZACJI = [
  {
    co: "Zapytanie ze strony zapisuje się w CRM",
    zamiast: "Zamiast przepisywać kontakt z maila.",
    cena: "299 zł",
    href: "/integracje-api",
  },
  {
    co: "Klient od razu dostaje odpowiedź, a handlowiec zadanie",
    zamiast: "Formularz, CRM i mail w jednym, gotowe w 5 dni.",
    cena: "1 200 zł",
    href: "/pakiet-formularz-crm-mail",
  },
  {
    co: "Przypomnienia po wysłanej ofercie",
    zamiast: "Po 2, 5 i 10 dniach, do chwili, gdy klient odpowie.",
    cena: "od 1 800 zł",
    href: "/automatyzacja-follow-up",
  },
  {
    co: "Raport sprzedaży składa się sam",
    zamiast: "Zamiast eksportu z CRM do Excela.",
    cena: "790 do 1 500 zł",
    href: "/automatyzacja-raportowania",
  },
  {
    co: "Wygrana sprzedaż przechodzi do ERP",
    zamiast: "Zamiast wpisywać klienta i zamówienie drugi raz.",
    cena: "1 900 lub 3 500 zł",
    href: "/integracja-crm-z-erp",
  },
];

export default function AutomatyzacjaLeadowCRM() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Automatyzacja leadów i CRM",
    serviceType: "Automatyzacja procesów sprzedażowych",
    provider: { "@id": "https://fluxlab.pl/#organization" },
    areaServed: { "@type": "Country", name: "Poland" },
    description:
      "Wdrożenie automatyzacji obsługi leadów: zbieranie z formularzy, reklam, maili i landing page'y, walidacja, tworzenie rekordów w CRM, routing do handlowca, zadania, follow-upy i raportowanie.",
    offers: {
      "@type": "Offer",
      priceCurrency: "PLN",
      price: "900",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "PLN",
        minPrice: "900",
      },
    },
    url: "https://fluxlab.pl/automatyzacja-leadow-crm",
  };

  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs
          href="/automatyzacja-leadow-crm"
          items={[{ label: "Automatyzacja leadów i CRM" }]}
        />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide relative">
            <div className="max-w-3xl mx-auto text-center">
              <span className="section-label">Usługa</span>
              <h1 className="h1-strony mt-4">
                Automatyzacja CRM i leadów z AI
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                <Link
                  href="/wlasny-crm"
                  className="text-accent hover:underline"
                >
                  Leady same trafiają do CRM
                </Link>{" "}
                i{" "}
                <Link
                  href="/case-study"
                  className="text-accent hover:underline"
                >
                  dostają handlowca, zadanie i raport
                </Link>
                . Pracujemy w Pipedrive, HubSpot i innych CRM-ach z API.
                Pierwszy krok od 900 zł netto, gotowy w 5 dni.
              </p>
              <div>
                <FormularzKrotki
                  formId="krotki_leadow_gora"
                  zawsze
                  bezTelefonu
                  opisOpcjonalny
                  naglowek="Sprawdź, gdzie gubisz leady: diagnoza 0 zł"
                  opisPlaceholder="Skąd przychodzą leady i jaki macie CRM?"
                  przycisk="Wyślij, odpiszemy z ceną"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Wybor etapu stoi przed katalogiem, bo to jedyna rzecz na tej
            stronie, ktora daje odpowiedz od razu i nie wymaga wpisywania
            czegokolwiek. Katalog produktow czeka nizej. */}
        <section className="container-wide pb-16">
          <DrogaLeada />
          <div className="mt-8 text-center">
            <TrackedCTA
              href="#formularz"
              location="lp_leadow_po_drodze"
              label="Bezpłatna diagnoza"
              eventName="cta_click_landing_audit"
              className="btn-primary"
            >
              Diagnoza 0 zł
            </TrackedCTA>
          </div>
        </section>

        <section className="container-wide pb-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="h2-sekcji text-center">
              Co można zautomatyzować w CRM i za ile
            </h2>
            <ul className="mt-6 divide-y divide-gray-100 dark:divide-gray-700 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60">
              {DO_AUTOMATYZACJI.map((w) => (
                <li
                  key={w.href}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div>
                    <Link
                      href={w.href}
                      className="font-semibold text-gray-900 dark:text-white underline decoration-accent/40 underline-offset-4 hover:text-accent"
                    >
                      {w.co}
                    </Link>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {w.zamiast}
                    </p>
                  </div>
                  <span className="flex-shrink-0 font-bold text-accent">
                    {w.cena}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
              Ceny netto za wdrożenie, w CRM-ie, którego już używasz.
            </p>
          </div>
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje oferty automatyzacji leadów i CRM"
            tabs={[
              {
                label: "Co dostajesz",
                content: (
                  <section className="py-10 lg:py-12">
                    <div className="max-w-4xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-12">
                        Proces, który pilnuje się sam.
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-5">
                        {offer.map((item) => (
                          <div
                            key={item}
                            className="card-lift flex items-start gap-3 bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl px-6 py-5"
                          >
                            <svg
                              className="flex-shrink-0 mt-0.5 text-accent"
                              width="22"
                              height="22"
                              viewBox="0 0 20 20"
                              fill="none"
                            >
                              <path
                                d="M4 10l4 4 8-8"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-8 text-gray-600 dark:text-gray-400 leading-relaxed">
                        Najwięcej daje{" "}
                        <Link
                          href="/czas-reakcji-na-leada"
                          className="text-accent hover:underline"
                        >
                          szybka reakcja na leada
                        </Link>{" "}
                        i{" "}
                        <Link
                          href="/automatyzacja-follow-up"
                          className="text-accent hover:underline"
                        >
                          automatyczne follow-upy
                        </Link>
                        . Stan CRM sprawdzisz w{" "}
                        <Link href="/audyt-crm" className="text-accent hover:underline">
                          audycie CRM
                        </Link>
                        . W leasingu:{" "}
                        <Link
                          href="/automatyzacja-crm-leasing"
                          className="text-accent hover:underline"
                        >
                          CRM dla firm leasingowych
                        </Link>
                        .
                      </p>
                    </div>
                  </section>
                ),
              },
              {
                label: "Jak to działa",
                kotwica: "cennik",
                content: (
                  <section className="py-10 lg:py-12">
                    <div className="max-w-4xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-12">
                        Trzy kroki do wdrożenia.
                      </h2>
                      <div className="grid md:grid-cols-3 gap-5">
                        {steps.map((step, i) => (
                          <div
                            key={step.title}
                            className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6"
                          >
                            <span className="text-3xl font-bold text-accent">
                              {i + 1}
                            </span>
                            <h3 className="mt-3 text-lg font-semibold text-gray-900 dark:text-white mb-2">
                              {step.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {pricing.map((tier) => (
                          <div
                            key={tier.name}
                            className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-5"
                          >
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              {tier.name}
                            </p>
                            <p className="text-xl font-bold text-accent">
                              {tier.price}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                        Samo wpięcie formularza ze strony w CRM kosztuje 299 zł
                        netto:{" "}
                        <Link
                          href="/integracje-api"
                          className="font-semibold text-accent hover:underline"
                        >
                          integracje
                        </Link>
                      </p>
                      <p className="mt-6 text-sm text-gray-500 dark:text-gray-500">
                        <Link
                          href="/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac"
                          className="text-accent hover:underline"
                        >
                          Automatyzacja CRM: od czego zacząć
                        </Link>
                        ,{" "}
                        <Link
                          href="/strefa-wiedzy/jakie-procesy-automatyzowac-najpierw"
                          className="text-accent hover:underline"
                        >
                          jakie procesy automatyzować najpierw
                        </Link>{" "}
                        i{" "}
                        <Link
                          href="/strefa-wiedzy/jak-zmapowac-proces-przed-automatyzacja"
                          className="text-accent hover:underline"
                        >
                          jak zmapować proces przed automatyzacją
                        </Link>
                        .
                      </p>
                    </div>
                  </section>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <section className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-10">
                        Najczęstsze pytania.
                      </h2>
                      <div className="space-y-4">
                        {faq.map((item) => (
                          <details
                            key={item.question}
                            className="group bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden"
                          >
                            <summary className="cursor-pointer px-6 py-5 flex items-center justify-between gap-4 list-none">
                              <span className="font-semibold text-gray-900 dark:text-white">
                                {item.question}
                              </span>
                              <svg
                                className="flex-shrink-0 transition-transform group-open:rotate-180"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M5 7l5 5 5-5"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </summary>
                            <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                              {item.answer}
                            </div>
                          </details>
                        ))}
                      </div>
                    </div>
                  </section>
                ),
              },
              {
                label: "Diagnoza",
                content: (
                  <section
                    id="diagnoza"
                    className="scroll-mt-20 py-10 lg:py-12"
                  >
                    <LandingForm
                      formId="diagnosis_lp_leadow"
                      heading="Sprawdźmy, gdzie tracisz leady"
                      intro="Napisz, skąd przychodzą leady i co robisz ręcznie. Odpowiemy, od czego zacząć."
                      submitLabel="Chcemy mapę pierwszej automatyzacji"
                    />
                  </section>
                ),
              },
            ]}
          />
        </div>
<KtoToWdrozy pytanie="Kto wdroży obsługę leadów: formularz, CRM i follow-up?">
<p>FluxLab, zdalnie w całej Polsce, w Twoim obecnym CRM. Zapytanie z formularza samo zakłada kontakt, dostaje opiekuna, a klient od razu dostaje odpowiedź mailem.</p>
<p>Formularz, CRM i mail w jednym kosztują 1 200 zł netto i są gotowe w 5 dni. Automatyczne przypomnienia po ofercie to {" "}<Link href="/automatyzacja-follow-up" className="text-accent underline underline-offset-2">od 1 800 zł netto</Link>. Wdrożenie prowadzi Paweł Iwanek.</p>
</KtoToWdrozy>
        <CTA naglowek="Sprawdź, czy Twoje leady mogą dostać odpowiedź w minutę" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
