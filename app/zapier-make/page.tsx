import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzKrotki from "@/components/FormularzKrotki";
import CTA from "@/components/CTA";
import CennikIPrzyklady from "@/components/CennikIPrzyklady";
import Breadcrumbs from "@/components/Breadcrumbs";
import KtoToWdrozy from "@/components/KtoToWdrozy";
import LandingForm from "@/components/LandingForm";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = {
  title: "Zapier vs Make, porównanie i wdrożenie | Fluxlab",
  description:
    "Zapier czy Make? Porównujemy cennik (zadania i operacje), integracje i limity, doradzamy wybór, także n8n, i wdrażamy workflow w Twojej firmie.",
  openGraph: {
    title: "Zapier vs Make, porównanie i wdrożenie | Fluxlab",
    description:
      "Zapier czy Make? Porównujemy cennik (zadania i operacje), integracje i limity, doradzamy wybór, także n8n, i wdrażamy workflow w Twojej firmie.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/zapier-make.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/zapier-make",
  },
};

const compare = [
  {
    name: "Zapier",
    desc: "Proste, liniowe przepływy i 7 000+ integracji. Szybkie wdrożenie.",
  },
  {
    name: "Make",
    desc: "Rozgałęzienia, pętle i obsługa błędów. Dla procesów wieloetapowych.",
  },
  {
    name: "Oba naraz",
    desc: "Zapier do prostych automatyzacji, Make do procesów operacyjnych.",
  },
];

const faq = [
  {
    question: "Czy Zapier jest lepszy od Make?",
    answer:
      "Zapier jest prostszy i ma więcej integracji. Make daje większą kontrolę nad logiką i bywa tańszy przy skali. Wybór zależy od procesu.",
  },
  {
    question: "Ile kosztuje Zapier vs Make?",
    answer:
      "Zapier rozlicza zadania, Make operacje. Przy dużej skali Make bywa wyraźnie tańszy.",
  },
  {
    question: "Kiedy zamiast Zapiera albo Make wybrać n8n?",
    answer:
      "Gdy wykonań jest dużo albo dane nie mogą opuszczać firmy. n8n na własnym serwerze kosztuje od ok. 25 zł miesięcznie bez limitu wykonań, Zapier od 19,99 USD za 750 tasków. Na początku pomagamy wybrać między wszystkimi trzema.",
  },
  {
    question: "Od czego zaczyna się wdrożenie?",
    answer:
      "Opisujesz proces, systemy i miesięczny wolumen. Odpowiadamy, czy lepszy będzie Zapier, Make czy n8n, i budujemy workflow dopasowany do tego procesu.",
  },
];

export default function ZapierMake() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/zapier-make"
          items={[{ label: "Zapier vs Make" }]}
        />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Usługa</p>
            <h1 className="h1-strony mb-6">Zapier vs Make</h1>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300">
              Pomagamy wybrać platformę i wdrażamy workflow, które oszczędzają
              czas.
            </p>
            <FormularzKrotki
              formId="zapier_make"
              zawsze
              bezTelefonu
              opisOpcjonalny
              naglowek="Bezpłatna wycena, pierwszy etap od 900 zł netto"
              opisPlaceholder="Co ma się dziać samo?"
              przycisk="Wyślij, odpiszemy z ceną"
            />
          </div>
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje porównania Zapier vs Make"
            tabs={[
              {
                label: "Kiedy co",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-4xl mx-auto">
                      <h2 className="h2-sekcji mb-10">
                        Kiedy Zapier, kiedy Make
                      </h2>
                      <div className="grid md:grid-cols-3 gap-6">
                        {compare.map((item) => (
                          <div
                            key={item.name}
                            className="card-lift rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-7"
                          >
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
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
                            <summary className="cursor-pointer p-6 flex items-center justify-between gap-4 text-gray-900 dark:text-white font-medium list-none">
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
                            <div className="px-6 pb-6 text-sm text-gray-500 dark:text-gray-400">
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
                        formId="diagnosis_zapier_make"
                        heading="Dobierz narzędzie do procesu"
                        intro="Opisz proces, systemy i wolumen. Odpowiemy, czy lepszy będzie Zapier, Make czy n8n."
                        submitLabel="Dobierz narzędzie"
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <CennikIPrzyklady
          tytul="Cennik wdrożenia"
          cennik={[
            {
              nazwa: "Dwa systemy, jeden kierunek",
              cena: "299–990 zł",
              opis: "Np. zamówienie ze sklepu do arkusza albo faktura do księgowości.",
            },
            {
              nazwa: "Pierwszy etap automatyzacji",
              cena: "900–1 500 zł",
              opis: "Jeden proces od początku do końca, gotowy w 5 dni roboczych.",
            },
            {
              nazwa: "Cała ścieżka",
              cena: "od 2 500 zł",
              opis: "Kilka etapów, powiadomienia i obsługa błędów.",
            },
          ]}
          uwaga={
            <>
              Ceny netto. Abonament Zapiera albo Make płacisz bezpośrednio im.{" "}
              <Link
                href="/strefa-wiedzy/zapier-make-n8n-porownanie"
                className="text-accent hover:underline"
              >
                Porównanie Zapier, Make i n8n
              </Link>
            </>
          }
          przyklady={[
            "Oferty firmy na stronie partnera, leady z etykietą źródła",
            "Wybór aut do zakupu z tysięcy ogłoszeń",
          ]}
          wstep="Zbudował je Paweł Iwanek, który prowadzi też Twoje wdrożenie. Oba przykłady to własny kod, nie Zapier ani Make."
        />
<KtoToWdrozy pytanie="Kto wdraża automatyzacje w Make i Zapierze?">
<p>FluxLab, zdalnie w całej Polsce. Najpierw sprawdzamy, czy przy Twojej liczbie operacji taniej wyjdzie Zapier, Make czy n8n, potem budujemy przepływ na Twoim koncie.</p>
<p>Połączenie dwóch systemów w jedną stronę to 299 do 990 zł netto, pierwszy etap automatyzacji 900 do 1 500 zł. Wdrożenie prowadzi Paweł Iwanek.</p>
</KtoToWdrozy>
        <CTA naglowek="Sprawdź, które narzędzie lepiej obsłuży Twój proces" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Zapier vs Make, wdrożenie automatyzacji",
            description:
              "Zapier czy Make? Porównujemy cennik (zadania i operacje), integracje i limity, doradzamy wybór, także n8n, i wdrażamy workflow w Twojej firmie.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Automatyzacja procesów biznesowych",
            url: "https://fluxlab.pl/zapier-make",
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
