import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import KosztZalozenia from "@/components/KosztZalozenia";

const HREF = "/narzedzia/koszt-zalozenia-dzialalnosci";
const TYTUL =
  "Koszt założenia działalności gospodarczej 2027: kalkulator | Fluxlab";
const OPIS =
  "Ile kosztuje założenie firmy w 2027: wpis do CEIDG albo KRS, ZUS z ulgą na start, księgowa, KSeF, kasa, strona i domena. Na start, co miesiąc i za rok.";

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
        alt: "Fluxlab, koszt założenia działalności gospodarczej",
      },
    ],
  },
};

const kroki = [
  ["Profil zaufany", "Bezpłatnie, online przez bank. Nim podpiszesz wniosek."],
  [
    "Wniosek CEIDG-1",
    "Kody PKD, forma opodatkowania i zgłoszenie do ZUS z ulgą na start w jednym wniosku.",
  ],
  ["Konto firmowe", "Numer dopisujesz w CEIDG, trafia na białą listę VAT."],
  [
    "VAT",
    "Do 200 000 zł sprzedaży rocznie możesz być zwolniony. VAT-R składasz tylko, gdy rezygnujesz ze zwolnienia albo ono Cię nie obejmuje.",
  ],
  [
    "Księgowość i KSeF",
    "Biuro albo program, dostęp do KSeF profilem zaufanym.",
  ],
  [
    "Strona i wizytówka Google",
    "Klient, który Cię szuka, musi Cię znaleźć od pierwszego dnia.",
  ],
];

const faq = [
  {
    q: "Ile kosztuje założenie jednoosobowej działalności gospodarczej?",
    a: "Wpis do CEIDG jest bezpłatny. W pierwszym miesiącu płacisz zdrowotną (od 445,50 zł na skali i liniowym, 530,78 zł na ryczałcie przy przychodzie do 60 tys. zł) i księgowość, zwykle 60–320 zł. Strona z domeną to jednorazowo ok. 1 150 zł.",
  },
  {
    q: "Ile kosztuje założenie spółki z o.o.?",
    a: "Przez S24: 250 zł opłaty sądowej i 100 zł za ogłoszenie w Monitorze. Kapitał zakładowy to minimum 5 000 zł, ale zostaje w spółce. Jedyny wspólnik płaci duży ZUS 1 904,66 zł i zdrowotną 445,50 zł miesięcznie.",
  },
  {
    q: "Czy nowa firma musi mieć kasę fiskalną?",
    a: "Nie, dopóki sprzedaż osobom prywatnym nie przekroczy 20 000 zł rocznie, w pierwszym roku proporcjonalnie do dni działalności. Część usług, np. fryzjerskie, naprawa samochodów czy gastronomia, wymaga kasy od pierwszej sprzedaży. Ulga na zakup to 90% ceny, najwyżej 700 zł.",
  },
  {
    q: "Czy od początku muszę płacić VAT?",
    a: "Nie, jeśli sprzedaż nie przekroczy 200 000 zł rocznie, w pierwszym roku proporcjonalnie. Zwolnienie nie obejmuje m.in. usług prawniczych, doradczych i jubilerskich. Gdy klientami są firmy z VAT, rejestracja może się opłacać, bo odliczysz VAT od zakupów.",
  },
];

export default function KosztZalozeniaPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={HREF}
          items={[{ label: "Koszt założenia działalności" }]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">
              Koszt założenia działalności gospodarczej w 2027 roku
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              Zaznacz, czego potrzebujesz. Zobaczysz, ile wydasz na start, ile
              co miesiąc i ile w pierwszym roku, dla jednoosobowej firmy albo
              spółki z o.o.
            </p>
          </div>

          <div className="mt-10">
            <NazwaNarzedzia href={HREF} />
            <KosztZalozenia />
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Jak założyć firmę w 6 krokach</h2>
            <ol className="mt-6 space-y-4">
              {kroki.map(([t, o], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {t}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">{o}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-gray-600 dark:text-gray-300">
              Kody do wniosku CEIDG-1 znajdziesz w{" "}
              <Link
                href="/narzedzia/wyszukiwarka-pkd"
                className="text-accent hover:underline"
              >
                wyszukiwarce PKD 2025
              </Link>
              . Ile zapłacisz w kolejnych latach, gdy skończą się ulgi, pokazuje{" "}
              <Link
                href="/narzedzia/koszty-prowadzenia-jdg"
                className="text-accent hover:underline"
              >
                kalkulator kosztów prowadzenia JDG
              </Link>
              , a formę opodatkowania wybierzesz w{" "}
              <Link
                href="/narzedzia/porownanie-form-opodatkowania"
                className="text-accent hover:underline"
              >
                porównaniu form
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
      <CTA naglowek="Nowa firma potrzebuje klientów od pierwszego dnia" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Kalkulator kosztu założenia działalności gospodarczej 2027",
            url: `https://fluxlab.pl${HREF}`,
            applicationCategory: "FinanceApplication",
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
