import type { Metadata } from "next";
import Link from "next/link";
import HasloSlownika from "@/components/HasloSlownika";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import RamkaOferty from "@/components/RamkaOferty";
import Breadcrumbs from "@/components/Breadcrumbs";
import PrevNextArticle from "@/components/PrevNextArticle";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import { dataZmiany } from "@/lib/data-zmiany";

const OPIS =
  "Własny adres zobaczysz po zalogowaniu do e-Doręczeń, cudzy we wpisie CEIDG, odpisie KRS i wyszukiwarce urzędów na gov.pl. Co zrobić, gdy adresu nie ma.";

const TYTUL = "Jak sprawdzić, czy mam adres do e-Doręczeń (i czy ma go kontrahent)";

export const metadata: Metadata = {
  title: "Jak sprawdzić, czy mam adres do e-Doręczeń (i czy ma go kontrahent)",
  description:
    "Własny adres zobaczysz po zalogowaniu do e-Doręczeń, cudzy we wpisie CEIDG, odpisie KRS i wyszukiwarce urzędów na gov.pl. Co zrobić, gdy adresu nie ma.",
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/czy-firma-ma-adres-do-e-doreczen.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, KSeF i automatyzacja dla firm",
      },
    ],
  },
  alternates: {
    canonical: "/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen",
  },
};

const faq: { q: string; a: string; linki?: LinkWTekscie[] }[] = [
  {
    q: "Czy da się sprawdzić wielu kontrahentów naraz?",
    a: "Nie, wyszukiwarka w e-Doręczeniach szuka po jednym adresie. Przy dużej liście zostaje system obiegu dokumentów klasy EZD.",
  },
  {
    q: "Czy da się sprawdzić adres osoby prywatnej?",
    a: "Nie. Firmy i inne podmioty niepubliczne nie mogą wyszukiwać adresów obywateli, tylko firm i urzędów. Więcej w tekście o adresie prywatnym i firmowym.",
    linki: [
      {
        fraza: "adresie prywatnym i firmowym",
        href: "/strefa-wiedzy/e-doreczenia-adres-prywatny-i-firmowy",
      },
    ],
  },
  {
    q: "Czy spółka cywilna ma adres do e-Doręczeń?",
    a: "Nie. Adres mogą mieć jej wspólnicy, każdy osobno.",
  },
  {
    q: "Od kiedy firma musi mieć adres?",
    a: "Spółki z KRS wpisane przed 2025 od 1 kwietnia 2025, firmy z CEIDG wpisane przed 2025 od 1 października 2026, nowe od dnia wpisu.",
  },
];

export default function CzyFirmaMaAdresArticle() {
  return (
    <>
      <Header />
      <main className="pt-16 prose-justify">
        <Breadcrumbs
          href="/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Czy firma ma adres do e-Doręczeń" },
          ]}
        />
        <section className="pt-24 pb-10">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <span className="section-label">Strefa wiedzy</span>
            <h1 className="mt-4 h1-artykulu">
              Jak sprawdzić, czy kontrahent albo urząd ma adres do e-Doręczeń
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Adres firmy sprawdzisz w wyszukiwarce na Biznes.gov.pl, a urzędu
              w wyszukiwarce na gov.pl. Listę firm z NIP sprawdzisz za darmo{" "}
              <Link
                href="/adresy-do-edoreczen"
                className="text-accent underline hover:no-underline"
              >
                u nas
              </Link>
              .
            </p>
          </div>
        </section>

        <div className="container-wide pb-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <section>
              <h2 className="mb-4 h2-sekcji">Gdzie zapisany jest adres</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Każdy adres do e-Doręczeń jest wpisany do{" "}
                <HasloSlownika slug="bae">
                  Bazy Adresów Elektronicznych
                </HasloSlownika>{" "}
                (BAE) i wygląda jak AE:PL-45928-68514-CHARA-16. Dane firm w
                bazie widzą wszyscy użytkownicy e-Doręczeń.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak sprawdzić, czy mam adres</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Zaloguj się do aplikacji e-Doręczenia na gov.pl profilem
                zaufanym, mObywatelem albo przez bank. Jeśli firma ma skrzynkę,
                zobaczysz ją razem z adresem w formacie
                AE:PL-12345-67890-ABCDE-12. Możesz też wyszukać własny NIP w
                wyszukiwarce firm na Biznes.gov.pl albo w odpisie KRS. Gdy
                adresu nie ma w żadnym z tych miejsc, trzeba złożyć wniosek o
                jego utworzenie.
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak sprawdzić firmę</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Aktywny adres jest ujawniony we{" "}
                <Link
                  href="/e-doreczenia-integracja"
                  className="text-accent hover:underline"
                >
                  wpisie firmy w CEIDG albo KRS
                </Link>
                , więc wystarczy wyszukiwarka firm na Biznes.gov.pl. W samej
                skrzynce do e-Doręczeń wyszukasz adres w BAE, ale tylko
                pojedynczo. Masz listę kontrahentów?{" "}
                <Link
                  href="/adresy-do-edoreczen"
                  className="text-accent hover:underline"
                >
                  Adresy do e-Doręczeń z listy NIP
                </Link>{" "}
                sprawdzisz za darmo, do 50 firm naraz. O upadłości kontrahenta
                powiadomi{" "}
                <Link href="/alert-msig" className="text-accent hover:underline">
                  alert z MSiG
                </Link>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Jak sprawdzić urząd</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Na gov.pl działa wyszukiwarka urzędów po nazwie, REGON,
                miejscowości albo województwie, aktualizowana w dni robocze.
                Jeśli urzędu nie ma w wynikach, nie ma on jeszcze aktywnego
                adresu. Źródło:{" "}
                <a
                  href="https://www.gov.pl/web/e-doreczenia/pytania-i-odpowiedzi"
                  className="text-accent hover:underline"
                  rel="noopener"
                >
                  gov.pl, e-Doręczenia, pytania i odpowiedzi
                </a>
                .
              </p>
            </section>
            <section>
              <h2 className="mb-4 h2-sekcji">Gdy adresu nie ma</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Urząd wyśle wtedy pismo usługą hybrydową: Poczta Polska je
                drukuje i doręcza. Firma takiej drogi nie ma, bo e-Doręczeniem
                wyśle do innej firmy tylko wtedy, gdy obie mają adres, więc
                zostaje tradycyjna przesyłka.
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

          <div className="max-w-3xl mx-auto">
            <RamkaOferty
              tytul="Integracja z e-Doręczeniami od 1 490 zł netto"
              tekst="Pisma i dowody doręczenia trafiają prosto do Twojego systemu. Rozpoznanie, czy i czym da się go spiąć, jest bezpłatne."
              href="/e-doreczenia-integracja"
              przycisk="Zobacz zakres i cenę"
            />
          </div>

          <div className="max-w-3xl mx-auto mt-16">
            <PrevNextArticle currentHref="/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen" />
          </div>
        </div>
        <CTA naglowek="Chcesz, żeby pisma z e-Doręczeń same trafiały do systemu?" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline:
                "Jak sprawdzić, czy kontrahent albo urząd ma adres do e-Doręczeń",
              description: OPIS,
              datePublished: "2026-11-09",
              dateModified: dataZmiany(
                "/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen",
                "2026-11-09",
              ),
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
