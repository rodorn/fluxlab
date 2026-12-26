import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import TerminStrony from "@/components/TerminStrony";

const HREF = "/strona-internetowa-w-2-dni";
const TYTUL = "Strona internetowa w 2 dni za 1 050 zł netto | Fluxlab";
const OPIS =
  "Strona firmowa do 5 podstron gotowa w 2 dni robocze: projekt pod telefon, teksty, formularz i hosting w cenie. 1 050 zł netto, cena stała.";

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
      `/og?t=${encodeURIComponent("Strona internetowa w 2 dni za 1 050 zł")}`,
    ],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Strona w 2 dni",
  etykieta: "Strona firmowa na szybko",
  h1: "Strona internetowa w 2 dni za 1 050 zł netto",
  wstep:
    "Do 5 podstron, projekt pod telefon, teksty i formularz kontaktowy. Zaczynamy od 15 minut rozmowy, a po 2 dniach roboczych strona działa pod Twoją domeną. Cena stała.",
  opis: OPIS,
  usluga: "Strona internetowa w 2 dni",
  cena: "1050",
  karty: [
    {
      t: "Strona do 5 podstron",
      liczba: "1 050 zł",
      o: "Projekt, teksty, formularz, kalendarz spotkań, hosting w cenie wdrożenia.",
    },
    {
      t: "Landing page",
      liczba: "od 490 zł",
      o: "Jedna podstrona pod jedną usługę albo reklamę, też w 2 dni.",
      href: "/landing-page-na-zamowienie",
    },
  ],
  wCenie: [
    [
      "Projekt pod telefon",
      "Projekt robimy pod Twoją firmę, najpierw na mały ekran, bo z telefonów jest większość wejść.",
    ],
    [
      "Teksty piszemy my",
      "Po 15 minutach rozmowy albo na podstawie wizytówki Google piszemy krótkie teksty o firmie i usługach. Nie musisz nic przygotowywać.",
    ],
    [
      "Formularz i kalendarz spotkań",
      "Zgłoszenia trafiają na maila albo do CRM, a klient może sam umówić termin.",
    ],
    [
      "Hosting, certyfikat i Google",
      "Szybki serwer, certyfikat SSL i mapa strony zgłoszona do Google w dniu startu.",
    ],
  ],
  faq: [
    {
      q: "Czy strona w 2 dni to gotowy szablon?",
      a: "Nie. Projekt robimy pod Twoją firmę, tą samą techniką co fluxlab.pl, która w teście Google Lighthouse na telefonie ma 97-99 punktów na 100. Szybko, bo nie ma tygodni spotkań i makiet.",
    },
    {
      q: "Co muszę przygotować?",
      a: "Nazwę firmy, usługi i dane kontaktowe, a jeśli masz, także logo i zdjęcia. Teksty piszemy sami po 15 minutach rozmowy.",
    },
    {
      q: "Ile kosztuje strona internetowa w 2 dni?",
      a: "1 050 zł netto za stronę do 5 podstron. Hosting jest w cenie, domenę kupujesz na siebie (50-150 zł rocznie). Zmiany po starcie robimy my.",
    },
    {
      q: "Jak płacę?",
      a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
    },
  ],
  form: {
    id: "strona_2_dni",
    heading: "Napisz, jaką firmę prowadzisz",
    intro: "Odpiszemy z terminem startu, codziennie w godz. 11–24.",
  },
};

export default function StronaW2DniPage() {
  return (
    <StronaOferty o={OFERTA}>
      <TerminStrony />
    </StronaOferty>
  );
}
