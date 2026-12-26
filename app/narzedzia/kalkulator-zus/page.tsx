import type { Metadata } from "next";
import Link from "next/link";
import RamkaOferty from "@/components/RamkaOferty";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KalkulatorZus from "@/components/KalkulatorZus";

const HREF = "/narzedzia/kalkulator-zus";

export const metadata: Metadata = {
  title: "Kalkulator Mały ZUS Plus 2027: składka w 10 sekund | Fluxlab",
  description:
    "Kalkulator Mały ZUS Plus 2027: wpisz przychód i od razu zobacz składkę. Też duży ZUS, ulga na start i zdrowotna, stawki 2027 z linkiem do aktu.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Kalkulator Mały ZUS Plus 2027: składka w 10 sekund | Fluxlab",
    description:
      "Kalkulator Mały ZUS Plus 2027: wpisz przychód i od razu zobacz składkę. Też duży ZUS, ulga na start i zdrowotna, stawki 2027 z linkiem do aktu.",
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, kalkulator ZUS" }],
  },
};

const faq = [
  {
    q: "Ile wynosi duży ZUS w 2027 roku?",
    a: "Bez chorobowej 1 904,66 zł składek społecznych miesięcznie, z chorobową 2 052,15 zł. Do tego dochodzi składka zdrowotna, która zależy od formy opodatkowania i dochodu.",
  },
  {
    q: "Jak liczy się składkę zdrowotną na skali i liniowym?",
    a: "Na skali 9%, na liniowym 4,9% dochodu pomniejszonego o zapłacone składki społeczne. Składka w 2027 roku nie może być niższa niż 9% minimalnego wynagrodzenia, czyli 445,50 zł (w styczniu 432,54 zł).",
  },
  {
    q: "Ile płaci się zdrowotnej na ryczałcie?",
    a: "Kwota jest stała w trzech progach przychodu rocznego: do 60 000 zł, do 300 000 zł i powyżej. Podstawą jest 60%, 100% albo 180% przeciętnego wynagrodzenia z IV kwartału poprzedniego roku.",
  },
  {
    q: "Kto może skorzystać z Małego ZUS Plus?",
    a: "Firma, której przychód z poprzedniego roku nie przekroczył 120 000 zł i która prowadziła działalność co najmniej 60 dni. Podstawa to połowa średniego miesięcznego dochodu, nie mniej niż 30% minimalnego wynagrodzenia. Z ulgi można korzystać 36 miesięcy w ciągu 60.",
  },
];

export default function KalkulatorZusPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href={HREF} items={[{ label: "Kalkulator ZUS" }]} />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Kalkulator ZUS 2026 i 2027</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Mały ZUS Plus 2027: przy przychodzie za 2026 do 120 000 zł składki społeczne od 433,47 zł (z chorobową 469,85 zł) plus zdrowotna. Formę wybierzesz: <Link href="/strefa-wiedzy/forma-opodatkowania-2027-6-ruchow" className="text-accent hover:underline">sześć ruchów na 2027</Link> i <Link href="/strefa-wiedzy/jaka-forma-opodatkowania-jdg-2026" className="text-accent hover:underline">forma opodatkowania w 2026</Link>.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href="/narzedzia/kalkulator-zus" />
            <KalkulatorZus />
            <RamkaOferty
              tytul="Faktury od dostawców są już w KSeF. Przyślemy Ci je na maila, 29 zł/mies. netto"
              tekst="Codziennie rano nowe faktury kosztowe jako PDF i XML z zestawieniem w CSV. Nie logujesz się do KSeF i nie pilnujesz, czy coś przyszło."
              href="/faktury-kosztowe-z-ksef-na-mail"
              przycisk="Zobacz, jak to działa"
              kup="faktury-kosztowe"
            />
            <p className="text-center text-sm text-gray-600 dark:text-gray-300">
              Nie wiesz, czy KSeF już Cię dotyczy? <Link href="/ksef-2027" className="font-semibold text-accent hover:underline">Sprawdź terminy</Link>.
            </p>
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Jak liczymy</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Podstawa dużego ZUS to 60% prognozowanego przeciętnego wynagrodzenia, preferencyjnego 30% minimalnego. Fundusz Pracy doliczamy tylko, gdy podstawa jest co najmniej równa minimalnemu wynagrodzeniu, więc nie płaci się go w ZUS preferencyjnym i zwykle w Małym ZUS Plus. Stawki na 2027 rok bierzemy z opublikowanych rozporządzeń i obwieszczeń; tam, gdzie GUS jeszcze nie podał danych, wynik jest oznaczony jako szacunek.
            </p>
          </div>

          <p className="mt-10 max-w-3xl mx-auto text-sm text-gray-600 dark:text-gray-400">
            Powiązane:{" "}
            <Link href="/strefa-wiedzy/maly-zus-plus-kiedy-sie-oplaca" className="text-accent hover:underline">Mały ZUS Plus: kiedy się opłaca</Link>,{" "}
            <Link href="/strefa-wiedzy/ryczalt-czy-liniowy" className="text-accent hover:underline">ryczałt czy liniowy</Link>.
          </p>

          <div className="mt-14 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania</h2>
            <dl className="mt-6 space-y-5">
              {faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">{f.q}</dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

      </main>
      <CTA naglowek="Sprawdź, które rozliczenia w Twojej firmie mogą liczyć się same" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator ZUS 2027: Mały ZUS Plus i zdrowotna",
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
