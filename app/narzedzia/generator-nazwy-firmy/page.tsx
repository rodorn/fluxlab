import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import GeneratorNazwy from "@/components/GeneratorNazwy";

const HREF = "/narzedzia/generator-nazwy-firmy";
const TYTUL = "Generator nazwy firmy z wolną domeną .pl | Fluxlab";
const OPIS =
  "Wpisz, czym się zajmujesz, a dostaniesz nazwy firmy z podglądem logo i od razu sprawdzoną domeną .pl. Do JDG i spółki z o.o., za darmo.";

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
        alt: "Fluxlab, generator nazwy firmy",
      },
    ],
  },
};

const zasady = [
  ["Krótka", "Do 12 liter. Klient ma ją zapamiętać po jednym usłyszeniu."],
  [
    "Łatwa do przeliterowania",
    "Bez ą, ę, ł w domenie i bez podwójnych liter na łączeniu słów.",
  ],
  [
    "Z wolną domeną",
    "Najpierw .pl, potem .com.pl. Domena z nazwą miasta też działa.",
  ],
  [
    "Twoja w Google",
    "Zanim zamówisz szyld, wpisz nazwę w Google i w Mapy. Nikt z branży nie powinien jej mieć.",
  ],
];

const faq = [
  {
    q: "Jak nazwać jednoosobową działalność gospodarczą?",
    a: "Nazwa JDG w CEIDG musi zawierać Twoje imię i nazwisko. Możesz dodać do niej dowolną część, np. Anna Kowalska Glow Studio. Klientom i na stronie pokazujesz zwykle samą dodaną część.",
  },
  {
    q: "Czy nazwa firmy musi być unikalna?",
    a: "Nazwa spółki musi wyróżniać się spośród firm działających na tym samym rynku i nie może wprowadzać w błąd. Dla JDG wymogu unikalności nie ma, ale gdy ktoś ma zastrzeżony znak towarowy, może zażądać, żebyś przestał używać podobnej nazwy.",
  },
  {
    q: "Jak sprawdzić, czy nazwa firmy jest wolna?",
    a: "Wyszukaj ją w CEIDG i KRS, w bazie znaków towarowych Urzędu Patentowego RP i w Google. Domenę .pl sprawdza ten generator przy każdej propozycji.",
  },
  {
    q: "Czy można później zmienić nazwę firmy?",
    a: "Tak. W CEIDG zmiana wpisu jest bezpłatna i zajmuje kilka minut. W spółce zmiana nazwy wymaga zmiany umowy spółki i wniosku do KRS. W obu przypadkach trzeba poprawić strony, faktury, pieczątki i wizytówkę Google.",
  },
];

export default function GeneratorNazwyPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href={HREF} items={[{ label: "Generator nazwy firmy" }]} />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Generator nazwy firmy</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz, czym się zajmujesz. Dostaniesz nazwy z podglądem logo, a
              przy każdej od razu sprawdzimy, czy domena .pl jest wolna.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <GeneratorNazwy />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Dobra nazwa firmy w 4 punktach</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {zasady.map(([t, o]) => (
                <li
                  key={t}
                  className="rounded-xl border border-gray-200 dark:border-gray-800 p-4"
                >
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {t}
                  </p>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                    {o}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 dark:text-gray-300">
              Masz nazwę? Kody do wniosku znajdziesz w{" "}
              <Link
                href="/narzedzia/wyszukiwarka-pkd"
                className="text-accent hover:underline"
              >
                wyszukiwarce PKD 2025
              </Link>
              , a koszt pierwszego roku policzysz w{" "}
              <Link
                href="/narzedzia/koszt-zalozenia-dzialalnosci"
                className="text-accent hover:underline"
              >
                kalkulatorze kosztu założenia działalności
              </Link>
              .
            </p>
          </div>

          <div className="mt-14 max-w-3xl mx-auto">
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
          </div>
        </section>
      </main>
      <CTA naglowek="Masz nazwę. Zróbmy stronę, po której klienci Cię znajdą" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Generator nazwy firmy z wolną domeną .pl",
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
