import type { Metadata } from "next";
import Link from "next/link";
import ZdjecieArtykulu from "@/components/ZdjecieArtykulu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import Tabs from "@/components/Tabs";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "n8n vs Make 2026: ceny i co wybrać w firmie | Fluxlab",
  description:
    "n8n vs Make 2026: Make Core od 9 USD za 10 tys. operacji, n8n na własnym serwerze od 30 zł miesięcznie. Co wybrać w małej firmie.",
  openGraph: {
    title: "n8n vs Make 2026: ceny i co wybrać w firmie | Fluxlab",
    description:
      "n8n vs Make 2026: Make Core od 9 USD za 10 tys. operacji, n8n na własnym serwerze od 30 zł miesięcznie. Co wybrać w małej firmie.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/make-vs-n8n.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/make-vs-n8n",
  },
};

export default function MakeVsN8nArticle() {
  const faqItems = [
    {
      question: "Czy Make jest tańszy od n8n.cloud?",
      answer:
        "Przy małym wolumenie zwykle tak. Make liczy każdy moduł jako operację, n8n cały scenariusz jako jedno wykonanie, więc przy scenariuszach z 5 do 10 modułów n8n często wychodzi taniej.",
    },
    {
      question: "Czy n8n self-hosted jest tańszy od Make?",
      answer:
        "Powyżej ok. 50 000 operacji miesięcznie tak. Serwer to 30 do 90 zł/mies., do tego utrzymanie: 1 do 3 godzin pracy miesięcznie.",
    },
    {
      question: "Czy Make jest łatwiejszy w nauce niż n8n?",
      answer:
        "Trochę. Make ma bardziej dopracowany interfejs i więcej poradników. n8n jest bliżej programowania, co dla osoby technicznej jest zaletą.",
    },
    {
      question: "Co z RODO i lokalizacją danych?",
      answer:
        "Make i n8n.cloud mają serwery w UE. Najpełniejszą kontrolę daje n8n na własnym serwerze w Polsce, polecany w branżach regulowanych.",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs href="/strefa-wiedzy/make-vs-n8n"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Make vs n8n" },
          ]}
        />
        <ZdjecieArtykulu slug="make-vs-n8n" />

        {/* Kompaktowy nagłówek */}
        <section className="pt-16 pb-6">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="h1-artykulu mt-4">
              Make vs n8n, porównanie dla firm MŚP
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Make vs n8n w skrócie: oba to wizualne platformy automatyzacji z mocną logiką. Różnią je
              model dostarczania, koszt przy wzroście i miejsce, w którym leżą
              Twoje dane.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20 prose-justify">
          <Tabs
            ariaLabel="Rozdziały artykułu Make vs n8n"
            tabs={[
              {
                label: "Koszt",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Make czy n8n: porównanie kosztów
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Make to czeski SaaS, działa tylko w chmurze. n8n to
                        platforma open-source z Berlina: chmura n8n.cloud albo
                        własny serwer.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>Make Core: od ok. 9 USD/mies. za 10 000 operacji</li>
                        <li>n8n.cloud Starter: od ok. 24 EUR/mies. za 2 500 wykonań</li>
                        <li>
                          n8n self-hosted: licencja 0 zł, serwer 30 do 90 zł/mies.
                          plus utrzymanie
                        </li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Do ok. 10 tys. wykonań miesięcznie Make i n8n.cloud
                        kosztują podobnie. Powyżej 30 tys. wyraźnie wygrywa n8n
                        na własnym serwerze, bo koszt rośnie z serwerem, a nie z
                        liczbą operacji.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Do abonamentu dochodzi praca: u nas od 790 zł za
                        przepływ, rozpisane na pozycje w{" "}
                        <Link
                          href="/wdrozenie-n8n-cena"
                          className="text-accent hover:underline"
                        >
                          cenniku wdrożenia n8n
                        </Link>
                        . Jeśli płacisz już za operacje w Make, policz, ile
                        zostanie po przeniesieniu scenariuszy:{" "}
                        <Link
                          href="/tansze-automatyzacje"
                          className="text-accent hover:underline"
                        >
                          tańsze automatyzacje bez opłat za kroki
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Różnice",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Nauka i elastyczność
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Make ma dopracowany interfejs i więcej poradników, pierwszy
                        scenariusz zbudujesz w niecałą godzinę. n8n jest bliżej
                        programisty: kod JavaScript w scenariuszu, własne moduły,
                        wersjonowanie w gicie.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Przy 10 do 30 scenariuszach możliwości są podobne. Różnica
                        rośnie przy 50+ scenariuszach i osobnych środowiskach.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Dane i utrzymanie
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Make i n8n.cloud trzymają dane w UE i wystarczają do RODO
                        w większości firm. n8n na własnym serwerze daje pełną
                        kontrolę, ale ktoś musi dbać o aktualizacje, kopie
                        zapasowe i monitoring. To 1 do 3 godzin miesięcznie, o
                        ile ktoś zna Linuxa i Dockera. Przy danych wrażliwych
                        pomagają{" "}
                        <Link
                          href="/integracje-api"
                          className="text-accent hover:underline"
                        >
                          integracje API
                        </Link>
                        {" "}w jednej sieci.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Co wybrać",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Kiedy Make, a kiedy n8n
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Wybierz Make, gdy:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>nie masz osoby technicznej,</li>
                        <li>wolumen nie przekracza 30 000 operacji miesięcznie,</li>
                        <li>chcesz ruszyć w tym tygodniu.</li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Wybierz n8n, gdy:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>masz osobę techniczną albo partnera od infrastruktury,</li>
                        <li>koszty Make przekraczają ok. 50 USD miesięcznie,</li>
                        <li>
                          łączysz systemy wewnętrzne albo branża wymaga pełnej
                          kontroli nad danymi.
                        </li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Kiedy żadne z nich: gdy proces powtarza się rzadziej niż raz w tygodniu, gdy gotowy program ma tę funkcję wbudowaną albo gdy reguł jest tyle, że lepszy będzie dedykowany kod.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Pełny obraz:{" "}
                        <Link
                          href="/strefa-wiedzy/zapier-make-n8n-porownanie"
                          className="text-accent hover:underline"
                        >
                          Zapier vs Make vs n8n
                        </Link>
                        .
                      </p>

                      <div className="bg-accent/5 dark:bg-accent/10 border border-accent/20 rounded-2xl p-8 text-center mt-12">
                        <h2 className="h2-sekcji mb-6">
                          Make czy n8n? Pomożemy dobrać i wdrożyć.
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Krótka rozmowa o Twojej skali i procesach.
                        </p>
                        <Link href="/automatyzacja-procesow-biznesowych" className="btn-primary">
                          Zobacz usługę automatyzacji procesów
                        </Link>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        FAQ
                      </h2>
                      <div className="space-y-4">
                        {faqItems.map((item, index) => (
                          <details
                            key={index}
                            className="group rounded-2xl border border-gray-200 dark:border-gray-700"
                          >
                            <summary className="flex cursor-pointer items-center justify-between p-6 text-gray-900 dark:text-white font-medium">
                              {item.question}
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
                              {item.answer}
                            </p>
                          </details>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "Kontakt",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <PrevNextArticle currentHref="/strefa-wiedzy/make-vs-n8n" />

                      <CTA naglowek="Sprawdź, czy do Twojego procesu lepiej pasuje Make, czy n8n" />

                      <div className="mt-12">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Usługi
                        </h3>
                        <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
                          <li>
                            <Link
                              href="/zapier-make"
                              className="text-accent hover:underline"
                            >
                              Zapier i Make
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/n8n"
                              className="text-accent hover:underline"
                            >
                              n8n, wdrożenia
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/automatyzacja-leadow-crm"
                              className="text-accent hover:underline"
                            >
                              Automatyzacja CRM
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </main>
      <Footer />

      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Make vs n8n, porównanie dla firm MŚP",
            description:
              "n8n vs Make 2026: Make Core od 9 USD za 10 tys. operacji, n8n na własnym serwerze od 30 zł miesięcznie. Co wybrać w małej firmie.",
            datePublished: "2026-04-19",
            dateModified: dataZmiany("/strefa-wiedzy/make-vs-n8n", "2026-04-19"),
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
            mainEntity: faqItems.map((item) => ({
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
    </>
  );
}
