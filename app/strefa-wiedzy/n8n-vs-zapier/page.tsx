import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import Tabs from "@/components/Tabs";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "Ile kosztuje n8n? 0 zł u siebie, chmura od 20 EUR | Fluxlab",
  description:
    "n8n cennik 2026: Community Edition darmowa, serwer ok. 25 zł/mies. bez limitu wykonań, n8n.cloud od 20 EUR. Zapier od 19,99 USD za 750 tasków.",
  openGraph: {
    title: "Ile kosztuje n8n? 0 zł u siebie, chmura od 20 EUR | Fluxlab",
    description:
      "n8n cennik 2026: Community Edition darmowa, serwer ok. 25 zł/mies. bez limitu wykonań, n8n.cloud od 20 EUR. Zapier od 19,99 USD za 750 tasków.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/n8n-vs-zapier.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/n8n-vs-zapier",
  },
};

export default function N8nVsZapierArticle() {
  const faqItems = [
    {
      question: "Czy n8n jest naprawdę darmowy?",
      answer:
        "Wersja Community Edition jest bezpłatna do użytku wewnętrznego na własnym serwerze. Płatne są n8n.cloud (od 20 EUR/mies. przy płatności rocznej) i Enterprise Edition (SSO, role, log audytowy).",
    },
    {
      question: "Ile kosztuje n8n?",
      answer:
        "Community Edition na własnym serwerze: ok. 25 zł/mies. za VPS, bez limitu wykonań. n8n.cloud od 20 EUR/mies. przy płatności rocznej. Opieka u nas od 190 zł/mies.",
    },
    {
      question: "Ile kosztuje Zapier?",
      answer:
        "Plan Professional 19,99 USD/mies. za 750 tasków, Team 69 USD za 2 000. Przy 50 000 tasków miesięcznie to 289 do 434 USD/mies.",
    },
    {
      question: "Czy łatwo migrować z Zapiera do n8n?",
      answer:
        "Nie ma automatycznego importu, scenariusze trzeba odbudować. Dla 10-20 Zapów to zwykle 3-5 dni pracy. Najlepiej migrować etapami, od Zapów zużywających najwięcej tasków.",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs href="/strefa-wiedzy/n8n-vs-zapier"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "n8n vs Zapier" },
          ]}
        />

        <section className="pt-10 pb-10">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="h1-artykulu mt-4">
              Ile kosztuje n8n? Cennik i porównanie z Zapierem
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              n8n kosztuje 0 zł na własnym serwerze (płacisz ok. 25 zł
              miesięcznie za VPS) albo od 20 EUR miesięcznie w chmurze n8n.
              Zapier liczy każdy krok, więc przy dużym ruchu wychodzi drożej.
            </p>
            <table className="mt-8 w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <caption className="sr-only">Cennik n8n</caption>
              <tbody className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
                {[
                  ["n8n na własnym serwerze", "bez limitu wykonań", "ok. 25 zł/mies."],
                  ["n8n.cloud Starter", "2 500 wykonań, płatne rocznie", "20 EUR/mies."],
                  ["n8n.cloud Pro", "10 000 wykonań, płatne rocznie", "50 EUR/mies."],
                ].map(([nazwa, zakres, cena]) => (
                  <tr key={nazwa}>
                    <th scope="row" className="py-3 pr-3 font-semibold text-gray-900 dark:text-white">
                      {nazwa}
                      <span className="block font-normal text-gray-600 dark:text-gray-400">
                        {zakres}
                      </span>
                    </th>
                    <td className="whitespace-nowrap py-3 text-right font-semibold">
                      {cena}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-3 pr-3 font-semibold text-gray-900 dark:text-white">
                    <Link href="/wdrozenie-n8n-cena" className="text-accent underline underline-offset-2">
                      Wdrożenie n8n przez Fluxlab
                    </Link>
                    <span className="block font-normal text-gray-600 dark:text-gray-400">
                      jeden gotowy przepływ, jednorazowo
                    </span>
                  </th>
                  <td className="whitespace-nowrap py-3 text-right font-semibold">
                    od 790&nbsp;zł netto
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="container-wide pb-20 prose-justify">
          <Tabs
            ariaLabel="Rozdziały artykułu n8n vs Zapier"
            tabs={[
              {
                label: "Różnice i pricing",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Czym różni się n8n od Zapiera
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Zapier to usługa w chmurze w USA: zakładasz konto, łączysz
                        aplikacje, płacisz co miesiąc. Nie kontrolujesz serwera
                        ani drogi, którą płyną dane.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        n8n to platforma open-source. Uruchamiasz ją na własnym
                        serwerze albo w n8n.cloud. Interfejsem jest bliżej Make:
                        diagram, rozgałęzienia, pętle.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Gdzie jest realna oszczędność
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Zapier liczy taski: plan Professional za 19,99 USD/mies.
                        daje 750 tasków, Team za 69 USD/mies. daje 2 000. Przy
                        50 000 tasków miesięcznie to 289 do 434 USD/mies.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>
                          n8n self-hosted: ok. 25 zł/mies. za serwer plus
                          ewentualnie{" "}
                          <Link
                            href="/wdrozenie-n8n-cena"
                            className="text-accent hover:underline"
                          >
                            opieka od 190 zł/mies.
                          </Link>
                          , bez limitu wykonań
                        </li>
                        <li>n8n.cloud Starter: 20 EUR/mies. (płatne rocznie), 2 500 wykonań</li>
                        <li>n8n.cloud Pro: 50 EUR/mies. (płatne rocznie), 10 000 wykonań</li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        W n8n wykonanie to cały scenariusz. Ten sam scenariusz z
                        10 krokami to w Zapierze 10 tasków. Zanim zdecydujesz,
                        policz{" "}
                        <Link
                          href="/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji"
                          className="text-accent hover:underline"
                        >
                          ROI z automatyzacji
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Nauka, dane, integracje",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Start i utrzymanie
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        W Zapierze pierwsza automatyzacja działa po 15 minutach.
                        n8n self-hosted wymaga podstaw Linuksa i Dockera, reverse
                        proxy z SSL, codziennego backupu bazy, monitoringu i
                        regularnych aktualizacji.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Firma bez własnego IT potrzebuje do tego zewnętrznego
                        wsparcia albo n8n.cloud.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Kontrola danych
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        n8n self-hosted nie wypuszcza danych poza Twoją
                        infrastrukturę, a serwer w Polsce upraszcza zgodność z
                        RODO. Może też działać w sieci wewnętrznej i łączyć się z
                        CRM, ERP czy bazą księgową, które nie są wystawione na
                        zewnątrz.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Integracje
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Zapier ma ok. 6 000 integracji, n8n ok. 500. Popularne
                        systemy są w obu. Przy nietypowych n8n wygrywa modułem
                        HTTP Request i Code (JavaScript lub Python), które w
                        Zapierze są dopiero od planu Professional.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Skalowanie i decyzja",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <h2 className="h2-sekcji mb-6">
                        Co się dzieje, gdy wolumen rośnie
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Koszt Zapiera rośnie z liczbą operacji, przy 50 000 to 289 do 434 USD/mies. Koszt n8n rośnie z serwerem: VPS za
                        25 zł/mies. udźwignie kilka tysięcy wykonań dziennie.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Powyżej 50 000 wykonań miesięcznie n8n self-hosted jest
                        praktycznie zawsze tańszy, nawet z kosztem utrzymania.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Kiedy zostać przy Zapierze
                      </h2>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>Nikt w firmie nie zna Linuksa i nie chcesz płacić za utrzymanie</li>
                        <li>Wolumen jest mały, poniżej 1 000 tasków miesięcznie</li>
                        <li>Masz kilka prostych automatyzacji i liczy się szybki start</li>
                        <li>Nie musisz trzymać danych w UE ani łączyć systemów wewnętrznych</li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Kiedy żadne z nich: gdy proces powtarza się rzadziej niż raz w tygodniu, gdy gotowy program ma tę funkcję wbudowaną albo gdy reguł jest tyle, że lepszy będzie dedykowany kod.
                      </p>

                      <h2 className="h2-sekcji mb-6 mt-12">
                        Najczęstszy układ: hybryda
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Zapier lub Make do prostych automatyzacji w działach, n8n
                        do leadów,{" "}
                        <Link
                          href="/integracja-crm-z-erp"
                          className="text-accent hover:underline"
                        >
                          integracji CRM z ERP
                        </Link>{" "}
                        i raportów.
                        Narzędzie wybieramy dopiero po rozpisaniu procesu, od
                        tego zaczyna się{" "}
                        <Link
                          href="/automatyzacja-procesow-biznesowych"
                          className="text-accent hover:underline"
                        >
                          automatyzacja procesów biznesowych w firmie
                        </Link>
                        .
                      </p>

                      <div className="bg-accent/5 dark:bg-accent/10 border border-accent/20 rounded-2xl p-8 text-center mt-12">
                        <h2 className="h2-sekcji mb-6">
                          Chcesz n8n bez utrzymywania serwera?
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Wdrażamy n8n na Twoim serwerze albo zarządzamy nim za ciebie.
                        </p>
                        <Link href="/n8n" className="btn-primary">
                          Zobacz usługę n8n
                        </Link>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-10 lg:py-12">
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
                label: "Powiązane",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8">
                      <PrevNextArticle currentHref="/strefa-wiedzy/n8n-vs-zapier" />

                      <div className="mt-12">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Zobacz też
                        </h3>
                        <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
                          <li>
                            <Link
                              href="/strefa-wiedzy/make-vs-n8n"
                              className="text-accent hover:underline"
                            >
                              Make vs n8n, porównanie dla firm MŚP
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/n8n"
                              className="text-accent hover:underline"
                            >
                              n8n, wdrożenia i utrzymanie
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/zapier-make"
                              className="text-accent hover:underline"
                            >
                              Zapier i Make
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
        <CTA naglowek="Sprawdź, ile zaoszczędzisz po przejściu z Zapiera na n8n" />
      </main>
      <Footer />

      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Ile kosztuje n8n? Cennik i porównanie z Zapierem",
            description:
              "n8n cennik 2026: Community Edition darmowa, serwer ok. 25 zł/mies. bez limitu wykonań, n8n.cloud od 20 EUR. Zapier od 19,99 USD za 750 tasków.",
            datePublished: "2026-04-19",
            dateModified: dataZmiany("/strefa-wiedzy/n8n-vs-zapier", "2026-04-19"),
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
