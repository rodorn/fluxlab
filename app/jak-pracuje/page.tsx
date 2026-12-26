import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import FormularzKrotki from "@/components/FormularzKrotki";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = {
  title: "Jak pracujemy, proces wdrożenia krok po kroku | Fluxlab",
  description:
    "Krok po kroku jak wygląda współpraca: bezpłatna konsultacja, audyt, wdrożenie i wsparcie. Stała cena projektowa, konkretne efekty, realistyczne terminy.",
  openGraph: {
    title:
      "Jak pracujemy, transparentny proces wdrożenia automatyzacji | Fluxlab",
    description:
      "Krok po kroku jak wygląda współpraca: bezpłatna konsultacja, audyt, wdrożenie i wsparcie. Stała cena projektowa, bez ukrytych kosztów.",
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
    canonical: "/jak-pracuje",
  },
};

const steps = [
  {
    number: "01",
    title: "Bezpłatna diagnoza",
    duration: "30 minut · online",
    description:
      "Opisujesz problem, a my mówimy wprost, czy automatyzacja ma sens. Jeśli to nie nasz obszar, też to powiemy.",
    deliverables: [
      "Ocena, czy automatyzacja ma sens",
      "Szacunkowe widełki czasu i kosztu",
      "Brak zobowiązań",
    ],
  },
  {
    number: "02",
    title: "Audyt procesu",
    duration: "1–2 dni robocze",
    description:
      "Sprawdzamy proces, dane i narzędzia. Koszt audytu odliczamy od wdrożenia, jeśli idziemy dalej.",
    deliverables: [
      "Mapa procesu i lista automatyzacji wg zwrotu",
      "Harmonogram wdrożenia",
      "Stała cena za cały projekt",
    ],
  },
  {
    number: "03",
    title: "Wdrożenie",
    duration: "od 2 dni do 3 tygodni, zależnie od zakresu",
    description:
      "Pracujemy w krótkich iteracjach, z postępem co kilka dni. Pierwsze zlecenie rozliczamy przez Useme, kolejne fakturą przed startem.",
    deliverables: [
      "Środowisko testowe przed produkcją",
      "Dokumentacja każdej automatyzacji",
      "Szkolenie zespołu (1–2 h)",
    ],
  },
  {
    number: "04",
    title: "Wsparcie po wdrożeniu",
    duration: "30 dni bezpłatnie, potem opcjonalnie",
    description:
      "Przez miesiąc poprawiamy bez opłat błędy po naszej stronie. Potem zostajemy jako stały serwis albo przekazujemy wszystko Twojemu zespołowi.",
    deliverables: [
      "30 dni darmowych poprawek",
      "Instrukcja na wypadek awarii",
      "Opcjonalny stały serwis (reakcja w 24 h)",
    ],
  },
];

const ZAKUP_ONLINE = [
  [
    "1. Płatność",
    "Klikasz „Kup online” i płacisz kartą przez Stripe. Dane karty nie trafiają do FluxLab. Cena jest na stronie, netto i z VAT 23%.",
  ],
  [
    "2. Potwierdzenie",
    "Zaraz po płatności dostajesz potwierdzenie mailem. Abonamenty mają 14 dni za darmo, płacisz dopiero po okresie próbnym. Wyjątkiem są opieka nad stroną, automatyzacjami i n8n oraz prowadzenie profilu Google, płatne od razu.",
  ],
  [
    "3. Start",
    "Przy produktach z panelem dostęp otwiera się od razu. Przy tych, które liczą z Twoich danych, wgrywasz plik zaraz po płatności, a wynik przychodzi mailem. Usługi uruchamiane automatycznie startują w kilka minut i dostajesz mail startowy.",
  ],
  [
    "4. Zlecenia z wdrożeniem",
    "Przy produktach wymagających pracy po naszej stronie odzywamy się w 1 dzień roboczy, żeby zacząć. Pakiet CRM jest gotowy w 5 dni roboczych od otrzymania dostępów.",
  ],
];

const pricingPrinciples = [
  {
    title: "Stała cena za projekt",
    description:
      <>Nie rozliczamy się <Link href="/strefa-wiedzy/rozliczanie-godzin-programistow" className="text-accent hover:underline">za godziny</Link>. Po audycie dostajesz jedną kwotę za całość.</>,
  },
  {
    title: "Useme, potem faktura",
    description:
      "Pierwsze zlecenie przez Useme: pieniądze trafiają do nas dopiero po Twoim odbiorze. Kolejne na fakturę płatną przed startem, bez zaliczek i rat.",
  },
  {
    title: "Bez ukrytych kosztów",
    description: "Licencje, serwery i subskrypcje ustalamy przed startem.",
  },
];

const faq = [
  {
    question: "Ile kosztuje konkretna automatyzacja?",
    answer: "Pierwszy etap od 900 zł netto, połączenie dwóch systemów w jedną stronę od 299 zł netto. Po 30-minutowej diagnozie znasz widełki, a po audycie stałą cenę.",
  },
  {
    question: "Ile trwa najkrótszy projekt?",
    answer:
      "Prosta integracja, np. formularz do CRM z powiadomieniem, to 2–4 dni robocze. Wdrożenie CRM zwykle 2–3 tygodnie.",
  },
  {
    question: "Kto to potem utrzymuje?",
    answer:
      "Twój zespół z dokumentacją i szkoleniem, my w stałym serwisie albo oba warianty naraz.",
  },
  {
    question: "Co jeśli automatyzacja przestanie działać?",
    answer:
      "Jeśli to nasz błąd, poprawiamy bezpłatnie bez względu na czas. Jeśli zmienił się zewnętrzny system, podajemy koszt i termin naprawy.",
  },
];

