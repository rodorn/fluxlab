import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import NarzedziaKsef from "@/components/NarzedziaKsef";
import WalidatorKsef from "@/components/WalidatorKsef";

const TYTUL = "Walidator KSeF online: sprawdź plik XML FA(3)";
const OPIS =
  "Darmowy walidator faktur KSeF. Sprawdza plik XML ze schematem FA(3), datę i NIP, a błędy opisuje po polsku. Bez wysyłania pliku i bez logowania.";

export const metadata: Metadata = {
  title: `${TYTUL} | Fluxlab`,
  description: OPIS,
  alternates: { canonical: "/walidator-ksef" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    images: [`/og?t=${encodeURIComponent(TYTUL)}`],
    locale: "pl_PL",
    type: "website",
  },
};

const faq = [
  {
    q: "Co sprawdza walidator?",
    a: "Schemat FA(3) Ministerstwa Finansów, kodowanie UTF-8, niedozwolone znaki, datę wystawienia z przyszłości, sumę kontrolną NIP i rozmiar pliku. Dodatkowo ostrzega, gdy kwoty nie sumują się do należności ogółem.",
  },
  {
    q: "Czy poprawny plik na pewno przejdzie w KSeF?",
    a: "Nie zawsze. KSeF sprawdza jeszcze, czy taka faktura już w nim nie jest i czy masz uprawnienia do jej wystawienia. Tego nie widać w samym pliku.",
  },
  {
    q: "Czy plik jest gdzieś wysyłany?",
    a: "Nie. Sprawdzenie odbywa się w Twojej przeglądarce, faktura nie trafia ani do nas, ani do KSeF.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/walidator-ksef"
          items={[{ label: "Walidator KSeF" }]}
        />
        <section className="container-wide pb-14 pt-6 md:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Walidator KSeF: sprawdź plik XML</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Dowiedz się, czy KSeF przyjmie fakturę, zanim ją wyślesz. Błędy po
              polsku, z nazwą pola i sposobem naprawy.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <NazwaNarzedzia href="/walidator-ksef" dane />
            <WalidatorKsef />
          </div>
          <div className="mx-auto mt-14 max-w-3xl">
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
              KSeF już odrzucił fakturę?{" "}
              <Link
                href="/strefa-wiedzy/kody-bledow-ksef"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Zobacz, co znaczy kod błędu
              </Link>
              .
            </p>
          </div>
          <div className="mx-auto mt-14 max-w-3xl">
            <NarzedziaKsef pomin="/walidator-ksef" />
          </div>
        </section>
      </main>
      <Footer />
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
    </>
  );
}
