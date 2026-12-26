import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import NipCheck from "@/components/NipCheck";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jak sprawdzić firmę przed przelewem? Za darmo | Fluxlab",
  description:
    "Sprawdź status VAT, odpis KRS i czy konto jest na białej liście. Przelew ponad 15 tys. zł na konto spoza wykazu to ryzyko. Wpisz NIP, werdykt za darmo.",
  alternates: { canonical: "/sprawdz-kontrahenta" },
  openGraph: {
    title: "Jak sprawdzić firmę przed przelewem? Za darmo | Fluxlab",
    description:
      "Sprawdź status VAT, odpis KRS i czy konto jest na białej liście. Przelew ponad 15 tys. zł na konto spoza wykazu to ryzyko. Wpisz NIP, werdykt za darmo.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, sprawdzony kontrahent",
      },
    ],
  },
};

const checks = [
  {
    title: "Czy konto należy do tej firmy",
    desc: "Porównujemy numer do przelewu z rachunkami zgłoszonymi do wykazu VAT. Podmieniony numer w mailu to najczęstszy sposób przejęcia płatności.",
  },
  {
    title: "Status VAT i dane rejestrowe",
    desc: "Czy firma jest w wykazie VAT, czy jest czynnym podatnikiem i od kiedy działa.",
  },
  {
    title: "KRS bez upiększeń",
    desc: "Likwidacja, upadłość, wykreślenie i ujawnione zaległości, prosto z odpisu.",
  },
  {
    title: "Wiek domeny",
    desc: "Świeża domena i prośba o dużą przedpłatę to typowy sklep widmo.",
  },
];

const pricing = [
  {
    name: "Szybki check",
    price: "0 zł",
    desc: "Jedno pytanie: czy coś tu nie gra, zanim wyślesz przelew.",
    features: [
      "status VAT i numer konta w wykazie",
      "werdykt zielony, żółty albo czerwony",
      "odpowiedź na maila w godz. 11–24",
    ],
    featured: false,
  },
  {
    name: "Pełny raport",
    price: "19 zł netto",
    href: "/raport-kontrahenta",
    desc: "Komplet do decyzji o umowie albo większej zaliczce.",
    features: [
      "wszystko z szybkiego sprawdzenia",
      "odpis KRS i wiek domeny",
      "raport PDF z 17 źródeł i uzasadnieniem każdej flagi",
    ],
    featured: true,
    przycisk: "Kup pełny raport za 19 zł",
  },
  {
    name: "Monitoring",
    price: "29 zł/mies.",
    href: "/monitoring-kontrahentow",
    desc: "Dla stałych kontrahentów: sprawdzamy ich za Ciebie codziennie.",
    features: [
      "do 50 NIP-ów",
      "status VAT i rachunki w wykazie MF codziennie",
      "mail tylko wtedy, gdy coś się zmieni",
    ],
    featured: false,
    przycisk: "Włącz monitoring",
  },
];

const faq = [
  {
    q: "Czym to się różni od Białej Listy?",
    a: "Biała Lista odpowiada na jedno pytanie. My składamy wykaz VAT, odpis KRS i dane domeny w jeden werdykt z wyjaśnieniem każdej flagi.",
  },
  {
    q: "Dlaczego numer konta jest taki ważny?",
    a: "Po przelewie za transakcję powyżej 15 tysięcy złotych na rachunek spoza wykazu tracisz koszt podatkowy i odpowiadasz solidarnie za VAT sprzedawcy, chyba że w 7 dni złożysz zawiadomienie ZAW-NR. To też najczęstszy sposób, w jaki znikają przelewy.",
  },
  {
    q: "Czy zielony werdykt gwarantuje uczciwość firmy?",
    a: "Nie. Znaczy tylko, że w danych publicznych nie ma nic niepokojącego. To analiza ryzyka, nie porada prawna.",
  },
];

export default function SprawdzKontrahentaPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/sprawdz-kontrahenta"
          items={[{ label: "Sprawdź kontrahenta" }]}
        />

        <section className="container-wide pt-6 pb-14">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Sprawdź firmę, zanim wyślesz przelew</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Jak sprawdzić firmę przed przelewem? Po NIP: status VAT, rachunek
              na białej liście, KRS i CEIDG.
            </p>
          </div>

          <div className="mt-12">
            <NazwaNarzedzia href="/sprawdz-kontrahenta" dane />
            <NipCheck />
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {checks.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40 p-6"
              >
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  {c.title}
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm text-gray-600 dark:text-gray-400">
            Przed najmem lokalu sprawdź tu wynajmującego, upadłość kontrahenta zgłosi{" "}
            <Link href="/alert-msig" className="font-medium text-accent underline underline-offset-2">alert MSiG</Link>, a konkurencję w okolicy pokaże{" "}
            <Link
              href="/analiza-lokalizacji"
              className="font-medium text-accent underline underline-offset-2"
            >
              analiza lokalizacji
            </Link>
            .
          </p>

          <div className="mt-16">
            <h2 className="h2-sekcji">Cennik</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3 items-stretch">
              {pricing.map((t) => (
                <div
                  key={t.name}
                  className={`flex h-full flex-col rounded-2xl border p-6 ${
                    t.featured
                      ? "border-accent/60 bg-white/80 dark:bg-gray-900/60"
                      : "border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40"
                  }`}
                >
                  <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {t.name}
                  </h3>
                  <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                    {t.price}
                  </p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {t.desc}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <svg
                          className="mt-0.5 flex-shrink-0 text-accent"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 7l3 3 6-6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={"href" in t ? t.href : "#zamow"}
                    className="btn-primary mt-6 w-full text-center"
                  >
                    {"przycisk" in t ? t.przycisk : "Zamawiam " + t.name.toLowerCase()}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="h2-sekcji">Najczęstsze pytania</h2>
            <div className="mt-6 space-y-4">
              {faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40"
                >
                  <summary className="cursor-pointer p-5 text-sm font-semibold text-gray-900 dark:text-white select-none list-none [&::-webkit-details-marker]:hidden">
                    {item.q}
                  </summary>
                  <div className="px-5 pb-5 text-sm text-gray-600 dark:text-gray-400">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          <div id="zamow" className="mt-16 scroll-mt-20">
            <LandingForm
              formId="order_sprawdz_kontrahenta"
              heading="Zamów sprawdzenie kontrahenta"
              intro="Podaj NIP firmy, numer konta i adres strony. Szybki check jest darmowy. Pełny raport w PDF kosztuje 19 zł netto i zamówisz go na osobnej stronie."
              submitLabel="Wyślij firmę do sprawdzenia"
              microCopy="Odpowiedź w godz. 11–24. Bez opłat."
            />
          </div>
        </section>

      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Sprawdzony kontrahent, raport ryzyka przed transakcją",
            description:
              "Weryfikacja firmy przed przelewem: wykaz VAT, odpis KRS, wiek domeny oraz sprawdzenie, czy numer konta figuruje w wykazie tej firmy. Szybki check za darmo, pełny raport w PDF za 19 zł netto.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Weryfikacja kontrahenta",
            url: "https://fluxlab.pl/sprawdz-kontrahenta",
            offers: [
              {
                "@type": "Offer",
                name: "Szybki check",
                price: "0",
                priceCurrency: "PLN",
              },
              {
                "@type": "Offer",
                name: "Pełny raport",
                price: "19",
                priceCurrency: "PLN",
              },
            ],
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
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
