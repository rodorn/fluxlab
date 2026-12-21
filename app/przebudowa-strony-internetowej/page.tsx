import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import PrzedPoPrzebudowie from "@/components/PrzedPoPrzebudowie";

const HREF = "/przebudowa-strony-internetowej";
const TYTUL =
  "Przebudowa strony internetowej za 1 050 zł netto w 2 dni | Fluxlab";
const OPIS =
  "Przebudowa starej strony firmy: nowy projekt pod telefon, przeniesione treści i przekierowania 301 bez utraty pozycji w Google. 1 050 zł netto, cena stała.";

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
      `/og?t=${encodeURIComponent("Przebudowa strony internetowej za 1 050 zł")}`,
    ],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Przebudowa strony",
  etykieta: "Przebudowa strony firmowej",
  h1: "Przebudowa strony internetowej za 1 050 zł netto",
  wstep:
    "Przenosimy treści ze starej strony na nową, szybką i wygodną na telefonie. Każdy stary adres dostaje przekierowanie 301, więc pozycje w Google zostają. Do 5 podstron w 2 dni, cena stała.",
  opis: OPIS,
  usluga: "Przebudowa strony internetowej",
  cena: "1050",
  karty: [
    {
      t: "Przebudowa do 5 podstron",
      liczba: "1 050 zł",
      o: "Nowy projekt, przeniesione treści, przekierowania, hosting w cenie wdrożenia.",
    },
    {
      t: "Większa strona z CMS",
      liczba: "od 3 900 zł",
      o: "Blog, dużo podstron i panel, w którym sam zmieniasz treści.",
    },
  ],
  wCenie: [
    [
      "Nowy projekt pod telefon",
      "Układ, kolory i zdjęcia od nowa, najpierw na mały ekran, bo z telefonów jest większość wejść.",
    ],
    [
      "Treści przeniesione i poprawione",
      "Przenosimy teksty, zdjęcia i dane kontaktowe. Poprawiamy nagłówki i opisy, które widać w Google.",
    ],
    [
      "Przekierowania 301 ze starych adresów",
      "Każdy stary adres prowadzi na nowy odpowiednik, więc linki z innych stron i pozycje w Google zostają.",
    ],
    [
      "Formularz, hosting i mapa strony",
      "Formularz na maila albo do CRM, certyfikat SSL i mapa strony zgłoszona do Google po przełączeniu.",
    ],
  ],
  kroki: [
    [
      "Podajesz adres obecnej strony",
      "Mierzymy ją audytem: szybkość, błędy, to, co widzi Google. Wynik dostajesz także Ty.",
    ],
    [
      "Dostajesz plan i cenę",
      "Lista podstron do przeniesienia, co poprawimy i termin. Odpisujemy tego samego dnia, w godz. 11–24.",
    ],
    [
      "Nowa strona działa w 2 dni",
      "Budujemy ją obok starej i przełączamy domenę po odbiorze. Stara działa do ostatniej chwili.",
    ],
  ],
  faq: [
    {
      q: "Ile kosztuje przebudowa strony internetowej?",
      a: "Strona do 5 podstron kosztuje 1 050 zł netto, cena stała. Większą stronę z blogiem i panelem do samodzielnej edycji wyceniamy od 3 900 zł netto.",
    },
    {
      q: "Czy po przebudowie stracę pozycje w Google?",
      a: "Nie, jeśli stare adresy mają przekierowania 301. Ustawiamy je dla każdej podstrony, a po przełączeniu sprawdzamy, czy żaden stary link nie kończy się błędem 404.",
    },
    {
      q: "Czy strona przestanie działać na czas przebudowy?",
      a: "Nie. Nową stronę budujemy obok starej, a domenę przełączamy dopiero po odbiorze. Przerwa trwa kilka minut.",
    },
    {
      q: "Jak płacę?",
      a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
    },
  ],
  form: {
    id: "strona_przebudowa",
    heading: "Podaj stronę do przebudowy",
    intro: "Odpiszemy z planem, ceną i terminem, codziennie w godz. 11–24.",
    pole: { etykieta: "Adres obecnej strony", placeholder: "twojafirma.pl" },
  },
};

export default function PrzebudowaStronyPage() {
  return (
    <StronaOferty o={OFERTA}>
      <PrzedPoPrzebudowie />
    </StronaOferty>
  );
}
