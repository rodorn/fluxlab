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
  "Od czego zacząć automatyzację obsługi klienta? Od jednej powtarzalnej sprawy, którą klienci zgłaszają najczęściej: pytań o status, terminy i ceny.";

export const metadata: Metadata = {
  title: "Od czego zacząć automatyzację obsługi klienta | Fluxlab",
  description:
    "Od czego zacząć automatyzację obsługi klienta? Od jednej powtarzalnej sprawy, którą klienci zgłaszają najczęściej: pytań o status, terminy i ceny.",
  openGraph: {
    title: "Od czego zacząć automatyzację obsługi klienta | Fluxlab",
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
    canonical: "/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy na start potrzebny jest chatbot?",
    a: "Nie. Zwykle wystarczy automatyczna odpowiedź na jedno powtarzalne pytanie i szablon odpowiedzi dla reszty. Chatbot ma sens, gdy pytań jest dużo i powtarzają się w ten sam sposób.",
    linki: [{ fraza: "Chatbot", href: "/narzedzia/generator-promptu-chatbota" }],
  },
  {
    q: "Ile to kosztuje?",
    a: "Pierwsza automatyzacja jednej sprawy to zwykle kilka godzin pracy i narzędzie za kilkadziesiąt złotych miesięcznie. Policz najpierw, ile czasu dziś zabiera ręczna obsługa.",
    linki: [{ fraza: "Policz", href: "/koszt-recznej-obslugi-leadow" }],
  },
  {
    q: "Czego nie automatyzować?",
    a: "Reklamacji, trudnych rozmów i spraw, w których klient jest zdenerwowany. Automat ma odciążyć z rutyny, a nie zastąpić rozmowę tam, gdzie liczy się człowiek.",
  },
];

export default function Article() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Od czego zacząć automatyzację obsługi klienta" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">Od czego zacząć automatyzację obsługi klienta</h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Od jednej sprawy, o którą klienci pytają najczęściej, na przykład
              o status zamówienia, termin albo cenę. Zautomatyzuj tylko ją,
              sprawdź efekt i dopiero potem bierz następną.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Znajdź sprawę, która zabiera najwięcej czasu</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Przejrzyj skrzynkę i telefon z ostatnich dwóch tygodni i
                policz, które pytania wracają. Zwykle trzy sprawy to większość
                zgłoszeń. Ile kosztuje ręczna obsługa, policzysz w{" "}
                <Link href="/koszt-recznej-obslugi-leadow" className="text-accent hover:underline">
                  darmowym kalkulatorze
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Zautomatyzuj jedną, najprostszą odpowiedź</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Potwierdzenie przyjęcia zgłoszenia, informacja o statusie albo
                link do rezerwacji terminu to dobry start, bo odpowiedź jest
                zawsze taka sama. Dopiero potem dodaj{" "}
                <Link href="/audyt-chatbota" className="text-accent hover:underline">
                  chatbota
                </Link>{" "}
                dla pytań, które wymagają rozmowy.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Zmierz efekt po dwóch tygodniach</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Porównaj liczbę zgłoszeń obsługiwanych ręcznie i czas
                pierwszej odpowiedzi. Jeśli spadły, bierz następną sprawę. Jeśli
                nie, popraw treść odpowiedzi, zanim dodasz kolejne narzędzie.
                Szerszy plan na 30 dni jest w{" "}
                <Link href="/strefa-wiedzy/automatyzacja-obslugi-klienta" className="text-accent hover:underline">
                  poradniku o automatyzacji obsługi klienta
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
            <PrevNextArticle currentHref="/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta" />
          </div>
        </div>
        <CTA
          naglowek="Zautomatyzujemy pierwszą sprawę w Twojej obsłudze"
          opis="Rozpoznanie 0 zł, odpowiedź w godz. 11–24. Wskażemy, od której sprawy zacząć i ile czasu zaoszczędzisz."
          etykieta="Napisz do nas"
          href="/kontakt"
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
              headline: "Od czego zacząć automatyzację obsługi klienta",
              description: OPIS,
              datePublished: "2026-12-09",
              dateModified: dataZmiany("/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta", "2026-12-09"),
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
