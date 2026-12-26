import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

const TYTUL = "Opieka nad stroną internetową, cena od 300 zł | Fluxlab";
const OPIS =
  "Opieka nad stroną firmową: poprawki, monitoring, codzienna kopia WordPressa i aktualizacje wtyczek. 300, 600 albo 1 280 zł netto miesięcznie.";

const KOPIA = "WordPress: kopia raz dziennie";
const AKTUALIZACJE = "WordPress: aktualizacje wtyczek raz w miesiącu";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/opieka-nad-strona" },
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
        alt: "Fluxlab, opieka nad stroną internetową",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="opieka-nad-strona"
      krotkiZawsze={{
        naglowek: "Zapytaj o opiekę nad swoją stroną",
        opis: "Adres strony i co trzeba na niej zmieniać?",
        przycisk: "Wyślij, odpiszemy z ceną",
        kanal: true,
        bezTelefonu: true,
      }}
      breadcrumb="Opieka nad stroną"
      typ="usluga"
      h1="Opieka nad stroną internetową"
      lead="Zmieniasz ofertę, cennik albo zdjęcia i nie masz komu tego zlecić? Robimy poprawki na Twojej stronie, pilnujemy, czy działa, a na WordPressie codziennie robimy kopię. Stała cena miesięczna, bez umowy na czas określony."
      cena="Od 300 zł netto miesięcznie"
      ctaLabel="Zobacz pakiety"
      ctaNote="Odpisujemy codziennie w godz. 11–24"
      checks={[
        {
          title: "Poprawki na stronie",
          desc: "Piszesz mailem, co zmienić: tekst, zdjęcie, cennik, formularz. W pakiecie masz 2, 5 albo 10 poprawek na kwartał.",
        },
        {
          title: "Monitoring działania",
          desc: "Sprawdzamy, czy strona odpowiada, także w nocy i w weekend.",
        },
        {
          title: "Codzienna kopia WordPressa",
          desc: "W każdym pakiecie, tylko dla stron na WordPressie: baza i katalog wp-content raz dziennie, trzy ostatnie kopie, każda do 1 GB. Osobno taka kopia kosztuje 29 zł netto miesięcznie.",
        },
        {
          title: "Aktualizacje wtyczek WordPressa",
          desc: "W pakietach 600 i 1 280 zł, tylko dla stron na WordPressie. Raz w miesiącu, po świeżej kopii, aktualizujemy wtyczki. Gdy coś przestanie działać, wracamy do poprzedniej wersji. Łatki bezpieczeństwa wgrywamy poza kolejnością. Płatne licencje wtyczek opłacasz Ty.",
        },
        {
          title: "Strona może być cudza",
          desc: "Nie musieliśmy jej budować. Na początku sprawdzamy, na czym stoi, i mówimy, jakich dostępów potrzebujemy.",
        },
      ]}
      powiazane={[
        {
          przed: "Potrzebujesz jednej zmiany, a nie abonamentu? Zobacz",
          kotwica: "poprawki strony od 150 zł",
          href: "/naprawa-strony",
          po: ".",
        },
        {
          przed: "Strona pokazuje błąd krytyczny? To",
          kotwica: "naprawa WordPress",
          href: "/naprawa-wordpress",
          po: ".",
        },
        {
          przed: "Potrzebujesz samej kopii? Zobacz",
          kotwica: "codzienną kopię WordPressa za 29 zł",
          href: "/kopia-wordpressa",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Opieka podstawowa",
          price: "300 zł/mies.",
          kup: "opieka-300",
          desc: "Netto. Strona zmienia się rzadko.",
          features: ["2 poprawki na kwartał", "monitoring działania strony", KOPIA],
        },
        {
          name: "Opieka rozszerzona",
          price: "600 zł/mies.",
          kup: "opieka-600",
          desc: "Netto. Zmieniasz coś co miesiąc.",
          features: ["5 poprawek na kwartał", "monitoring działania strony", KOPIA, AKTUALIZACJE],
          featured: true,
        },
        {
          name: "Opieka pełna",
          price: "1 280 zł/mies.",
          kup: "opieka-1280",
          desc: "Netto. Strona żyje razem z ofertą.",
          features: ["10 poprawek na kwartał", "monitoring działania strony", KOPIA, AKTUALIZACJE],
        },
      ]}
      faq={[
        {
          q: "Ile kosztuje opieka nad stroną internetową?",
          a: "U nas 300, 600 albo 1 280 zł netto miesięcznie, zależnie od liczby poprawek na kwartał: 2, 5 albo 10. Monitoring i codzienna kopia WordPressa są w każdym pakiecie, aktualizacje wtyczek od 600 zł.",
        },
        {
          q: "Kiedy opieka się nie opłaca?",
          a: "Gdy strona zmienia się raz w roku. Wtedy taniej wychodzi pojedyncza poprawka: 150, 290 albo 490 zł netto, zależnie od zakresu.",
        },
        {
          q: "Czy opiekujecie się stroną zrobioną przez kogoś innego?",
          a: "Tak. Wyślij adres, a odpiszemy, czy damy radę i jakich dostępów potrzebujemy.",
        },
        {
          q: "Jak zrezygnować z opieki?",
          a: "Mailem, w dowolnym dniu. Pierwszy miesiąc płacisz od razu, a za niewykorzystane dni zwracamy pieniądze.",
        },
      ]}
      formId="order_opieka_strona"
      formHeading="Zapytaj o opiekę nad stroną"
      formIntro="Podaj adres strony i napisz, co na niej zmieniasz i jak często."
      submitLabel="Wyślij, odpiszemy z ceną"
      microCopy="Odpisujemy codziennie w godz. 11–24."
      serviceName="Opieka nad stroną internetową"
      serviceDesc="Stała opieka nad stroną firmową: 2, 5 albo 10 poprawek na kwartał, monitoring działania, codzienna kopia WordPressa, a od 600 zł także aktualizacje wtyczek. 300, 600 albo 1 280 zł netto miesięcznie."
      serviceType="Opieka nad stroną internetową"
    />
  );
}
