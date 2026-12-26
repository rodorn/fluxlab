import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Jakie narzędzie do automatyzacji rozliczeń? Do kilkudziesięciu dokumentów miesięcznie wystarcza Make albo Zapier, powyżej własny skrypt na API. Jak wybrać.";

const TYTUL = "Narzędzie do automatyzacji rozliczeń: jak wybrać | Fluxlab";

export const metadata: Metadata = {
  title: "Narzędzie do automatyzacji rozliczeń: jak wybrać | Fluxlab",
  description:
    "Jakie narzędzie do automatyzacji rozliczeń? Do kilkudziesięciu dokumentów miesięcznie wystarcza Make albo Zapier, powyżej własny skrypt na API. Jak wybrać.",
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "article",
  },
  alternates: {
    canonical: "/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen",
  },
};

const faq: { q: string; a: string }[] = [
  {
    q: "Czy do rozliczeń wystarczy Excel?",
    a: "Do kilkunastu pozycji miesięcznie tak. Gdy te same dane przepisujesz z maila do arkusza i dalej do programu księgowego, czas zaczyna się liczyć w godzinach.",
  },
  {
    q: "Czy automat rozliczeń musi korzystać z KSeF?",
    a: "Jeśli rozliczasz faktury kosztowe i sprzedażowe, tak, bo dane i tak wchodzą przez KSeF. Integracja przez API oszczędza ręczne pobieranie plików.",
  },
  {
    q: "Ile kosztuje takie wdrożenie?",
    a: "Abonament Make albo Zapiera to kilkadziesiąt do kilkuset złotych miesięcznie. Zbudowanie prostego przepływu kosztuje u nas 790 do 1 500 zł netto, rozbudowanego 1 500 do 3 500 zł netto.",
  },
];

const POZIOMY = [
  {
    nazwa: "Funkcja w programie księgowym albo ERP",
    kiedy: "Typowe zadania, na przykład faktury cykliczne i przypomnienia o płatności.",
    koszt: "Często w cenie programu",
  },
  {
    nazwa: "Make albo Zapier",
    kiedy: "Kilkadziesiąt dokumentów miesięcznie i proste połączenie poczty z programem księgowym.",
    koszt: "Kilkadziesiąt do kilkuset złotych miesięcznie",
  },
  {
    nazwa: "n8n na własnym serwerze",
    kiedy: "Kilka systemów, większa liczba dokumentów albo dane, które mają zostać w firmie.",
    koszt: "Zbudowanie od 790 zł netto, serwer 30 do 90 zł miesięcznie",
  },
  {
    nazwa: "Własny skrypt na API",
    kiedy: "Złożone reguły albo program, którego nie obsługują gotowe narzędzia.",
    koszt: "Wycena po opisie procesu",
  },
];

export default function NarzedzieDoAutomatyzacjiRozliczen() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Narzędzie do automatyzacji rozliczeń" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Narzędzie do automatyzacji rozliczeń: jak wybrać
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Do kilkudziesięciu dokumentów miesięcznie wystarcza Make albo
              Zapier połączony z pocztą i programem księgowym. Powyżej tej
              skali albo przy nietypowym procesie opłaca się własny skrypt na
              API.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Zacznij od procesu, nie od narzędzia</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Wypisz, skąd przychodzą dane (mail, KSeF, bank), gdzie
                lądują i kto je przepisuje. Jeśli krok powtarza się ponad
                dziesięć razy w miesiącu i ma stałą regułę, nadaje się do
                automatu. Ile to kosztuje dziś, policzysz w{" "}
                <Link
                  href="/narzedzia/koszt-recznej-pracy"
                  className="text-accent hover:underline"
                >
                  kalkulatorze kosztu ręcznej pracy
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Które narzędzie polecamy i dlaczego</h2>
              <p className="mb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                Najpierw sprawdź, czy Twój program księgowy nie robi tego sam.
                Jeśli nie, przy kilku systemach polecamy n8n na własnym
                serwerze: nie płacisz za każdą operację, a dane zostają u
                Ciebie.
              </p>
              <ul className="space-y-3">
                {POZIOMY.map((x) => (
                  <li
                    key={x.nazwa}
                    className="rounded-2xl border border-gray-200 p-5 dark:border-gray-700"
                  >
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {x.nazwa}
                    </h3>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">{x.kiedy}</p>
                    <p className="mt-1 text-sm font-semibold text-accent">{x.koszt}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                Zobacz, co obejmuje{" "}
                <Link
                  href="/automatyzacja-procesow-biznesowych"
                  className="text-accent hover:underline"
                >
                  automatyzacja procesów w firmie
                </Link>{" "}
                i{" "}
                <Link
                  href="/wdrozenie-n8n-cena"
                  className="text-accent hover:underline"
                >
                  ile kosztuje wdrożenie n8n
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Na co uważać</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Automat ma zostawiać ślad, co zrobił, i zatrzymywać się na
                dokumentach, których nie rozpoznaje, zamiast je księgować
                po swojemu. Przy fakturach pamiętaj o{" "}
                <Link
                  href="/ksef-integracja"
                  className="text-accent hover:underline"
                >
                  integracji z KSeF
                </Link>
                , bo od niej zależy, skąd automat weźmie dane.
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
            <PrevNextArticle currentHref="/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen" />
          </div>
        </div>
        <CTA naglowek="Napisz, co dziś przepisujesz, odpiszemy z ceną" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Narzędzie do automatyzacji rozliczeń: jak wybrać",
              description: OPIS,
              datePublished: "2026-12-08",
              dateModified: dataZmiany("/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen", "2026-12-08"),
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
