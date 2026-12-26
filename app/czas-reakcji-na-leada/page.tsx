import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzKrotki from "@/components/FormularzKrotki";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import TrackedCTA from "@/components/TrackedCTA";
import GraZlapLeada from "@/components/GraZlapLeada";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";

export const metadata: Metadata = {
  title: "Jak skrócić czas reakcji na leada do kilku minut | Fluxlab",
  description:
    "Jak skrócić czas reakcji na leada z godzin do minut bez dokładania pracy handlowcom. Konkretne wzorce automatyzacji, koszty i błędy do uniknięcia.",
  openGraph: {
    title: "Jak skrócić czas reakcji na leada do kilku minut | Fluxlab",
    description:
      "Speed-to-lead w B2B. Konkretne wzorce automatyzacji, które skracają czas reakcji z godzin do minut, bez dokładania pracy handlowcom.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Jak skrócić czas reakcji na leada",
      },
    ],
  },
  alternates: {
    canonical: "/czas-reakcji-na-leada",
  },
};

const symptoms = [
  "Lead wpada wieczorem, handlowiec widzi go rano. Klient w tym czasie pisze do trzech firm.",
  "Powiadomienia o leadach giną w skrzynce wśród newsletterów.",
  "Nie ma ustalonego czasu reakcji i nikt go nie mierzy.",
  "Klienci dzwonią drugi raz, bo nikt nie odpisał.",
];

const workflowSteps = [
  {
    title: "Lead wpada",
    desc: "Formularz, reklama, e-mail i czat trafiają do jednej warstwy automatyzacji w sekundę.",
  },
  {
    title: "Walidacja i przypisanie",
    desc: "System sprawdza dane, odrzuca duplikaty i wybiera handlowca według regionu, produktu i obciążenia.",
  },
  {
    title: "Odpowiedź do klienta w 30 sekund",
    desc: "SMS albo mail: „dzwonimy do 5 minut”. Klient wie, że nie został zignorowany.",
  },
  {
    title: "Powiadomienie i licznik",
    desc: "Push, Slack i zadanie w CRM z terminem 5 minut. Brak reakcji przekazuje leada drugiej osobie albo managerowi.",
  },
  {
    title: "Raport czasu reakcji",
    desc: "Średni czas pierwszego kontaktu i odsetek leadów obsłużonych w terminie, per handlowiec i źródło.",
  },
];

const faq: { question: string; answer: string; linki?: LinkWTekscie[] }[] = [
  {
    question: "Jaki czas reakcji na leada jest realistyczny w B2B?",
    answer:
      "W branżach z dużą konkurencją, jak leasing czy finanse, standardem jest 5 minut. Dla większości firm B2B w godzinach pracy dobrym wynikiem jest 15 do 30 minut.",
  },
  {
    question: "Co z leadami po godzinach pracy?",
    answer:
      "Auto-odpowiedź z konkretnym czasem oddzwonienia i zadanie z priorytetem na początek następnego dnia.",
    linki: [
      {
        fraza: "następnego dnia",
        href: "/strefa-wiedzy/lead-w-weekend-black-friday",
      },
    ],
  },
  {
    question: "Jak mierzyć czas reakcji?",
    answer:
      "Średni czas do pierwszego kontaktu, odsetek leadów obsłużonych w terminie i rozkład w ciągu doby. Często problem dotyczy tylko kilku godzin.",
  },
  {
    question: "Ile kosztuje i jak długo trwa skrócenie czasu reakcji na leada?",
    answer:
      "Pierwszy etap, np. powiadomienie handlowca o leadzie z jednego źródła, kosztuje od 900 zł netto i jest gotowy w 5 dni roboczych. Większy zakres, np. auto-odpowiedź, routing, eskalacje i obsługę po godzinach, wyceniamy po bezpłatnej diagnozie. Cena za projekt jest stała.",
  },
];

const h2 = "h2-sekcji mt-4 mb-6";
const card = "bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-xl px-5 py-4";

