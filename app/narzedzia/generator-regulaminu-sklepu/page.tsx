import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import GeneratorRegulaminu from "@/components/GeneratorRegulaminu";

const HREF = "/narzedzia/generator-regulaminu-sklepu";
const TYTUL =
  "Generator regulaminu sklepu internetowego 2026 za darmo | Fluxlab";
const OPIS =
  "Regulamin sklepu internetowego zgodny z prawem 2026: zwroty, niezgodność z umową, Omnibus, bez ODR. Sprawdzimy też Twój obecny regulamin.";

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
        alt: "Fluxlab, generator regulaminu sklepu internetowego",
      },
    ],
  },
};

const faq = [
  {
    q: "Czy sklep internetowy musi mieć regulamin?",
    a: "Tak. Ustawa o świadczeniu usług drogą elektroniczną (art. 8) wymaga regulaminu od każdego, kto świadczy usługi przez internet, a ustawa o prawach konsumenta wymaga przekazania przed zakupem informacji o cenie, dostawie, zwrotach i reklamacjach. Regulamin zbiera je w jednym miejscu.",
  },
  {
    q: "Czy w regulaminie nadal musi być link do platformy ODR?",
    a: "Nie. Unia zamknęła platformę ODR 20 lipca 2025 r. (rozporządzenie 2024/3228), a UOKiK zaleca usunięcie tego zapisu. W zamian wskaż rzecznika konsumentów, Inspekcję Handlową i listę na polubowne.uokik.gov.pl.",
  },
  {
    q: "Rękojmia czy niezgodność towaru z umową?",
    a: "Od 1 stycznia 2023 r. konsument reklamuje niezgodność towaru z umową (art. 43a–43g ustawy o prawach konsumenta): najpierw naprawa albo wymiana, potem obniżka ceny lub zwrot pieniędzy. Rękojmia z Kodeksu cywilnego dotyczy już tylko firm i można ją wobec nich wyłączyć.",
  },
  {
    q: "Co grozi za niedozwolone zapisy w regulaminie?",
    a: "UOKiK może nałożyć karę do 10% obrotu za praktykę naruszającą zbiorowe interesy konsumentów. Brak informacji o prawie odstąpienia wydłuża termin zwrotu z 14 dni do 12 miesięcy, a zapis niedozwolony nie wiąże klienta.",
  },
];

export default function GeneratorRegulaminuPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Generator regulaminu sklepu" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">
              Generator regulaminu sklepu internetowego
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Zaznacz, co i komu sprzedajesz, a ułożymy regulamin według
              przepisów z 2026 r. Masz już sklep? Wpisz adres, a sprawdzimy
              obecny regulamin i przepiszemy płatności i dostawy.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <GeneratorRegulaminu />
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
              Drugi dokument, którego wymaga sklep, ułożysz w{" "}
              <Link
                href="/narzedzia/generator-polityki-prywatnosci"
                className="text-accent hover:underline"
              >
                generatorze polityki prywatności
              </Link>
              , a obniżki z najniższą ceną z 30 dni sprawdzisz w{" "}
              <Link
                href="/omnibus-w-sklepie"
                className="text-accent hover:underline"
              >
                teście Omnibus
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <CTA naglowek="Regulamin jest. Teraz sklep, który sam sprzedaje" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Generator regulaminu sklepu internetowego",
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
