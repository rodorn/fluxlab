import type { Metadata } from "next";

import AudytCheck from "@/components/AudytCheck";
import PoleAudytu from "@/components/PoleAudytu";
import ProductLanding from "@/components/ProductLanding";
import ZamowAudytCalosci from "@/components/ZamowAudytCalosci";

export const metadata: Metadata = {
  title: "Darmowy audyt sklepu internetowego, raport w 3 minuty | Fluxlab",
  description:
    "Wpisz adres sklepu: rozpoznamy platformę, zmierzymy stronę główną, kategorię i produkt na telefonie, sprawdzimy cache, obrazy, schema produktu, koszyk, regulamin i płatności. Za darmo, z ceną naprawy.",
  alternates: { canonical: "/audyt-sklepu" },
  openGraph: {
    title: "Darmowy audyt sklepu internetowego | Fluxlab",
    description:
      "Szybkość kategorii i produktu na telefonie, cache, obrazy, dane produktu dla Google, koszyk, regulamin i płatności. Lista poprawek z ceną naprawy, za darmo.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/audyt-sklepu/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, darmowy audyt sklepu internetowego",
      },
    ],
  },
};

export default function Page() {
  return (
    <>
      <ProductLanding
        slug="audyt-sklepu"
        tool={<AudytCheck sklep bezPola />}
        bezNazwyNarzedzia
        breadcrumb="Audyt sklepu"
        cena=""
        eyebrow="Darmowy audyt sklepu internetowego"
        h1="Sprawdź, gdzie Twój sklep gubi klientów, zanim zapłacisz za reklamę"
        lead="Wpisz adres sklepu, a w trzy minuty dostaniesz listę poprawek z ceną naprawy: szybkość produktu na telefonie, koszyk, płatności i dane dla Google. Za darmo."
        bezPrzyciskowHero
        poleHero={
          <PoleAudytu
            zdarzenie="audyt_sklepu_z_hero"
            cel="/audyt-sklepu"
            poczatek=""
            placeholder="adres-twojego-sklepu.pl"
            przycisk="Sprawdź za darmo"
            opis="Strona główna, kategoria i produkt na telefonie, koszyk, płatności. Wynik w 3 minuty, bez rejestracji."
          />
        }
        ctaLabel="Zbadaj sklep za darmo"
        ctaNote="Diagnoza nic nie kosztuje"
        powiazane={[
          {
            przed: "Zwykłą stronę firmową bada",
            kotwica: "audyt techniczny strony",
            href: "/audyt-strony",
            po: ".",
          },
        ]}
        checks={[
          {
            title: "Kategoria i produkt, nie tylko strona główna",
            desc: "Klient z reklamy ląduje na produkcie. Mierzymy osobno stronę główną, kategorię i kartę produktu na telefonie.",
          },
          {
            title: "Rozpoznanie platformy",
            desc: "PrestaShop, WooCommerce, Shopify, Shoper, IdoSell. Wskazujemy, czy cache działa i co spowalnia właśnie Twój silnik.",
          },
          {
            title: "Droga do zakupu",
            desc: "Sprawdzamy, czy koszyk się otwiera, czy widać BLIK, Przelewy24 albo PayU, dostawy, regulamin i zwroty.",
          },
          {
            title: "Cena naprawy przy każdej pozycji",
            desc: "Kolejność od tego, co traci najwięcej zamówień. Przy każdej poprawce koszt i informacja, co zrobisz sam.",
          },
        ]}
        pricing={[
          {
            name: "Audyt sklepu",
            price: "0 zł",
            desc: "Raport na ekranie, bez zakładania konta.",
            features: [
              "platforma, cache i kompresja",
              "szybkość głównej, kategorii i produktu",
              "dane produktu dla Google, obrazy",
              "koszyk, płatności, dostawy, regulamin",
              "wycena naprawy",
            ],
            featured: true,
            href: "#narzedzie",
            cta: "Zbadaj sklep za darmo",
          },
          {
            name: "Audyt wszystkich podstron",
            price: "10 zł",
            desc: "Kategorie i produkty z mapy witryny, płatność kartą albo BLIK-iem, raport mailem po kilku minutach.",
            features: [
              "do 200 podstron z mapy witryny",
              "błędy 404, tytuły, opisy i nagłówki",
              "obrazy bez opisu i niedziałające linki",
            ],
            href: "#audyt-calosci",
            cta: "Zamawiam",
          },
          {
            name: "Naprawa warstwy krytycznej",
            price: "od 150 zł",
            desc: "Tylko to, co blokuje sprzedaż.",
            features: [
              "poprawki oznaczone jako krytyczne",
              "ponowny pomiar po zmianach",
            ],
          },
          {
            name: "Naprawa kompletu",
            price: "wg raportu",
            desc: "Wszystkie ustalenia naraz, taniej niż osobno.",
            features: [
              "wszystkie poprawki z raportu",
              "ponowny audyt na dowód",
              "wycena wiążąca przez 30 dni",
            ],
          },
        ]}
        faq={[
          {
            q: "Czemu to jest za darmo?",
            a: "Badanie robi automat. Wolimy, żeby właściciel sklepu przyszedł z gotową listą i sam zdecydował, czy zleca naprawę.",
          },
          {
            q: "Czy audyt składa zamówienie albo zakłada konto w sklepie?",
            a: "Nie. Otwieramy stronę koszyka i sprawdzamy, czy działa. Nic nie dodajemy do koszyka i niczego nie kupujemy.",
          },
          {
            q: "Czemu badanie trwa do trzech minut?",
            a: "Mierzymy na telefonie trzy strony: główną, kategorię i produkt. Każdy pomiar to osobne ładowanie przez symulowane łącze komórkowe.",
          },
          {
            q: "Czy potrzebujecie dostępu do panelu sklepu?",
            a: "Do audytu nie, wystarczy publiczny adres. Przy naprawie raport wypisuje, które dostępy są potrzebne.",
          },
          {
            q: "Na jakich platformach to działa?",
            a: "Na każdej publicznej stronie sklepu. PrestaShop, WooCommerce, Shopify, Shoper i IdoSell rozpoznajemy po nazwie i dajemy wskazówki pod konkretny silnik.",
          },
        ]}
        formId="audyt_sklepu_naprawa"
        poFormularzu={<ZamowAudytCalosci miejsce="dol" />}
        formHeading="Raport pokazał coś, czego nie chcesz ruszać sam"
        formIntro="Wklej adres sklepu i napisz, która pozycja z raportu cię niepokoi. Odpiszemy z ceną i terminem."
        submitLabel="Napisz w sprawie naprawy"
        microCopy="Odpisujemy codziennie w godz. 11–24. Ustalenia prowadzimy mailowo."
        serviceName="Darmowy audyt sklepu internetowego"
        serviceDesc="Bezpłatne badanie sklepu internetowego: rozpoznanie platformy, cache i kompresja, szybkość strony głównej, kategorii i produktu na telefonie, dane produktu dla Google, obrazy, koszyk, płatności, dostawy i regulamin, z listą poprawek i wyceną naprawy."
        serviceType="Audyt sklepu internetowego"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Darmowy audyt sklepu internetowego",
            url: "https://fluxlab.pl/audyt-sklepu",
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
    </>
  );
}
