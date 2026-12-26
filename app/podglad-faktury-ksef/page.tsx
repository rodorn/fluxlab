import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import NarzedziaKsef from "@/components/NarzedziaKsef";
import PodgladXmlKsef from "@/components/PodgladXmlKsef";

const TYTUL = "Podgląd faktury KSeF: XML do PDF i Excela online";
const OPIS =
  "Wizualizacja faktury KSeF i konwerter XML do PDF. Faktury i pozycje z KSeF przeniesiesz też do Excela, do 100 plików naraz. Za darmo, bez wysyłania pliku.";

export const metadata: Metadata = {
  title: `${TYTUL} | Fluxlab`,
  description: OPIS,
  alternates: { canonical: "/podglad-faktury-ksef" },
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
    q: "Jak otworzyć fakturę XML z KSeF?",
    a: "Wybierz plik wyżej albo przeciągnij go na pole. Zobaczysz sprzedawcę, nabywcę, pozycje, kwoty i termin płatności. Podgląd czyta struktury FA(1), FA(2) i FA(3).",
  },
  {
    q: "Jak zamienić XML z KSeF na PDF?",
    a: "Po otwarciu pliku kliknij „Drukuj albo zapisz PDF” i w oknie drukowania wybierz zapis do PDF. Na telefonie ta sama opcja jest w menu udostępniania wydruku.",
  },
  {
    q: "Jak przenieść faktury z KSeF do Excela?",
    a: "Wybierz naraz do 100 plików XML i kliknij „Faktury do Excela” albo „Pozycje do Excela”. W pierwszym pliku jest jeden wiersz na fakturę, w drugim jeden na każdą pozycję.",
  },
  {
    q: "Czy ten PDF jest fakturą?",
    a: "Nie. Fakturą jest plik XML w KSeF, a PDF to jego podgląd do przeczytania i akceptacji. Na dole jest kod QR i adres, pod którym sprawdzisz fakturę w KSeF. Pod kodem na wydruku dla klienta ma być numer KSeF.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/podglad-faktury-ksef"
          items={[{ label: "Podgląd faktury KSeF" }]}
        />
        <section className="container-wide pb-14 pt-6 md:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Podgląd faktury KSeF z pliku XML</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Otwórz XML z KSeF jak zwykłą fakturę, wydrukuj albo zapisz jako
              PDF, a dane przenieś do Excela. Za darmo i bez wysyłania pliku.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl">
            <NazwaNarzedzia href="/podglad-faktury-ksef" dane />
            <PodgladXmlKsef />
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <NarzedziaKsef pomin="/podglad-faktury-ksef" />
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
              Sam wystawiasz faktury?{" "}
              <Link
                href="/faktury-z-excela-do-ksef"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Zamień Excela na pliki XML do KSeF
              </Link>
              .
            </p>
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
