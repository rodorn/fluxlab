import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzKrotki from "@/components/FormularzKrotki";
import CTA from "@/components/CTA";
import CennikIPrzyklady from "@/components/CennikIPrzyklady";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import Tabs from "@/components/Tabs";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automatyzacja Salesforce, integracje i rozbudowa | Fluxlab",
  description:
    "Projektujemy i wdrażamy automatyzacje Salesforce: integracje przez API, logika w Apex i Flow, webhooki, hurtownie danych i koniec ręcznej pracy.",
  openGraph: {
    title: "Automatyzacja Salesforce, integracje i rozbudowa | Fluxlab",
    description:
      "Projektujemy i wdrażamy automatyzacje Salesforce: integracje przez API, logika w Apex i Flow, webhooki, hurtownie danych i koniec ręcznej pracy.",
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
    canonical: "/automatyzacja-salesforce",
  },
};

const offer = [
  {
    title: "Proces sprzedaży",
    desc: "Leady, przypisania i follow-upy odpalają się same, z kontrolą wymaganych danych.",
  },
  {
    title: "Integracje przez API",
    desc: "ERP, księgowość i e-commerce spięte z Salesforce w czasie rzeczywistym.",
  },
  {
    title: "Apex, Flow i raporty",
    desc: "Walidacje, triggery i dashboardy dla zarządu zamiast ręcznej pracy.",
  },
];

const faq = [
  {
    question: "Co automatyzujemy w Salesforce?",
    answer:
      "Proces sprzedaży: leady, przypisania i follow-upy odpalają się same, z kontrolą wymaganych danych. Integracje przez API z ERP, księgowością i e-commerce. Walidacje, triggery i dashboardy w Apex i Flow zamiast ręcznej pracy.",
  },
  {
    question: "Czy spinacie Salesforce z ERP i księgowością?",
    answer:
      "Tak. Łączymy Salesforce z ERP, księgowością i e-commerce przez API i webhooki, w czasie rzeczywistym. Dane wpisane raz trafiają do pozostałych systemów bez kopiowania.",
  },
  {
    question: "Od czego zaczynamy współpracę?",
    answer:
      "Od diagnozy procesu. Opisujesz, gdzie gubią się dane i co handlowcy klikają ręcznie. Odpowiadamy, co da największy efekt i w jakiej kolejności to wdrożyć.",
  },
  {
    question: "Czy Salesforce ma sens dla małej firmy?",
    answer:
      "Dla zespołu sprzedaży od 1 do 10 osób z klasycznym procesem zwykle lepiej sprawdzi się Pipedrive lub HubSpot. Salesforce wygrywa przy złożonym modelu danych, wielu kanałach i sprzedaży enterprise.",
  },
];

export default function AutomatyzacjaSalesforce() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs
          href="/automatyzacja-salesforce"
          items={[{ label: "Automatyzacja Salesforce" }]}
        />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto relative text-center">
            <div>
              <p className="section-label mb-3">Usługa</p>
              <h1 className="h1-strony mb-6">
                Automatyzacja i integracje Salesforce
              </h1>
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 max-w-xl mx-auto">
                Dokładamy do wdrożonego Salesforce to, czego nie da się
                wyklikać: integracje przez API, Flow, Apex i raporty.
              </p>
              <FormularzKrotki
                formId="salesforce"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Bezpłatna wycena, pierwszy etap od 900 zł netto"
                opisPlaceholder="Z czym połączyć Salesforce?"
                przycisk="Wyślij, odpiszemy z ceną"
              />
            </div>
          </div>
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje oferty automatyzacji Salesforce"
            tabs={[
              {
                label: "Co automatyzujemy",
                content: (
                  <section className="py-10 lg:py-12">
                    <h2 className="h2-sekcji mb-12 max-w-2xl mx-auto text-center">
                      Co automatyzujemy
                    </h2>
                    <div className="grid sm:grid-cols-3 gap-6 max-w-5xl">
                      {offer.map((item) => (
                        <div
                          key={item.title}
                          className="card-lift bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-8"
                        >
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <section className="py-10 lg:py-12 max-w-3xl mx-auto">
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
                          <p className="px-6 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                            {item.answer}
                          </p>
                        </details>
                      ))}
                    </div>
                    <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 text-center">
                      Więcej o kosztach i progu opłacalności:{" "}
                      <Link
                        href="/strefa-wiedzy/salesforce-dla-malej-firmy"
                        className="text-accent hover:underline"
                      >
                        Salesforce dla małej firmy, czy warto
                      </Link>
                      .
                    </p>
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
                      formId="diagnosis_salesforce"
                      heading="Sprawdźmy Twój proces w Salesforce"
                      intro="Napisz, gdzie gubią się dane i co handlowcy klikają ręcznie. Odpowiemy, co da największy efekt."
                      submitLabel="Chcemy diagnozę procesu Salesforce"
                    />
                  </section>
                ),
              },
            ]}
          />
        </div>
        <CennikIPrzyklady
          tytul="Cennik integracji z CRM"
          cennik={[
            {
              nazwa: "Formularz ze strony do CRM",
              cena: "299 zł",
              opis: "Zapytanie zakłada kontakt i szansę sprzedaży. Płatność jednorazowa.",
            },
            {
              nazwa: "Pierwszy etap automatyzacji",
              cena: "900–1 500 zł",
              opis: "Jeden proces od początku do końca, gotowy w 5 dni roboczych.",
            },
            {
              nazwa: "Połączenie CRM z ERP",
              cena: "od 1 900 zł",
              opis: "Klienci, oferty i zamówienia bez przepisywania między systemami.",
            },
          ]}
          uwaga={
            <>
              Ceny netto. Cała ścieżka obsługi zapytania od 2 500 zł.{" "}
              <Link
                href="/integracja-crm-z-erp"
                className="text-accent hover:underline"
              >
                Policz połączenie CRM z ERP
              </Link>
            </>
          }
          przyklady={[
            "Wniosek leasingowy wypełniany z CRM",
            "Oferty firmy na stronie partnera, leady z etykietą źródła",
          ]}
          wstep="Zbudował je Paweł Iwanek, który prowadzi też Twoje wdrożenie. W obu CRM-em był Pipedrive, zasada połączenia przez API jest ta sama."
        />
        <CTA naglowek="Sprawdź, co w Twoim Salesforce da się zautomatyzować bez dużego wdrożenia" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatyzacja Salesforce",
            description:
              "Projektujemy i wdrażamy automatyzacje Salesforce: integracje przez API, logika w Apex i Flow, webhooki, hurtownie danych i koniec ręcznej pracy.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/automatyzacja-salesforce",
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((q) => ({
              "@type": "Question",
              name: q.question,
              acceptedAnswer: { "@type": "Answer", text: q.answer },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
