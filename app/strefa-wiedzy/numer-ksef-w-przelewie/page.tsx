import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import TytulPrzelewuKsef from "@/components/TytulPrzelewuKsef";
import { dataZmiany } from "@/lib/data-zmiany";

const ADRES = "/strefa-wiedzy/numer-ksef-w-przelewie";

const OPIS =
  "Numer KSeF w przelewie od 1 stycznia 2027: wklej numer i skopiuj gotowy tytuł przelewu albo komunikat MPP. Kto musi go podać i kiedy nie trzeba.";

export const metadata: Metadata = {
  title: "Numer KSeF w przelewie od 2027: wzór tytułu i MPP | Fluxlab",
  description: OPIS,
  openGraph: {
    title: "Numer KSeF w przelewie od 2027: wzór tytułu i MPP",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/numer-ksef-w-przelewie.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: { canonical: ADRES },
};

const faq = [
  {
    q: "Od kiedy trzeba podawać numer KSeF w przelewie?",
    a: "Art. 108g ustawy o VAT stosuje się do płatności dokonanych od 1 stycznia 2027. Liczy się dzień płatności, a nie dzień wystawienia faktury, więc obowiązek obejmie też faktury z 2026 opłacane w styczniu.",
  },
];

const link = "text-accent hover:underline";
const akapit = "text-gray-600 dark:text-gray-400 leading-relaxed";

export default function NumerKsefWPrzelewieArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href={ADRES}
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Numer KSeF w przelewie" },
          ]}
        />
        <section className="pt-10 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Numer KSeF w tytule przelewu od 1 stycznia 2027: wzór do
              skopiowania
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Tak, od 1 stycznia 2027 numer KSeF w przelewie jest obowiązkowy:
              wpisz go w tytule, gdy płacisz czynnemu podatnikowi VAT za
              fakturę z KSeF. Przy kilku fakturach tego samego sprzedawcy
              wpisz zbiorczy identyfikator. Numer sprawdzisz{" "}
              <Link href="/numer-ksef" className="text-accent hover:underline">
                w narzędziu do numeru KSeF
              </Link>
              .
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <TytulPrzelewuKsef />
            <section>
              <h2 className="mb-4 h2-sekcji">Numer KSeF w przelewie: co mówi przepis</h2>
              <p className={akapit}>
                Art. 108g ustawy o VAT stosuje się do płatności dokonanych od 1
                stycznia 2027. Nabywca, który jest czynnym podatnikiem VAT i
                płaci innemu czynnemu podatnikowi za fakturę z KSeF (także
                wystawioną offline), podaje w tytule jej numer KSeF. Dotyczy to
                każdego instrumentu płatniczego z tytułem. Przy poleceniu
                zapłaty obowiązek ma wystawca faktury.
              </p>
            </section>

            <section>
              <h2 className="mb-4 h2-sekcji">Jedna faktura czy kilka</h2>
              <p className={akapit}>
                Za jedną fakturę wpisujesz numer KSeF z <Link href="/strefa-wiedzy/upo-w-ksef" className={link}>UPO</Link>. Za kilka faktur
                jednego sprzedawcy wpisujesz zbiorczy identyfikator: numer
                nadawany zestawowi co najmniej dwóch faktur. Generuje go
                wystawca albo odbiorca w Aplikacji Podatnika KSeF lub w
                programie księgowym z API KSeF. Ma 35 znaków, na przykład
                9999999999-IZ202602-FFFFFFFFFFFF-FF.
              </p>
            </section>

            <section>
              <h2 className="mb-4 h2-sekcji">Podzielona płatność</h2>
              <p className={akapit}>
                Obowiązek obejmuje także MPP: komunikat przelewu zawiera
                numer KSeF, a przy kilku fakturach zbiorczy identyfikator
                zastępuje okres wpisywany dziś.
              </p>
            </section>

            <section>
              <h2 className="mb-4 h2-sekcji">Kiedy numeru nie podajesz</h2>
              <p className={akapit}>
                Gdy faktura wystawiona offline nie trafiła do KSeF z powodu
                ogłoszonej{" "}
                <Link href="/strefa-wiedzy/faktura-gdy-ksef-nie-dziala" className={link}>
                  awarii KSeF
                </Link>
                . Obowiązek nie obejmuje też płatności
                dla konsumenta ani dla kontrahenta, który nie jest{" "}
                <Link href="/strefa-wiedzy/biala-lista-vat-nowe-api" className={link}>
                  czynnym podatnikiem VAT
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 h2-sekcji">Co zmienić w systemie firmy</h2>
              <ol className="list-decimal pl-6 space-y-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>
                  Pole numeru KSeF przy fakturze kosztowej w programie księgowym
                  albo w CRM, zapisywane automatycznie z faktury pobranej z KSeF.
                </li>
                <li>
                  Eksport paczek przelewów z numerem KSeF w tytule. Sprawdź
                  na próbnej paczce, czy bank przenosi numer w całości.
                </li>
                <li>
                  Kontrola przed wysyłką. Numer sprawdzisz w kilka sekund{" "}
                  <Link href="/numer-ksef" className={link}>
                    naszym narzędziem do numeru KSeF
                  </Link>
                  : NIP sprzedawcy, datę i sumę kontrolną.
                </li>
                <li>
                  Przelewy robione ręcznie. To miejsce do zautomatyzowania
                  w pierwszej kolejności. Możemy{" "}
                  <Link href="/ksef-integracja" className={link}>
                    spiąć KSeF z Twoim systemem
                  </Link>{" "}
                  tak, żeby numer przechodził od faktury do przelewu bez
                  kopiowania.
                </li>
              </ol>
              <p className={`${akapit} mt-4`}>
                Pozostałe zmiany zbiera{" "}
                <Link href="/ksef-2027" className={link}>
                  lista kontrolna KSeF na 1 stycznia 2027
                </Link>
                . Podstawa: opis numeru KSeF i zbiorczego identyfikatora oraz
                pytania i odpowiedzi na{" "}
                <a
                  href="https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/numer-ksef-i-zbiorczy-identyfikator/"
                  className={link}
                  rel="noopener"
                >
                  ksef.podatki.gov.pl
                </a>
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
            <PrevNextArticle currentHref={ADRES} />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy numery KSeF do przelewów mogą przychodzić same na maila"
          opis="Codziennie rano mail z nowymi fakturami kosztowymi z KSeF: XML, PDF i zestawienie CSV. Pierwszy mail od razu, 29 zł netto miesięcznie, rezygnacja w dowolnym dniu."
          etykieta="Faktury kosztowe na maila"
          href="/faktury-kosztowe-z-ksef-na-mail"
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
              headline:
                "Numer KSeF w tytule przelewu od 1 stycznia 2027: co zmienić w płatnościach firmy",
              description: OPIS,
              datePublished: "2026-11-02",
              dateModified: dataZmiany("/strefa-wiedzy/numer-ksef-w-przelewie", "2026-11-02"),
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
