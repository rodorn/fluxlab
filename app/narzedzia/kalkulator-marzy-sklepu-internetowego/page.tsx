import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KalkulatorMarzySklepu from "@/components/KalkulatorMarzySklepu";

const HREF = "/narzedzia/kalkulator-marzy-sklepu-internetowego";
const TYTUL =
  "Kalkulator marży sklepu internetowego: zysk, narzut, ROAS | Fluxlab";
const OPIS =
  "Policz marżę i zysk na zamówieniu w sklepie internetowym po VAT, prowizji Allegro, wysyłce, zwrotach i reklamie. Cena minimalna, narzut i próg ROAS.";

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
        alt: "Fluxlab, kalkulator marży sklepu internetowego",
      },
    ],
  },
};

const faq = [
  {
    q: "Jak obliczyć marżę w sklepie internetowym?",
    a: "Od ceny brutto odejmij VAT, a od przychodu netto koszt zakupu, prowizje marketplace i bramki płatności, dopłatę do wysyłki, pakowanie, reklamę i koszt zwrotów. To, co zostaje, podziel przez przychód netto. Przykład: produkt za 129 zł brutto kupiony za 45 zł netto, z reklamą 12 zł na zamówienie i 5% zwrotów, zostawia około 40 zł, czyli 40% marży.",
  },
  {
    q: "Czym różni się marża od narzutu?",
    a: "Marża to zysk podzielony przez cenę sprzedaży, narzut to zysk podzielony przez cenę zakupu. Towar kupiony za 50 zł i sprzedany za 100 zł netto ma 100% narzutu, ale 50% marży. Kto liczy cenę narzutem, a myśli o marży, zwykle sprzedaje taniej, niż zakłada.",
  },
  {
    q: "Ile mogę wydać na reklamę na jedno zamówienie?",
    a: "Najwyżej tyle, ile zostaje z zamówienia przed reklamą. Powyżej tej kwoty każde zamówienie z reklamy jest stratą. Minimalny ROAS to cena brutto podzielona przez tę kwotę: przy ROAS niższym niż wynik kalkulatora kampania nie zarabia.",
  },
  {
    q: "Czy bardziej opłaca się sprzedawać na Allegro czy we własnym sklepie?",
    a: "Allegro bierze prowizję od każdej sprzedaży, zwykle od 2,5% do 17% netto zależnie od kategorii, ale daje ruch. Własny sklep nie ma prowizji, za to ruch trzeba kupić reklamą albo zdobyć z Google. Kalkulator pokazuje zysk w obu kanałach przy Twoich kosztach i po ilu miesiącach różnica zwraca koszt sklepu.",
  },
];

export default function KalkulatorMarzyPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Kalkulator marży sklepu" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Kalkulator marży sklepu internetowego</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz cenę, koszt zakupu i koszty zamówienia. Policzymy, ile
              naprawdę zostaje po VAT, prowizjach, wysyłce, zwrotach i reklamie,
              oraz porównamy własny sklep z Allegro.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KalkulatorMarzySklepu />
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
              Koszt pakowania i obsługi jednego zamówienia rozpiszesz w{" "}
              <Link
                href="/narzedzia/koszt-obslugi-zamowienia"
                className="text-accent hover:underline"
              >
                kalkulatorze kosztu obsługi zamówienia
              </Link>
              , a w{" "}
              <Link
                href="/narzedzia/czy-sklep-musi-miec-kase-fiskalna"
                className="text-accent hover:underline"
              >
                teście kasy fiskalnej
              </Link>{" "}
              sprawdzisz, czy sklep potrzebuje kasy.
            </p>
          </div>
        </section>
      </main>
      <CTA naglowek="Własny sklep, bez prowizji od każdej sprzedaży" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator marży sklepu internetowego",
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
