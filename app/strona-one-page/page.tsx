import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import UkladOnePage from "@/components/UkladOnePage";

const HREF = "/strona-one-page";
const TYTUL = "Strona one page dla firmy od 490 zł netto, w 2 dni | Fluxlab";
const OPIS =
  "Jedna strona z menu, które przewija do sekcji: usługi, cennik, opinie, kontakt z mapą. Projekt pod telefon i teksty w cenie. Od 490 zł netto, w 2 dni.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [`/og?t=${encodeURIComponent("Strona one page od 490 zł")}`],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Strona one page",
  etykieta: "Jedna strona, cała firma",
  h1: "Strona one page dla firmy od 490 zł netto",
  wstep:
    "Cała firma na jednej przewijanej stronie: usługi, cennik, opinie i kontakt z mapą, a menu przenosi do wybranej sekcji. Projektujemy pod telefon, teksty piszemy my. Gotowa w 2 dni robocze.",
  opis: OPIS,
  usluga: "Strona one page",
  cena: "490",
  karty: [
    {
      t: "Strona one page",
      liczba: "490 zł",
      o: "Do 7 sekcji, menu z przewijaniem, formularz, mapa, hosting w cenie wdrożenia.",
    },
    {
      t: "Strona do 5 podstron",
      liczba: "1 050 zł",
      o: "Gdy masz kilka usług i chcesz, żeby każda miała własny adres w Google.",
      href: "/strona-internetowa-w-2-dni",
    },
  ],
  wCenie: [
    [
      "Menu, które przewija",
      "Każda sekcja ma punkt w menu i własną kotwicę, więc link do cennika możesz wysłać klientowi wprost.",
    ],
    [
      "Teksty i zdjęcia",
      "Po 15 minutach rozmowy albo na podstawie wizytówki Google piszemy krótkie teksty o firmie i usługach. Zdjęcia dajesz swoje albo dobieramy z banku zdjęć.",
    ],
    [
      "Kontakt w zasięgu kciuka",
      "Przycisk zadzwoń i formularz są widoczne na telefonie bez szukania. Zapytania trafiają na maila.",
    ],
    [
      "Szybka i widoczna",
      "Wynik 97-99 na 100 w teście szybkości na telefonie, certyfikat SSL i zgłoszenie do Google w dniu startu.",
    ],
  ],
  faq: [
    {
      q: "Czym strona one page różni się od landing page?",
      a: "Landing służy jednej usłudze albo jednej reklamie i ma jeden cel. One page pokazuje całą firmę: kilka usług, cennik, opinie, zespół i kontakt, z menu do sekcji.",
    },
    {
      q: "Kiedy one page nie wystarczy?",
      a: "Gdy masz kilka usług, z których każda ma być widoczna w Google na własną frazę, albo chcesz prowadzić blog. Wtedy lepsza jest strona do 5 podstron za 1 050 zł netto.",
    },
    {
      q: "Czy strona one page jest widoczna w Google?",
      a: "Tak, na nazwę firmy i główną usługę z miastem. Na wiele różnych fraz naraz lepiej działają osobne podstrony.",
    },
    {
      q: "Co płacę poza 490 zł?",
      a: "Tylko domenę, którą kupujesz na siebie, zwykle 50-150 zł rocznie. Hosting jest w cenie wdrożenia. Płacisz przez Useme albo fakturą z góry.",
    },
  ],
  form: {
    id: "strona_onepage",
    heading: "Napisz, jaką firmę prowadzisz",
    intro:
      "Odpiszemy z terminem startu i propozycją sekcji, codziennie w godz. 11–24.",
  },
};

export default function StronaOnePage() {
  return (
    <StronaOferty o={OFERTA}>
      <UkladOnePage />
    </StronaOferty>
  );
}
