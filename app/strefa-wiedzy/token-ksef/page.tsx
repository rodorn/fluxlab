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
  "Przepis pozwala logować się tokenem KSeF do 31 grudnia 2026 r. Projekt nowelizacji przedłuża to, ale nie został jeszcze ogłoszony. Co zrobić przed końcem roku.";

export const metadata: Metadata = {
  title: "Token KSeF: do kiedy jest ważny w 2027? | Fluxlab",
  description:
    "Przepis pozwala logować się tokenem KSeF do 31 grudnia 2026 r. Projekt nowelizacji przedłuża to, ale nie został jeszcze ogłoszony. Co zrobić przed końcem roku.",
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
    q: "Czy tokeny KSeF zostaną bezterminowo?",
    a: "Nie zakładaj tego. Projekt nowelizacji daje tokenom sprzed 2027 roku czas najdłużej do 30 listopada 2027 r., a nowym najwyżej 365 dni.",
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
              Stan na 24 grudnia 2026: przepis pozwala logować się tokenem do{" "}
              <HasloSlownika slug="ksef">KSeF</HasloSlownika> do 31 grudnia 2026 r.
              Ministerstwo Finansów zapowiada, że tokeny zostaną, ale
              rozporządzenie zmieniające nie zostało jeszcze ogłoszone. Źródło:{" "}
              <a
                href="https://api.sejm.gov.pl/eli/acts/DU/2025/1815/text.pdf"
                className="text-accent hover:underline"
                rel="noopener"
              >
                Dz.U. 2025 poz. 1815, § 13
              </a>
              .
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Co przewiduje projekt</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Tokeny wygenerowane przed 2027 rokiem działałyby najdłużej do 30
                listopada 2027 r., a nowe byłyby ważne najwyżej 365 dni. To
                projekt, więc daty mogą się jeszcze zmienić.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Co zrobić przed 31 grudnia</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Spisz programy, które łączą się z KSeF tokenem, i przygotuj jako
                zapas{" "}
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
