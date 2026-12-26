import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import FormularzKrotki from "@/components/FormularzKrotki";
import PodgladCrm from "@/components/PodgladCrm";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = {
  title: "CRM dla firm leasingowych i brokerów leasingu | Fluxlab",
  description:
    "CRM dla firm leasingowych: lead do brokera, dane po NIP z CEIDG i KRS, scoring BIK/KRD za zgodą klienta, wniosek do leasingodawcy, prowizja.",
  openGraph: {
    title: "CRM dla firm leasingowych i brokerów leasingu | Fluxlab",
    description:
      "CRM dla firm leasingowych: lead do brokera, dane po NIP z CEIDG i KRS, scoring BIK/KRD za zgodą klienta, wniosek do leasingodawcy, prowizja.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja CRM dla firm leasingowych i finansowych",
      },
    ],
  },
  alternates: {
    canonical: "/automatyzacja-crm-leasing",
  },
};

const symptoms = [
  "Lead z porównywarki krąży po skrzynkach 24-48 h, zanim broker oddzwoni",
  "Handlowcy trzymają deale w Excelu i własnych folderach",
  "Wnioski do leasingodawców wypełniane ręcznie, każdy partner ma inny szablon",
  "Status decyzji przychodzi mailem i ktoś przepisuje go do CRM",
  "Prowizje liczone w Excelu na koniec miesiąca, z błędami",
];

const diagramSteps = [
  {
    n: "1",
    title: "Lead trafia do CRM",
    desc: "Wszystkie źródła na jednym wejściu, ze źródłem i UTM-ami.",
    accent: false,
  },
  {
    n: "2",
    title: "Wzbogacenie po NIP",
    desc: "GUS, CEIDG, KRS: branża, forma prawna, dane firmy.",
    accent: false,
  },
  {
    n: "3",
    title: "BIK / KRD po zgodzie klienta",
    desc: "Wstępny scoring zapisany w dealu. Broker dzwoni z kontekstem.",
    accent: true,
  },
  {
    n: "4",
    title: "Przypisanie do brokera",
    desc: "Po regionie, produkcie, jakości źródła i obciążeniu.",
    accent: false,
  },
  {
    n: "5",
    title: "Wniosek do leasingodawcy",
    desc: "Jednym kliknięciem, w szablonie konkretnego partnera.",
    accent: true,
  },
  {
    n: "6",
    title: "Status decyzji i prowizja",
    desc: "Status wraca do CRM sam, klient dostaje SMS. Prowizja liczy się po wypłacie.",
    accent: true,
  },
];

const faq = [
  {
    question: "Czym różni się CRM dla firm leasingowych od zwykłego CRM?",
    answer:
      "Zwykły CRM kończy się na leadzie. Branżowy prowadzi wniosek aż do wypłaty prowizji.",
  },
  {
    question: "Jak zautomatyzować scoring leasingowy w CRM?",
    answer:
      "Po zgodzie klienta CRM odpytuje BIK lub KRD przez API i zapisuje scoring w dealu. Wymaga to umowy z BIK lub KRD.",
  },
  {
    question: "Mamy własny CRM sprzed lat. Da się go spiąć?",
    answer:
      "Tak, jeśli ma API, eksport CSV albo dostęp do bazy. Łączymy go przez n8n, bez wymiany CRM.",
  },
  {
    question: "Czy musimy integrować się ze wszystkimi leasingodawcami?",
    answer:
      "Nie. Zaczynamy od 1-2 partnerów, którzy dają większość wolumenu. Gdy ktoś nie ma API, automatyzujemy wysyłkę dokumentów do jego portalu.",
  },
];

