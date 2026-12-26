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
  "Pięć pytań do programu do faktur, których nie ma w liście kontrolnej: wersja z KSeF 2.0, logowanie, uprawnienia, rodzaje dokumentów i zapis UPO.";

export const metadata: Metadata = {
  title: "Program do faktur przed KSeF 2027: 5 rzeczy | Fluxlab",
  description:
    "Pięć pytań do programu do faktur, których nie ma w liście kontrolnej: wersja z KSeF 2.0, logowanie, uprawnienia, rodzaje dokumentów i zapis UPO.",
  openGraph: {
    title: "Program do faktur przed KSeF 2027: 5 rzeczy | Fluxlab",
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
    canonical: "/strefa-wiedzy/program-do-faktur-przed-ksef-2027",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy po 1 stycznia 2027 mogę wystawiać faktury bez programu?",
    a: "Tak, ale też przez KSeF. Możesz użyć darmowych narzędzi Ministerstwa Finansów, tylko ręczne wystawianie każdej faktury szybko męczy.",
  },
  {
    q: "Skąd wiem, że program wysyła do KSeF 2.0?",
    a: "Zapytaj dostawcę wprost albo sprawdź w komunikatach o wersji. Wystarczy jedna faktura próbna, która dostaje numer KSeF i UPO.",
  },
  {
    q: "Czy mogę zostać przy starym programie?",
    a: "Możesz, jeśli obsługuje powyższe pięć rzeczy. Jeśli nie, na styczeń wystarczy tymczasowo wysyłać faktury z arkusza.",
    linki: [
      {
        fraza: "z arkusza",
        href: "/faktury-z-excela-do-ksef",
      },
    ],
  },
];

export default function ProgramDoFakturPrzedKsef2027Article() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/program-do-faktur-przed-ksef-2027"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Program do faktur przed KSeF 2027" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Program do faktur przed 1 stycznia 2027: pięć rzeczy do sprawdzenia
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <Link href="/ksef-2027" className="text-accent hover:underline">
                Lista kontrolna
              </Link>{" "}
              pyta o limit, kasę, numer w przelewie i numerację. Tu zostaje to,
              co zależy od samego programu do faktur.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">1. Wersja z KSeF 2.0</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Program ma wysyłać faktury w schemacie FA(3) przez API
                <HasloSlownika slug="ksef"> KSeF</HasloSlownika> 2.0. Starsza
                integracja przestaje działać, więc zainstaluj ostatnią
                aktualizację jeszcze w grudniu i wyślij fakturę próbną.
                Plik XML z programu sprawdzi wcześniej nasz{" "}
                <Link
                  href="/walidator-ksef"
                  className="text-accent hover:underline"
                >
                  walidator KSeF
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">2. Logowanie: token albo certyfikat</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Sprawdź, czym program loguje się do KSeF. Token sprzed 2027
                roku działa do 30 listopada 2027 r., ale przygotuj{" "}
                <Link
                  href="/strefa-wiedzy/certyfikat-ksef"
                  className="text-accent hover:underline"
                >
                  certyfikat KSeF
                </Link>{" "}
                jako zapas.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">3. Uprawnienia w KSeF</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Program wysyła faktury w imieniu firmy, więc ktoś musi nadać mu
                uprawnienia w KSeF. Sprawdź, kto je ma i czy lista osób jest
                aktualna, szczególnie po{" "}
                <Link
                  href="/strefa-wiedzy/faktury-z-ksef-po-zmianie-biura"
                  className="text-accent hover:underline"
                >
                  zmianie biura rachunkowego
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">4. Rodzaje dokumentów</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Od 1 stycznia nie ma już wyjątku na rzadkie faktury. Sprawdź, czy
                program obsłuży to, co wystawiasz: korekty, faktury{" "}
                <Link
                  href="/strefa-wiedzy/faktura-zaliczkowa-ksef"
                  className="text-accent hover:underline"
                >
                  zaliczkowe
                </Link>{" "}
                i{" "}
                <Link
                  href="/strefa-wiedzy/zalacznik-do-faktury-ksef"
                  className="text-accent hover:underline"
                >
                  załączniki
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">5. Numer KSeF i UPO przy fakturze</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Program powinien zapisać przy każdej fakturze numer KSeF i{" "}
                <Link
                  href="/strefa-wiedzy/upo-w-ksef"
                  className="text-accent hover:underline"
                >
                  UPO
                </Link>
                . Bez tego{" "}
                <Link
                  href="/strefa-wiedzy/numer-ksef-w-przelewie"
                  className="text-accent hover:underline"
                >
                  numer KSeF do przelewu
                </Link>{" "}
                szukasz w systemie, a dowodu terminu nie masz w archiwum.
              </p>
            </section>

            <section>
              <h2 className="mb-6 h2-sekcji">Pytania i odpowiedzi</h2>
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
            <PrevNextArticle currentHref="/strefa-wiedzy/program-do-faktur-przed-ksef-2027" />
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
              headline: "Program do faktur przed 1 stycznia 2027: pięć rzeczy do sprawdzenia",
              description: OPIS,
              datePublished: "2026-12-21",
              dateModified: dataZmiany("/strefa-wiedzy/program-do-faktur-przed-ksef-2027", "2026-12-21"),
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
