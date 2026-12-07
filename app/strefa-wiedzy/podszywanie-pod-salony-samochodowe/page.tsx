import type { Metadata } from "next";
import Link from "next/link";
import ZdjecieArtykulu from "@/components/ZdjecieArtykulu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import WykresSlupkowy from "@/components/WykresSlupkowy";
import SprawdzPoBadaniu from "@/components/SprawdzPoBadaniu";
import { dataZmiany } from "@/lib/data-zmiany";

export const metadata: Metadata = {
  title: "Pod 84 procent salonów można się podszyć | Fluxlab",
  description:
    "Sprawdziliśmy zabezpieczenia poczty 386 domen dealerskich. Komplet SPF, DKIM i DMARC w trybie, który cokolwiek blokuje, ma 16 procent. Metoda i liczby.",
  alternates: {
    canonical: "/strefa-wiedzy/podszywanie-pod-salony-samochodowe",
  },
  openGraph: {
    title:
      "Pod 84 procent salonów można się podszyć mailowo. Badanie | Fluxlab",
    description:
      "386 domen dealerskich, publiczne rekordy DNS. Tylko 16 procent ma komplet zabezpieczeń poczty, który faktycznie blokuje podszywanie.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/og/podszywanie-pod-salony-samochodowe.jpg",
        width: 1200,
        height: 630,
        alt: "Fluxlab, badanie zabezpieczeń poczty firmowej",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Czy sprawdzanie cudzych rekordów DNS jest legalne?",
    answer:
      "Tak. Rekordy SPF, DKIM i DMARC są publiczne, korzysta z nich każdy serwer pocztowy. Nie wysłaliśmy żadnej wiadomości i nigdzie się nie logowaliśmy.",
  },
  {
    question: "Co znaczy, że można się pod kogoś podszyć?",
    answer:
      "Obcy może wysłać maila z adresem w domenie firmy, a serwer odbiorcy nie odróżni go od prawdziwego. Przy dobrze ustawionym DMARC taka wiadomość trafia do spamu albo nie dochodzi.",
  },
  {
    question: "Mamy DMARC, więc jesteśmy bezpieczni?",
    answer:
      "Niekoniecznie. Tryb p=none tylko obserwuje, a podszyta wiadomość i tak dociera. Tak działa co piąta domena w próbce.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-32">
        <Breadcrumbs href="/strefa-wiedzy/podszywanie-pod-salony-samochodowe"
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: "Podszywanie pod salony" },
          ]}
        />
        <ZdjecieArtykulu slug="podszywanie-pod-salony-samochodowe" />

        <span className="section-label mt-6 block">Strefa wiedzy</span>
        <h1 className="h1-artykulu mt-4">
          Pod 84 procent salonów samochodowych można się podszyć mailowo
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Odpytaliśmy publiczne rekordy DNS 386 domen polskich dealerów i
          serwisów. Sprawdziliśmy jedno: czy obcy może wysłać maila, który
          wygląda jak wysłany przez nich.
        </p>

        <h2 className="h2-sekcji mt-12 mb-5">
          Liczy się dopiero komplet trzech zabezpieczeń
        </h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          SPF wskazuje serwery, które mogą wysyłać w imieniu domeny. DKIM
          podpisuje wiadomości kluczem. DMARC mówi serwerowi odbiorcy, co zrobić,
          gdy coś się nie zgadza, i bez niego reszta niczego nie blokuje.
        </p>

        <WykresSlupkowy
          tytul="Czego brakuje na 317 domenach z działającą pocztą"
          podtytul="Z 386 domen z listy 69 nie obsługuje żadnej skrzynki, więc liczymy od 317."
          slupki={[
            {
              etykieta: "Brak podpisu DKIM",
              wartosc: 168,
              opis: "53 procent. Wiadomości nie są podpisywane kluczem domeny.",
              wyroznij: true,
            },
            {
              etykieta: "Brak DMARC w ogóle",
              wartosc: 140,
              opis: "44 procent. Serwer odbiorcy nie wie, co zrobić z podszywką.",
              wyroznij: true,
            },
            {
              etykieta: "DMARC tylko obserwuje",
              wartosc: 68,
              opis: "21 procent. Rekord jest, ale w trybie, który niczego nie blokuje.",
              wyroznij: true,
            },
            {
              etykieta: "Brak SPF",
              wartosc: 18,
              opis: "6 procent. Tu akurat jest nieźle.",
            },
          ]}
          zrodlo="Pomiar Fluxlab, wrzesień 2026. Publiczne rekordy DNS, bez wysyłania wiadomości i bez logowania."
        />

        <h2 className="h2-sekcji mt-12 mb-5">
          Komplet ma szesnaście procent
        </h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          SPF, podpis DKIM i DMARC w trybie kwarantanny albo odrzucania ma 51
          domen na 317. Kolejne 68 ma DMARC ustawiony tylko na obserwację:
          wygląda na zrobione, ale podszytej wiadomości nie zatrzymuje.
        </p>

        <h2 className="h2-sekcji mt-12 mb-5">
          Różnice między markami są duże
        </h2>

        <WykresSlupkowy
          tytul="Ile procent domen danej marki ma ochronę, która blokuje"
          podtytul="Tylko marki z co najmniej dwudziestoma domenami w próbce."
          jednostka="%"
          slupki={[
            { etykieta: "Toyota (59 domen)", wartosc: 51 },
            { etykieta: "Renault (20 domen)", wartosc: 50 },
            { etykieta: "Skoda (73 domeny)", wartosc: 32 },
            { etykieta: "Hyundai (23 domeny)", wartosc: 30 },
            { etykieta: "Citroen (27 domen)", wartosc: 26, wyroznij: true },
            { etykieta: "Opel (53 domeny)", wartosc: 25, wyroznij: true },
            { etykieta: "Volkswagen (20 domen)", wartosc: 25, wyroznij: true },
          ]}
          zrodlo="Pomiar Fluxlab, wrzesień 2026. Odsetek domen z DMARC w trybie kwarantanny albo odrzucania."
        />

        <h2 className="h2-sekcji mt-12 mb-5">
          Dlaczego to nie jest teoretyczne
        </h2>
        <p className="mb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          Klient salonu czeka na maila z proformą albo numerem konta do
          zaliczki, a kwoty idą w dziesiątki tysięcy złotych. Do tego Gmail i
          Outlook od 2024 roku częściej wrzucają do spamu pocztę z domen bez
          tych rekordów, także prawdziwe oferty salonu.
        </p>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          Metoda: tylko publiczne rekordy DNS, bez wysyłania wiadomości. DKIM
          sprawdzamy po najczęstszych selektorach, więc odsetek braków DKIM może
          być zawyżony. Mierzymy podatność, nie skutek.
        </p>

        <SprawdzPoBadaniu
          naglowek="Uruchom to sprawdzenie na dowolnej domenie"
          opis="Ten sam odczyt SPF, DKIM i DMARC, którym zmierzyliśmy 386 domen."
          endpoint="/api/audyt"
          pozycje={[
            { wartosc: "fluxlab.pl" },
            { wartosc: "allegro.pl" },
            { wartosc: "x-kom.pl" },
          ]}
          narzedzie={{
            href: "/audyt-poczty",
            etykieta: "Sprawdź pocztę swojej firmy",
          }}
          kontakt="Chcesz, żeby brakujące rekordy ktoś ustawił?"
        />

        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          <Link
            href="/strefa-wiedzy/co-jest-nie-tak-ze-stronami-dealerow"
            className="text-accent hover:underline"
          >
            Zobacz też badanie stron tych samych firm
          </Link>
          .
        </p>

        <section className="mt-12">
          <h2 className="h2-sekcji">
            Pytania
          </h2>
          <dl className="mt-5 space-y-5">
            {faqItems.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-gray-900 dark:text-white">
                  {f.question}
                </dt>
                <dd className="mt-1 text-gray-600 dark:text-gray-300">
                  {f.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline:
                "Pod 84 procent salonów samochodowych można się podszyć mailowo",
              description:
                "Badanie zabezpieczeń poczty na 386 domenach dealerskich. Komplet SPF, DKIM i DMARC w trybie, który cokolwiek blokuje, ma tylko szesnaście procent.",
              datePublished: "2026-09-20",
              dateModified: dataZmiany("/strefa-wiedzy/podszywanie-pod-salony-samochodowe", "2026-09-20"),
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
              "@type": "FAQPage",
              mainEntity: faqItems.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }),
          }}
        />
      </main>
      <CTA naglowek="Sprawdź, czy ktoś może podszyć się pod Twój salon" />
      <Footer />
    </>
  );
}
