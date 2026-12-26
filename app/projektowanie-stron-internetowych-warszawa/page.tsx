import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import PodgladWGoogle from "@/components/PodgladWGoogle";

const HREF = "/projektowanie-stron-internetowych-warszawa";
const TYTUL =
  "Projektowanie stron internetowych Warszawa, od 1 050 zł | Fluxlab";
const OPIS =
  "Strony internetowe dla firm z Warszawy: projekt pod telefon, teksty pod frazy z Twojej dzielnicy, formularz. Do 5 podstron w 2 dni za 1 050 zł netto.";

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
      `/og?t=${encodeURIComponent("Projektowanie stron internetowych Warszawa")}`,
    ],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Strony internetowe Warszawa",
  etykieta: "Warszawa i okolice",
  h1: "Projektowanie stron internetowych w Warszawie od 1 050 zł netto",
  wstep:
    "Robimy strony dla warszawskich firm: fryzjerów, warsztatów, gabinetów, kancelarii. Projekt pod telefon, teksty pod frazy, które wpisują klienci z Twojej dzielnicy, i formularz, który zbiera zapytania. Do 5 podstron w 2 dni robocze.",
  opis: OPIS,
  usluga: "Projektowanie stron internetowych Warszawa",
  cena: "1050",
  karty: [
    {
      t: "Strona do 5 podstron",
      liczba: "1 050 zł",
      o: "Projekt, teksty pod frazy lokalne, formularz, mapa dojazdu, hosting w cenie wdrożenia.",
    },
    {
      t: "Większa strona z CMS",
      liczba: "od 3 900 zł",
      o: "Panel do samodzielnej edycji, blog, więcej podstron i usług.",
      href: "/strony-www",
    },
  ],
  wCenie: [
    [
      "Frazy z dzielnicą",
      "Tytuły i opisy pod to, co wpisują klienci: usługa, dzielnica, Warszawa. Każda usługa na osobnej podstronie.",
    ],
    [
      "Wizytówka Google i mapa",
      "Dane firmy na stronie zgodne z wizytówką Google, mapa dojazdu i godziny otwarcia.",
    ],
    [
      "Teksty piszemy my",
      "Po 15 minutach rozmowy albo na podstawie wizytówki Google piszemy krótkie teksty o firmie i usługach.",
    ],
    [
      "Formularz i kalendarz",
      "Zapytania na maila albo do CRM, a klient może sam zarezerwować termin wizyty.",
    ],
  ],
  faq: [
    {
      q: "Ile kosztuje strona internetowa w Warszawie?",
      a: "U nas 1 050 zł netto za stronę do 5 podstron, landing od 490 zł, strona z panelem edycji od 3 900 zł. Warszawskie agencje biorą zwykle 4-8 tys. zł za stronę firmową.",
    },
    {
      q: "Czy musimy się spotkać?",
      a: "Nie. Wystarczy 15 minut rozmowy przez telefon albo wideo. Podgląd strony dostajesz linkiem jeszcze tego samego dnia.",
    },
    {
      q: "Czy strona pomoże mi w Google w mojej dzielnicy?",
      a: "Tak. Piszemy tytuły i opisy pod frazy z dzielnicą, dodajemy mapę i dane zgodne z wizytówką Google. Zgłaszamy stronę do Google w dniu startu.",
    },
    {
      q: "Jak płacę?",
      a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
    },
  ],
  form: {
    id: "strona_warszawa",
    heading: "Napisz, jaką firmę prowadzisz i w której dzielnicy",
    intro: "Odpiszemy z terminem startu, codziennie w godz. 11–24.",
  },
};

export default function WarszawaPage() {
  return (
    <StronaOferty o={OFERTA}>
      <PodgladWGoogle />
    </StronaOferty>
  );
}
