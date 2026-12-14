import type { Metadata } from "next";
import Link from "next/link";
import HasloSlownika from "@/components/HasloSlownika";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { dataZmiany } from "@/lib/data-zmiany";

const HREF = "/strefa-wiedzy/zmiana-formy-opodatkowania-2027";
const TYTUL_H1 = "Zmiana formy opodatkowania na 2027: do kiedy i jak policzyć";
const TYTUL = `${TYTUL_H1} | Fluxlab`;
const OPIS =
  "Formę opodatkowania na 2027 zmienisz oświadczeniem do 20 lutego, a ten dzień wypada w sobotę. Jak złożyć wniosek w CEIDG i jak policzyć, czy się opłaca.";

export const metadata: Metadata = {
  title: "Zmiana formy opodatkowania na 2027, termin | Fluxlab",
  description:
    "Formę opodatkowania na 2027 zmienisz oświadczeniem do 20 lutego, a ten dzień wypada w sobotę. Jak złożyć wniosek w CEIDG i jak policzyć, czy się opłaca.",
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "article",
  },
  alternates: { canonical: HREF },
};

const faq: { q: string; a: string }[] = [
  {
    q: "Co będzie, jeśli nic nie złożę?",
    a: "Zostajesz przy dotychczasowej formie opodatkowania na cały 2027 rok.",
  },
  {
    q: "Czy 20 lutego 2027 to ostatni dzień?",
    a: "Tak, dla firmy z pierwszym przychodem w styczniu. Ten dzień to sobota, więc zgodnie z art. 12 § 5 Ordynacji podatkowej termin upływa w poniedziałek 22 lutego. Bezpieczniej złożyć wniosek wcześniej.",
  },
  {
    q: "Czy samo podpisanie wniosku w CEIDG wystarczy?",
    a: "Nie. Podpisanie i wysłanie to dwie osobne czynności. Dopiero wysłany wniosek dochodzi do urzędu skarbowego.",
  },
];

export default function ZmianaFormyOpodatkowania2027() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href={HREF}
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Zmiana formy opodatkowania na 2027" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">{TYTUL_H1}</h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Masz czas do 20 lutego 2027, ale ten dzień wypada w sobotę.
              Decyzję najlepiej podjąć w styczniu, na liczbach z 2026 roku.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Termin</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Oświadczenie musi dotrzeć do urzędu skarbowego do 20. dnia
                miesiąca po miesiącu, w którym firma miała pierwszy przychód w
                roku. Przy pierwszym przychodzie w styczniu to 20 lutego.
              </p>
              <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                W 2027 ta data to sobota, więc według art. 12 § 5 Ordynacji
                podatkowej termin upływa w poniedziałek 22 lutego. Nie czekaj
                na ostatni dzień, system CEIDG bywa wtedy przeciążony.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak złożyć oświadczenie</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Firma wpisana do CEIDG robi to online na biznes.gov.pl. W
                „Wniosku o zmianę danych firmy” wypełnij pole „Oświadczenie o
                formie opłacania podatku dochodowego” i wybierz skalę, podatek
                liniowy albo <HasloSlownika slug="ryczalt">ryczałt</HasloSlownika>.
              </p>
              <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                Wniosek trzeba podpisać i osobno wysłać. Potwierdzenie
                przychodzi mailem, a UPO znajdziesz na Koncie Przedsiębiorcy.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak policzyć, czy się opłaca</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Weź przychód i koszty z 2026 roku i policz podatek wraz ze
                składką zdrowotną dla każdej formy. Zdrowotna liczy się
                inaczej: przy skali 9% dochodu, przy liniowym 4,9% dochodu, przy
                ryczałcie według progów przychodu.
              </p>
              <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                Gotowe wyliczenie dostaniesz w{" "}
                <Link
                  href="/kalkulator-podatkowy"
                  className="text-accent hover:underline"
                >
                  kalkulatorze podatkowym
                </Link>
                . Porównanie samych stawek jest w artykule{" "}
                <Link
                  href="/strefa-wiedzy/ryczalt-czy-liniowy"
                  className="text-accent hover:underline"
                >
                  Ryczałt czy liniowy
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
            <PrevNextArticle currentHref={HREF} />
          </div>
        </div>
        <CTA naglowek="Chcesz, żeby faktury i raporty same trafiały do księgowej?" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: TYTUL_H1,
              description: OPIS,
              datePublished: "2026-12-14",
              dateModified: dataZmiany(HREF, "2026-12-14"),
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
