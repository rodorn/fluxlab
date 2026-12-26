import type { Poradnik } from "./typy";

/** Ramka z ofertą nad treścią, gdy poradnik nie ma własnej (`oferta`).
 *  Działy bez usługi ze stałą ceną (mvp, wspolpraca-it) nie mają ramki. */
const OFERTY_DZIALOW: Partial<Record<Poradnik["klaster"], NonNullable<Poradnik["oferta"]>>> = {
  procesy: {
    tytul: "Zautomatyzujemy jeden proces od 900 zł netto",
    tekst: "Diagnoza za 0 zł, potem stała cena. Pierwszy krok gotowy w 5 dni roboczych.",
    href: "/automatyzacja-procesow-biznesowych",
    przycisk: "Automatyzacja procesów biznesowych",
  },
  integracje: {
    tytul: "Połączymy dwa systemy od 299 zł netto",
    tekst: "Integracja w jedną stronę to 299 do 990 zł. Wiążącą cenę podajemy po bezpłatnej diagnozie.",
    href: "/integracje-api",
    przycisk: "Integracje API i ceny",
  },
  sklepy: {
    tytul: "Podłączymy Twój sklep od 299 zł netto",
    tekst: "Magazyn, faktury, kurier albo Allegro. Jedno połączenie w jedną stronę to 299 do 990 zł.",
    href: "#formularz",
    przycisk: "Zapytaj o cenę",
  },
  chatbot: {
    tytul: "Asystent AI na Twojej stronie od 790 zł netto",
    tekst: "Wpisz adres swojej strony i od razu porozmawiaj z asystentem, który ją przeczytał. Bez rejestracji.",
    href: "/asystent-ai-na-stronie#narzedzie",
    przycisk: "Wypróbuj na swojej stronie",
  },
  strony: {
    tytul: "Strona dla firmy za 1 050 zł netto, gotowa w 2 dni",
    tekst: "Cena stała, bez wyceny. Formularz i wersja na telefon w cenie.",
    href: "/strony-www",
    przycisk: "Strony internetowe dla firm",
  },
};

export const ofertaPoradnika = (p: Poradnik) => p.oferta ?? OFERTY_DZIALOW[p.klaster];
