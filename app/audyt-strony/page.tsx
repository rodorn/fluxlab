import type { Metadata } from "next";

import AudytCheck from "@/components/AudytCheck";
import ProductLanding from "@/components/ProductLanding";
import ZamowAudytCalosci from "@/components/ZamowAudytCalosci";

export const metadata: Metadata = {
  title: "Darmowy audyt techniczny strony, wynik w kilkanaście sekund | Fluxlab",
  description:
    "Wpisz adres, a zmierzymy szybkość, certyfikat, widoczność w wyszukiwarce, dostęp dla asystentów AI i zabezpieczenia poczty. Bez rejestracji i bez e-maila.",
  alternates: { canonical: "/audyt-strony" },
  openGraph: {
    title: "Darmowy audyt techniczny strony | Fluxlab",
    description:
      "Szybkość na telefonie, certyfikat, widoczność w wyszukiwarce i u asystentów AI. Raport z kolejnością poprawek i wyceną naprawy, za darmo i bez rejestracji.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, darmowy audyt techniczny strony",
      },
    ],
  },
};

export default function Page() {
  return (
    <>
    <ProductLanding
      slug="audyt-strony"
      tool={<AudytCheck />}
      breadcrumb="Audyt strony"
      cena=""
      eyebrow="Bez rejestracji i bez e-maila"
      h1="Darmowy audyt strony internetowej"
      lead="Zobacz, co jest nie tak z Twoją stroną, zanim komukolwiek zapłacisz. Wpisz adres, a w kilkanaście sekund dostaniesz listę poprawek z ceną naprawy. Raport 0 zł, naprawa od 150 zł."
      bezPrzyciskowHero
      bezKrotkiego
      ctaLabel="Zrób darmowy audyt"
      ctaNote="Diagnoza nic nie kosztuje"
      powiazane={[
        {
          przed: "Wersję obcojęzyczną sprawdza osobno",
          kotwica: "kontrola wersji językowych",
          href: "/kontrola-jezykow",
          po: ".",
        },
      ]}
      checks={[
        {
          title: "Osobny pomiar dla telefonu",
          desc: "Sprawdzamy układ, obrazy i wagę strony na łączu komórkowym.",
        },
        {
          title: "Liczby, nie wrażenia",
          desc: "Ważymy każdy plik z osobna. Przy każdym ustaleniu widzisz, co zmierzyliśmy.",
        },
        {
          title: "Kolejność zamiast listy uwag",
          desc: "Kilka kroków w kolejności wykonania zamiast setki uwag bez znaczenia.",
        },
        {
          title: "Cena naprawy w raporcie",
          desc: "Przy każdym problemie koszt usunięcia. Widzisz też, co zrobisz sam.",
        },
      ]}
      pricing={[
        {
          name: "Audyt",
          price: "0 zł",
          desc: "Pełny raport, od ręki, bez zakładania konta.",
          features: [
            "pomiar na komputerze i na telefonie",
            "certyfikat, wyszukiwarka, asystenci AI, poczta",
            "kolejność poprawek z uzasadnieniem",
            "wycena naprawy",
          ],
          featured: true,
          href: "#narzedzie",
          cta: "Zrób darmowy audyt",
        },
        {
          name: "Audyt całej strony",
          price: "10 zł",
          desc: "Wszystkie podstrony, płatność kartą albo BLIK-iem, raport mailem po kilku minutach.",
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
          desc: "Tylko to, co blokuje.",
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
          a: "Diagnoza zajmuje maszynie kilkadziesiąt sekund. Wolimy, żeby klient przyszedł z gotową listą i sam zdecydował, czy zleca naprawę.",
        },
        {
          q: "Czym to się różni od PageSpeed Insights?",
          a: "Nie mierzymy czasu rysowania w przeglądarce. Sprawdzamy za to certyfikat, wersje z www i bez, dostęp dla asystentów AI i pocztę, a na końcu podajemy cenę naprawy.",
        },
        {
          q: "Czy musimy podać e-mail?",
          a: "Nie. Raport pokazuje się od razu na ekranie. Adres podajesz tylko, gdy chcesz dostać go na skrzynkę.",
        },
        {
          q: "Czy potrzebujecie dostępów?",
          a: "Do audytu nie, wystarczy publiczny adres. Przy naprawie raport wypisuje, które dostępy są potrzebne.",
        },
      ]}
      formularzWyzej
      formId="audyt_strony_naprawa"
      poFormularzu={<ZamowAudytCalosci miejsce="dol" />}
      formHeading="Raport pokazał coś, czego nie chcesz ruszać sam"
      formIntro="Wklej adres strony i napisz, która pozycja z raportu cię niepokoi. Odpiszemy, ile to zajmie."
      submitLabel="Napisz w sprawie naprawy"
      microCopy="Odpisujemy codziennie w godz. 11–24. Ustalenia prowadzimy mailowo."
      serviceName="Darmowy audyt techniczny strony internetowej"
      serviceDesc="Bezpłatne badanie strony: szybkość na komputerze i na telefonie, waga plików, certyfikat, widoczność w wyszukiwarce, dostęp dla asystentów AI i zabezpieczenia poczty, z listą poprawek w kolejności i wyceną naprawy."
      serviceType="Audyt techniczny strony internetowej"
    />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Darmowy audyt techniczny strony",
            url: "https://fluxlab.pl/audyt-strony",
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
