import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KalkulatorOdsetek from "@/components/KalkulatorOdsetek";

const HREF = "/narzedzia/kalkulator-odsetek-handlowych";
const TYTUL = "Kalkulator odsetek handlowych 2026 z notą | Fluxlab";
const OPIS =
  "Kalkulator odsetek za opóźnienie w transakcjach handlowych: kilka faktur naraz, stopy NBP z każdego półrocza, rekompensata 40/70/100 EUR i nota odsetkowa.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, kalkulator odsetek" }],
  },
};

const faq = [
  {
    q: "Ile wynoszą odsetki handlowe w 2026 roku?",
    a: "Stopa referencyjna NBP z 1 stycznia albo 1 lipca plus 10 punktów procentowych. W drugim półroczu 2026 roku to 13,75% rocznie. Gdy dłużnikiem jest podmiot publiczny albo leczniczy, dolicza się 8 punktów zamiast 10.",
  },
  {
    q: "Czym różnią się odsetki handlowe od ustawowych?",
    a: "Handlowe należą się między firmami i są wyższe. Ustawowe za opóźnienie to stopa referencyjna plus 5,5 punktu, dziś 9,25%, i zmieniają się razem ze stopą NBP. Handlowe trzymają stopę z pierwszego dnia półrocza do jego końca. Kalkulator liczy oba rodzaje.",
  },
  {
    q: "Komu należy się rekompensata 40, 70 albo 100 euro?",
    a: "Każdemu przedsiębiorcy, który nie dostał zapłaty w terminie od innej firmy. Kwota zależy od wartości faktury: 40 euro do 5 000 zł, 70 euro do 50 000 zł i 100 euro powyżej. Przeliczamy ją po średnim kursie NBP z ostatniego dnia roboczego miesiąca przed miesiącem, w którym płatność stała się wymagalna.",
  },
  {
    q: "Od którego dnia liczy się odsetki?",
    a: "Od dnia następującego po terminie płatności do dnia zapłaty włącznie. Gdy termin to 31 stycznia, a zapłata przyszła 10 lutego, opóźnienie wynosi 10 dni.",
  },
];

export default function KalkulatorOdsetekPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href={HREF} items={[{ label: "Kalkulator odsetek handlowych" }]} />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Kalkulator odsetek za opóźnienie w transakcjach handlowych</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Odsetki od faktur zapłaconych po terminie, dla kilku faktur naraz, ze stopą NBP z każdego półrocza od 2016 roku i rekompensatą w euro. Na końcu gotowa nota odsetkowa do wysłania kontrahentowi.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KalkulatorOdsetek />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Jak liczymy</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Stopę referencyjną bierzemy z tabel NBP (jej zmianę zgłasza <Link href="/alert-stop-procentowych" className="text-accent hover:underline">alert stóp NBP</Link>) i dzielimy opóźnienie na okresy, w których obowiązywała ta sama stopa. Odsetki ustawowe to stopa referencyjna plus 5,5 punktu (art. 481 Kodeksu cywilnego), maksymalne to ich dwukrotność, a handlowe to stopa z pierwszego dnia półrocza plus 10 punktów (ustawa o przeciwdziałaniu nadmiernym opóźnieniom w transakcjach handlowych). Rok liczymy jako 365 dni, wynik zaokrąglamy do grosza.
            </p>
          </div>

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
      <CTA naglowek="Przypomnienia o płatnościach mogą wychodzić same, zanim trzeba będzie liczyć odsetki" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator odsetek handlowych z notą odsetkową",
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
