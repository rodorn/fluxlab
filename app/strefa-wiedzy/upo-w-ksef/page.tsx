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
  "UPO to urzędowe poświadczenie odbioru z KSeF: dowód, że faktura została przyjęta, z datą i godziną. Nie zastępuje numeru KSeF.";

export const metadata: Metadata = {
  title: "UPO w KSeF: co to jest i gdzie je znaleźć | Fluxlab",
  description:
    "UPO to urzędowe poświadczenie odbioru z KSeF: dowód, że faktura została przyjęta, z datą i godziną. Nie zastępuje numeru KSeF.",
  openGraph: {
    title: "UPO w KSeF: co to jest i gdzie je znaleźć | Fluxlab",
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
    canonical: "/strefa-wiedzy/upo-w-ksef",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy UPO zastępuje numer KSeF?",
    a: "Nie. Numer identyfikuje fakturę, a UPO jest dowodem jej przyjęcia. UPO zawiera zresztą numer KSeF faktury.",
  },
  {
    q: "Czy odrzucona faktura dostaje UPO?",
    a: "Nie. Faktura z błędem nie dostaje numeru KSeF ani poświadczenia. Poprawiasz błąd i wysyłasz ją jeszcze raz.",
  },
  {
    q: "Czy muszę przechowywać UPO?",
    a: "Przepisy tego nie wymagają, ale warto. Tylko UPO pokazuje, kiedy KSeF przyjął fakturę, a to przydaje się przy sporze o termin.",
  },
  {
    q: "Czy dostanę jedno UPO do kilku faktur?",
    a: "Tak, przy wysyłce wielu faktur w jednej sesji KSeF wystawia też zbiorcze UPO całej sesji, a poza nim UPO każdej faktury.",
  },
];

export default function UpoWKsefArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/upo-w-ksef"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "UPO w KSeF" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              UPO w KSeF: co to jest i gdzie je znaleźć
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              UPO to urzędowe poświadczenie odbioru, które{" "}
              <HasloSlownika slug="ksef">KSeF</HasloSlownika> wystawia po
              przyjęciu faktury. Pokazuje numer KSeF faktury oraz datę i godzinę
              jej przyjęcia.
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">UPO a numer KSeF</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                <HasloSlownika slug="numer-ksef">Numer KSeF</HasloSlownika>{" "}
                identyfikuje fakturę, a UPO jest dowodem, że KSeF ją przyjął.
                To dwie różne rzeczy i jedna nie zastępuje drugiej. Numer
                wpisujesz m.in.{" "}
                <Link
                  href="/strefa-wiedzy/numer-ksef-w-przelewie"
                  className="text-accent hover:underline"
                >
                  w tytule przelewu
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Gdzie je znaleźć</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                UPO pobierasz z KSeF po wysłaniu faktury, zwykle automatycznie
                robi to program fakturujący. Dla całej sesji wysyłki powstaje
                też zbiorcze UPO, dostępne po jej zamknięciu. Gdy faktura
                zostanie odrzucona, UPO nie powstaje i trzeba{" "}
                <Link
                  href="/strefa-wiedzy/blad-w-fakturze-ksef"
                  className="text-accent hover:underline"
                >
                  poprawić błąd
                </Link>
                . Plik przed ponowną wysyłką sprawdzi{" "}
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
              <h2 className="mb-4 h2-sekcji">Po co je trzymać</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Zapisz UPO razem z fakturą w archiwum. Plik XML otworzy później
                nasz{" "}
                <Link
                  href="/podglad-faktury-ksef"
                  className="text-accent hover:underline"
                >
                  podgląd faktury KSeF
                </Link>
                . Przy sporze o termin
                wystawienia to ono pokazuje, kiedy KSeF fakturę przyjął. Czy
                Twoja firma jest gotowa na KSeF, sprawdzisz w{" "}
                <Link href="/ksef-2027" className="text-accent hover:underline">
                  darmowej liście kontrolnej
                </Link>
                .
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
            <PrevNextArticle currentHref="/strefa-wiedzy/upo-w-ksef" />
          </div>
        </div>
        <CTA
          naglowek="Sprawdź, czy możesz wystawiać faktury w KSeF bez własnego programu"
          opis="Wgrywasz arkusz i za darmo pobierasz pliki XML do KSeF. Możemy też wystawiać faktury za Ciebie: 49 zł netto miesięcznie, rezygnacja w dowolnym dniu."
          etykieta="Excel na XML do KSeF"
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
              headline: "UPO w KSeF: co to jest i gdzie je znaleźć",
              description: OPIS,
              datePublished: "2026-12-07",
              dateModified: dataZmiany("/strefa-wiedzy/upo-w-ksef", "2026-12-07"),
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
