import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KalkulatorOdsetek from "@/components/KalkulatorOdsetek";

const HREF = "/narzedzia/kalkulator-odsetek";
const TYTUL = "Kalkulator odsetek ustawowych i handlowych 2026 | Fluxlab";
const OPIS =
  "Kalkulator odsetek ustawowych za opóźnienie i w transakcjach handlowych: kilka faktur naraz, zmiany stóp NBP, rekompensata 40 EUR i gotowa nota odsetkowa.";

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
    q: "Ile wynoszą odsetki ustawowe za opóźnienie w 2026 roku?",
    a: "To stopa referencyjna NBP plus 5,5 punktu procentowego. Od 5 marca 2026 roku stopa referencyjna wynosi 3,75%, więc odsetki ustawowe za opóźnienie to 9,25% rocznie.",
  },
  {
    q: "Czym różnią się odsetki handlowe od ustawowych?",
    a: "Odsetki handlowe należą się między firmami. Wynoszą stopę referencyjną z 1 stycznia albo 1 lipca plus 10 punktów, a gdy dłużnikiem jest podmiot publiczny, plus 8. Stopa nie zmienia się przez całe półrocze, nawet gdy NBP zmieni stopy.",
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
        <Breadcrumbs href={HREF} items={[{ label: "Kalkulator odsetek" }]} />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Kalkulator odsetek ustawowych za opóźnienie</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Odsetki ustawowe, handlowe i maksymalne dla kilku faktur naraz, z każdą zmianą stóp NBP od 2016 roku. Na końcu gotowa nota odsetkowa do wysłania dłużnikowi.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KalkulatorOdsetek />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Jak liczymy</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Stopę referencyjną bierzemy z tabel NBP i dzielimy opóźnienie na okresy, w których obowiązywała ta sama stopa. Odsetki ustawowe to stopa referencyjna plus 5,5 punktu (art. 481 Kodeksu cywilnego), maksymalne to ich dwukrotność, a handlowe to stopa z pierwszego dnia półrocza plus 10 punktów (ustawa o przeciwdziałaniu nadmiernym opóźnieniom w transakcjach handlowych). Rok liczymy jako 365 dni, wynik zaokrąglamy do grosza.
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
            name: "Kalkulator odsetek ustawowych i handlowych",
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