export default function AutomatyzacjaCrmLeasing() {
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

  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/automatyzacja-crm-leasing"
          items={[
            { label: "Automatyzacja CRM dla firm leasingowych i finansowych" },
          ]}
        />

        <section className="pt-16 pb-6 bg-gradient-to-b from-accent/10 to-transparent border-b border-gray-100 dark:border-gray-800">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <p className="section-label mb-3">Branża</p>
              <h1 className="h1-strony mb-6">
                CRM dla firm leasingowych, finansowych i brokerskich
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                CRM dla firm leasingowych prowadzi wniosek od leada do wypłaty
                prowizji: uzupełnia dane po NIP, wypełnia wniosek do
                leasingodawcy i pilnuje statusu decyzji.
              </p>
              <p className="mb-6 font-semibold text-gray-900 dark:text-white">
                Panel 499 zł netto miesięcznie za 3 osoby. Automatyzacja
                wniosków od 8 000 zł.
              </p>
              <FormularzKrotki
                formId="crm_leasing"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Zapytaj o CRM dla leasingu"
                opisPlaceholder="Ilu brokerów, ile wniosków miesięcznie?"
                przycisk="Wyślij, odpiszemy z ceną"
              />
            </div>
          </div>
        </section>

        <div className="container-wide py-12">
          <PodgladCrm wariant="leasing" />
        </div>


        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje strony automatyzacji CRM dla leasingu"
            tabs={[
              {
                label: "Problem",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-6">
                        Pipeline w głowie brokera, prowizje w Excelu
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                        Zwykły CRM (Pipedrive, HubSpot) nie łączy się z BIK,
                        portalami leasingodawców ani z prowizją
                        wieloskładnikową. Reszta pracy zostaje ręczna.
                      </p>
                      <ul className="space-y-3">
                        {symptoms.map((s) => (
                          <li
                            key={s}
                            className="flex items-start gap-3 bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-xl px-5 py-4"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                              {s}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ),
              },
              {
                label: "Koszt problemu",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-6">
                        Ile to kosztuje firmę 6-osobową
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                        Przykład: 4 brokerów i 2 osoby w backoffice, 800 leadów
                        i 80 wniosków miesięcznie, średnia prowizja 1 200 zł
                        netto.
                      </p>
                      <div className="grid sm:grid-cols-3 gap-4 mb-6">
                        <div className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                            Wolna reakcja na lead
                          </p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            ~14 400 zł/mies.
                          </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                            Ręczne wnioski
                          </p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            60 h/mies.
                          </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                            Łącznie
                          </p>
                          <p className="text-2xl font-bold text-accent">
                            ~25-35 tys. zł
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        Czy wdrożenie się spłaci, liczymy na Twoich danych
                        przed wyceną.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Jak to działa",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto mb-8">
                      <h2 className="h2-sekcji mt-4 mb-4">
                        Od leada do prowizji bez przepisywania
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        Wyróżnione kroki to miejsca, w których zwykły CRM się
                        kończy.
                      </p>
                    </div>
                    <ol className="relative max-w-3xl mx-auto space-y-3">
                      {diagramSteps.map((s) => (
                        <li
                          key={s.n}
                          className={`flex gap-4 items-start bg-white dark:bg-gray-800/80 border rounded-2xl p-5 ${
                            s.accent
                              ? "border-accent/40"
                              : "border-gray-100 dark:border-gray-700"
                          }`}
                        >
                          <div
                            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm tabular-nums ${
                              s.accent
                                ? "bg-accent-solid text-white"
                                : "bg-accent-light dark:bg-accent-dark-light text-accent"
                            }`}
                          >
                            {s.n}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {s.title}
                            </h3>
                            <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                              {s.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                ),
              },
              {
                label: "Cennik",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mt-4 mb-4">
                        Ile kosztuje wdrożenie
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                        Stała cena, kamienie milowe, pierwsze zlecenie przez Useme.
                        Zaczynamy od jednej pętli, której efekt da się zmierzyć.
                      </p>
                      <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            Pierwszy etap
                          </p>
                          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            8-15 tys. zł
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            Przypisywanie leadów, wzbogacenie, integracja z 1
                            leasingodawcą, SMS do klienta. 3-5 tygodni.
                          </p>
                        </div>
                        <div className="bg-white dark:bg-gray-800/60 border border-accent/30 rounded-2xl p-6">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            Pełna warstwa branżowa
                          </p>
                          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            25-60 tys. zł
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            Wszyscy partnerzy, scoring BIK/KRD, prowizje,
                            raporty. 3-6 miesięcy etapami.
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/automatyzacja-leadow-crm"
                        className="btn-secondary"
                      >
                        Zobacz pełny cennik automatyzacji CRM
                      </Link>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8 text-center">
                        Najczęstsze pytania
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
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-10 mb-3">
                        Powiązane
                      </h3>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link
                            href="/automatyzacja-leadow-crm"
                            className="text-accent hover:underline"
                          >
                            Automatyzacja leadów i CRM
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/automatyzacja-formularza-do-pipedrive"
                            className="text-accent hover:underline"
                          >
                            Automatyzacja Pipedrive
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/strefa-wiedzy/zapier-make-n8n-porownanie"
                            className="text-accent hover:underline"
                          >
                            Zapier, Make czy n8n
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <CTA naglowek="Sprawdź, ile wniosków leasingowych może prowadzić CRM bez przepisywania" />

      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
