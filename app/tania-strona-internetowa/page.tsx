import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import KosztTaniejStrony from "@/components/KosztTaniejStrony";

const HREF = "/tania-strona-internetowa";
const TYTUL =
  "Tania strona internetowa za 1 050 zł netto, bez szablonu | Fluxlab";
const OPIS =
  "Strona firmowa do 5 podstron w 2 dni: projekt pod telefon, teksty, formularz, hosting w cenie wdrożenia. 1 050 zł netto bez ukrytych kosztów.";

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
      `/og?t=${encodeURIComponent("Tania strona internetowa za 1 050 zł")}`,
    ],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Tania strona internetowa",
  etykieta: "Tanio, ale nie z szablonu",
  h1: "Tania strona internetowa za 1 050 zł netto",
  wstep:
    "Strona do 5 podstron zaprojektowana pod Twoją firmę, z tekstami i formularzem. Gotowa w 2 dni robocze, bez abonamentu za kreator i bez tygodni spotkań. Cena stała, znana przed startem.",
  opis: OPIS,
  usluga: "Tania strona internetowa",
  cena: "1050",
  karty: [
    {
      t: "Strona do 5 podstron",
      liczba: "1 050 zł",
      o: "Projekt, teksty, formularz, kalendarz spotkań, hosting w cenie wdrożenia.",
    },
    {
      t: "Jedna podstrona, landing",
      liczba: "od 490 zł",
      o: "Jedna usługa albo reklama. Najtańszy sposób, żeby zacząć zbierać zapytania.",
      href: "/landing-page-na-zamowienie",
    },
  ],
  wCenie: [
    [
      "Projekt pod Twoją firmę",
      "Bez gotowego szablonu z tysiącem kopii. Najpierw projektujemy wersję na telefon, bo z niego wchodzi większość klientów.",
    ],
    [
      "Teksty piszemy my",
      "Po 15 minutach rozmowy albo na podstawie wizytówki Google piszemy krótkie teksty o firmie i usługach. Nie płacisz osobno copywriterowi.",
    ],
    [
      "Formularz i kalendarz spotkań",
      "Zapytania trafiają na maila albo do CRM, a klient może sam zarezerwować termin.",
    ],
    [
      "Szybkość i Google",
      "Certyfikat SSL, mapa strony zgłoszona do Google i wynik 97-99 na 100 w teście szybkości na telefonie.",
    ],
  ],
  faq: [
    {
      q: "Dlaczego to tak tanio?",
      a: "Nie robimy tygodni spotkań i makiet. Mamy własną, sprawdzoną technikę budowy stron i część pracy wykonuje AI, a projekt i teksty sprawdza człowiek. Dzięki temu strona powstaje w 2 dni, a nie w miesiąc.",
    },
    {
      q: "Czy są ukryte koszty?",
      a: "Nie. 1 050 zł netto obejmuje projekt, teksty, do 5 podstron, formularz i hosting w cenie wdrożenia. Osobno kupujesz tylko domenę na siebie, zwykle 50-150 zł rocznie.",
    },
    {
      q: "Czy tania strona będzie widoczna w Google?",
      a: "Tak. Strona ma poprawne nagłówki, opisy, mapę strony i szybkość, której Google wymaga. Zgłaszamy ją do Google w dniu startu.",
    },
    {
      q: "Jak płacę?",
      a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
    },
  ],
  form: {
    id: "strona_tania",
    heading: "Napisz, jaką firmę prowadzisz",
    intro:
      "Odpiszemy z terminem startu i podglądem pomysłu, codziennie w godz. 11–24.",
  },
};

export default function TaniaStronaPage() {
  return (
    <StronaOferty o={OFERTA}>
      <KosztTaniejStrony />
    </StronaOferty>
  );
}