const DLA_KOGO = [
  {
    tytul: "Pasujemy, gdy",
    tak: true,
    punkty: [
      "firma ma od kilku do kilkudziesięciu osób i ktoś codziennie przepisuje dane między systemami",
      "masz jeden konkretny proces do naprawy i chcesz znać cenę i termin przed startem",
      "używasz gotowych narzędzi (CRM, program księgowy, KSeF, arkusze) i chcesz, żeby wymieniały dane same",
      <>chcesz, żeby <Link href="/strefa-wiedzy/prawa-autorskie-do-kodu" className="text-accent hover:underline">kod</Link>, <Link href="/strefa-wiedzy/onboarding-zewnetrznego-programisty" className="text-accent hover:underline">dostępy</Link> i dokumentacja zostały u ciebie po zakończeniu</>,
    ],
  },
  {
    tytul: "Nie jesteśmy dobrym wyborem, gdy",
    tak: false,
    punkty: [
      "proces co tydzień wygląda inaczej: najpierw trzeba go spisać, automatyzacja przyjdzie później",
      "potrzebujesz dyżuru 24/7 z gwarancją reakcji w nocy i w święta",
      "szukasz wdrożenia dużego systemu ERP od zera dla setek użytkowników",
      "chcesz prowadzenia kampanii reklamowych, grafiki albo profili w mediach społecznościowych",
    ],
  },
];

type Step = (typeof steps)[number];

function renderStep(step: Step) {
  return (
    <div
      key={step.number}
      className="krok-karta bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 lg:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        <div className="w-16 shrink-0 tabular-nums">
          <span className="krok-numer inline-block text-4xl lg:text-5xl font-bold text-accent">
            {step.number}
          </span>
        </div>
        <div className="flex-1">
          <h2 className="h2-sekcji mb-1">
            {step.title}
          </h2>
          <p className="text-sm text-accent font-medium mb-3">
            {step.duration}
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            {step.description}
          </p>
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Co dostajesz:
            </p>
            <ul className="space-y-1.5">
              {step.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  <svg
                    className="flex-shrink-0 mt-0.5"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      pathLength={1}
                      className="rysuj-ptak text-accent"
                      d="M3 8l3 3 7-7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JakPracuje() {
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
        <Breadcrumbs href="/jak-pracuje" items={[{ label: "Jak pracujemy" }]} />

        {/* Hero, kompaktowy */}
        <section className="pt-6 pb-6">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <p className="section-label mb-3">O nas</p>
              <h1 className="h1-strony">
                Jak pracujemy
              </h1>
              <p className="hero-lead">
                Cenę i termin znasz przed startem. Strona internetowa kosztuje 1 050 zł netto, pierwszy etap automatyzacji od 900 zł netto.
              </p>
            </div>
          </div>
        </section>


        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje strony Jak pracujemy"
            tabs={[
              {
                label: "Proces",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                      {renderStep(steps[0])}
                      <FormularzKrotki
                        formId="jak_pracuje"
                        zawsze
                        bezTelefonu
                        naglowek="Zacznij od bezpłatnej diagnozy"
                        opisPlaceholder="Co chcesz zrobić albo usprawnić?"
                        przycisk="Wyślij, odpiszemy z ceną"
                      />
                      {steps.slice(1).map(renderStep)}
                    </div>
                  </div>
                ),
              },
              {
                label: "Zakup online",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-4xl mx-auto">
                      <div className="text-center mb-8">
                        <h2 className="h2-sekcji mb-3">
                          Od płatności do wyniku
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                          Produkty z przyciskiem „Kup online” kupujesz bez rozmowy. Płatność idzie przez Stripe, a dalej zależy od produktu.
                        </p>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        {ZAKUP_ONLINE.map(([tytul, opis]) => (
                          <div
                            key={tytul}
                            className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-700 dark:bg-gray-800/60"
                          >
                            <h3 className="font-semibold text-gray-900 dark:text-white">{tytul}</h3>
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{opis}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "Dla kogo",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-4xl mx-auto">
                      <div className="text-center mb-8">
                        <h2 className="h2-sekcji mb-3">Dla kogo jesteśmy, a dla kogo nie</h2>
                        <p className="text-gray-600 dark:text-gray-400">
                          Lepiej wiedzieć to przed rozmową niż po pierwszej fakturze.
                        </p>
                      </div>
                      <div className="grid gap-6 md:grid-cols-2">
                        {DLA_KOGO.map((kol) => (
                          <div
                            key={kol.tytul}
                            className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-700 dark:bg-gray-800/60"
                          >
                            <h3 className="font-semibold text-gray-900 dark:text-white">{kol.tytul}</h3>
                            <ul className="mt-4 space-y-3">
                              {kol.punkty.map((pkt, i) => (
                                <li key={i} className="flex gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                                  <span
                                    aria-hidden="true"
                                    className={`mt-0.5 shrink-0 font-semibold ${kol.tak ? "text-accent" : "text-gray-400"}`}
                                  >
                                    {kol.tak ? "✓" : "×"}
                                  </span>
                                  <span>{pkt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "Model rozliczeń",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-4xl mx-auto">
                      <div className="text-center mb-8">
                        <h2 className="h2-sekcji mb-3">
                          Jak wygląda cena
                        </h2>
                      </div>
                      <div className="grid md:grid-cols-3 gap-6">
                        {pricingPrinciples.map((p) => (
                          <div
                            key={p.title}
                            className="bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl p-6"
                          >
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                              {p.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              {p.description}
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
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
        <CTA naglowek="Opisz proces, a wrócimy z ceną i terminem" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
