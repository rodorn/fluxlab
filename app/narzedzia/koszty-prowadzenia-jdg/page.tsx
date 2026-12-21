import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KosztyJdg from "@/components/KosztyJdg";

const HREF = "/narzedzia/koszty-prowadzenia-jdg";
const TYTUL = "Koszty prowadzenia JDG 2027: kalkulator na 5 lat | Fluxlab";
const OPIS =
  "Ile kosztuje prowadzenie jednoosobowej działalności w 2027: ZUS od ulgi na start po duży ZUS, zdrowotna, podatek i koszty, miesiąc po miesiącu przez 5 lat.";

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
        alt: "Fluxlab, koszty prowadzenia JDG",
      },
    ],
  },
};

const faq = [
  {
    q: "Ile kosztuje prowadzenie działalności przez pierwsze 6 miesięcy?",
    a: "Z ulgą na start nie płacisz składek społecznych, tylko zdrowotną. Na skali w 2027 roku to co najmniej 445,50 zł miesięcznie, do tego podatek od dochodu i koszty firmy, np. księgowa.",
  },
  {
    q: "Ile wynosi preferencyjny ZUS w 2027 roku?",
    a: "Podstawa to 30% minimalnego wynagrodzenia, czyli 1 485 zł. Składki społeczne bez chorobowej wynoszą 433,47 zł, z chorobową 469,85 zł. Preferencyjny ZUS trwa 24 miesiące po uldze na start.",
  },
  {
    q: "Kiedy zaczyna się duży ZUS?",
    a: "Po 30 miesiącach ulg, chyba że przychód z poprzedniego roku nie przekroczył 120 000 zł. Wtedy przez kolejne 36 miesięcy możesz płacić Mały ZUS Plus od połowy dochodu. Duży ZUS bez chorobowej to 1 904,66 zł składek społecznych miesięcznie.",
  },
  {
    q: "Kto nie dostanie ulgi na start?",
    a: "Osoba, która prowadziła działalność w ciągu ostatnich 60 miesięcy, albo wykonuje dla byłego pracodawcy to, co robiła na etacie w tym lub poprzednim roku. Wtedy kalkulator liczy duży ZUS od pierwszego miesiąca.",
  },
];

export default function KosztyJdgPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Koszty prowadzenia JDG" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Koszty prowadzenia JDG w 2027 roku</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz przychód i koszty. Zobaczysz, ile zapłacisz ZUS, zdrowotnej
              i podatku w każdym etapie: ulga na start, preferencyjny, Mały ZUS
              Plus, duży ZUS, i ile zostanie Ci na rękę przez 5 lat.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KosztyJdg />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Jak liczymy</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Każdy etap liczymy tym samym silnikiem co{" "}
              <Link
                href="/narzedzia/kalkulator-zus"
                className="text-accent hover:underline"
              >
                kalkulator ZUS
              </Link>{" "}
              i{" "}
              <Link
                href="/narzedzia/kalkulator-pit"
                className="text-accent hover:underline"
              >
                kalkulator PIT
              </Link>
              : składki od podstawy danego wariantu, zdrowotna według formy
              opodatkowania, podatek z odliczeniem składek. Mały ZUS Plus
              liczymy od dochodu z Twoich liczb z poprzedniego roku. Formę
              opodatkowania porównasz w{" "}
              <Link
                href="/narzedzia/porownanie-form-opodatkowania"
                className="text-accent hover:underline"
              >
                porównaniu form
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
      <CTA naglowek="Nowa firma potrzebuje klientów od pierwszego dnia" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator kosztów prowadzenia JDG 2027",
            url: `https://fluxlab.pl${HREF}`,
            applicationCategory: "FinanceApplication",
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
