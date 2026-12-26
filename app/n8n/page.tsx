import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import Tabs from "@/components/Tabs";
import { WDROZENIA } from "@/lib/wdrozenia";

export const metadata: Metadata = {
  title: "n8n, automatyzacja workflow z pełną kontrolą | Fluxlab",
  description:
    "Wdrażamy automatyzacje na n8n: self-hosted albo cloud, integracje API, webhooki, własne nody. Alternatywa dla Zapiera i Make z kontrolą nad serwerem.",
  openGraph: {
    title: "n8n, automatyzacja workflow z pełną kontrolą | Fluxlab",
    description:
      "Wdrażamy automatyzacje na n8n: self-hosted albo cloud, integracje API, webhooki, własne nody. Alternatywa dla Zapiera i Make z kontrolą nad serwerem.",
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
    canonical: "/n8n",
  },
};

const offer = [
  "CRM, ERP, bazy danych i dowolne API w jednym workflow.",
  "Webhooki i własna logika w JavaScript lub Pythonie.",
  "Self-hosted lub cloud, dane zostają u ciebie.",
];

const cennik = [
  {
    nazwa: "Prosty przepływ",
    cena: "790–1 500 zł",
    opis: "Dwa systemy, jeden kierunek, np. formularz do CRM z powiadomieniem.",
  },
  {
    nazwa: "Komplet startowy",
    cena: "2 400 zł",
    opis: "n8n na Twoim serwerze, trzy przepływy, alert o awarii i pierwszy miesiąc opieki.",
  },
  {
    nazwa: "Rozbudowany przepływ",
    cena: "1 500–3 500 zł",
    opis: "Kilka systemów, warunki, własny kod albo agent AI na Twoich danych.",
  },
];

const PRZYKLADY = [
  "Wybór aut do zakupu z tysięcy ogłoszeń",
  "Wniosek leasingowy wypełniany z CRM",
].flatMap((t) => WDROZENIA.filter((w) => w.tytul === t));

const faq = [
  {
    question: "Czym n8n różni się od Zapier i Make?",
    answer:
      "Działa na własnym serwerze, pozwala pisać kod i nie płacisz za każde wykonanie.",
    anchor: "nie płacisz za każde wykonanie",
  },
  {
    question: "Czy możemy przenieść automatyzacje z Zapier/Make?",
    answer:
      "Tak. Większość scenariuszy odtworzymy w n8n i przy okazji uprościmy.",
  },
  {
    question: "Ile to kosztuje?",
    answer:
      "Pojedynczy przepływ n8n od 790 zł netto (prosty 790 do 1 500 zł, rozbudowany 1 500 do 3 500 zł), komplet startowy z serwerem i trzema przepływami 2 400 zł, opieka 190 zł miesięcznie albo zero. Jeśli wolisz zacząć od diagnozy procesu, jest pierwszy krok automatyzacji: jeden etap za 900, 1 200 albo 1 500 zł netto, gotowy w 5 dni. Diagnoza przed wyceną: 0 zł.",
  },
];

export default function N8nPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/n8n" items={[{ label: "Automatyzacja w n8n" }]} />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Usługa</p>
            <h1 className="h1-strony mb-6">Automatyzacja z n8n</h1>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300">
              Łączymy systemy i API: workflow od 790 zł netto, diagnoza gratis.
            </p>
            <FormularzKrotki
              formId="krotki_n8n"
              zawsze
              bezTelefonu
              naglowek="Odpiszemy z ceną i terminem"
              opisPlaceholder="Jakie systemy połączyć?"
              przycisk="Wyślij, bezpłatna wycena"
            />
          </div>
        </section>


        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje usługi automatyzacji z n8n"
            tabs={[
              {
                label: "Co oferujemy",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-10">Co oferujemy</h2>
                      <ul className="space-y-5">
                        {offer.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-4 text-lg text-gray-700 dark:text-gray-300"
                          >
                            <span
                              className="shrink-0 mt-1 w-2.5 h-2.5 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <h2 className="h2-sekcji mt-14 mb-6">Cennik n8n, netto</h2>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {cennik.map((c) => (
                          <div
                            key={c.nazwa}
                            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/60"
                          >
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                              {c.nazwa}
                            </h3>
                            <p className="mt-2 whitespace-nowrap text-2xl font-bold text-accent">
                              {c.cena}
                            </p>
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                              {c.opis}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                        Licencja n8n na własnym serwerze 0 zł, serwer 30–90 zł
                        miesięcznie, opieka 190 zł miesięcznie albo zero.{" "}
                        <Link
                          href="/wdrozenie-n8n-cena"
                          className="text-accent hover:underline"
                        >
                          Policz swój koszt
                        </Link>
                      </p>

                      <h2 className="h2-sekcji mt-14 mb-3">
                        Automaty, które już działają
                      </h2>
                      <p className="mb-6 text-gray-600 dark:text-gray-400">
                        Zbudował je Paweł Iwanek, który prowadzi też Twoje
                        wdrożenie. Narzędzie dobieramy do zadania: raz jest to
                        n8n, raz własny kod.
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {PRZYKLADY.map((w) => (
                          <div
                            key={w.tytul}
                            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/60"
                          >
                            <p className="text-2xl font-bold text-accent">
                              {w.liczba}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {w.liczbaOpis}
                            </p>
                            <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                              {w.tytul}
                            </h3>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                              {w.efekt}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                        Kod przykładowego przepływu z oceną leadów:{" "}
                        <a
                          href="https://github.com/rodorn/fluxlab-n8n-lead-workflow"
                          target="_blank"
                          rel="noopener"
                          className="text-accent hover:underline"
                        >
                          GitHub
                        </a>
                        . Więcej na stronie{" "}
                        <Link
                          href="/realizacje"
                          className="text-accent hover:underline"
                        >
                          realizacji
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
                      <h2 className="h2-sekcji mb-10">Częste pytania</h2>
                      <div className="space-y-4">
                        {faq.map((item) => (
                          <details
                            key={item.question}
                            className="group card-lift bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl"
                          >
                            <summary className="flex items-center justify-between cursor-pointer p-6 text-gray-900 dark:text-white font-medium list-none">
                              {item.question}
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
                            <div className="px-6 pb-6 text-sm text-gray-500 dark:text-gray-400">
                              {"anchor" in item && item.anchor ? (
                                <>
                                  {item.answer.split(item.anchor)[0]}
                                  <Link
                                    href="/wdrozenie-n8n-cena"
                                    className="text-accent hover:underline"
                                  >
                                    {item.anchor}
                                  </Link>
                                  {item.answer.split(item.anchor)[1]}
                                </>
                              ) : (
                                item.answer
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
                content: (
                  <div id="diagnoza" className="scroll-mt-20 py-10 lg:py-12">
                    <div className="container-wide">
                      <LandingForm
                        formId="diagnosis_n8n"
                        heading="Sprawdźmy Twój workflow w n8n"
                        intro="Napisz, jakie systemy łączymy i w jakim wolumenie. Odeślemy wstępną propozycję."
                        submitLabel="Chcemy diagnozę workflow n8n"
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <CTA naglowek="Sprawdź, czy n8n pasuje do procesów w Twojej firmie" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatyzacja z n8n",
            description:
              "Wdrażamy automatyzacje na n8n: self-hosted albo cloud, integracje API, webhooki, własne nody. Alternatywa dla Zapiera i Make z kontrolą nad serwerem.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/n8n",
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