export default function CzasReakcjiNaLeada() {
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
      <main className="pt-16">
        <Breadcrumbs href="/czas-reakcji-na-leada" items={[{ label: "Czas reakcji na leada" }]} />

        <section className="pt-16 pb-10 bg-gradient-to-b from-accent/10 to-transparent border-b border-gray-100 dark:border-gray-800">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <span className="section-label">Usługa</span>
              <h1 className="h1-strony mt-4 mb-6">
                Jak skrócić czas reakcji na leada bez dokładania pracy
                handlowcom
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Klient zostawia numer o 14:32, handlowiec dzwoni następnego dnia
                o 9:15. W tym czasie klient rozmawiał już z konkurencją.
                Automatyzujemy drogę leada tak, żeby handlowiec wiedział o nim w
                kilka sekund.
              </p>
              <FormularzKrotki
                formId="czas_reakcji"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Powiadomienie o leadzie od 900 zł netto, 5 dni"
                opisPlaceholder="Skąd przychodzą leady i kto je odbiera?"
                przycisk="Wyślij, odpiszemy z ceną"
              />
            </div>
          </div>
        </section>


        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <section className="pt-12 max-w-3xl mx-auto">
            <h2 className={h2}>Po czym poznać, że leady czekają za długo</h2>
            <ul className="space-y-3">
              {symptoms.map((s) => (
                <li key={s} className={`flex items-start gap-3 ${card}`}>
                  <span className="mt-2.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Rozwiązaniem nie jest szybsza praca handlowców, tylko informacja
              o leadzie, która sama trafia do właściwej osoby, z terminem.
              Ile kosztuje cię wolna reakcja, policzysz w{" "}
              <Link href="/koszt-recznej-obslugi-leadow" className="text-accent hover:underline">
                kalkulatorze kosztu obsługi leadów
              </Link>
              .
            </p>
          </section>

          <section className="mt-12 pt-12 border-t border-gray-100 dark:border-gray-800 max-w-3xl mx-auto">
            <h2 className={h2}>Pierwsze 30 sekund po wysłaniu formularza</h2>
            <ol className="space-y-3">
              {workflowSteps.map((s, i) => (
                <li key={s.title} className={`flex items-start gap-4 ${card}`}>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-light dark:bg-accent-dark-light text-accent flex items-center justify-center text-sm font-bold tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {s.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Zaczynamy od powiadomień, auto-odpowiedzi, terminu i pomiaru. Po
              dwóch tygodniach na żywych danych dokładamy eskalacje i obsługę po
              godzinach.
            </p>
          </section>

          <section className="mt-12 pt-12 border-t border-gray-100 dark:border-gray-800 max-w-3xl mx-auto">
            <GraZlapLeada />
          </section>

          <section className="mt-12 pt-12 border-t border-gray-100 dark:border-gray-800 max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className={h2}>Ile kosztuje wdrożenie</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Stała cena za projekt. Większy zakres wyceniamy po bezpłatnej diagnozie.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 lg:p-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Pierwszy etap
                </h3>
                <p className="text-3xl font-bold text-accent mb-3">
                  od 900 zł netto
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Jedno źródło leadów i jeden etap, np. powiadomienie handlowca. Gotowy w 5 dni roboczych.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800/60 border border-accent/40 rounded-2xl p-6 lg:p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Większy zakres
                </h3>
                <p className="text-3xl font-bold text-accent mb-3">
                  wycena po bezpłatnej diagnozie
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Kilka źródeł, auto-odpowiedź, termin z licznikiem, routing, eskalacje, obsługa po godzinach, kalendarze, pełny raport. Wdrożenie 2 do 4 tygodni.
                </p>
              </div>
            </div>
            <div className="text-center">
              <Link href="/automatyzacja-leadow-crm" className="btn-secondary">
                Zobacz pełną ofertę automatyzacji leadów
              </Link>
            </div>
          </section>

          <section className="mt-12 pt-12 border-t border-gray-100 dark:border-gray-800 max-w-3xl mx-auto">
            <h2 className={`${h2} text-center`}>Najczęstsze pytania</h2>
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
                    {zLinkami(item.answer, item.linki)}
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-8 text-sm text-gray-600 dark:text-gray-400">
              Powiązane:{" "}
              <Link href="/automatyczne-przypisywanie-leadow" className="text-accent hover:underline">
                przypisywanie leadów do handlowców
              </Link>
              ,{" "}
              <Link href="/automatyzacja-formularza-do-pipedrive" className="text-accent hover:underline">
                formularz do Pipedrive
              </Link>
              ,{" "}
              <Link href="/strefa-wiedzy/automatyzacja-obslugi-klienta" className="text-accent hover:underline">
                automatyzacja obsługi klienta
              </Link>
              .
            </p>
          </section>
        </div>
        <CTA naglowek="Sprawdź, jak skrócić odpowiedź na zapytanie do kilku minut" />

      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
