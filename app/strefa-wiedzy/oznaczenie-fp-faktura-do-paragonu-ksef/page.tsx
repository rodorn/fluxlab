import type { Metadata } from "next";
import Link from "next/link";
import ZdjecieArtykulu from "@/components/ZdjecieArtykulu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Faktura do paragonu wystawiona w KSeF dostaje oznaczenie FP. Wyjaśniamy, po co ono jest, jak księgujesz taką fakturę i czemu nie podwaja sprzedaży ani VAT.";

export const metadata: Metadata = {
  title: "Oznaczenie FP: faktura do paragonu w KSeF | Fluxlab",
  description:
    "Faktura do paragonu wystawiona w KSeF dostaje oznaczenie FP. Wyjaśniamy, po co ono jest, jak księgujesz taką fakturę i czemu nie podwaja sprzedaży ani VAT.",
  openGraph: {
    title: "Oznaczenie FP: faktura do paragonu w KSeF | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/oznaczenie-fp-faktura-do-paragonu-ksef.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy oznaczenie FP jest obowiązkowe?",
    a: "Tak, gdy fakturę wystawiasz do paragonu z kasy na podstawie art. 109 ust. 3d ustawy o VAT. Bez niego sprzedaż mogłaby zostać policzona drugi raz.",
  },
  {
    q: "Czy faktura z FP zwiększa VAT należny?",
    a: "Nie. Sprzedaż i VAT są już w ewidencji z kasy, a faktura z FP służy tylko jako dokument dla kupującego.",
  },
  {
    q: "Od kiedy faktura do paragonu dla firmy idzie przez KSeF?",
    a: "Do końca 2026 faktury z kasy są poza KSeF, od 1 stycznia 2027 faktura dla firmy musi w nim być.",
    linki: [{ fraza: "poza KSeF", href: "/strefa-wiedzy/faktura-do-paragonu-ksef" }],
  },
  {
    q: "Czy program fakturujący ustawi FP sam?",
    a: "Powinien, jeśli ma tryb faktury do paragonu. Przed 2027 sprawdź go na jednej testowej fakturze.",
  },
];

export default function OznaczenieFpFakturaDoParagonuKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Oznaczenie FP w KSeF" },
          ]}
        />
        <ZdjecieArtykulu slug="oznaczenie-fp-faktura-do-paragonu-ksef" />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Oznaczenie FP: faktura do paragonu w KSeF
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Oznaczenie FP to znacznik w KSeF na fakturze wystawionej do
              paragonu z kasy. Dzięki niemu sprzedaż nie liczy się dwa razy.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Po co jest FP</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Sprzedaż z kasy jest już w ewidencji z paragonu. Faktura
                wystawiona do niego po fakcie to ta sama transakcja. Oznaczenie
                FP mówi urzędowi i księgowości, że faktura dokumentuje sprzedaż
                już ujętą w kasie.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak to księgujesz</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                W ewidencji VAT faktura z FP ma charakter ewidencyjny i nie
                zwiększa podstawy ani podatku. Sprzedaż rozliczasz z danych kasy.
                Kupujący odlicza VAT z faktury jak zwykle.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Kiedy to Cię dotyczy</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Do 31 grudnia 2026 faktury z kasy są poza KSeF. Od 1 stycznia
                2027 fakturę do paragonu dla firmy wystawiasz w KSeF, więc FP
                ustawia program fakturujący. Szersze tło masz w{" "}
                <Link
                  href="/strefa-wiedzy/faktura-do-paragonu-ksef"
                  className="text-accent hover:underline"
                >
                  artykule o fakturze do paragonu
                </Link>{" "}
                i na stronie{" "}
                <Link href="/ksef-2027" className="text-accent hover:underline">
                  KSeF 2027
                </Link>
                . Skróty wyjaśnia{" "}
                <Link href="/slownik" className="text-accent hover:underline">
                  słownik
                </Link>
                .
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
            <PrevNextArticle currentHref="/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy faktury do paragonów możesz wystawiać w KSeF z arkusza"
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
              headline: "Oznaczenie FP: faktura do paragonu w KSeF",
              description: OPIS,
              datePublished: "2026-11-30",
              dateModified: dataZmiany("/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef", "2026-11-30"),
              author: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
              publisher: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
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
