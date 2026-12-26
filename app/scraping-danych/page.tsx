import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import Tabs from "@/components/Tabs";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import CzyDaSieSpiac from "@/components/CzyDaSieSpiac";

export const metadata: Metadata = {
  title: "Scraping danych na zlecenie, od 49 zł netto | Fluxlab",
  description:
    "Web scraping stron, PDF-ów i maili: najpierw darmowa próbka, cały zbiór od 49 zł netto w Excelu lub CSV. Cykliczne odświeżanie od 99 zł netto miesięcznie.",
  alternates: { canonical: "/scraping-danych" },
  openGraph: {
    title:
      "Scraping danych na zlecenie, od 49 zł netto | Fluxlab",
    description:
      "Web scraping stron, PDF-ów i maili: najpierw darmowa próbka, cały zbiór od 49 zł netto w Excelu lub CSV. Cykliczne odświeżanie od 99 zł netto miesięcznie.",
    locale: "pl_PL",
    type: "website",
    images: ["/og?t=Scraping%20i%20ekstrakcja%20danych%2C%20web%2C%20PDF%2C%20maile%2C%20dokumenty%20%7C%20Fluxlab"],
  },
};

const sourceTypes = [
  {
    title: "Web scraping",
    examples: "Ceny, oferty konkurencji, katalogi.",
  },
  {
    title: "PDF i dokumenty",
    examples: "Faktury, umowy, raporty, także skany.",
  },
  {
    title: "Maile",
    examples: "Zapytania ofertowe i zamówienia.",
  },
  {
    title: "Dokumenty Office",
    examples: "Wiele arkuszy w jednym schemacie.",
  },
];

const probka = [
  ["Wiertarka A‑100", "349,00 zł", "w magazynie", "26.12"],
  ["Szlifierka B‑20", "219,00 zł", "3 sztuki", "26.12"],
  ["Pilarka C‑7", "589,00 zł", "brak", "26.12"],
];

const gotowe = [
  "/pilnowanie-cen-konkurencji",
  "/nowe-spolki-w-branzy-i-regionie",
  "/zamowienia-publiczne-bzp",
].flatMap((href) => PRODUCTS.filter((p) => p.href === href));

const faq = [
  {
    question: "Ile kosztuje scraping danych?",
    answer:
      "Jednorazowy zbiór z jednego źródła od 49 zł, wynik w XLSX lub CSV. Odświeżanie cykliczne od 99 zł miesięcznie. Źródło trudne wyceniamy po sprawdzeniu, czy da się je zebrać legalnie i stabilnie.",
  },
  {
    question: "Czy scraping jest legalny?",
    answer:
      "Publiczne strony zgodnie z regulaminem i robots.txt, tak. Treści za logowaniem albo płatne, nie. Gdy widzimy ryzyko, mówimy wprost.",
  },
  {
    question: "Co jeśli strona zmieni layout?",
    answer:
      "Każdy stały scraper ma monitoring i alerty. Poprawkę robimy w ramach wsparcia, zwykle w 1 do 2 dni.",
  },
  {
    question: "Czy dane są bezpieczne?",
    answer:
      "Tak. Dane trafiają do Twojej infrastruktury, dostęp mamy tylko na czas wdrożenia. NDA standardowo.",
  },
];

