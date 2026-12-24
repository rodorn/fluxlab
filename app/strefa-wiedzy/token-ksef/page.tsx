import type { Metadata } from "next";
import Link from "next/link";
import HasloSlownika from "@/components/HasloSlownika";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Token KSeF wygenerowany przed 2027 rokiem działa do 30 listopada 2027 r. Od 1 stycznia nowe tokeny są ważne 90 dni albo do 365 dni. Rozporządzenie Dz.U. 2026 poz. 1771.";

export const metadata: Metadata = {
  title: "Token KSeF: do kiedy jest ważny w 2027? | Fluxlab",
  description:
    "Token KSeF wygenerowany przed 2027 rokiem działa do 30 listopada 2027 r. Od 1 stycznia nowe tokeny są ważne 90 dni albo do 365 dni. Rozporządzenie Dz.U. 2026 poz. 1771.",
  openGraph: {
    title: "Token KSeF: do kiedy jest ważny w 2027? | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/certyfikat-ksef.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/token-ksef",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy certyfikat KSeF zastępuje token?",
    a: "Tak, certyfikat typu 1 służy do logowania, także z programu. Sprawdź tylko u dostawcy, czy program go obsługuje.",
  },
  {
    q: "Czy tokeny KSeF zostaną na stałe?",
    a: "Tak, ale z terminem ważności. Od 1 stycznia 2027 r. token KSeF jest stałym sposobem logowania, ważnym najwyżej 365 dni. Gdy nie ustawisz okresu, działa 90 dni.",
  },
];

export default function TokenKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/token-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Token KSeF" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Token KSeF: do kiedy jest ważny
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Token do{" "}
              <HasloSlownika slug="ksef">KSeF</HasloSlownika> wygenerowany przed
              1 stycznia 2027 r. działa do 30 listopada 2027 r. Nie musisz go
              wymieniać na Nowy Rok. Źródło: rozporządzenie z 21 grudnia 2026 r.,{" "}
              <a
                href="https://dziennikustaw.gov.pl/D2026000177101.pdf"
                className="text-accent hover:underline"
                rel="noopener"
              >
                Dz.U. 2026 poz. 1771
              </a>
              .
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Terminy z rozporządzenia</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>Token sprzed 1 stycznia 2027 r.: ważny do 30 listopada 2027 r.</li>
                <li>
                  Token starego typu wygenerowany od 1 stycznia do 30 września
                  2027 r.: ważny 90 dni.
                </li>
                <li>
                  Token KSeF w nowym brzmieniu przepisów: ważny tyle, ile ustawisz,
                  najwyżej 365 dni; bez ustawienia 90 dni.
                </li>
              </ul>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Co zrobić teraz</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Spisz programy, które łączą się z KSeF tokenem, i zapisz, kiedy
                który token wygasa. Jako zapas przygotuj{" "}
                <Link href="/strefa-wiedzy/certyfikat-ksef" className="text-accent hover:underline">
                  certyfikat KSeF
                </Link>
                . W poniedziałek 4 stycznia sprawdź, czy faktury nadal się
                wysyłają i pobierają.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Pytania</h2>
              <div className="space-y-4">
                {faq.map((f) => (
                  <details
                    key={f.q}
                    className="group rounded-2xl border border-gray-200 dark:border-gray-700"
                  >
                    <summary className="cursor-pointer p-6 text-gray-900 dark:text-white font-medium">
                      {f.q}
                    </summary>
                    <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                      {zLinkami(f.a, f.linki)}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <div className="max-w-3xl mx-auto mt-16">
            <PrevNextArticle currentHref="/strefa-wiedzy/token-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy możesz wystawiać faktury w KSeF bez własnego programu"
          opis="Wgrywasz arkusz z pozycjami, a my wystawiamy faktury w KSeF i odsyłamy numery na maila. Bez programu fakturującego, 49 zł netto miesięcznie, rezygnacja w dowolnym dniu."
          etykieta="Faktury z Excela do KSeF"
          href="/faktury-z-excela-do-ksef"
        />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Token KSeF: do kiedy jest ważny",
              description: OPIS,
              datePublished: "2026-12-24",
              dateModified: dataZmiany("/strefa-wiedzy/token-ksef", "2026-12-24"),
              author: {
                "@type": "Organization",
                name: "Fluxlab",
                url: "https://fluxlab.pl",
              },
              publisher: {
                "@type": "Organization",
                name: "Fluxlab",
                url: "https://fluxlab.pl",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]),
        }}
      />
    </>
  );
}
