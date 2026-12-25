import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import KalkulatorKosztuSklepu from "@/components/KalkulatorKosztuSklepu";

const HREF = "/ile-kosztuje-sklep-internetowy";
const TYTUL =
  "Ile kosztuje sklep internetowy w 2026? Kalkulator 3 lat | Fluxlab";
const OPIS =
  "Ile kosztuje sklep internetowy: abonament, WooCommerce u freelancera 8 000-20 000 zł, agencja od 20 000 zł. Policz koszt startu i 3 lat z Twoim czasem.";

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
        alt: "Fluxlab, ile kosztuje sklep internetowy",
      },
    ],
  },
};

const faq = [
  {
    q: "Ile kosztuje założenie sklepu internetowego?",
    a: "Na abonamencie typu Shoper czy Shopify start to 0-1 500 zł za szablon, ale potem 150-750 zł netto miesięcznie i kilkadziesiąt godzin Twojej pracy. Sklep na WooCommerce u freelancera kosztuje zwykle 8 000-20 000 zł netto, w agencji 20 000-60 000 zł. U nas sklep z integracją od 9 900 zł netto, gotowy w 7 dni.",
  },
  {
    q: "Ile kosztuje utrzymanie sklepu internetowego miesięcznie?",
    a: "Abonament platformy z aplikacjami to 150-1 000 zł netto. WooCommerce to hosting 50-350 zł i licencje wtyczek, zwykle 80-200 zł miesięcznie, plus opieka 200-500 zł, jeśli ktoś ma pilnować aktualizacji. Do tego w każdej drodze bramka płatności, ok. 1-2% od sprzedaży.",
  },
  {
    q: "Abonament czy własny sklep: co wychodzi taniej?",
    a: "Abonament jest tańszy na start i przy małym katalogu, gdy konfigurację robisz sam po godzinach. Przy kilkuset produktach, imporcie z hurtowni albo B2B potrzebny jest droższy plan i płatne aplikacje, a po 2-3 latach suma abonamentów przegania jednorazowy koszt własnego sklepu.",
  },
  {
    q: "Ile trwa zrobienie sklepu internetowego?",
    a: "Freelancer potrzebuje zwykle 6-12 tygodni, agencja 10-20 tygodni razem z projektem graficznym. Sam na abonamencie uruchomisz sklep w 2-6 tygodni, zależnie od tego, ile masz czasu. My oddajemy sklep w 7 dni od dostarczenia produktów.",
  },
];

export default function IleKosztujeSklepPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Ile kosztuje sklep internetowy" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Kalkulator</p>
            <h1 className="h1-strony text-balance">
              Ile kosztuje sklep internetowy w 2026 roku
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 text-balance">
              Zaznacz, ile masz produktów i co sklep ma umieć. Zobaczysz koszt
              startu, utrzymania i Twojego czasu przez 3 lata w czterech
              drogach.
            </p>
          </div>

          <div className="mt-10">
            <KalkulatorKosztuSklepu />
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
              Zanim zaczniesz, policz{" "}
              <Link
                href="/narzedzia/kalkulator-marzy-sklepu-internetowego"
                className="text-accent underline underline-offset-2"
              >
                marżę na produkcie po prowizjach i reklamie
              </Link>{" "}
              i sprawdź,{" "}
              <Link
                href="/narzedzia/czy-sklep-musi-miec-kase-fiskalna"
                className="text-accent underline underline-offset-2"
              >
                czy sklep musi mieć kasę fiskalną
              </Link>
              . Cena zwykłej strony firmowej jest w kalkulatorze{" "}
              <Link
                href="/ile-kosztuje-strona-internetowa"
                className="text-accent underline underline-offset-2"
              >
                ile kosztuje strona internetowa
              </Link>
              .
            </p>
          </div>
        </section>
        <CTA naglowek="Podaj, czego potrzebuje Twój sklep" etykieta="Wycena sklepu" />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator: ile kosztuje sklep internetowy",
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
