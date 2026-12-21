import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import KalkulatorKosztuStrony from "@/components/KalkulatorKosztuStrony";
import KreatorStrony from "@/components/KreatorStrony";
import { STRONY_BRANZOWE, hrefBranzy } from "@/lib/strony-branzowe";

const HREF = "/ile-kosztuje-strona-internetowa";
const TYTUL = "Ile kosztuje strona internetowa w 2026? Kalkulator | Fluxlab";
const OPIS =
  "Ile kosztuje strona internetowa: freelancer 2 500-6 000 zł, agencja 6 000-14 000 zł za 5 podstron. Kalkulator pokaże cenę Twojej strony w 10 sekund.";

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
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, ile kosztuje strona internetowa",
      },
    ],
  },
};

const faq = [
  {
    q: "Ile kosztuje zrobienie strony internetowej dla małej firmy?",
    a: "Strona do 5 podstron kosztuje zwykle 2 500-6 000 zł netto u freelancera i 6 000-14 000 zł w agencji. U nas 1 050 zł netto, gotowa w 2 dni, z formularzem i kalendarzem spotkań.",
  },
  {
    q: "Ile kosztuje utrzymanie strony rocznie?",
    a: "Domena .pl to ok. 50-150 zł rocznie, hosting 0-600 zł. Opieka z poprawkami i monitoringiem kosztuje u nas 300, 600 albo 1 280 zł miesięcznie, ale nie jest obowiązkowa.",
  },
  {
    q: "Czy kreator typu Wix wychodzi taniej?",
    a: "Na starcie tak, ale abonament z własną domeną to 70-150 zł miesięcznie, czyli 2 500-5 400 zł przez 3 lata, plus 20-40 godzin Twojej pracy. Strony nie przeniesiesz do innej firmy.",
  },
  {
    q: "Od czego zależy cena strony?",
    a: "Najbardziej od liczby podstron, tego, kto pisze teksty, panelu do edycji, wersji językowych i integracji, np. formularza z CRM. Kalkulator wyżej pokazuje, ile dokłada każda z tych rzeczy.",
  },
];

export default function IleKosztujeStronaPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Ile kosztuje strona internetowa" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Kalkulator</p>
            <h1 className="h1-strony text-balance">
              Ile kosztuje strona internetowa w 2026 roku
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 text-balance">
              Zaznacz, jaka strona i co ma umieć. Zobaczysz cenę u freelancera,
              w agencji, w kreatorze i u nas.
            </p>
          </div>

          <div className="mt-10">
            <KalkulatorKosztuStrony />
          </div>

          <div
            id="kreator"
            className="mt-16 scroll-mt-24 max-w-3xl mx-auto text-center"
          >
            <h2 className="h2-sekcji text-balance">
              Wpisz nazwę firmy i zobacz swoją stronę
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Podgląd powstaje od razu i nic nie kosztuje. Gotową stronę
              oddajemy w 2 dni za 1 050 zł netto.
            </p>
          </div>
          <div className="mt-6">
            <KreatorStrony />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania</h2>
            <dl className="mt-6 space-y-5">
              {faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-gray-600 dark:text-gray-300">
              Pełny cennik i zakres pakietów jest na stronie{" "}
              <Link
                href="/strony-www"
                className="text-accent underline underline-offset-2"
              >
                strony internetowe dla firm
              </Link>
              . Potrzebujesz jednej strony pod reklamę? Zobacz{" "}
              <Link
                href="/landing-page-na-zamowienie"
                className="text-accent underline underline-offset-2"
              >
                landing page na zamówienie od 490 zł
              </Link>
              .
            </p>
            <p className="mt-8 text-sm font-semibold text-gray-900 dark:text-white">
              Ceny stron dla branż
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {STRONY_BRANZOWE.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={hrefBranzy(x.slug)}
                    className="inline-block rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                  >
                    {x.krotko}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator: ile kosztuje strona internetowa",
            url: `https://fluxlab.pl${HREF}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Dowolna przeglądarka",
            offers: { "@type": "Offer", price: "0", priceCurrency: "PLN" },
            provider: { "@type": "Organization", name: "Fluxlab" },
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
