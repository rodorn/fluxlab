import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Fakturę przyjętą przez KSeF poprawia tylko sprzedawca, fakturą korygującą. Przy złym NIP robi korektę do zera i nową fakturę, a odrzucony plik wysyła od nowa.";

export const metadata: Metadata = {
  title: "Błąd w fakturze KSeF: korekta, zły NIP, odrzucenie | Fluxlab",
  description:
    "Fakturę przyjętą przez KSeF poprawia tylko sprzedawca, fakturą korygującą. Przy złym NIP robi korektę do zera i nową fakturę, a odrzucony plik wysyła od nowa.",
  openGraph: {
    title: "Błąd w fakturze KSeF: korekta, zły NIP, odrzucenie | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/blad-w-fakturze-ksef.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/blad-w-fakturze-ksef",
  },
};

const faq = [
  {
    q: "Czy fakturę w KSeF da się anulować albo usunąć?",
    a: "Nie. Faktura z numerem KSeF zostaje w systemie na zawsze, więc błąd poprawiasz fakturą korygującą, w razie potrzeby do zera.",
  },
  {
    q: "Ile korekt można wystawić do jednej faktury?",
    a: "Bez limitu. Wystawiasz tyle korekt, ile trzeba, żeby faktura była w końcu prawidłowa.",
  },
  {
    q: "Kiedy trzeba wystawić korektę w KSeF?",
    a: "Przy zmianie podstawy lub podatku, zwrocie, rabacie albo błędzie na fakturze. Brak danych dodatkowych, jak numer zamówienia, nie jest pomyłką z ustawy o VAT.",
  },
  {
    q: "Jak wystawić korektę zbiorczą w KSeF?",
    a: "Korekta zbiorcza musi wskazać każdą fakturę pierwotną: numer nadany przez ciebie, numer KSeF i datę wystawienia.",
  },
];

export default function BladWFakturzeKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/blad-w-fakturze-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Błąd w fakturze w KSeF" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">Błąd w fakturze w KSeF</h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Błąd w fakturze z{" "}
              <Link
                href="/strefa-wiedzy/upo-w-ksef"
                className="text-accent hover:underline"
              >
                UPO
              </Link>{" "}
              poprawiasz korektą, bo edycja i usunięcie są niemożliwe. Odrzucony
              plik wyślij od nowa.
            </p>
            <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
              Jak poprawić fakturę przyjętą przez KSeF? Wystaw fakturę
              korygującą jako sprzedawca (stan na 26.12.2026).
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Trzy sytuacje</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>
                  Zła kwota, stawka, opis albo rachunek: faktura korygująca z
                  numerem KSeF faktury pierwotnej. KSeF nie sprawdza rachunków
                  ani danych kontrahenta, więc taki błąd przejdzie.
                </li>
                <li>
                  Zły NIP nabywcy: korekta do zera na błędny NIP i nowa faktura
                  na właściwy.{" "}
                  <Link
                    href="/sprawdzenie-nip"
                    className="text-accent hover:underline"
                  >
                    Sprawdź NIP
                  </Link>{" "}
                  przed wystawieniem, bo błędna zostaje widoczna dla firmy o
                  tamtym NIP.
                </li>
                <li>
                  <Link
                    href="/strefa-wiedzy/numeracja-faktur-ksef-2027"
                    className="text-accent hover:underline"
                  >
                    Plik odrzucony przez KSeF
                  </Link>
                  : faktura nie powstała, więc wysyłasz nowy, poprawny plik
                  zamiast korekty. Błędy w pliku pokaże nasz{" "}
                  <Link
                    href="/walidator-ksef"
                    className="text-accent hover:underline"
                  >
                    walidator KSeF
                  </Link>
                  .
                </li>
              </ul>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Nabywca nie poprawi sam</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                W{" "}
                <Link
                  href="/ksef-integracja"
                  className="text-accent hover:underline"
                >
                  obowiązkowym KSeF
                </Link>{" "}
                nie ma noty korygującej. Nabywca, który widzi błąd, prosi
                sprzedawcę o korektę.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Numer faktury pierwotnej</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Korekta musi wskazać numer KSeF poprawianej faktury. Nasze{" "}
                <Link
                  href="/numer-ksef"
                  className="text-accent hover:underline"
                >
                  sprawdzenie numeru KSeF
                </Link>{" "}
                wyłapie literówkę w tym numerze, zanim korekta pójdzie do
                systemu. Odrzucony plik ma{" "}
                <Link
                  href="/strefa-wiedzy/kody-bledow-ksef"
                  className="text-accent hover:underline"
                >
                  kod błędu KSeF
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
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <div className="max-w-3xl mx-auto mt-16">
            <PrevNextArticle currentHref="/strefa-wiedzy/blad-w-fakturze-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy korekty faktur mogą iść do KSeF z Twojego programu"
          opis="Sprawdzamy, czy Twój program da się spiąć z KSeF i czy nie wystarczy gotowe narzędzie. Rozpoznanie 0 zł, odpowiedź w godz. 11–24, wdrożenie od 1 900 zł."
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
              headline: "Błąd w fakturze w KSeF",
              description: OPIS,
              datePublished: "2026-10-11",
              dateModified: dataZmiany(
                "/strefa-wiedzy/blad-w-fakturze-ksef",
                "2026-10-11",
              ),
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
