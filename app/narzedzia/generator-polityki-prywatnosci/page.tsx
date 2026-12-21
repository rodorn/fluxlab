import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import GeneratorPolityki from "@/components/GeneratorPolityki";

const HREF = "/narzedzia/generator-polityki-prywatnosci";
const TYTUL =
  "Generator polityki prywatności RODO za darmo, ze skanem strony | Fluxlab";
const OPIS =
  "Wpisz adres strony: wykryjemy Analytics, Piksel Meta, filmy, czat i płatności i ułożymy politykę prywatności z cookies, podstawami prawnymi i okresami przechowywania.";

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
        alt: "Fluxlab, generator polityki prywatności",
      },
    ],
  },
};

const faq = [
  {
    q: "Czy każda strona musi mieć politykę prywatności?",
    a: "Tak, jeśli zbiera jakiekolwiek dane osobowe: formularz kontaktowy, newsletter, zamówienia albo statystyki z Google Analytics. RODO (art. 13) wymaga, żeby poinformować o tym w chwili zbierania danych. Wystarczy podstrona z linkiem w stopce i przy formularzu.",
  },
  {
    q: "Czym polityka prywatności różni się od polityki cookies?",
    a: "Polityka prywatności opisuje wszystkie dane osobowe: kto je zbiera, po co, jak długo i komu przekazuje. Polityka cookies opisuje pliki zapisywane w przeglądarce. Najczęściej łączy się je w jeden dokument, tak jak w tym generatorze.",
  },
  {
    q: "Czy sama polityka wystarczy, gdy mam Google Analytics albo Piksel Meta?",
    a: "Nie. Od 10 listopada 2024 Prawo komunikacji elektronicznej (art. 399) wymaga zgody przed zapisaniem plików analitycznych i reklamowych. Potrzebny jest baner, który blokuje te narzędzia do kliknięcia „Akceptuję”.",
  },
  {
    q: "Jaka kara grozi za brak polityki prywatności?",
    a: "Prezes UODO może nałożyć karę do 20 mln euro albo 4% obrotu, choć małym firmom zwykle wydaje najpierw nakaz. Częstszy problem to blokada reklam: Google i Meta wymagają polityki na stronie, do której kierują kampanie.",
  },
];

export default function GeneratorPolitykiPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Generator polityki prywatności" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Generator polityki prywatności</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz adres strony, a sprawdzimy, jakie narzędzia na niej
              działają, i ułożymy politykę zgodną z RODO. Uzupełnij dane firmy,
              skopiuj tekst albo pobierz plik.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <GeneratorPolityki />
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
              Baner, który naprawdę blokuje narzędzia do czasu zgody i ustawia
              Consent Mode v2, zrobisz w{" "}
              <Link
                href="/baner-cookies"
                className="text-accent hover:underline"
              >
                generatorze banera cookies
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <CTA naglowek="Polityka jest. Teraz strona, która zbiera klientów" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Generator polityki prywatności",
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
