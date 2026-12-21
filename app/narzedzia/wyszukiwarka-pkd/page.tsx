import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import WyszukiwarkaPkd from "@/components/WyszukiwarkaPkd";
import dane from "@/public/dane/pkd-2025.json";

const HREF = "/narzedzia/wyszukiwarka-pkd";
const TYTUL =
  "Wyszukiwarka PKD 2025: kody PKD po opisie i starym kodzie | Fluxlab";
const OPIS =
  "Wpisz, czym się zajmujesz, albo stary kod PKD 2007. Dostaniesz kody PKD 2025 z opisem, odpowiedniki i gotową listę do wniosku CEIDG.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, wyszukiwarka kodów PKD 2025",
      },
    ],
  },
};

type Dane = {
  p: string[][];
  dz: Record<string, string>;
  s: Record<string, string>;
};

const { p, dz, s } = dane as unknown as Dane;

const sekcje = Object.keys(s)
  .sort()
  .map((lit) => {
    const kody = p.filter((k) => k[3] === lit);
    const dzialy = [...new Set(kody.map((k) => k[0].slice(0, 2)))].map(
      (nr) => ({
        nr,
        nazwa: dz[nr],
        kody: kody.filter((k) => k[0].startsWith(nr + ".")),
      }),
    );
    return { lit, nazwa: s[lit], liczba: kody.length, dzialy };
  });

const faq = [
  {
    q: "Czy muszę zmienić kody PKD 2007 na PKD 2025?",
    a: "W CEIDG do 31 grudnia 2026 zmienisz je sam, bezpłatnie, wnioskiem o zmianę wpisu. Potem CEIDG przepisze kody według klucza, a gdy stary kod ma kilka odpowiedników, może wybrać inny niż Twoja faktyczna działalność. Spółka w KRS podaje kody PKD 2025 przy najbliższym wniosku o zmianę.",
  },
  {
    q: "Czym jest przeważający kod PKD?",
    a: "To działalność, z której spodziewasz się największego przychodu. Podajesz jeden. Według niego GUS przypisuje firmę do branży, a ZUS ustala stopę składki wypadkowej, gdy zgłaszasz co najmniej 10 osób.",
  },
  {
    q: "Ile kodów PKD można wpisać do CEIDG?",
    a: "Nie ma limitu. Wpisz kod przeważający i te, które realnie wykonujesz albo planujesz. Za działalność bez kodu nie ma kary, ale bank, urząd skarbowy czy kontrahent mogą zapytać, czemu jej nie zgłosiłeś.",
  },
  {
    q: "Jaki kod PKD dla sklepu internetowego w PKD 2025?",
    a: "W PKD 2025 nie ma osobnego kodu na sprzedaż przez internet. Wybierasz kod według tego, co sprzedajesz, np. 47.71.Z odzież albo 47.12.Z towary różne. Kody 47.91.Z i 47.92.Z dotyczą tylko pośrednictwa w sprzedaży.",
  },
];

export default function WyszukiwarkaPkdPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href={HREF} items={[{ label: "Wyszukiwarka PKD 2025" }]} />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">Wyszukiwarka kodów PKD 2025</h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Wpisz, czym się zajmujesz, albo stary kod PKD 2007. Zobaczysz nowe
              kody z opisem, odpowiedniki i złożysz listę do wniosku CEIDG.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <WyszukiwarkaPkd />
          </div>

          <div className="mt-16 max-w-4xl mx-auto">
            <h2 className="h2-sekcji">Pełna lista kodów PKD 2025</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              {p.length} podklas w {Object.keys(dz).length} działach i{" "}
              {sekcje.length} sekcjach, według rozporządzenia Rady Ministrów z
              18 grudnia 2024 r. Kliknij sekcję, żeby zobaczyć kody.
            </p>
            <div className="mt-6 space-y-2">
              {sekcje.map((sek) => (
                <details
                  key={sek.lit}
                  className="group rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                      {sek.lit}
                    </span>
                    <span className="flex-1 text-sm font-medium text-gray-900 dark:text-white">
                      {sek.nazwa.charAt(0) + sek.nazwa.slice(1).toLowerCase()}
                    </span>
                    <span className="shrink-0 text-xs text-gray-500">
                      {sek.liczba} kodów
                    </span>
                  </summary>
                  <div className="space-y-4 px-4 pb-4">
                    {sek.dzialy.map((d) => (
                      <div key={d.nr}>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                          Dział {d.nr}. {d.nazwa}
                        </h3>
                        <ul className="mt-1 space-y-0.5">
                          {d.kody.map((k) => (
                            <li
                              key={k[0]}
                              className="flex gap-3 text-sm text-gray-600 dark:text-gray-300"
                            >
                              <span className="w-16 shrink-0 font-mono text-gray-900 dark:text-white">
                                {k[0]}
                              </span>
                              <span>{k[1]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-6 text-gray-600 dark:text-gray-300">
              Ile kosztuje wpis, ZUS i księgowa w pierwszym roku, policzysz w{" "}
              <Link
                href="/narzedzia/koszt-zalozenia-dzialalnosci"
                className="text-accent hover:underline"
              >
                kalkulatorze kosztu założenia działalności
              </Link>
              .
            </p>
          </div>

          <div className="mt-14 max-w-3xl mx-auto">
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
          </div>
        </section>
      </main>
      <CTA naglowek="Masz kody. Teraz potrzebujesz klientów" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Wyszukiwarka kodów PKD 2025",
            url: `https://fluxlab.pl${HREF}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Dowolna przeglądarka",
            offers: { "@type": "Offer", price: "0", priceCurrency: "PLN" },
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
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <Footer />
    </>
  );
}
