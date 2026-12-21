import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KalkulatorDarmowejDostawy from "@/components/KalkulatorDarmowejDostawy";

const HREF = "/narzedzia/kalkulator-progu-darmowej-dostawy";
const TYTUL = "Kalkulator progu darmowej dostawy: od ilu złotych? | Fluxlab";
const OPIS =
  "Policz, od jakiej kwoty dać darmową dostawę w sklepie internetowym. Zysk z dobierania do koszyka, utracone opłaty za wysyłkę i próg, od którego się opłaca.";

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
        alt: "Fluxlab, kalkulator progu darmowej dostawy",
      },
    ],
  },
};

const faq = [
  {
    q: "Od jakiej kwoty dać darmową dostawę?",
    a: "Zwykle od 20 do 40% powyżej średniej wartości koszyka. Taki próg jest blisko, więc część klientów dobiera produkt, żeby go przekroczyć, a zamówienia, które i tak były duże, nie są liczne. Przy koszyku 120 zł oznacza to próg około 149 zł. Kalkulator pokazuje, przy jakim progu zysk rośnie, a przy jakim sklep dopłaca.",
  },
  {
    q: "Czy darmowa dostawa się opłaca?",
    a: "Opłaca się, gdy zysk z dobranych produktów i nowych zamówień jest większy niż opłaty za wysyłkę, których już nie pobierasz. Przy marży 40% klient, który dobiera 30 zł do koszyka, daje 12 zł zysku. Jeśli wysyłka kosztuje Cię 15 zł, sam próg nie wystarczy i potrzebne są dodatkowe zamówienia.",
  },
  {
    q: "Ilu klientów dobiera produkty do darmowej dostawy?",
    a: "To zależy od oferty, dlatego kalkulator zaczyna od ostrożnych 30% osób, którym brakuje niewiele do progu, i pozwala to zmienić. Im mniejsza brakująca kwota i im tańsze produkty w ofercie, tym więcej osób dobiera. Dlatego warto pokazywać w koszyku, ile brakuje do darmowej wysyłki, i podsuwać tanie produkty w tej kwocie.",
  },
  {
    q: "Darmowa dostawa czy niższa cena wysyłki?",
    a: "Darmowa dostawa od progu podnosi średni koszyk, a niższa cena wysyłki dla wszystkich tylko obniża zysk z każdego zamówienia. Gdy koszyki są bardzo różne, sprawdza się darmowa wysyłka do paczkomatu od progu i płatny kurier. Policz oba warianty, wpisując w kalkulatorze opłatę dla klienta.",
  },
];

export default function KalkulatorProguDostawyPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Kalkulator progu darmowej dostawy" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Kalkulator progu darmowej dostawy</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz średni koszyk, marżę i koszt wysyłki. Policzymy, od jakiej
              kwoty darmowa dostawa zarabia, ile zamówień musi przybyć i co
              zmienia każde 10 zł progu.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KalkulatorDarmowejDostawy />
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
              Marżę po prowizjach i reklamie policzysz w{" "}
              <Link
                href="/narzedzia/kalkulator-marzy-sklepu-internetowego"
                className="text-accent hover:underline"
              >
                kalkulatorze marży sklepu
              </Link>
              , koszt pakowania w{" "}
              <Link
                href="/narzedzia/koszt-obslugi-zamowienia"
                className="text-accent hover:underline"
              >
                kalkulatorze kosztu obsługi zamówienia
              </Link>
              , a cały sklep na 3 lata w porównaniu{" "}
              <Link
                href="/ile-kosztuje-sklep-internetowy"
                className="text-accent hover:underline"
              >
                ile kosztuje sklep internetowy
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <CTA naglowek="Sklep, który sam pokazuje, ile brakuje do darmowej dostawy" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator progu darmowej dostawy",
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
