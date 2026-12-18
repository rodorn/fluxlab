import type { Metadata } from "next";
import Link from "next/link";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { kotwica } from "@/lib/kotwica";
import NumerKsefCheck from "@/components/NumerKsefCheck";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";

export const metadata: Metadata = {
  title: "Numer KSeF faktury: sprawdź NIP, datę i sumę online | Fluxlab",
  description:
    "Sprawdź numer KSeF faktury w 10 s, bez logowania: NIP sprzedawcy, data przyjęcia, suma kontrolna. Darmowy walidator, liczy w przeglądarce.",
  alternates: { canonical: "/numer-ksef" },
  openGraph: {
    title: "Numer KSeF faktury: sprawdź NIP, datę i sumę online | Fluxlab",
    images: ["/og?t=Sprawd%C5%BA%20numer%20KSeF%20faktury%3A%20NIP%2C%20data%20i%20suma%20%7C%20Fluxlab"],
    description:
      "Darmowe sprawdzenie numeru KSeF przed przelewem. Suma kontrolna, NIP sprzedawcy i data przyjęcia faktury, liczone w przeglądarce.",
    locale: "pl_PL",
    type: "website",
  },
};

const czesci: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "10 cyfr: NIP sprzedawcy",
    a: "Sprawdzamy jego sumę kontrolną jak przy każdym NIP-ie.",
  },
  {
    q: "8 cyfr: data przyjęcia w KSeF",
    a: "Układ RRRRMMDD. Od tego dnia faktura kosztowa jest uznana za otrzymaną.",
    linki: [{ fraza: "faktura kosztowa jest uznana za otrzymaną", href: "/strefa-wiedzy/kiedy-odliczyc-vat-z-faktury-ksef" }],
  },
  {
    q: "12 znaków: część techniczna",
    a: "Cyfry i litery A do F nadawane przez system.",
  },
  {
    q: "2 znaki: suma kontrolna",
    a: "CRC-8 z pierwszych 32 znaków. Tę regułę da się wpiąć w obieg dokumentów firmy.",
    linki: [{ fraza: "obieg dokumentów firmy", href: "/strefa-wiedzy/automatyzacja-obiegu-dokumentow" }],
  },
];

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy numer KSeF trzeba podawać w przelewie?",
    a: "Od 1 stycznia 2027 tak, przy zapłacie za fakturę z KSeF między czynnymi podatnikami VAT, także w przelewie MPP. Nie dotyczy karty, BLIK-a ani gotówki. Podstawa: art. 108g ustawy o VAT.",
    linki: [{ fraza: "między czynnymi podatnikami VAT", href: "/strefa-wiedzy/faktura-dla-osoby-prywatnej-ksef" }],
  },
  {
    q: "Czy poprawny numer oznacza, że faktura istnieje?",
    a: "Nie. Poprawna suma mówi tylko, że nie ma literówki. Istnienie faktury potwierdza KSeF.",
    linki: [{ fraza: "Istnienie faktury potwierdza KSeF", href: "/strefa-wiedzy/faktura-gdy-ksef-nie-dziala" }],
  },
  {
    q: "Numer jest z faktury sprzed 2026 roku i wychodzi błąd sumy kontrolnej, to na pewno literówka?",
    a: "Niekoniecznie. Numery sprzed 1 lutego 2026 czasem liczą sumę innym wzorem. Literówki w NIP-ie i dacie i tak wychwycimy.",
  },
  {
    q: "Czy wysyłacie gdzieś wklejone numery?",
    a: "Nie. Sprawdzenie liczy się w Twojej przeglądarce, bez rejestracji i limitu prób.",
  },
];

export default function NumerKsefPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/numer-ksef"
          items={[
            { label: "Sprawdzenie numeru KSeF" },
          ]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">
              Sprawdzenie numeru KSeF przed przelewem
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Sprawdź numer KSeF faktury: wklej go, a pokażemy NIP sprzedawcy, datę przyjęcia i sumę
              kontrolną. Od 1 stycznia 2027 trafia do przelewu (art. 108g).
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href="/numer-ksef" />
            <NumerKsefCheck />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">
              Z czego składa się numer KSeF
            </h2>
            <dl className="mt-6 space-y-5">
              {czesci.map((c) => (
                <div key={c.q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {c.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">
                    {zLinkami(c.a, c.linki)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 max-w-3xl mx-auto rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-gray-50/60 dark:bg-gray-900/40 p-8">
            <h2 className="h2-sekcji">
              Co jeszcze trzeba domknąć przed 1 stycznia 2027
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              <Link
                href="/strefa-wiedzy/numer-ksef-w-przelewie"
                className="text-accent hover:underline"
              >
                Numer KSeF w przelewie
              </Link>{" "}
              to jeden z siedmiu punktów, które kończą się z przepisami
              przejściowymi.
            </p>
            <p className="mt-4">
              <Link
                href="/ksef-2027"
                className="font-semibold text-accent hover:underline"
              >
                Przejdź listę KSeF na 1 stycznia 2027
              </Link>
            </p>
          </div>

          <div className="mt-14 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">
              Częste pytania
            </h2>
            <dl className="mt-6 space-y-5">
              {faq.map((f) => (
                <div key={f.q} id={kotwica(f.q)} className="scroll-mt-20">
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">
                    {zLinkami(f.a, f.linki)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

      </main>
      <CTA
        naglowek="Sprawdź, czy numery KSeF do przelewów mogą przychodzić same na maila"
        opis="Codziennie rano mail z nowymi fakturami kosztowymi z KSeF: XML, PDF i zestawienie CSV z numerami KSeF. Pierwszy mail od razu, 29 zł netto miesięcznie, rezygnacja w dowolnym dniu."
        etykieta="Faktury kosztowe na maila"
        href="/faktury-kosztowe-z-ksef-na-mail"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Sprawdzenie numeru KSeF",
            url: "https://fluxlab.pl/numer-ksef",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Dowolna przeglądarka",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "PLN",
            },
            provider: { "@type": "Organization", name: "Fluxlab" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              url: `https://fluxlab.pl/numer-ksef#${kotwica(f.q)}`,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
