import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FilmYoutube from "@/components/FilmYoutube";
import Breadcrumbs from "@/components/Breadcrumbs";
import WalidatorKsef from "@/components/WalidatorKsef";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Kody błędów faktury w KSeF: 440 duplikat, 450 błąd w treści, 430 zły plik, 410 brak uprawnień. Co oznacza każdy i co zrobić.";

export const metadata: Metadata = {
  title: "Kody błędów KSeF: 430, 440, 450 i co zrobić",
  description: OPIS,
  openGraph: {
    title: "Kody błędów KSeF: 430, 440, 450 i co zrobić | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [{ url: "/og/upo-w-ksef.jpg", width: 1200, height: 630, alt: "Fluxlab, KSeF i automatyzacja dla firm" }],
  },
  alternates: { canonical: "/strefa-wiedzy/kody-bledow-ksef" },
};

const kody = [
  ["405", "Przetwarzanie anulowane z powodu błędu sesji", "Sprawdź status sesji i wyślij fakturę w nowej."],
  ["410", "Nieprawidłowy zakres uprawnień", "Nadaj wysyłającemu uprawnienie do wystawiania faktur."],
  ["415", "Brak możliwości wysyłania faktury z załącznikiem", "Zgłoś załączniki w e-Urzędzie Skarbowym albo wyślij bez załącznika."],
  ["430", "Błąd weryfikacji pliku faktury", "Sprawdź plik XML ze schematem FA(3)."],
  ["435", "Błąd odszyfrowania pliku", "To błąd programu: zaktualizuj go lub zgłoś dostawcy."],
  ["440", "Duplikat faktury", "Sprawdź, czy faktura już jest w KSeF. Jeśli to inna sprzedaż, nadaj nowy numer."],
  ["450", "Błąd weryfikacji semantyki dokumentu", "Popraw pole wskazane w szczegółach błędu, np. datę wystawienia z przyszłości albo numer VAT UE w złym zapisie."],
  ["500", "Nieznany błąd", "Spróbuj ponownie później."],
  ["550", "Operacja anulowana przez system", "Wyślij jeszcze raz."],
];

const faq = [
  {
    q: "Czy odrzucona faktura wymaga korekty?",
    a: "Nie. Odrzucona faktura nie dostała numeru KSeF, więc poprawiasz plik i wysyłasz od nowa.",
  },
  {
    q: "Co oznacza błąd 440 przy sesji?",
    a: "Na poziomie sesji 440 to „Sesja anulowana”: przekroczony czas wysyłki albo brak faktur. Przy fakturze ten sam numer oznacza duplikat.",
  },
  {
    q: "A kody 100, 150 i 200?",
    a: "To nie błędy. 100 i 150 oznaczają, że faktura jest przetwarzana, a 200, że została przyjęta.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-10">
          <div className="container-wide max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
                { label: "Kody błędów KSeF" },
              ]}
            />
            <h1 className="mb-4 h1-strony">Kody błędów KSeF i co z nimi zrobić</h1>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Kod przy odrzuconej fakturze mówi, co poprawić. Najczęściej
              pytacie o 440 (duplikat) i 450 (błąd w treści).
            </p>
          </div>
        </section>
        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Kody statusu faktury</h2>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700 rounded-2xl border border-gray-200 dark:border-gray-700">
                {kody.map(([kod, nazwa, co]) => (
                  <li key={kod} className="flex gap-4 p-4">
                    <span className="font-mono font-semibold text-accent">{kod}</span>
                    <span>
                      <strong className="block text-gray-900 dark:text-white">{nazwa}</strong>
                      <span className="text-gray-600 dark:text-gray-400">{co}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-gray-500">
                Nazwy kodów według{" "}
                <a href="https://github.com/CIRFMF/ksef-docs" className="text-accent hover:underline" rel="noopener" target="_blank">
                  dokumentacji KSeF 2.0 Ministerstwa Finansów
                </a>
                , stan z grudnia 2026. Wskazówki „co zrobić” są nasze.
              </p>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Przy kodach 500 i 550 sprawdź najpierw,{" "}
                <Link href="/strefa-wiedzy/faktura-gdy-ksef-nie-dziala" className="text-accent hover:underline">
                  czy KSeF działa
                </Link>
                . Prawidłowy NIP, ale innej firmy, przechodzi bez błędu, więc
                sprawdź go przed wysłaniem. Faktura przyjęta, ale z błędem? Zobacz{" "}
                <Link href="/strefa-wiedzy/blad-w-fakturze-ksef" className="text-accent hover:underline">
                  jak ją skorygować
                </Link>
                . Przy duplikacie pomoże{" "}
                <Link href="/strefa-wiedzy/numeracja-faktur-ksef-2027" className="text-accent hover:underline">
                  numeracja na 2027
                </Link>
                . Skany spoza KSeF czyta{" "}
                <Link href="/strefa-wiedzy/ocr-a-ksef" className="text-accent hover:underline">
                  OCR, a KSeF daje dane wprost
                </Link>
                .
              </p>
              <div className="mt-8">
                <FilmYoutube
                  id="UQE_P4bFLa0"
                  tytul="Błąd 440 albo 450 w KSeF? Co zrobić z odrzuconą fakturą"
                  okladka="/okladki/film-kody-bledow-ksef.webp"
                />
              </div>
            </section>
            <WalidatorKsef />
            <section>
              <h2 className="mb-4 h2-sekcji">Pytania</h2>
              <div className="space-y-4">
                {faq.map((f) => (
                  <details key={f.q} className="rounded-2xl border border-gray-200 dark:border-gray-700">
                    <summary className="cursor-pointer p-6 text-gray-900 dark:text-white font-medium">{f.q}</summary>
                    <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
        <CTA
          naglowek="Faktury z Excela do KSeF"
          opis="Wgrywasz arkusz, a my wystawiamy faktury w KSeF."
          etykieta="Zobacz, jak to działa"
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
              headline: "Kody błędów KSeF i co z nimi zrobić",
              description: OPIS,
              datePublished: "2026-12-25",
              dateModified: dataZmiany("/strefa-wiedzy/kody-bledow-ksef", "2026-12-25"),
              author: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
              publisher: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
              video: {
                "@type": "VideoObject",
                name: "Błąd 440 albo 450 w KSeF? Co zrobić z odrzuconą fakturą",
                description: OPIS,
                thumbnailUrl: "https://i.ytimg.com/vi/UQE_P4bFLa0/hqdefault.jpg",
                uploadDate: "2026-12-26T06:48:31+01:00",
                duration: "PT1M47S",
                embedUrl: "https://www.youtube-nocookie.com/embed/UQE_P4bFLa0",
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
