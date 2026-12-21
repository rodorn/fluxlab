import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KasaFiskalnaSklep from "@/components/KasaFiskalnaSklep";

const HREF = "/narzedzia/czy-sklep-musi-miec-kase-fiskalna";
const TYTUL =
  "Czy sklep internetowy musi mieć kasę fiskalną? Test 2026 | Fluxlab";
const OPIS =
  "Sprawdź, czy Twój sklep internetowy potrzebuje kasy fiskalnej: płatność online, pobranie, odbiór osobisty, limit 20 000 zł i towary bez zwolnienia.";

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
        alt: "Fluxlab, czy sklep internetowy musi mieć kasę fiskalną",
      },
    ],
  },
};

const faq = [
  {
    q: "Czy sklep internetowy musi mieć kasę fiskalną?",
    a: "Nie, jeśli wysyłasz towar pocztą lub kurierem, a kupujący płaci w całości przez bank, pocztę lub SKOK, i z ewidencji widać, kto i za co zapłacił (poz. 41 załącznika do rozporządzenia MF z 17.12.2024). Kasa jest potrzebna przy towarach z § 4, np. elektronice, perfumach i alkoholu, oraz przy gotówce i odbiorze osobistym po przekroczeniu 20 000 zł.",
  },
  {
    q: "Czy płatność za pobraniem wymaga kasy fiskalnej?",
    a: "To sporne. Kupujący płaci kurierowi, a zwolnienie wymaga zapłaty przez bank, pocztę lub SKOK. Część interpretacji uznaje pobranie przez operatora pocztowego za zwolnione, część nie. Bezpieczniej liczyć je jak gotówkę albo zastąpić BLIK-iem i szybkim przelewem.",
  },
  {
    q: "Jak liczyć limit 20 000 zł, gdy otwierasz sklep w trakcie roku?",
    a: "Proporcjonalnie do dni działalności. Start 1 lipca 2026 r. daje limit 20 000 zł × 184/365, czyli 10 082 zł. Liczysz sprzedaż osobom prywatnym bez VAT, także opłaconą online. Po przekroczeniu kasa jest potrzebna od pierwszego dnia trzeciego miesiąca.",
  },
  {
    q: "Do kiedy obowiązują zwolnienia z kasy fiskalnej?",
    a: "Do 31 grudnia 2027 r. (§ 2 i § 3 rozporządzenia). Na 2028 r. Minister Finansów wyda nowe rozporządzenie. Kolejne wersje zwykle skracały listę zwolnień, więc sklep z płatnościami online jest najbezpieczniejszy.",
  },
];

export default function KasaFiskalnaSklepPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Czy sklep musi mieć kasę fiskalną" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">
              Czy sklep internetowy musi mieć kasę fiskalną?
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Zaznacz, co i komu sprzedajesz oraz jak klienci płacą. Odpowiemy
              według rozporządzenia o zwolnieniach z kas, policzymy limit 20 000
              zł i datę, od której kasa będzie potrzebna.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KasaFiskalnaSklep />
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
              Zakładasz sklep? Regulamin ułożysz w{" "}
              <Link
                href="/narzedzia/generator-regulaminu-sklepu"
                className="text-accent hover:underline"
              >
                generatorze regulaminu sklepu
              </Link>
              , a koszty firmy na start policzysz w{" "}
              <Link
                href="/narzedzia/koszt-zalozenia-dzialalnosci"
                className="text-accent hover:underline"
              >
                kalkulatorze kosztu założenia działalności
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <CTA naglowek="Sklep bez kasy fiskalnej, bo każdy płaci online" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Czy sklep internetowy musi mieć kasę fiskalną: test",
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
