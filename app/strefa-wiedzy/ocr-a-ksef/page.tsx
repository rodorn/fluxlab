import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "KSeF OCR: czy OCR faktur jest potrzebny? Dla faktur z KSeF nie, to gotowy XML. Zostaje przy fakturach zagranicznych i paragonach.";

export const metadata: Metadata = {
  title: "OCR a KSeF: czy OCR faktur jest jeszcze potrzebny? | Fluxlab",
  description:
    "KSeF OCR: czy OCR faktur jest potrzebny? Dla faktur z KSeF nie, to gotowy XML. Zostaje przy fakturach zagranicznych i paragonach.",
  openGraph: {
    title: "OCR a KSeF: czy OCR faktur jest jeszcze potrzebny? | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/upo-w-ksef.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/ocr-a-ksef",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy program do OCR faktur przestanie być potrzebny?",
    a: "Do faktur z KSeF tak, bo pobierasz je jako gotowy plik z danymi. Zostaje przy fakturach, które do KSeF nie trafiają, więc nie wyrzucaj go, dopóki nie przeliczysz, ile takich dokumentów masz miesięcznie.",
  },
  {
    q: "Czy faktura w PDF z maila jest fakturą KSeF?",
    a: "Nie. Fakturą jest plik XML z numerem KSeF, a PDF to tylko podgląd faktury KSeF. Dane do księgowania weź z XML, nie z odczytu PDF.",
    linki: [
      { fraza: "numerem KSeF", href: "/numer-ksef" },
      { fraza: "podgląd faktury KSeF", href: "/podglad-faktury-ksef" },
    ],
  },
  {
    q: "Co z fakturami zagranicznych dostawców?",
    a: "Takie faktury powstają poza KSeF, więc nadal przychodzą jako PDF lub skan. To najczęstszy powód, dla którego biura rachunkowe zostawiają OCR.",
    linki: [
      { fraza: "poza KSeF", href: "/strefa-wiedzy/oznaczenia-jpk-ksef" },
      { fraza: "PDF lub skan", href: "/faktury-pdf-do-excela" },
    ],
  },
];

export default function OcrAKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/ocr-a-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "OCR a KSeF" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">OCR a KSeF: czy nadal go potrzebujesz</h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Do faktur z KSeF nie. Dostajesz je jako gotowy plik XML z polami,
              więc nie ma czego rozpoznawać. OCR zostaje przy dokumentach, które
              do KSeF nie trafiają.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Dlaczego OCR traci sens przy fakturach z KSeF</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                OCR zgaduje dane z obrazu, więc myli się na nieostrych skanach i
                nietypowych układach. Plik z KSeF ma NIP, kwoty i pozycje w
                ustalonych polach, bez zgadywania. Księgujesz je prościej niż
                dziś, np. przez{" "}
                <Link href="/faktury-kosztowe-z-ksef-na-mail" className="text-accent hover:underline">
                  faktury kosztowe z KSeF na mail
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Gdzie OCR zostaje</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Faktury od zagranicznych dostawców, paragony, rachunki, bilety
                i dokumenty wystawione poza KSeF. Przy nich nadal dostajesz PDF
                albo zdjęcie, więc{" "}
                <Link href="/faktury-pdf-do-excela" className="text-accent hover:underline">
                  odczyt faktur z PDF do Excela
                </Link>{" "}
                dalej oszczędza ręczne przepisywanie.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak to policzyć u siebie</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Policz z ostatniego miesiąca, ile faktur przyszło z KSeF, a ile
                innym kanałem. Jeśli ta druga część jest mała, tańszy będzie
                odczyt tylko wybranych dokumentów niż pełny abonament OCR.
                Gotowość firmy sprawdzisz w{" "}
                <Link href="/ksef-2027" className="text-accent hover:underline">
                  darmowej liście kontrolnej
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
            <PrevNextArticle currentHref="/strefa-wiedzy/ocr-a-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, ile faktur w Twojej firmie nadal wymaga OCR"
          opis="Przeliczamy, które dokumenty pójdą przez KSeF, a które wymagają odczytu. Rozpoznanie 0 zł, odpowiedź w godz. 11–24, wdrożenie od 1 900 zł."
          etykieta="Sprawdź za 0 zł"
          href="/ksef-integracja"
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
              headline: "OCR a KSeF: czy nadal go potrzebujesz",
              description: OPIS,
              datePublished: "2026-12-09",
              dateModified: dataZmiany("/strefa-wiedzy/ocr-a-ksef", "2026-12-09"),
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
