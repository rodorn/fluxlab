import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import EtatB2bOutsourcing from "@/components/EtatB2bOutsourcing";

const HREF = "/narzedzia/etat-b2b-outsourcing";
const TYTUL =
  "Etat, B2B czy outsourcing: kalkulator kosztu dla firmy 2026 | Fluxlab";
const OPIS =
  "Porównaj roczny koszt programisty na etacie, B2B i outsourcingu: składki ZUS pracodawcy 2026, urlop, rekrutacja, sprzęt i wdrożenie. Założenia zmienisz.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    url: HREF,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, kalkulator etat, B2B czy outsourcing",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/etat-b2b-outsourcing"
      tool={<EtatB2bOutsourcing />}
      typ="narzedzie"
      breadcrumb="Etat, B2B czy outsourcing"
      h1="Etat, B2B czy outsourcing: ile to naprawdę kosztuje Twoją firmę"
      lead="Pensja na umowie o pracę to nie cały koszt, a stawka godzinowa wykonawcy to nie cała cena. Wpisujesz wynagrodzenie, stawki i godziny, a dostajesz koszt pierwszego roku, kolejnych lat i jednej godziny pracy, z rozbiciem na składki, sprzęt, rekrutację i wdrożenie."
      ctaLabel="Policz koszt"
      ctaNote="Za darmo, bez rejestracji i bez maila"
      checks={[
        {
          title: "Składki pracodawcy z przepisów 2026",
          desc: "Emerytalna 9,76% i rentowa 6,5% z limitem 30-krotności prognozowanego przeciętnego wynagrodzenia, wypadkowa, Fundusz Pracy i FGŚP. Stawki i limity są te same, których używa kalkulator ZUS na fluxlab.pl. Wypadkową, FP i FGŚP możesz zmienić.",
        },
        {
          title: "Urlop, choroba i godziny, które dostajesz",
          desc: "Etat kosztuje tyle samo w urlopie, ale godzin pracy jest mniej. Narzędzie liczy koszt jednej godziny faktycznie przepracowanej, a nie godziny z umowy.",
        },
        {
          title: "Koszty jednorazowe i wdrożenie",
          desc: "Rekrutacja, sprzęt i okres, w którym nowa osoba pracuje na połowie wydajności, wchodzą do pierwszego roku. Od drugiego roku wypadają, więc widzisz oba koszty osobno.",
        },
        {
          title: "Ile specjalista dostaje na rękę",
          desc: "Orientacyjne netto z etatu i z B2B (liniowy 19% albo ryczałt) oraz stawka B2B, przy której specjalista zostaje z tą samą kwotą co na etacie. Przydaje się, gdy negocjujesz warunki.",
        },
        {
          title: "Punkt, od którego etat się opłaca",
          desc: "Wykres z uchwytem pokazuje, jak koszt rośnie z godzinami przy B2B i outsourcingu, a przy etacie jest stały. Widzisz próg, przy którym zatrudnienie wychodzi taniej.",
        },
      ]}
      powiazane={[
        {
          przed: "Składki B2B i zdrowotną sprawdzisz dokładniej w ",
          kotwica: "kalkulatorze ZUS",
          href: "/narzedzia/kalkulator-zus",
          po: ".",
        },
        {
          przed: "Wykonawcę B2B możesz też porównać pod kątem podatków w ",
          kotwica: "porównaniu form opodatkowania",
          href: "/narzedzia/porownanie-form-opodatkowania",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Kalkulator kosztu zespołu",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu liczenia.",
          features: [
            "etat, B2B i outsourcing w jednym widoku",
            "przepisy 2026 z możliwością zmiany założeń",
            "wynik do wydruku, schowka i linku",
            "bez rejestracji i bez maila",
          ],
          featured: true,
        },
        {
          name: "Doradztwo przy wyborze modelu",
          price: "Wycena indywidualna",
          desc: "Przejrzymy Twoje liczby i zaproponujemy, co zrobić samodzielnie, a co zlecić. Wynik dostajesz w formie krótkiego zestawienia.",
          features: [
            "analiza Twoich stawek i godzin",
            "wskazanie ukrytych kosztów",
            "propozycja zakresu dla zespołu zewnętrznego",
          ],
          href: "#zamow",
        },
      ]}
      faq={[
        {
          q: "Czy pensja brutto plus składki to cały koszt etatu?",
          a: "Nie. Do kosztu dochodzą jeszcze sprzęt, licencje, miejsce pracy, rekrutacja i czas wdrożenia. Płacisz też za urlop i chorobę, w których osoba nie pracuje, więc godzina pracy wychodzi drożej niż godzina z umowy.",
        },
        {
          q: "Skąd wzięte są składki pracodawcy na 2026?",
          a: "Emerytalna 9,76%, rentowa 6,5%, wypadkowa najczęściej 1,67%, Fundusz Pracy 2,45% i FGŚP 0,10%. Emerytalna i rentowa liczą się do limitu 30-krotności prognozowanego przeciętnego wynagrodzenia. Wypadkowa zależy od branży i liczby ubezpieczonych, dlatego możesz ją zmienić. Sprawdź swoje stawki w PUE ZUS.",
        },
        {
          q: "Dlaczego B2B przy tej samej kwocie wychodzi taniej dla firmy?",
          a: "Bo stawka B2B nie zawiera składek pracodawcy ani płatnego urlopu, a wykonawca sam finansuje sprzęt. Dla specjalisty to z kolei brak płatnego urlopu i zwolnienia oraz własne składki. Dlatego narzędzie liczy też, jaka stawka B2B wyrównuje etat po jego stronie.",
        },
        {
          q: "Co oznacza „wdrożenie” w kosztach?",
          a: "Okres, w którym nowa osoba jeszcze się uczy. Liczymy go jako miesięczny koszt razy liczba miesięcy razy 50%. To założenie, które zmienisz: zespół zewnętrzny często wchodzi w projekt szybciej, ale zależy to od tego, jak dobry masz brief.",
        },
        {
          q: "Czy wynik zastępuje decyzję księgowej lub prawnika?",
          a: "Nie. To rachunek orientacyjny do rozmowy. B2B może wymagać oceny, czy współpraca nie ma cech stosunku pracy, a przy etacie zasady premii czy PPK bywają różne. Konkretne składki potwierdź w księgowości.",
        },
        {
          q: "Czy moje dane są gdzieś zapisywane?",
          a: "Nie. Liczenie odbywa się w Twojej przeglądarce, a ustawienia trafiają tylko do adresu strony, jeśli chcesz wysłać wynik dalej.",
        },
      ]}
      formId="tool_etat_b2b_outsourcing"
      formHeading="Wybierasz model współpracy z programistami?"
      formIntro="Napisz, jakiej pracy potrzebujesz i ile godzin miesięcznie. Pomożemy ocenić, czy to zadanie na etat, B2B czy zespół zewnętrzny."
      submitLabel="Wyślij zapytanie"
      microCopy="Kalkulator zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Kalkulator: etat, B2B czy outsourcing"
      serviceDesc="Darmowe narzędzie: porównanie rocznego kosztu pracownika na etacie, wykonawcy B2B i outsourcingu dla firmy, z przepisami 2026."
      serviceType="Kalkulator kosztu zespołu IT"
    />
  );
}
