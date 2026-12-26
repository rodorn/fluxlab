import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzKrotki from "@/components/FormularzKrotki";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import KreatorStrony from "@/components/KreatorStrony";

const HREF = "/landing-page-na-zamowienie";
const TYTUL =
  "Landing page na zamówienie od 490 zł netto, gotowy w 2 dni | Fluxlab";
const OPIS =
  "Projektowanie i tworzenie landing page dla firmy: projekt pod telefon, formularz podpięty do CRM, hosting w cenie. Od 490 zł netto, cena stała, gotowe w 2 dni.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      "/og?t=Landing%20page%20na%20zam%C3%B3wienie%20od%20490%20z%C5%82",
    ],
  },
};

const wCenie = [
  [
    "Projekt pod telefon",
    "Większość wejść z reklam to telefony, więc układ projektujemy najpierw na mały ekran.",
  ],
  [
    "Tekst sprzedażowy",
    "Piszemy nagłówek, korzyści i wezwanie do działania pod jedną usługę albo jedną reklamę.",
  ],
  [
    "Formularz do CRM albo na maila",
    "Zgłoszenie trafia tam, gdzie je obsługujesz: do CRM, na maila albo do arkusza.",
  ],
  [
    "Hosting i certyfikat",
    "Strona działa na szybkim serwerze z certyfikatem SSL, bez osobnego abonamentu na start.",
  ],
];

const kroki = [
  [
    "Piszesz, co sprzedajesz",
    "Formularz niżej zajmuje minutę. Wystarczy usługa i adres obecnej strony, jeśli jest.",
  ],
  [
    "Dostajesz cenę i termin",
    "Odpisujemy tego samego dnia, codziennie w godz. 11–24. Cena jest stała.",
  ],
  [
    "Landing działa w 2 dni",
    "Oddajemy gotową stronę z podpiętym formularzem. Poprawki wprowadzamy przed odbiorem.",
  ],
];

const faq = [
  {
    q: "Ile kosztuje landing page na zamówienie?",
    a: "U nas od 490 zł netto za jedną podstronę z tekstem, formularzem i hostingiem. Cenę znasz przed startem i już się nie zmienia.",
  },
  {
    q: "Ile trwa tworzenie landing page?",
    a: "Zwykle 2 dni od przesłania informacji o usłudze. Gdy potrzebujesz kilku podstron, strona do 5 podstron też powstaje w 2 dni i kosztuje 1 050 zł netto.",
  },
  {
    q: "Jak płacę?",
    a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
  },
  {
    q: "Czy landing page będzie szybki?",
    a: "Tak. Robimy strony tą samą techniką co fluxlab.pl, która w teście Google Lighthouse na telefonie ma 97-99 punktów na 100.",
  },
];

export default function LandingNaZamowieniePage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[
            { label: "Strony WWW", href: "/strony-www" },
            { label: "Landing page na zamówienie" },
          ]}
        />

        <section className="container-wide pt-6 pb-14 md:pb-20">
          <div className="max-w-3xl">
            <p className="section-label">Landing page dla firmy</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              Landing page na zamówienie od 490 zł netto
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Projektowanie i tworzenie landing page pod jedną usługę albo reklamę. Tekst, formularz podpięty do CRM i hosting w cenie. Gotowy w 2 dni, cena stała.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#kreator" className="btn-secondary text-center">
                Zobacz podgląd swojej strony
              </a>
            </div>
            <div className="max-w-xl">
              <FormularzKrotki
                formId="landing_gora"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Zapytaj o termin"
                opisPlaceholder="Co ma sprzedawać landing page?"
                przycisk="Wyślij, odpiszemy z ceną"
              />
            </div>
          </div>

          <h2 className="h2-sekcji mt-12">Ile kosztuje landing page</h2>
          <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-300">
            Od 490 zł netto, płatne raz. Cenę i termin dostajesz na piśmie przed
            startem, bez stawki za godzinę.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-accent/50 bg-accent/5 p-6 dark:bg-accent/10">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Landing page
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">od 490 zł</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Jedna podstrona, tekst, formularz, hosting w cenie wdrożenia.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white/60 p-6 dark:border-gray-700 dark:bg-gray-900/40">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Strona w 2 dni
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                1 050 zł
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Do 5 podstron, formularz i kalendarz spotkań.
              </p>
            </div>
            <Link
              href="/realizacje"
              className="group rounded-2xl border border-gray-200 bg-white/60 p-6 transition-colors hover:border-accent dark:border-gray-700 dark:bg-gray-900/40"
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Realizacja: FINREAL
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">45 → 97</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                punktów w audycie technicznym po przebudowie strony.{" "}
                <span className="font-semibold text-accent group-hover:underline">
                  Zobacz →
                </span>
              </p>
            </Link>
          </div>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <h2 className="h2-sekcji">
            Co obejmuje projektowanie landing page
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {wCenie.map(([t, o]) => (
              <div
                key={t}
                className="rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-700 dark:bg-gray-900/40"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {t}
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{o}</p>
              </div>
            ))}
          </div>

          <h2 className="h2-sekcji mt-14">Jak to wygląda</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {kroki.map(([t, o], i) => (
              <li
                key={t}
                className="rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-700 dark:bg-gray-900/40"
              >
                <p className="text-sm font-bold text-accent">Krok {i + 1}</p>
                <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                  {t}
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{o}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="kreator"
          className="container-wide scroll-mt-24 pb-14 md:pb-20"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="h2-sekcji text-balance">
              Wpisz nazwę firmy i zobacz swoją stronę
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Podgląd powstaje od razu i nic nie kosztuje.
            </p>
          </div>
          <div className="mt-6">
            <KreatorStrony landing />
          </div>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania</h2>
            <dl className="mt-6 space-y-6">
              {faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-400">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-gray-600 dark:text-gray-400">
              Chcesz zrobić landing sam? Przeczytaj poradnik{" "}
              <Link
                href="/strefa-wiedzy/jak-zrobic-landing-page"
                className="text-accent underline underline-offset-2"
              >
                jak zrobić landing page
              </Link>
              . Chcesz pokazać całą firmę na jednej stronie, z menu do sekcji?
              Zobacz{" "}
              <Link
                href="/strona-one-page"
                className="text-accent underline underline-offset-2"
              >
                stronę one page od 490 zł
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-20 container-wide pb-20">
          <LandingForm
            formId="diagnosis_landing"
            heading="Napisz, co ma sprzedawać landing"
            intro="Odpiszemy z ceną i terminem, codziennie w godz. 11–24."
            submitLabel="Wyślij i sprawdź cenę"
          />
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Landing page na zamówienie",
            serviceType: "Tworzenie landing page",
            url: `https://fluxlab.pl${HREF}`,
            description: OPIS,
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            offers: {
              "@type": "Offer",
              price: "490",
              priceCurrency: "PLN",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: "490",
                priceCurrency: "PLN",
                valueAddedTaxIncluded: false,
              },
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <Footer />
    </>
  );
}