export default function ScrapingDanychPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/scraping-danych" items={[{ label: "Scraping danych" }]} />

        {/* Hero, kompaktowy */}
        <section
          aria-labelledby="hero-heading"
          className="relative pt-24 pb-12 overflow-hidden"
        >
          <div className="container-wide max-w-3xl mx-auto relative text-center">
            <div>
              <p className="section-label animate-fade-up-1 mb-4">Usługa</p>
              <h1
                id="hero-heading"
                className="h1-strony animate-fade-up-2 mb-6"
              >
                Scraping danych na zlecenie
              </h1>
              <p className="animate-fade-up-3 text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10 max-w-2xl">
                Web scraping stron, PDF-ów i maili od 49 zł netto. Pobieramy dane,
                które dziś ktoś kopiuje ręcznie, i zapisujemy je w Twoim CRM albo
                arkuszu.
              </p>
              <div data-poza-reklama="" className="animate-fade-up-4 flex flex-wrap items-center gap-4">
                <a
                  href="#probka-heading"
                  className="text-base font-semibold text-accent hover:underline"
                >
                  Zobacz, jak wygląda próbka
                </a>
              </div>
              <FormularzKrotki
                formId="krotki_scraping"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Najpierw darmowa próbka, cały zbiór od 49 zł netto"
                opisPlaceholder="Link albo opis: skąd i jakie dane"
                przycisk="Zamawiam darmową próbkę"
              />
            </div>
          </div>
        </section>


        <section className="container-wide pb-16" aria-labelledby="cennik-heading">
          <h2
            id="cennik-heading"
            className="h2-sekcji text-center"
          >
            Ile kosztuje web scraping
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600 dark:text-gray-300">
            Płacisz za dane, nie za godziny. Zbieranie robi automat.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Jednorazowy zbiór",
                price: "od 49 zł",
                desc: "Jedno źródło, wynik w XLSX lub CSV.",
              },
              {
                title: "Odświeżanie cykliczne",
                price: "od 99 zł miesięcznie",
                desc: "Zbiór odświeżany automatycznie, ze zmianami oznaczonymi.",
                accent: true,
              },
              {
                title: "Źródło trudne",
                price: "wycena po sprawdzeniu",
                desc: "Najpierw sprawdzamy, czy da się to zebrać legalnie i stabilnie.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className={`rounded-2xl border p-6 ${
                  c.accent
                    ? "border-accent/50 bg-accent/5"
                    : "border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40"
                }`}
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {c.title}
                </h3>
                <p className="mt-1 text-2xl font-bold text-accent">{c.price}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-2xl text-sm text-gray-500 dark:text-gray-400">
            Na start darmowa próbka kilkunastu rekordów, żebyś ocenił jakość
            przed zapłatą.
          </p>
        </section>

        <section className="container-wide pb-16" aria-labelledby="probka-heading">
          <h2 id="probka-heading" className="scroll-mt-24 h2-sekcji text-center">
            Tak wygląda próbka
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600 dark:text-gray-300">
            Przykład ze zmyślonymi danymi: ceny z katalogu sklepu, jeden wiersz
            na produkt.
          </p>
          <div className="mx-auto mt-6 max-w-3xl overflow-x-auto rounded-2xl border border-gray-200/80 dark:border-gray-800/80">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr>
                  {["Produkt", "Cena", "Dostępność", "Pobrano"].map((k) => (
                    <th key={k} scope="col" className="px-2 py-2.5 font-semibold first:pl-3 last:pr-3 sm:px-3">
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {probka.map((w) => (
                  <tr
                    key={w[0]}
                    className="border-t border-gray-200/80 dark:border-gray-800/80"
                  >
                    {w.map((k, i) => (
                      <td key={i} className="px-2 py-2.5 tabular-nums first:pl-3 last:pr-3 sm:px-3">
                        {k}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="container-wide pb-16" aria-labelledby="gotowe-heading">
          <h2 id="gotowe-heading" className="h2-sekcji text-center">
            Gotowe zbiory w abonamencie
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            {gotowe.map((p) => (
              <div key={p.name} className="karta-w-rzedzie flex">
                <ProductCard p={p} krotko />
              </div>
            ))}
          </div>
        </section>

        <section className="container-wide pb-16">
          <CzyDaSieSpiac biezacaStrona="/scraping-danych" />
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje oferty scrapingu danych"
            tabs={[
              {
                label: "Typy źródeł",
                content: (
                  <section
                    id="zrodla"
                    aria-labelledby="zrodla-heading"
                    className="py-10 lg:py-12"
                  >
                    <h2
                      id="zrodla-heading"
                      className="h2-sekcji mb-12 max-w-2xl mx-auto text-center"
                    >
                      4 typy źródeł, jeden pipeline
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {sourceTypes.map((src) => (
                        <div key={src.title}>
                          <article className="glass-card card-lift rounded-2xl p-7 h-full">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                              {src.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              {src.examples}
                            </p>
                          </article>
                        </div>
                      ))}
                    </div>
                  </section>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <section
                    id="faq"
                    aria-labelledby="faq-heading"
                    className="py-10 lg:py-12"
                  >
                    <div className="max-w-3xl mx-auto">
                      <h2
                        id="faq-heading"
                        className="h2-sekcji mb-8"
                      >
                        Częste pytania
                      </h2>
                      <div className="space-y-4">
                        {faq.map((item) => (
                          <details
                            key={item.question}
                            className="group bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl"
                          >
                            <summary className="flex items-center justify-between cursor-pointer p-6 text-gray-900 dark:text-white font-medium">
                              {item.question}
                              <svg
                                aria-hidden="true"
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
                            <div className="px-6 pb-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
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
                    aria-labelledby="diagnoza-heading"
                    className="scroll-mt-20 py-10 lg:py-12"
                  >
                    <h2 id="diagnoza-heading" className="sr-only">
                      Bezpłatna diagnoza scrapingu
                    </h2>
                    <LandingForm
                      formId="diagnosis_scraping"
                      heading="Bezpłatna diagnoza scrapingu"
                      intro="Opisz, jakich danych potrzebujesz i skąd. Wrócimy z odpowiedzią, czy da się je zebrać."
                      submitLabel="Zamawiam diagnozę"
                    />
                  </section>
                ),
              },
            ]}
          />
        </div>
      <CTA naglowek="Sprawdź, czy Twoje dane da się pobierać automatycznie" />
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Scraping i ekstrakcja danych",
            description:
              "Wyciągamy strukturalne dane ze stron, PDF-ów, maili i dokumentów. AI rozpoznaje pola, walidacja w czasie rzeczywistym, pipeline do CRM lub arkusza.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Scraping i ekstrakcja danych",
            url: "https://fluxlab.pl/scraping-danych",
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
