import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import Tabs from "@/components/Tabs";
import PrevNextArticle from "@/components/PrevNextArticle";
import KalkulatorDecyzji from "@/components/KalkulatorDecyzji";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "Automatyzacja vs zatrudnienie: porównanie kosztów | Fluxlab",
  description:
    "Etat z pensją 6 000 zł kosztuje firmę ok. 7 240 zł miesięcznie, wdrożenie automatu 3 500 zł netto jednorazowo. Porównanie kosztów i punkt zwrotu.",
  openGraph: {
    title: "Automatyzacja vs zatrudnienie: porównanie kosztów | Fluxlab",
    description:
      "Etat z pensją 6 000 zł kosztuje firmę ok. 7 240 zł miesięcznie, wdrożenie automatu 3 500 zł netto jednorazowo. Porównanie kosztów i punkt zwrotu.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/automatyzacja-vs-zatrudnienie.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/automatyzacja-vs-zatrudnienie",
  },
};

export default function AutomatyzacjaVsZatrudnienieArticle() {
  const faqItems = [
    {
      question:
        "Czy automatyzacja realnie zastępuje pracownika, czy tylko odciąża?",
      answer:
        "W większości firm odciąża. Przejmuje przepisywanie danych, przypomnienia, raporty i synchronizację systemów. Decyzje, rozmowy z klientem i wyjątki zostają przy człowieku.",
    },
    {
      question: "Ile kosztuje automatyzacja jednego procesu?",
      answer:
        "Pierwszy krok, czyli jeden etap procesu, to u nas 900, 1 200 albo 1 500 zł netto, zależnie od liczby integracji i wyjątków. To cena wejścia, cały proces może kosztować więcej. Narzędzia dla kilkunastu scenariuszy to zwykle 200 do 600 zł miesięcznie.",
    },
    {
      question: "Czy automatyzacja wymaga utrzymania?",
      answer:
        "Tak. Kilkanaście scenariuszy to zwykle 2 do 6 godzin pracy miesięcznie: zmiany w API dostawców i drobne poprawki. U nas opieka nad n8n kosztuje 190 zł netto miesięcznie.",
    },
    {
      question: "Czy kalkulator zastępuje wycenę?",
      answer:
        "Nie. Pokazuje, czy w ogóle warto rozmawiać o automatyzacji danego procesu. Wycena wymaga rozmowy o systemach, wyjątkach i dostępności API.",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/automatyzacja-vs-zatrudnienie"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Automatyzacja vs zatrudnienie" },
          ]}
        />

        <section className="pt-16 pb-6">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Automatyzacja vs zatrudnienie, co się bardziej opłaca w MŚP
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Wdrożenie za 3 500 zł netto kosztuje tyle, ile 2 miesiące ręcznej pracy po 40 godzin albo 11 miesięcy po 10 godzin, już po odjęciu utrzymania.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
                <thead className="text-gray-900 dark:text-white">
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 pr-4 font-semibold"></th>
                    <th className="py-2 pr-4 font-semibold">Etat (6 000 zł brutto)</th>
                    <th className="py-2 font-semibold">Automat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-2 pr-4">Koszt miesięczny</td>
                    <td className="py-2 pr-4">ok. 7 240 zł</td>
                    <td className="py-2">280 zł utrzymania</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Koszt jednorazowy</td>
                    <td className="py-2 pr-4">rekrutacja i wdrożenie</td>
                    <td className="py-2">do 3 500 zł netto</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Liczymy 60 zł za godzinę pracy i 280 zł utrzymania miesięcznie: opieka 190 zł, serwer do 90 zł. 3 500 zł to
              górna kwota rozbudowanego przepływu z naszego{" "}
              <Link href="/wdrozenie-n8n-cena" className="text-accent hover:underline">cennika n8n</Link>.
            </p>
            <div className="mt-6">
              <a href="#kalkulator" className="btn-primary">
                Otwórz kalkulator
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Do policzenia na kartce:{" "}
              <a href="/pobierz/arkusz-automatyzacja-czy-etat.pdf" className="text-accent hover:underline">
                arkusz porównania kosztów (PDF, 2 strony)
              </a>
              .
            </p>
          </div>
        </section>

        <div className="container-wide pb-8">
          <Tabs
            ariaLabel="Rozdziały artykułu"
            tabs={[
              {
                label: "Kalkulator",
                kotwica: "kalkulator",
                content: (
                  <div className="py-6 lg:py-8">
                    <NazwaNarzedzia href="/strefa-wiedzy/automatyzacja-vs-zatrudnienie" />
                    <KalkulatorDecyzji />
                    <p className="max-w-3xl mx-auto mt-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      Etat liczymy jako stawkę razy 168 godzin, czyli minimum
                      bez ZUS-u, urlopu i sprzętu. Jeśli automatyzacja wygrywa
                      nawet z tym minimum, po pełnym koszcie wygrywa tym
                      bardziej.
                    </p>
                  </div>
                ),
              },
              {
                label: "Koszty",
                kotwica: "koszty",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="mb-6 h2-sekcji">
                        Ile kosztuje etat, a ile automatyzacja
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Pensja 6 000 zł brutto na UoP to ok. 7 240 zł
                        miesięcznie po stronie pracodawcy. Z urlopem, sprzętem i
                        wdrożeniem roczny koszt juniora to 95 do 110 tys. zł.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Do tego dochodzi rekrutacja (15 do 30 godzin managera),
                        2 do 3 miesięcy niepełnej wydajności i rotacja 15 do 25%
                        rocznie.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>Pierwszy etap automatyzacji: od 900 zł netto</li>
                        <li>Prosty przepływ n8n: 790 do 1 500 zł netto</li>
                        <li>
                          Rozbudowany przepływ n8n: 1 500 do 3 500 zł netto
                        </li>
                        <li>Większy zakres: wycena po bezpłatnej diagnozie</li>
                        <li>
                          Opieka nad n8n: 190 zł netto miesięcznie albo zero, jeśli
                          prowadzisz go sam. Serwer: 30 do 90 zł miesięcznie
                        </li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Przykład: 40 godzin po 60 zł to 2 400 zł miesięcznie.
                        Wdrożenie za 3 500 zł netto, czyli górna kwota
                        rozbudowanego przepływu z naszego{" "}
                        <Link href="/wdrozenie-n8n-cena" className="text-accent hover:underline">cennika n8n</Link>
                        , z opieką za 190 zł i serwerem za 90 zł miesięcznie
                        kosztuje w pierwszym roku 6 860 zł. Ta sama praca ręcznie to 28 800 zł.
                        Zakładamy, że automat przejmuje całą tę pracę.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Ten sam rachunek z drugiej strony:{" "}
                        <Link
                          href="/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji"
                          className="text-accent hover:underline"
                        >
                          jak policzyć ROI z automatyzacji
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Jak zdecydować",
                kotwica: "framework",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="mb-6 h2-sekcji">
                        Cztery pytania, które rozstrzygają
                      </h2>
                      <ul className="list-disc pl-5 space-y-3 text-gray-600 dark:text-gray-400 mb-6">
                        <li>
                          <strong>Ile godzin miesięcznie?</strong> Poniżej 10
                          zostaw ręcznie. Od 10 do 40 wdrożenie za 3 500 zł
                          kosztuje tyle, ile 11 do 2 miesięcy tej pracy, licząc 60 zł
                          za godzinę i odejmując utrzymanie. Powyżej 80 zautomatyzuj większość i
                          dopełnij części etatu.
                        </li>
                        <li>
                          <strong>Rutyna czy osąd?</strong> Back-office to
                          głównie rutyna i dobrze się automatyzuje. Sprzedaż i
                          obsługa ważnych klientów wymagają człowieka.
                        </li>
                        <li>
                          <strong>Czy proces jest stabilny?</strong> Jeśli
                          zasady zmieniają się co tydzień, najpierw zatrudnij, a
                          po kilku miesiącach zautomatyzuj to, co się powtarza.
                        </li>
                        <li>
                          <strong>Jak szybko?</strong> Rekrutacja trwa 2 do 4
                          miesięcy, pilotaż automatyzacji 2 do 4 tygodni.
                        </li>
                      </ul>
                      <p className="text-gray-600 dark:text-gray-400">
                        Najczęściej wygrywa hybryda: jedna osoba plus
                        automatyzacja zamiast dwóch osób bez niej. Wyłączenie
                        scenariusza to kilka kliknięć, zwolnienie pracownika to
                        miesiące. Więcej w artykule o{" "}
                        <Link
                          href="/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac"
                          className="text-accent hover:underline"
                        >
                          automatyzacji CRM
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Ryzyka",
                kotwica: "ryzyka",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="mb-6 h2-sekcji">Ryzyka po obu stronach</h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Etat to rotacja, urlopy i L4, utrata wiedzy przy
                        odejściu oraz kosztowne zwolnienia przy spadku
                        koniunktury.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Automatyzacja psuje się przy zmianach API i narzędzi, a
                        błąd bez monitoringu potrafi działać tygodniami. Dlatego
                        ustawiamy alerty, dokumentację i jednego właściciela
                        scenariuszy.
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-8">
                        Zatrudnij, gdy praca wymaga relacji, negocjacji,
                        kreatywności albo codziennych decyzji. Automatyzacja
                        chaosu daje tylko szybszy chaos.
                      </p>
                      <div className="bg-accent/5 dark:bg-accent/10 border border-accent/20 rounded-2xl p-8 text-center">
                        <h2 className="mb-6 h2-sekcji">
                          Zatrudnić czy zautomatyzować?
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Bezpłatna diagnoza 30 min. Policzymy to dla Twojego
                          procesu.
                        </p>
                        <Link
                          href="/automatyzacja-procesow-biznesowych"
                          className="btn-primary"
                        >
                          Zobacz usługę automatyzacji procesów
                        </Link>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                kotwica: "faq",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="mb-6 h2-sekcji">FAQ</h2>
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
            ]}
          />
        </div>

        <section className="py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <PrevNextArticle currentHref="/strefa-wiedzy/automatyzacja-vs-zatrudnienie" />
          </div>
        </section>

        <CTA
          naglowek="Policzmy to dla Twojej firmy"
          opis="30 minut, konkretne liczby dla Twoich procesów."
        />

        <section className="py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Powiązane
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  href="/strefa-wiedzy/ile-kosztuje-automatyzacja-procesu"
                  className="text-accent hover:underline"
                >
                  Ile kosztuje automatyzacja procesu
                </Link>
              </li>
              <li>
                <Link
                  href="/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji"
                  className="text-accent hover:underline"
                >
                  Jak policzyć ROI z automatyzacji
                </Link>
              </li>
              <li>
                <Link
                  href="/strefa-wiedzy/automatyzacja-obslugi-klienta"
                  className="text-accent hover:underline"
                >
                  Automatyzacja obsługi klienta
                </Link>
              </li>
              <li>
                <Link
                  href="/strefa-wiedzy/ai-w-automatyzacji-firm"
                  className="text-accent hover:underline"
                >
                  Kiedy AI ma sens, a kiedy nie
                </Link>
              </li>
              <li>
                <Link
                  href="/automatyzacja-leadow-crm"
                  className="text-accent hover:underline"
                >
                  Automatyzacja procesów i leadów
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline:
              "Automatyzacja vs zatrudnienie, co się bardziej opłaca w MŚP",
            description:
              "Kiedy zatrudnić kolejną osobę, a kiedy zautomatyzować proces. Realne koszty, ryzyka, framework decyzji i praktyczne scenariusze dla firm B2B w 2026.",
            datePublished: "2026-04-19",
            dateModified: dataZmiany("/strefa-wiedzy/automatyzacja-vs-zatrudnienie", "2026-04-19"),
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

      {/* WebApplication Schema, kalkulator jest pierwsza zakladka artykulu */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator: zatrudnić czy zautomatyzować?",
            url: "https://fluxlab.pl/strefa-wiedzy/automatyzacja-vs-zatrudnienie#kalkulator",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "PLN",
            },
            inLanguage: "pl-PL",
            description:
              "Kalkulator decyzji: porównanie kosztu ręcznej pracy z kosztem automatyzacji procesu B2B.",
          }),
        }}
      />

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
