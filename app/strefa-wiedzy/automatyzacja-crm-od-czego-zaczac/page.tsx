import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RamkaOferty from "@/components/RamkaOferty";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "Automatyzacja CRM z AI, od czego zacząć | Fluxlab",
  description:
    "Jak zacząć automatyzację CRM, także z AI: proces, leady, zadania, walidacja danych i pierwsze wdrożenia o największym zwrocie.",
  openGraph: {
    title: "Automatyzacja CRM z AI, od czego zacząć | Fluxlab",
    description:
      "Jak zacząć automatyzację CRM, także z AI: proces, leady, zadania, walidacja danych i pierwsze wdrożenia o największym zwrocie.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/automatyzacja-crm-od-czego-zaczac.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac",
  },
};

const steps = [
  {
    title: "Sprawdź, gdzie CRM dziś nie działa",
    text: "Wypisz, co handlowcy robią ręcznie każdego dnia: zadania, statusy, follow-upy, uzupełnianie pól, przepisywanie leadów. Tam leży najszybszy zwrot.",
  },
  {
    title: "Nie automatyzuj wszystkiego naraz",
    text: "Zacznij od dwóch, trzech scenariuszy: tworzenie leada, przypisanie do osoby, przypomnienie o follow-upie, kontrola obowiązkowych pól.",
  },
  {
    title: "Uporządkuj zasady procesu",
    link: { text: "Automatyzacja bez zasad", href: "/strefa-wiedzy/co-to-jest-automatyzacja-procesow-biznesowych" },
    text: "Automatyzacja bez zasad przyspiesza chaos. Ustal, kiedy lead zmienia etap, kto odpowiada za kolejny ruch i kiedy sprawa jest zamknięta.",
  },
  {
    title: "Dodaj walidację, potem AI",
    text: "AI sortuje leady dobrze tylko na danych bez duplikatów i braków. Niepewne sprawy oddaj człowiekowi.",
  },
];

export default function AutomatyzacjaCrmOdCzegoZaczacArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs href="/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Automatyzacja CRM z AI, od czego zacząć" },
          ]}
        />

        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Automatyzacja CRM z AI, od czego zacząć
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Wiele firm ma CRM, a zespół dalej robi większość pracy ręcznie.
              Oto cztery kroki, od których zaczynamy.
            </p>
          </div>
        </section>

        <div className="container-wide mx-auto max-w-3xl">
          <RamkaOferty
            tytul="Gotowy CRM dla firmy: 499 zł netto miesięcznie za 3 osoby"
            tekst="Zapytania z formularza, telefonu i poczty trafiają same do handlowca. Wdrożenie 1 zł, rezygnujesz w dowolnym dniu."
            href="/wlasny-crm"
            przycisk="Zobacz CRM"
          />
        </div>

        <section className="pb-8">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <ol className="space-y-8">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <h2 className="mb-3 h2-sekcji">
                    {i + 1}. {step.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.link ? (
                      <>
                        <Link href={step.link.href} className="text-accent hover:underline">
                          {step.link.text}
                        </Link>
                        {step.text.slice(step.link.text.length)}
                      </>
                    ) : (
                      step.text
                    )}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-gray-600 dark:text-gray-400 leading-relaxed">
              Najszybszy zwrot daje zwykle{" "}
              <Link
                href="/automatyzacja-leadow-crm"
                className="text-accent hover:underline"
              >
                automatyzacja leadów
              </Link>
              , bo tam ręczna praca kosztuje najwięcej.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <PrevNextArticle currentHref="/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac" />
          </div>
        </section>

        <CTA naglowek="Masz CRM, ale zespół dalej klika za dużo ręcznie?" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Automatyzacja CRM z AI, od czego zacząć",
            description:
              "Jak zacząć automatyzację CRM, także z AI: proces, leady, zadania, walidacja danych i pierwsze wdrożenia o największym zwrocie.",
            datePublished: "2026-03-30",
            dateModified: dataZmiany("/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac", "2026-03-30"),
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
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "Jak zacząć automatyzację CRM w firmie",
            step: steps.map((step, i) => ({
              "@type": "HowToStep",
              name: `Krok ${i + 1}: ${step.title}`,
              text: step.text,
            })),
          }),
        }}
      />
    </>
  );
}
