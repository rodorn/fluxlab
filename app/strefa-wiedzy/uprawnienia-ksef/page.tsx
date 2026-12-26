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
  "JDG ma dostęp do KSeF od razu, firma bez pieczęci kwalifikowanej składa ZAW-FA. Jak nadać uprawnienia pracownikowi i biuru rachunkowemu w 3 krokach.";

export const metadata: Metadata = {
  title: "Uprawnienia w KSeF: jak nadać pracownikowi i biuru | Fluxlab",
  description:
    "JDG ma dostęp do KSeF od razu, firma bez pieczęci kwalifikowanej składa ZAW-FA. Jak nadać uprawnienia pracownikowi i biuru rachunkowemu w 3 krokach.",
  openGraph: {
    title: "Uprawnienia w KSeF: jak nadać pracownikowi i biuru | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/uprawnienia-ksef.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/uprawnienia-ksef",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy w JDG muszę coś zgłaszać?",
    a: "Nie. Jako właściciel logujesz się profilem zaufanym, podpisem kwalifikowanym albo certyfikatem KSeF i masz pełny dostęp.",
  },
  {
    q: "Czy biuro rachunkowe samo nadaje dostęp swoim pracownikom?",
    a: "Tak, jeśli pozwolisz mu przekazywać uprawnienia dalej. Widzisz wtedy, że upoważniasz biuro, a nie konkretne osoby.",
  },
  {
    q: "Czy uprawnienia można odebrać?",
    a: "Tak, w każdej chwili, w tym samym miejscu, w którym zostały nadane.",
  },
];

export default function UprawnieniaKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/uprawnienia-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Uprawnienia w KSeF" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Uprawnienia i pełnomocnictwa w KSeF
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Właściciel JDG ma dostęp do KSeF od razu po zalogowaniu. Pracownikowi
              i biuru rachunkowemu nadajesz uprawnienia elektronicznie, a ZAW-FA
              składa tylko podmiot bez pieczęci kwalifikowanej, który nie jest
              osobą fizyczną.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">1. Zaloguj się jako podatnik</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                W JDG wystarczy profil zaufany, podpis kwalifikowany albo certyfikat <HasloSlownika slug="ksef">KSeF</HasloSlownika>. Spółka z pieczęcią kwalifikowaną z NIP wchodzi od razu, bez niej najpierw składa <Link href="/strefa-wiedzy/zaw-fa-ksef" className="text-accent hover:underline">ZAW-FA</Link>.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">2. Nadaj uprawnienia</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                W Aplikacji Podatnika KSeF albo w programie zintegrowanym z KSeF wybierasz osobę lub firmę i zakres: wystawianie faktur, przeglądanie faktur, zarządzanie uprawnieniami. Zarządzanie dawaj tylko komuś, kto ma decydować o dostępie innych.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">3. Sprawdź dostęp biura</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Biuro rachunkowe upoważniasz jako firmę. Przed <Link href="/ksef-2027" className="text-accent hover:underline">terminem swojego obowiązku</Link> poproś o próbne pobranie faktur, a gdy pojawi się komunikat błędu, sprawdź <Link href="/strefa-wiedzy/kody-bledow-ksef" className="text-accent hover:underline">kody błędów KSeF</Link>.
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
            <PrevNextArticle currentHref="/strefa-wiedzy/uprawnienia-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy uprawnienia i faktury w KSeF da się obsłużyć bez ręcznej pracy"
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
              headline: "Uprawnienia i pełnomocnictwa w KSeF",
              description: OPIS,
              datePublished: "2026-12-26",
              dateModified: dataZmiany("/strefa-wiedzy/uprawnienia-ksef", "2026-12-26"),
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
