/**
 * Definicje dokumentów generatora wzorów dla małej firmy.
 *
 * Dokument to dane: pola formularza, klauzule przełączane checkboxem i szablon
 * z placeholderami. Komponent i silnik (generator-dokumentow-silnik.ts) renderują
 * wszystko z tych danych, więc dodanie dokumentu to dopisanie jednego obiektu.
 *
 * Składnia szablonu:
 *   {{pole}}              wartość pola (data, kwota i numer w zapisie polskim)
 *   {{pole:slownie}}      kwota słownie, np. „pięć tysięcy złotych 00/100”
 *   {{pole|rok,lata,lat}} liczba z odmianą rzeczownika, np. „3 lata”
 *   {{par:id}}            numer paragrafu o danym id, np. „§ 4”
 *   {{suma:tabela}}       suma kolumny z kwotami tabeli
 *   {{saldo:tabela:pole}} rozliczenie: suma kosztów minus zaliczka
 *   [[warunek|tekst]]     tekst wstawiany tylko, gdy warunek jest spełniony
 *   **tekst**             pogrubienie
 * Warunek: id klauzuli, „!id” (negacja), „@pole” (pole wypełnione), łączone znakiem „&”.
 */

export type TypPola =
  | "tekst"
  | "dlugi"
  | "data"
  | "datagodz"
  | "kwota"
  | "liczba"
  | "wybor"
  | "lista"
  | "tabela";

export interface Kolumna {
  id: string;
  etykieta: string;
  typ?: "tekst" | "kwota";
}

export interface Pole {
  id: string;
  etykieta: string;
  typ: TypPola;
  grupa: string;
  podpowiedz?: string;
  /** Wartość początkowa; „dzis” wstawia dzisiejszą datę. */
  domyslna?: string;
  opcje?: string[];
  /** Pole widoczne i liczone do postępu tylko, gdy warunek jest spełniony. */
  jesli?: string;
  /** Tekst w dokumencie, gdy pole jest puste; domyślnie „[etykieta]”. */
  zast?: string;
  /** Pole nieobowiązkowe: nie wlicza się do wypełnienia. */
  opcjonalne?: boolean;
  /** Tekst wstawiany do dokumentu, gdy pole jest puste (bez wyróżnienia). */
  pusto?: string;
  walidacja?: "nip_pesel" | "pesel" | "nip";
  /** Tabela: kolumny, liczba pustych wierszy na start, kolumna sumowana. */
  kolumny?: Kolumna[];
  wiersze?: string[][];
  suma?: string;
}

export interface Klauzula {
  id: string;
  etykieta: string;
  opis?: string;
  domyslnie: boolean;
}

export type Tekst = string | { t: string; jesli?: string; pod?: string[] };

export type BlokDef =
  | {
      k: "tytul" | "podtytul" | "srodek" | "prawo" | "akapit" | "odstep";
      t?: string;
      jesli?: string;
    }
  | { k: "sekcja"; t: string; jesli?: string }
  | { k: "par"; id: string; t: string; ust: Tekst[]; jesli?: string }
  | { k: "lista"; items: Tekst[]; jesli?: string }
  | { k: "numerowana"; pole: string; jesli?: string }
  | { k: "tabela"; pole: string; jesli?: string }
  | { k: "podpisy"; et: string[]; jesli?: string };

export interface Kontrole {
  /** [pole wcześniejsze, pole późniejsze, komunikat]: ostrzeżenie, gdy kolejność jest odwrotna. */
  kolejnosc?: [string, string, string][];
  /** Pola z procentami, które powinny dawać razem 100. */
  suma100?: { pola: string[]; komunikat: string; jesli?: string };
}

export interface DokumentDef {
  id: string;
  nazwa: string;
  krotko: string;
  kategoria: "Umowy" | "Pisma";
  plik: string;
  przepisy?: string;
  uwagi: string[];
  pola: Pole[];
  klauzule: Klauzula[];
  szablon: BlokDef[];
  kontrole?: Kontrole;
}

const MIEJSCE_DATA: Pole[] = [
  {
    id: "miejscowosc",
    etykieta: "Miejscowość",
    typ: "tekst",
    grupa: "Zawarcie",
    zast: "miejscowość",
  },
  {
    id: "data",
    etykieta: "Data zawarcia",
    typ: "data",
    grupa: "Zawarcie",
    domyslna: "dzis",
  },
];

export const DOKUMENTY: DokumentDef[] = [
  {
    id: "umowa-zlecenia",
    nazwa: "Umowa zlecenia",
    krotko: "Ktoś wykonuje dla firmy czynności za wynagrodzeniem",
    kategoria: "Umowy",
    plik: "umowa-zlecenia",
    przepisy: "Kodeks cywilny, przepisy o zleceniu (art. 734 i następne).",
    uwagi: [
      "Zlecenie to staranne działanie, a nie gwarancja rezultatu. Gdy zależy ci na konkretnym efekcie, rozważ umowę o dzieło.",
      "Nazwa umowy nie przesądza o jej charakterze. Praca pod kierownictwem, w stałych godzinach i w twoim miejscu może wyglądać jak etat.",
      "Składki i zaliczkę na podatek ustal z księgową przed podaniem kwoty brutto.",
    ],
    pola: [
      ...MIEJSCE_DATA,
      {
        id: "zd_nazwa",
        etykieta: "Nazwa firmy lub imię i nazwisko",
        typ: "tekst",
        grupa: "Zleceniodawca",
        zast: "nazwa lub imię i nazwisko Zleceniodawcy",
      },
      {
        id: "zd_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Zleceniodawca",
        zast: "adres Zleceniodawcy",
      },
      {
        id: "zd_numer",
        etykieta: "NIP lub PESEL",
        typ: "tekst",
        grupa: "Zleceniodawca",
        walidacja: "nip_pesel",
        zast: "NIP/PESEL Zleceniodawcy",
      },
      {
        id: "zb_nazwa",
        etykieta: "Imię i nazwisko",
        typ: "tekst",
        grupa: "Zleceniobiorca",
        zast: "imię i nazwisko Zleceniobiorcy",
      },
      {
        id: "zb_adres",
        etykieta: "Adres zamieszkania",
        typ: "tekst",
        grupa: "Zleceniobiorca",
        zast: "adres Zleceniobiorcy",
      },
      {
        id: "zb_pesel",
        etykieta: "PESEL",
        typ: "tekst",
        grupa: "Zleceniobiorca",
        walidacja: "pesel",
        zast: "PESEL Zleceniobiorcy",
      },
      {
        id: "opis",
        etykieta: "Zakres czynności",
        typ: "dlugi",
        grupa: "Zakres i czas",
        podpowiedz: "Konkretnie: co, w jakim wymiarze, dla kogo.",
        zast: "dokładny opis czynności",
      },
      {
        id: "od",
        etykieta: "Umowa od dnia",
        typ: "data",
        grupa: "Zakres i czas",
        zast: "data rozpoczęcia",
      },
      {
        id: "do",
        etykieta: "Umowa do dnia",
        typ: "data",
        grupa: "Zakres i czas",
        zast: "data zakończenia",
      },
      {
        id: "wypow",
        etykieta: "Okres wypowiedzenia (dni)",
        typ: "liczba",
        grupa: "Zakres i czas",
        domyslna: "14",
      },
      {
        id: "kwota",
        etykieta: "Wynagrodzenie brutto (zł)",
        typ: "kwota",
        grupa: "Wynagrodzenie",
        zast: "kwota",
      },
      {
        id: "rodzaj",
        etykieta: "Rozliczenie",
        typ: "wybor",
        grupa: "Wynagrodzenie",
        opcje: [
          "za całość zlecenia",
          "za każdą godzinę wykonywania zlecenia",
          "miesięcznie",
        ],
        domyslna: "za całość zlecenia",
      },
      {
        id: "konto",
        etykieta: "Numer rachunku bankowego Zleceniobiorcy",
        typ: "tekst",
        grupa: "Wynagrodzenie",
        zast: "numer rachunku",
      },
      {
        id: "termin",
        etykieta: "Termin płatności (dni)",
        typ: "liczba",
        grupa: "Wynagrodzenie",
        domyslna: "14",
      },
      {
        id: "pola",
        etykieta: "Pola eksploatacji",
        typ: "dlugi",
        grupa: "Prawa autorskie",
        jesli: "prawa",
        podpowiedz:
          "Np. utrwalanie i zwielokrotnianie, publikacja w internecie, rozpowszechnianie, modyfikacje.",
        zast: "pola eksploatacji",
      },
    ],
    klauzule: [
      {
        id: "swoboda",
        etykieta: "Zleceniobiorca sam wybiera miejsce i czas pracy",
        opis: "Zmniejsza ryzyko, że umowa zostanie uznana za etat.",
        domyslnie: true,
      },
      {
        id: "poufnosc",
        etykieta: "Poufność",
        opis: "Tajemnica informacji o firmie i klientach, także po zakończeniu umowy.",
        domyslnie: true,
      },
      {
        id: "prawa",
        etykieta: "Przeniesienie autorskich praw majątkowych",
        opis: "Gdy zleceniobiorca tworzy utwory: teksty, grafiki, kod.",
        domyslnie: false,
      },
      {
        id: "ubezp",
        etykieta: "Oświadczenie o tytułach do ubezpieczeń",
        opis: "Zleceniobiorca informuje o etacie, firmie lub innych tytułach.",
        domyslnie: true,
      },
      {
        id: "rodo",
        etykieta: "Potwierdzenie otrzymania klauzuli RODO",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "tytul", t: "UMOWA ZLECENIA" },
      { k: "srodek", t: "zawarta w dniu {{data}} (miejsce zawarcia: {{miejscowosc}}) pomiędzy:" },
      {
        k: "akapit",
        t: "**Zleceniodawcą:** {{zd_nazwa}}, adres: {{zd_adres}}, NIP/PESEL: {{zd_numer}} (dalej: „Zleceniodawca”),",
      },
      { k: "akapit", t: "a" },
      {
        k: "akapit",
        t: "**Zleceniobiorcą:** {{zb_nazwa}}, adres zamieszkania: {{zb_adres}}, PESEL: {{zb_pesel}} (dalej: „Zleceniobiorca”).",
      },
      {
        k: "par",
        id: "przedmiot",
        t: "Przedmiot umowy",
        ust: [
          "Zleceniodawca zleca, a Zleceniobiorca zobowiązuje się wykonać następujące czynności: {{opis}}.",
          "Zleceniobiorca wykonuje zlecenie z należytą starannością, zgodnie z posiadaną wiedzą i doświadczeniem zawodowym.",
          {
            t: "Zleceniobiorca wykonuje zlecenie w miejscu i czasie przez siebie wybranym, z zastrzeżeniem terminów wynikających z {{par:czas}}.",
            jesli: "swoboda",
          },
        ],
      },
      {
        k: "par",
        id: "czas",
        t: "Czas trwania",
        ust: [
          "Umowa obowiązuje od dnia {{od}} do dnia {{do}}.",
          "Każda ze stron może wypowiedzieć umowę z zachowaniem okresu wypowiedzenia wynoszącego {{wypow|dzień,dni,dni}}, składając oświadczenie na piśmie lub mailowo.",
        ],
      },
      {
        k: "par",
        id: "wynagrodzenie",
        t: "Wynagrodzenie",
        ust: [
          "Za wykonanie zlecenia Zleceniobiorca otrzyma wynagrodzenie w wysokości {{kwota}} brutto (słownie: {{kwota:slownie}}) {{rodzaj}}.",
          "Wynagrodzenie płatne jest przelewem na rachunek bankowy nr {{konto}} w terminie {{termin|dzień,dni,dni}} od dnia przedstawienia przez Zleceniobiorcę rozliczenia wykonanych czynności lub potwierdzenia ich wykonania.",
          "Zleceniodawca potrąca z wynagrodzenia należne składki oraz zaliczkę na podatek dochodowy w zakresie, w jakim obowiązek ten wynika z przepisów.",
        ],
      },
      {
        k: "par",
        id: "ubezp",
        t: "Ubezpieczenia",
        jesli: "ubezp",
        ust: [
          "Zleceniobiorca oświadcza, że poinformował Zleceniodawcę o posiadanych tytułach do ubezpieczeń społecznych i ubezpieczenia zdrowotnego oraz zobowiązuje się niezwłocznie zawiadomić o każdej zmianie w tym zakresie.",
        ],
      },
      {
        k: "par",
        id: "poufnosc",
        t: "Poufność",
        jesli: "poufnosc",
        ust: [
          "Zleceniobiorca zobowiązuje się zachować w tajemnicy informacje dotyczące Zleceniodawcy, jego klientów i kontrahentów, o których dowie się w związku z wykonywaniem umowy, w czasie jej trwania oraz po jej zakończeniu.",
        ],
      },
      {
        k: "par",
        id: "prawa",
        t: "Prawa autorskie",
        jesli: "prawa",
        ust: [
          "Z chwilą przyjęcia utworu Zleceniobiorca przenosi na Zleceniodawcę autorskie prawa majątkowe do utworów powstałych w wykonaniu umowy na następujących polach eksploatacji: {{pola}}.",
          "Przeniesienie obejmuje prawo do zezwalania na wykonywanie zależnych praw autorskich.",
        ],
      },
      {
        k: "par",
        id: "rodo",
        t: "Dane osobowe",
        jesli: "rodo",
        ust: [
          "Zleceniobiorca potwierdza otrzymanie informacji o przetwarzaniu jego danych osobowych w związku z zawarciem i wykonywaniem umowy.",
        ],
      },
      {
        k: "par",
        id: "koncowe",
        t: "Postanowienia końcowe",
        ust: [
          "Zmiany umowy wymagają formy pisemnej pod rygorem nieważności.",
          "W sprawach nieuregulowanych umową stosuje się przepisy Kodeksu cywilnego.",
          "Spory strony będą rozstrzygać polubownie, a w razie braku porozumienia spór rozstrzygnie sąd właściwy według przepisów ogólnych.",
          "Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.",
        ],
      },
      { k: "podpisy", et: ["Zleceniodawca", "Zleceniobiorca"] },
    ],
    kontrole: {
      kolejnosc: [
        [
          "od",
          "do",
          "Data końca umowy jest wcześniejsza niż data jej początku.",
        ],
      ],
    },
  },
  {
    id: "umowa-o-dzielo",
    nazwa: "Umowa o dzieło",
    krotko: "Zamówienie konkretnego rezultatu: tekst, projekt, program",
    kategoria: "Umowy",
    plik: "umowa-o-dzielo",
    przepisy:
      "Kodeks cywilny, przepisy o umowie o dzieło (art. 627 i następne).",
    uwagi: [
      "Dzieło to konkretny, sprawdzalny rezultat. Opisz go tak, żeby dało się ocenić, czy został osiągnięty.",
      "Ustawa o prawie autorskim wymaga wymienienia pól eksploatacji w umowie. Ogólne „wszystkie pola” bywa zbyt mało precyzyjne.",
      "Jeśli wykonawca ma pracować w stałych godzinach pod twoim kierownictwem, umowa o dzieło może nie być właściwą formą.",
    ],
    pola: [
      ...MIEJSCE_DATA,
      {
        id: "za_nazwa",
        etykieta: "Nazwa firmy lub imię i nazwisko",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "nazwa lub imię i nazwisko Zamawiającego",
      },
      {
        id: "za_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "adres Zamawiającego",
      },
      {
        id: "za_numer",
        etykieta: "NIP lub PESEL",
        typ: "tekst",
        grupa: "Zamawiający",
        walidacja: "nip_pesel",
        zast: "NIP/PESEL Zamawiającego",
      },
      {
        id: "wy_nazwa",
        etykieta: "Imię i nazwisko lub firma",
        typ: "tekst",
        grupa: "Wykonawca",
        zast: "imię i nazwisko Wykonawcy",
      },
      {
        id: "wy_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Wykonawca",
        zast: "adres Wykonawcy",
      },
      {
        id: "wy_numer",
        etykieta: "PESEL lub NIP",
        typ: "tekst",
        grupa: "Wykonawca",
        walidacja: "nip_pesel",
        zast: "PESEL/NIP Wykonawcy",
      },
      {
        id: "opis",
        etykieta: "Opis dzieła",
        typ: "dlugi",
        grupa: "Dzieło i termin",
        podpowiedz: "Rezultat, format, objętość, wymagania jakościowe.",
        zast: "precyzyjny opis rezultatu",
      },
      {
        id: "termin_dzielo",
        etykieta: "Przekazanie dzieła do dnia",
        typ: "data",
        grupa: "Dzieło i termin",
        zast: "termin przekazania",
      },
      {
        id: "sposob",
        etykieta: "Sposób przekazania",
        typ: "wybor",
        grupa: "Odbiór",
        opcje: [
          "drogą elektroniczną na adres e-mail wskazany przez Zamawiającego",
          "osobiście w siedzibie Zamawiającego",
          "przesyłką kurierską na adres Zamawiającego",
        ],
        domyslna:
          "drogą elektroniczną na adres e-mail wskazany przez Zamawiającego",
      },
      {
        id: "uwagi_dni",
        etykieta: "Czas na uwagi Zamawiającego (dni)",
        typ: "liczba",
        grupa: "Odbiór",
        domyslna: "7",
      },
      {
        id: "wady_dni",
        etykieta: "Czas na usunięcie wad (dni)",
        typ: "liczba",
        grupa: "Odbiór",
        domyslna: "7",
      },
      {
        id: "kwota",
        etykieta: "Wynagrodzenie brutto (zł)",
        typ: "kwota",
        grupa: "Wynagrodzenie",
        zast: "kwota",
      },
      {
        id: "konto",
        etykieta: "Numer rachunku Wykonawcy",
        typ: "tekst",
        grupa: "Wynagrodzenie",
        zast: "numer rachunku",
      },
      {
        id: "termin_pl",
        etykieta: "Termin płatności po odbiorze (dni)",
        typ: "liczba",
        grupa: "Wynagrodzenie",
        domyslna: "14",
      },
      {
        id: "zaliczka",
        etykieta: "Zaliczka (zł)",
        typ: "kwota",
        grupa: "Wynagrodzenie",
        jesli: "zaliczka",
        zast: "kwota zaliczki",
      },
      {
        id: "zal_dni",
        etykieta: "Zaliczka płatna w ciągu (dni od umowy)",
        typ: "liczba",
        grupa: "Wynagrodzenie",
        jesli: "zaliczka",
        domyslna: "7",
      },
      {
        id: "pola",
        etykieta: "Pola eksploatacji",
        typ: "dlugi",
        grupa: "Prawa autorskie",
        jesli: "prawa",
        podpowiedz:
          "Np. publikacja w internecie, utrwalanie i zwielokrotnianie, rozpowszechnianie, modyfikacje.",
        zast: "pola eksploatacji",
      },
      {
        id: "kara_p",
        etykieta: "Kara za każdy tydzień opóźnienia (% wynagrodzenia)",
        typ: "liczba",
        grupa: "Kara za opóźnienie",
        jesli: "kara",
        domyslna: "2",
      },
      {
        id: "kara_max",
        etykieta: "Kara nie więcej niż (% wynagrodzenia)",
        typ: "liczba",
        grupa: "Kara za opóźnienie",
        jesli: "kara",
        domyslna: "20",
      },
    ],
    klauzule: [
      {
        id: "zalacznik",
        etykieta: "Załącznik nr 1: brief z wymaganiami",
        opis: "Szczegóły dzieła w osobnym dokumencie.",
        domyslnie: false,
      },
      {
        id: "milczenie",
        etykieta: "Brak uwag w terminie oznacza odbiór",
        domyslnie: true,
      },
      { id: "zaliczka", etykieta: "Zaliczka", domyslnie: false },
      {
        id: "prawa",
        etykieta: "Przeniesienie autorskich praw majątkowych",
        domyslnie: true,
      },
      { id: "poufnosc", etykieta: "Poufność", domyslnie: true },
      {
        id: "kara",
        etykieta: "Kara umowna za opóźnienie",
        opis: "Kary umowne regulują art. 483 i następne Kodeksu cywilnego.",
        domyslnie: false,
      },
    ],
    szablon: [
      { k: "tytul", t: "UMOWA O DZIEŁO" },
      { k: "srodek", t: "zawarta w dniu {{data}} (miejsce zawarcia: {{miejscowosc}}) pomiędzy:" },
      {
        k: "akapit",
        t: "**Zamawiającym:** {{za_nazwa}}, adres: {{za_adres}}, NIP/PESEL: {{za_numer}} (dalej: „Zamawiający”),",
      },
      { k: "akapit", t: "a" },
      {
        k: "akapit",
        t: "**Wykonawcą:** {{wy_nazwa}}, adres: {{wy_adres}}, PESEL/NIP: {{wy_numer}} (dalej: „Wykonawca”).",
      },
      {
        k: "par",
        id: "przedmiot",
        t: "Przedmiot umowy",
        ust: [
          "Wykonawca zobowiązuje się wykonać dzieło polegające na: {{opis}}.",
          {
            t: "Szczegółowe wymagania dotyczące dzieła zawiera załącznik nr 1 do umowy, który stanowi jej integralną część.",
            jesli: "zalacznik",
          },
          "Wykonawca wykona dzieło samodzielnie, w sposób przez siebie wybrany, i odpowiada za jego rezultat.",
        ],
      },
      {
        k: "par",
        id: "termin",
        t: "Termin",
        ust: [
          "Wykonawca przekaże dzieło Zamawiającemu do dnia {{termin_dzielo}}.",
          "Za dzień wykonania dzieła uznaje się dzień jego przekazania Zamawiającemu zgodnie z {{par:odbior}}.",
        ],
      },
      {
        k: "par",
        id: "wynagrodzenie",
        t: "Wynagrodzenie",
        ust: [
          "Wynagrodzenie za wykonanie dzieła wynosi {{kwota}} brutto (słownie: {{kwota:slownie}}).",
          "Wynagrodzenie płatne jest po odbiorze dzieła, w terminie {{termin_pl|dzień,dni,dni}} od dnia potwierdzenia odbioru przez Zamawiającego, przelewem na rachunek bankowy nr {{konto}}.",
          {
            t: "Zamawiający wypłaci Wykonawcy zaliczkę w kwocie {{zaliczka}} (słownie: {{zaliczka:slownie}}) w terminie {{zal_dni|dzień,dni,dni}} od dnia zawarcia umowy. Zaliczka zostanie zaliczona na poczet wynagrodzenia.",
            jesli: "zaliczka",
          },
        ],
      },
      {
        k: "par",
        id: "odbior",
        t: "Odbiór dzieła",
        ust: [
          "Wykonawca przekaże dzieło {{sposob}}.",
          "Zamawiający w terminie {{uwagi_dni|dzień,dni,dni}} od otrzymania dzieła zgłosi uwagi albo potwierdzi jego odbiór.",
          {
            t: "Brak zgłoszenia uwag w wyznaczonym terminie uważa się za odbiór dzieła bez zastrzeżeń.",
            jesli: "milczenie",
          },
          "Jeżeli dzieło ma wady, Wykonawca usunie je w terminie {{wady_dni|dzień,dni,dni}} od zgłoszenia uwag.",
        ],
      },
      {
        k: "par",
        id: "prawa",
        t: "Prawa autorskie",
        jesli: "prawa",
        ust: [
          "Z chwilą zapłaty wynagrodzenia Wykonawca przenosi na Zamawiającego autorskie prawa majątkowe do dzieła, w tym do jego elementów, na następujących polach eksploatacji: {{pola}}.",
          "Przeniesienie obejmuje prawo do zezwalania na wykonywanie zależnych praw autorskich.",
          "Wykonawca oświadcza, że dzieło jest wolne od wad prawnych i nie narusza praw osób trzecich.",
        ],
      },
      {
        k: "par",
        id: "poufnosc",
        t: "Poufność",
        jesli: "poufnosc",
        ust: [
          "Wykonawca zachowa w tajemnicy informacje, które pozna w związku z wykonaniem umowy, także po jej zakończeniu.",
        ],
      },
      {
        k: "par",
        id: "kara",
        t: "Kara umowna",
        jesli: "kara",
        ust: [
          "Za opóźnienie w przekazaniu dzieła Zamawiający może naliczyć karę umowną w wysokości {{kara_p}}% wynagrodzenia za każdy rozpoczęty tydzień opóźnienia, nie więcej jednak niż {{kara_max}}% wynagrodzenia.",
        ],
      },
      {
        k: "par",
        id: "koncowe",
        t: "Postanowienia końcowe",
        ust: [
          "Zmiany umowy wymagają formy pisemnej pod rygorem nieważności.",
          "W sprawach nieuregulowanych umową stosuje się przepisy Kodeksu cywilnego.",
          "Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.",
        ],
      },
      { k: "podpisy", et: ["Zamawiający", "Wykonawca"] },
    ],
    kontrole: {},
  },
  {
    id: "umowa-b2b",
    nazwa: "Umowa B2B",
    krotko: "Współpraca z firmą lub freelancerem na fakturę",
    kategoria: "Umowy",
    plik: "umowa-b2b",
    przepisy:
      "Kodeks cywilny, przepisy ogólne o zobowiązaniach i o świadczeniu usług.",
    uwagi: [
      "O charakterze współpracy decyduje to, jak jest wykonywana, a nie nagłówek umowy. Samodzielność wykonawcy ma być prawdziwa.",
      "Wykonawca powinien prowadzić działalność gospodarczą i wystawiać faktury.",
      "Przy większych kwotach i długiej współpracy warto dopisać harmonogram, odbiór prac i warunki zakończenia.",
    ],
    pola: [
      ...MIEJSCE_DATA,
      {
        id: "za_nazwa",
        etykieta: "Nazwa firmy",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "firma Zamawiającego",
      },
      {
        id: "za_adres",
        etykieta: "Adres siedziby",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "adres Zamawiającego",
      },
      {
        id: "za_nip",
        etykieta: "NIP",
        typ: "tekst",
        grupa: "Zamawiający",
        walidacja: "nip",
        zast: "NIP Zamawiającego",
      },
      {
        id: "za_osoba",
        etykieta: "Osoba reprezentująca",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "osoba reprezentująca Zamawiającego",
      },
      {
        id: "wy_nazwa",
        etykieta: "Nazwa firmy",
        typ: "tekst",
        grupa: "Wykonawca",
        zast: "firma Wykonawcy",
      },
      {
        id: "wy_adres",
        etykieta: "Adres siedziby",
        typ: "tekst",
        grupa: "Wykonawca",
        zast: "adres Wykonawcy",
      },
      {
        id: "wy_nip",
        etykieta: "NIP",
        typ: "tekst",
        grupa: "Wykonawca",
        walidacja: "nip",
        zast: "NIP Wykonawcy",
      },
      {
        id: "wy_osoba",
        etykieta: "Osoba reprezentująca",
        typ: "tekst",
        grupa: "Wykonawca",
        zast: "osoba reprezentująca Wykonawcę",
      },
      {
        id: "zakres",
        etykieta: "Zakres usług",
        typ: "dlugi",
        grupa: "Zakres i czas",
        zast: "opis usług",
      },
      {
        id: "od",
        etykieta: "Umowa od dnia",
        typ: "data",
        grupa: "Zakres i czas",
        zast: "data rozpoczęcia",
      },
      {
        id: "do",
        etykieta: "Umowa do dnia",
        typ: "data",
        grupa: "Zakres i czas",
        jesli: "oznaczony",
        zast: "data zakończenia",
      },
      {
        id: "wypow",
        etykieta: "Okres wypowiedzenia (dni)",
        typ: "liczba",
        grupa: "Zakres i czas",
        domyslna: "30",
      },
      {
        id: "kwota",
        etykieta: "Wynagrodzenie netto (zł)",
        typ: "kwota",
        grupa: "Wynagrodzenie",
        zast: "kwota",
      },
      {
        id: "rodzaj",
        etykieta: "Rozliczenie",
        typ: "wybor",
        grupa: "Wynagrodzenie",
        opcje: [
          "miesięcznie",
          "za każdą godzinę świadczenia usług",
          "za każde zrealizowane zadanie",
        ],
        domyslna: "miesięcznie",
      },
      {
        id: "termin",
        etykieta: "Termin płatności faktury (dni)",
        typ: "liczba",
        grupa: "Wynagrodzenie",
        domyslna: "14",
      },
      {
        id: "poufnosc_lat",
        etykieta: "Poufność po zakończeniu umowy (lata)",
        typ: "liczba",
        grupa: "Poufność",
        jesli: "poufnosc",
        domyslna: "3",
      },
      {
        id: "pola",
        etykieta: "Pola eksploatacji",
        typ: "dlugi",
        grupa: "Prawa autorskie",
        jesli: "prawa",
        zast: "pola eksploatacji",
        podpowiedz:
          "Np. utrwalanie i zwielokrotnianie, publikacja w internecie, modyfikacje.",
      },
      {
        id: "limit",
        etykieta: "Limit odpowiedzialności (zł)",
        typ: "kwota",
        grupa: "Odpowiedzialność",
        jesli: "limit",
        zast: "kwota limitu",
      },
    ],
    klauzule: [
      {
        id: "zalacznik",
        etykieta: "Załącznik nr 1: zakres, terminy i standardy jakości",
        domyslnie: false,
      },
      {
        id: "podwykonawcy",
        etykieta: "Wykonawca może korzystać z podwykonawców",
        opis: "Wzmacnia samodzielność wykonawcy.",
        domyslnie: true,
      },
      {
        id: "oznaczony",
        etykieta: "Umowa na czas oznaczony",
        opis: "Wyłączona: umowa na czas nieoznaczony.",
        domyslnie: false,
      },
      { id: "poufnosc", etykieta: "Poufność", domyslnie: true },
      {
        id: "prawa",
        etykieta: "Przeniesienie autorskich praw majątkowych",
        domyslnie: true,
      },
      {
        id: "limit",
        etykieta: "Limit odpowiedzialności wykonawcy",
        domyslnie: false,
      },
      {
        id: "sad",
        etykieta: "Sąd właściwy dla siedziby Zamawiającego",
        opis: "Wyłączona: sąd właściwy według przepisów ogólnych.",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "tytul", t: "UMOWA O WSPÓŁPRACY" },
      { k: "srodek", t: "zawarta w dniu {{data}} (miejsce zawarcia: {{miejscowosc}}) pomiędzy:" },
      {
        k: "akapit",
        t: "**Zamawiającym:** {{za_nazwa}}, adres: {{za_adres}}, NIP: {{za_nip}}, reprezentacja: {{za_osoba}} (dalej: „Zamawiający”),",
      },
      { k: "akapit", t: "a" },
      {
        k: "akapit",
        t: "**Wykonawcą:** {{wy_nazwa}}, adres: {{wy_adres}}, NIP: {{wy_nip}}, reprezentacja: {{wy_osoba}} (dalej: „Wykonawca”).",
      },
      {
        k: "par",
        id: "przedmiot",
        t: "Przedmiot umowy",
        ust: [
          "Wykonawca będzie świadczył na rzecz Zamawiającego usługi w zakresie: {{zakres}}.",
          {
            t: "Szczegółowy zakres, terminy i standardy jakości określa załącznik nr 1 do umowy.",
            jesli: "zalacznik",
          },
          "Wykonawca świadczy usługi samodzielnie, we własnym imieniu i na własne ryzyko, według własnej organizacji pracy. Zamawiający nie wydaje Wykonawcy poleceń co do sposobu, czasu i miejsca wykonywania usług.",
          {
            t: "Wykonawca może powierzyć wykonanie usług podwykonawcom, odpowiadając za ich działania jak za własne.",
            jesli: "podwykonawcy",
          },
        ],
      },
      {
        k: "par",
        id: "czas",
        t: "Czas trwania",
        ust: [
          {
            t: "Umowa obowiązuje od dnia {{od}} do dnia {{do}}.",
            jesli: "oznaczony",
          },
          {
            t: "Umowa obowiązuje od dnia {{od}} i zostaje zawarta na czas nieoznaczony.",
            jesli: "!oznaczony",
          },
          "Każda ze stron może wypowiedzieć umowę z zachowaniem okresu wypowiedzenia wynoszącego {{wypow|dzień,dni,dni}}.",
        ],
      },
      {
        k: "par",
        id: "wynagrodzenie",
        t: "Wynagrodzenie i rozliczenia",
        ust: [
          "Wynagrodzenie Wykonawcy wynosi {{kwota}} netto (słownie: {{kwota:slownie}}) {{rodzaj}}, powiększone o podatek VAT, jeżeli Wykonawca jest podatnikiem VAT.",
          "Podstawą wypłaty wynagrodzenia jest faktura wystawiona po zakończeniu okresu rozliczeniowego, wraz z krótkim opisem wykonanych usług.",
          "Zamawiający zapłaci fakturę w terminie {{termin|dzień,dni,dni}} od dnia jej otrzymania, przelewem na rachunek bankowy wskazany na fakturze.",
        ],
      },
      {
        k: "par",
        id: "poufnosc",
        t: "Poufność",
        jesli: "poufnosc",
        ust: [
          "Wykonawca zachowa w tajemnicy informacje poufne Zamawiającego i jego klientów, o których dowie się w związku z umową, w czasie jej trwania oraz przez {{poufnosc_lat|rok,lata,lat}} po jej zakończeniu.",
        ],
      },
      {
        k: "par",
        id: "prawa",
        t: "Prawa autorskie",
        jesli: "prawa",
        ust: [
          "Z chwilą zapłaty wynagrodzenia Wykonawca przenosi na Zamawiającego autorskie prawa majątkowe do utworów powstałych w wykonaniu umowy na następujących polach eksploatacji: {{pola}}.",
          "Wykonawca oświadcza, że utwory nie naruszają praw osób trzecich.",
        ],
      },
      {
        k: "par",
        id: "odpowiedzialnosc",
        t: "Odpowiedzialność",
        ust: [
          "Wykonawca odpowiada za szkody wyrządzone Zamawiającemu na zasadach ogólnych.",
          {
            t: "Łączna odpowiedzialność Wykonawcy z tytułu umowy jest ograniczona do kwoty {{limit}} (słownie: {{limit:slownie}}), z wyłączeniem szkód wyrządzonych umyślnie.",
            jesli: "limit",
          },
        ],
      },
      {
        k: "par",
        id: "koncowe",
        t: "Postanowienia końcowe",
        ust: [
          "Zmiany umowy wymagają formy pisemnej pod rygorem nieważności.",
          "W sprawach nieuregulowanych umową stosuje się przepisy Kodeksu cywilnego.",
          {
            t: "Sądem właściwym do rozstrzygania sporów jest sąd właściwy dla siedziby Zamawiającego.",
            jesli: "sad",
          },
          "Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.",
        ],
      },
      { k: "podpisy", et: ["Zamawiający", "Wykonawca"] },
    ],
    kontrole: {
      kolejnosc: [
        [
          "od",
          "do",
          "Data końca umowy jest wcześniejsza niż data jej początku.",
        ],
      ],
    },
  },
  {
    id: "nda",
    nazwa: "Umowa o zachowaniu poufności (NDA)",
    krotko: "Zanim pokażesz komuś cennik, kod albo plany",
    kategoria: "Umowy",
    plik: "umowa-o-zachowaniu-poufnosci",
    przepisy:
      "Kodeks cywilny; tajemnicę przedsiębiorstwa chroni też ustawa o zwalczaniu nieuczciwej konkurencji.",
    uwagi: [
      "Wzór jest jednostronny: jedna strona ujawnia informacje, druga zobowiązuje się je chronić. Gdy obie strony wymieniają się danymi, potrzebna jest wersja wzajemna.",
      "Im dokładniej wymienisz rodzaje informacji, tym łatwiej udowodnić naruszenie.",
      "Karę umową zastrzega się w umowie. Wysokość dobierz do realnej szkody, nie do „strachu”.",
    ],
    pola: [
      ...MIEJSCE_DATA,
      {
        id: "uj_nazwa",
        etykieta: "Nazwa",
        typ: "tekst",
        grupa: "Ujawniający",
        zast: "nazwa Ujawniającego",
      },
      {
        id: "uj_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Ujawniający",
        zast: "adres Ujawniającego",
      },
      {
        id: "uj_nip",
        etykieta: "NIP",
        typ: "tekst",
        grupa: "Ujawniający",
        walidacja: "nip",
        zast: "NIP Ujawniającego",
      },
      {
        id: "od_nazwa",
        etykieta: "Nazwa lub imię i nazwisko",
        typ: "tekst",
        grupa: "Odbiorca",
        zast: "nazwa lub imię i nazwisko Odbiorcy",
      },
      {
        id: "od_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Odbiorca",
        zast: "adres Odbiorcy",
      },
      {
        id: "od_numer",
        etykieta: "NIP lub PESEL",
        typ: "tekst",
        grupa: "Odbiorca",
        walidacja: "nip_pesel",
        zast: "NIP/PESEL Odbiorcy",
      },
      {
        id: "cel",
        etykieta: "Cel rozmów",
        typ: "dlugi",
        grupa: "Zakres poufności",
        podpowiedz: "Np. współpraca przy budowie aplikacji.",
        zast: "opis celu",
      },
      {
        id: "wykaz",
        etykieta: "Rodzaje informacji poufnych",
        typ: "dlugi",
        grupa: "Zakres poufności",
        podpowiedz:
          "Np. kod źródłowy, cenniki, listy klientów, plany produktowe.",
        zast: "rodzaje informacji",
      },
      {
        id: "dni_zwrot",
        etykieta: "Zwrot lub usunięcie informacji w ciągu (dni)",
        typ: "liczba",
        grupa: "Zakres poufności",
        domyslna: "7",
      },
      {
        id: "lata",
        etykieta: "Czas obowiązywania poufności (lata)",
        typ: "liczba",
        grupa: "Zakres poufności",
        domyslna: "3",
      },
      {
        id: "kara_kwota",
        etykieta: "Kara umowna za każde naruszenie (zł)",
        typ: "kwota",
        grupa: "Kara umowna",
        jesli: "kara",
        zast: "kwota kary",
      },
    ],
    klauzule: [
      { id: "kara", etykieta: "Kara umowna", domyslnie: true },
      {
        id: "sad",
        etykieta: "Sąd właściwy dla siedziby Ujawniającego",
        opis: "Wyłączona: sąd właściwy według przepisów ogólnych.",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "tytul", t: "UMOWA O ZACHOWANIU POUFNOŚCI" },
      { k: "srodek", t: "zawarta w dniu {{data}} (miejsce zawarcia: {{miejscowosc}}) pomiędzy:" },
      {
        k: "akapit",
        t: "**Ujawniającym:** {{uj_nazwa}}, adres: {{uj_adres}}, NIP: {{uj_nip}} (dalej: „Ujawniający”),",
      },
      { k: "akapit", t: "a" },
      {
        k: "akapit",
        t: "**Odbiorcą:** {{od_nazwa}}, adres: {{od_adres}}, NIP/PESEL: {{od_numer}} (dalej: „Odbiorca”).",
      },
      {
        k: "par",
        id: "cel",
        t: "Cel",
        ust: [
          "Strony prowadzą rozmowy dotyczące: {{cel}}. W związku z tym Ujawniający będzie przekazywał Odbiorcy informacje poufne.",
        ],
      },
      {
        k: "par",
        id: "informacje",
        t: "Informacje poufne",
        ust: [
          "Informacjami poufnymi są wszelkie informacje handlowe, techniczne, finansowe, organizacyjne i inne, przekazane Odbiorcy w jakiejkolwiek formie (ustnie, pisemnie, elektronicznie), w szczególności: {{wykaz}}.",
          "Informacjami poufnymi są także informacje oznaczone jako poufne oraz takie, które ze względu na swój charakter powinny być uznane za poufne.",
          {
            t: "Informacjami poufnymi nie są informacje, które:",
            pod: [
              "są publicznie dostępne bez naruszenia umowy,",
              "były znane Odbiorcy przed ich ujawnieniem,",
              "zostały uzyskane przez Odbiorcę niezależnie od Ujawniającego,",
              "muszą zostać ujawnione na podstawie przepisów lub decyzji organu, przy czym Odbiorca niezwłocznie poinformuje o tym Ujawniającego, jeśli prawo na to pozwala.",
            ],
          },
        ],
      },
      {
        k: "par",
        id: "obowiazki",
        t: "Obowiązki Odbiorcy",
        ust: [
          "Odbiorca wykorzysta informacje poufne wyłącznie w celu określonym w {{par:cel}}.",
          "Odbiorca nie ujawni informacji poufnych osobom trzecim, z wyjątkiem pracowników i doradców, którzy muszą je znać do realizacji celu i są związani obowiązkiem poufności nie słabszym niż w niniejszej umowie.",
          "Odbiorca zabezpieczy informacje poufne przed dostępem osób nieupoważnionych z należytą starannością.",
          "Na żądanie Ujawniającego Odbiorca zwróci lub trwale usunie informacje poufne i potwierdzi to pisemnie w terminie {{dni_zwrot|dzień,dni,dni}}.",
        ],
      },
      {
        k: "par",
        id: "czas",
        t: "Czas obowiązywania",
        ust: [
          "Obowiązek zachowania poufności obowiązuje przez {{lata|rok,lata,lat}} od dnia zawarcia umowy, a w odniesieniu do tajemnic przedsiębiorstwa do czasu, gdy przestaną nimi być bez winy Odbiorcy.",
        ],
      },
      {
        k: "par",
        id: "kara",
        t: "Kara umowna",
        jesli: "kara",
        ust: [
          "Za każde naruszenie obowiązku poufności Odbiorca zapłaci Ujawniającemu karę umowną w wysokości {{kara_kwota}} (słownie: {{kara_kwota:slownie}}).",
          "Ujawniający może dochodzić odszkodowania przenoszącego wysokość kary umownej.",
        ],
      },
      {
        k: "par",
        id: "koncowe",
        t: "Postanowienia końcowe",
        ust: [
          "Umowa nie przenosi na Odbiorcę żadnych praw do informacji poufnych.",
          "Zmiany umowy wymagają formy pisemnej pod rygorem nieważności.",
          "W sprawach nieuregulowanych umową stosuje się przepisy Kodeksu cywilnego.",
          {
            t: "Sądem właściwym do rozstrzygania sporów jest sąd właściwy dla siedziby Ujawniającego.",
            jesli: "sad",
          },
          "Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.",
        ],
      },
      { k: "podpisy", et: ["Ujawniający", "Odbiorca"] },
    ],
    kontrole: {},
  },
  {
    id: "pelnomocnictwo",
    nazwa: "Pełnomocnictwo",
    krotko: "Ktoś załatwia w twoim imieniu sprawy firmy",
    kategoria: "Pisma",
    plik: "pelnomocnictwo",
    przepisy:
      "Kodeks cywilny, przepisy o przedstawicielstwie (art. 95 i następne).",
    uwagi: [
      "Jeśli czynność wymaga szczególnej formy, na przykład aktu notarialnego, pełnomocnictwo musi być udzielone w tej samej formie (art. 99 § 1 Kodeksu cywilnego).",
      "Urzędy i banki mogą wymagać własnego druku, opłaty skarbowej albo podpisu w ich obecności. Sprawdź to przed wizytą.",
      "Zakres opisz konkretnie. Im szerszy zapis, tym większe ryzyko po stronie mocodawcy.",
    ],
    pola: [
      {
        id: "miejscowosc",
        etykieta: "Miejscowość",
        typ: "tekst",
        grupa: "Pismo",
        zast: "miejscowość",
      },
      {
        id: "data",
        etykieta: "Data",
        typ: "data",
        grupa: "Pismo",
        domyslna: "dzis",
      },
      {
        id: "moc_nazwa",
        etykieta: "Imię i nazwisko lub nazwa firmy",
        typ: "tekst",
        grupa: "Mocodawca",
        zast: "imię i nazwisko lub nazwa Mocodawcy",
      },
      {
        id: "moc_numer",
        etykieta: "PESEL lub NIP",
        typ: "tekst",
        grupa: "Mocodawca",
        walidacja: "nip_pesel",
        zast: "PESEL/NIP Mocodawcy",
      },
      {
        id: "moc_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Mocodawca",
        zast: "adres Mocodawcy",
      },
      {
        id: "reprez",
        etykieta: "Osoba reprezentująca i jej funkcja",
        typ: "tekst",
        grupa: "Mocodawca",
        jesli: "reprezentowany",
        zast: "osoba, funkcja",
      },
      {
        id: "pel_nazwa",
        etykieta: "Imię i nazwisko",
        typ: "tekst",
        grupa: "Pełnomocnik",
        zast: "imię i nazwisko Pełnomocnika",
      },
      {
        id: "pel_pesel",
        etykieta: "PESEL",
        typ: "tekst",
        grupa: "Pełnomocnik",
        walidacja: "pesel",
        zast: "PESEL Pełnomocnika",
      },
      {
        id: "pel_adres",
        etykieta: "Adres zamieszkania",
        typ: "tekst",
        grupa: "Pełnomocnik",
        zast: "adres Pełnomocnika",
      },
      {
        id: "pel_dowod",
        etykieta: "Seria i numer dowodu osobistego",
        typ: "tekst",
        grupa: "Pełnomocnik",
        jesli: "dowod",
        zast: "seria i numer dowodu",
      },
      {
        id: "zakres",
        etykieta: "Zakres pełnomocnictwa",
        typ: "lista",
        grupa: "Zakres",
        podpowiedz:
          "Jeden punkt w wierszu, np. składanie i odbiór pism w urzędzie skarbowym w sprawach firmy.",
        zast: "zakres pełnomocnictwa",
      },
      {
        id: "wylaczenia",
        etykieta: "Czego pełnomocnictwo nie obejmuje",
        typ: "dlugi",
        grupa: "Zakres",
        jesli: "wylaczenia",
        podpowiedz:
          "Np. zaciągania zobowiązań powyżej określonej kwoty, zbywania majątku.",
        zast: "wyłączenia",
      },
      {
        id: "waznosc",
        etykieta: "Ważne do dnia",
        typ: "data",
        grupa: "Ważność",
        jesli: "termin",
        zast: "data",
      },
    ],
    klauzule: [
      {
        id: "reprezentowany",
        etykieta: "Mocodawcę reprezentuje inna osoba",
        opis: "Dla firmy: zarząd, prokurent, właściciel.",
        domyslnie: false,
      },
      {
        id: "dowod",
        etykieta: "Dodaj numer dowodu pełnomocnika",
        domyslnie: true,
      },
      { id: "wylaczenia", etykieta: "Wyłączenia z zakresu", domyslnie: true },
      {
        id: "substytucja",
        etykieta: "Pełnomocnik może udzielać dalszych pełnomocnictw",
        domyslnie: false,
      },
      {
        id: "termin",
        etykieta: "Pełnomocnictwo na czas oznaczony",
        opis: "Wyłączona: do odwołania.",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "prawo", t: "{{miejscowosc}}, dnia {{data}}" },
      { k: "tytul", t: "PEŁNOMOCNICTWO" },
      {
        k: "akapit",
        t: "Ja, niżej podpisany(a), {{moc_nazwa}}, PESEL/NIP: {{moc_numer}}, adres: {{moc_adres}}[[reprezentowany|, reprezentowany(a) przez {{reprez}}]] (dalej: „Mocodawca”),",
      },
      { k: "srodek", t: "udzielam pełnomocnictwa" },
      {
        k: "akapit",
        t: "{{pel_nazwa}}, PESEL: {{pel_pesel}}, zamieszkałemu(ej): {{pel_adres}}[[dowod|, legitymującemu(ej) się dowodem osobistym serii i numerze {{pel_dowod}}]] (dalej: „Pełnomocnik”),",
      },
      { k: "akapit", t: "do reprezentowania mnie w następującym zakresie:" },
      { k: "numerowana", pole: "zakres" },
      {
        k: "akapit",
        t: "Pełnomocnictwo nie obejmuje: {{wylaczenia}}.",
        jesli: "wylaczenia",
      },
      {
        k: "akapit",
        t: "Pełnomocnik nie jest upoważniony do udzielania dalszych pełnomocnictw.",
        jesli: "!substytucja",
      },
      {
        k: "akapit",
        t: "Pełnomocnik może udzielać dalszych pełnomocnictw w zakresie niniejszego pełnomocnictwa.",
        jesli: "substytucja",
      },
      {
        k: "akapit",
        t: "Pełnomocnictwo jest ważne do dnia {{waznosc}} albo do czasu jego wcześniejszego odwołania.",
        jesli: "termin",
      },
      {
        k: "akapit",
        t: "Pełnomocnictwo jest udzielone bezterminowo i obowiązuje do czasu jego odwołania.",
        jesli: "!termin",
      },
      { k: "podpisy", et: ["podpis Mocodawcy"] },
      { k: "akapit", t: "Potwierdzam przyjęcie pełnomocnictwa:" },
      { k: "podpisy", et: ["podpis Pełnomocnika"] },
    ],
    kontrole: {},
  },
  {
    id: "polecenie-wyjazdu",
    nazwa: "Polecenie wyjazdu służbowego",
    krotko: "Delegacja pracownika z rozliczeniem kosztów",
    kategoria: "Pisma",
    plik: "polecenie-wyjazdu-sluzbowego",
    przepisy: "Kodeks pracy, art. 77⁵ (należności z tytułu podróży służbowej).",
    uwagi: [
      "Stawki diet i limity wynikają z przepisów wykonawczych i zmieniają się. Sprawdź aktualne w obowiązującym rozporządzeniu albo u księgowej.",
      "Kwoty w rozliczeniu sumują się automatycznie. Diety wpisujesz według aktualnych stawek.",
      "Do rozliczenia dołącz bilety, rachunki i faktury, a numery wpisz w tabeli.",
    ],
    pola: [
      {
        id: "numer",
        etykieta: "Numer polecenia",
        typ: "tekst",
        grupa: "Polecenie",
        zast: "numer",
      },
      {
        id: "miejscowosc",
        etykieta: "Miejscowość",
        typ: "tekst",
        grupa: "Polecenie",
        zast: "miejscowość",
      },
      {
        id: "data",
        etykieta: "Data wystawienia",
        typ: "data",
        grupa: "Polecenie",
        domyslna: "dzis",
      },
      {
        id: "pracownik",
        etykieta: "Imię i nazwisko pracownika",
        typ: "tekst",
        grupa: "Pracownik",
        zast: "imię i nazwisko",
      },
      {
        id: "stanowisko",
        etykieta: "Stanowisko",
        typ: "tekst",
        grupa: "Pracownik",
        zast: "stanowisko",
      },
      {
        id: "cel",
        etykieta: "Cel wyjazdu",
        typ: "tekst",
        grupa: "Wyjazd",
        zast: "cel wyjazdu",
      },
      {
        id: "miejsce",
        etykieta: "Miejsce docelowe",
        typ: "tekst",
        grupa: "Wyjazd",
        zast: "miejscowość, kraj",
      },
      {
        id: "od",
        etykieta: "Wyjazd",
        typ: "datagodz",
        grupa: "Wyjazd",
        zast: "data i godzina wyjazdu",
      },
      {
        id: "do",
        etykieta: "Powrót",
        typ: "datagodz",
        grupa: "Wyjazd",
        zast: "data i godzina powrotu",
      },
      {
        id: "transport",
        etykieta: "Środek transportu",
        typ: "wybor",
        grupa: "Wyjazd",
        opcje: [
          "samochód służbowy",
          "pociąg",
          "samolot",
          "autobus",
          "samochód prywatny za zgodą pracodawcy",
        ],
        domyslna: "pociąg",
      },
      {
        id: "noclegi",
        etykieta: "Noclegi i wyżywienie",
        typ: "wybor",
        grupa: "Wyjazd",
        opcje: [
          "zapewnione przez firmę",
          "rozliczane według rachunków",
          "według diet i ryczałtów",
        ],
        domyslna: "rozliczane według rachunków",
      },
      {
        id: "zaliczka",
        etykieta: "Zaliczka (zł)",
        typ: "kwota",
        grupa: "Wyjazd",
        jesli: "zaliczka",
        zast: "kwota zaliczki",
      },
      {
        id: "koszty",
        etykieta: "Koszty podróży",
        typ: "tabela",
        grupa: "Rozliczenie",
        jesli: "rozliczenie",
        suma: "kwota",
        kolumny: [
          { id: "rodzaj", etykieta: "Rodzaj kosztu" },
          { id: "dokument", etykieta: "Dokument (nr)" },
          { id: "kwota", etykieta: "Kwota (zł)", typ: "kwota" },
        ],
        wiersze: [
          ["Bilet lub paliwo", "", ""],
          ["Nocleg", "", ""],
          ["Dieta", "wg stawek", ""],
        ],
      },
      {
        id: "przebieg",
        etykieta: "Faktyczny przebieg podróży",
        typ: "dlugi",
        grupa: "Rozliczenie",
        jesli: "rozliczenie",
        opcjonalne: true,
        podpowiedz: "Data i godzina wyjazdu, powrotu, krótki opis.",
        zast: "przebieg podróży",
      },
    ],
    klauzule: [
      {
        id: "zaliczka",
        etykieta: "Pracownik dostaje zaliczkę",
        domyslnie: false,
      },
      {
        id: "rozliczenie",
        etykieta: "Dodaj rozliczenie kosztów podróży",
        opis: "Druga część dokumentu do wypełnienia po powrocie.",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "tytul", t: "POLECENIE WYJAZDU SŁUŻBOWEGO nr {{numer}}" },
      { k: "prawo", t: "{{miejscowosc}}, dnia {{data}}" },
      {
        k: "akapit",
        t: "**Pracownik:** {{pracownik}}, stanowisko: {{stanowisko}}",
      },
      { k: "akapit", t: "**Cel wyjazdu:** {{cel}}" },
      { k: "akapit", t: "**Miejsce docelowe:** {{miejsce}}" },
      { k: "akapit", t: "**Termin:** od {{od}} do {{do}}" },
      { k: "akapit", t: "**Środek transportu:** {{transport}}" },
      {
        k: "akapit",
        t: "**Zaliczka:** [[zaliczka|{{zaliczka}}]][[!zaliczka|nie dotyczy]]",
      },
      { k: "akapit", t: "**Noclegi i wyżywienie:** {{noclegi}}" },
      { k: "podpisy", et: ["podpis pracodawcy"] },
      { k: "podtytul", t: "Rozliczenie kosztów podróży", jesli: "rozliczenie" },
      { k: "tabela", pole: "koszty", jesli: "rozliczenie" },
      {
        k: "akapit",
        t: "Zaliczka wypłacona: [[zaliczka|{{zaliczka}}]][[!zaliczka|0,00 zł]]. {{saldo:koszty:zaliczka}}",
        jesli: "rozliczenie",
      },
      {
        k: "akapit",
        t: "Faktyczny przebieg podróży: {{przebieg}}",
        jesli: "rozliczenie",
      },
      {
        k: "podpisy",
        et: ["podpis pracownika", "zatwierdzenie pracodawcy"],
        jesli: "rozliczenie",
      },
    ],
    kontrole: {
      kolejnosc: [["od", "do", "Powrót jest wcześniejszy niż wyjazd."]],
    },
  },
  {
    id: "protokol-zdawczo-odbiorczy",
    nazwa: "Protokół zdawczo-odbiorczy",
    krotko: "Potwierdzenie przekazania sprzętu, dokumentów lub prac",
    kategoria: "Pisma",
    plik: "protokol-zdawczo-odbiorczy",
    uwagi: [
      "Opisz każdy przedmiot tak, żeby dało się go zidentyfikować: nazwa, model, numer seryjny, stan.",
      "Uwagi i usterki wpisz od razu. Brak wpisu oznacza później, że przedmiot był w porządku.",
      "Protokół podpisują obie strony. Każda zachowuje własny egzemplarz.",
    ],
    pola: [
      {
        id: "numer",
        etykieta: "Numer protokołu",
        typ: "tekst",
        grupa: "Protokół",
        zast: "numer",
      },
      {
        id: "miejscowosc",
        etykieta: "Miejscowość",
        typ: "tekst",
        grupa: "Protokół",
        zast: "miejscowość",
      },
      {
        id: "data",
        etykieta: "Data",
        typ: "data",
        grupa: "Protokół",
        domyslna: "dzis",
      },
      {
        id: "pz_nazwa",
        etykieta: "Nazwa lub imię i nazwisko",
        typ: "tekst",
        grupa: "Przekazujący",
        zast: "nazwa Przekazującego",
      },
      {
        id: "pz_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Przekazujący",
        zast: "adres Przekazującego",
      },
      {
        id: "pz_osoba",
        etykieta: "Osoba reprezentująca",
        typ: "tekst",
        grupa: "Przekazujący",
        opcjonalne: true,
        zast: "osoba reprezentująca",
      },
      {
        id: "ob_nazwa",
        etykieta: "Nazwa lub imię i nazwisko",
        typ: "tekst",
        grupa: "Odbierający",
        zast: "nazwa Odbierającego",
      },
      {
        id: "ob_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Odbierający",
        zast: "adres Odbierającego",
      },
      {
        id: "ob_osoba",
        etykieta: "Osoba reprezentująca",
        typ: "tekst",
        grupa: "Odbierający",
        opcjonalne: true,
        zast: "osoba reprezentująca",
      },
      {
        id: "podstawa",
        etykieta: "Podstawa przekazania",
        typ: "dlugi",
        grupa: "Przekazanie",
        podpowiedz:
          "Np. umowa o pracę, umowa o dzieło nr 3/2026, wydanie sprzętu służbowego.",
        zast: "podstawa przekazania",
      },
      {
        id: "przedmiot",
        etykieta: "Przedmiot przekazania",
        typ: "tabela",
        grupa: "Przekazanie",
        kolumny: [
          { id: "opis", etykieta: "Opis (nazwa, model, nr seryjny)" },
          { id: "ilosc", etykieta: "Ilość" },
          { id: "stan", etykieta: "Stan" },
        ],
        wiersze: [
          ["", "1", ""],
          ["", "", ""],
          ["", "", ""],
        ],
      },
      {
        id: "uwagi",
        etykieta: "Uwagi i usterki",
        typ: "dlugi",
        grupa: "Uwagi",
        opcjonalne: true,
        pusto: "brak",
        podpowiedz: "Zostaw puste, jeśli brak uwag.",
      },
      {
        id: "usterki_do",
        etykieta: "Termin usunięcia usterek",
        typ: "data",
        grupa: "Uwagi",
        jesli: "usterki",
        zast: "data",
      },
    ],
    klauzule: [
      {
        id: "usterki",
        etykieta: "Wyznacz termin usunięcia usterek",
        domyslnie: false,
      },
    ],
    szablon: [
      { k: "tytul", t: "PROTOKÓŁ ZDAWCZO-ODBIORCZY nr {{numer}}" },
      { k: "srodek", t: "sporządzony w dniu {{data}} (miejsce: {{miejscowosc}})" },
      {
        k: "akapit",
        t: "**Przekazujący:** {{pz_nazwa}}, {{pz_adres}}[[@pz_osoba|, reprezentowany przez {{pz_osoba}}]].",
      },
      {
        k: "akapit",
        t: "**Odbierający:** {{ob_nazwa}}, {{ob_adres}}[[@ob_osoba|, reprezentowany przez {{ob_osoba}}]].",
      },
      { k: "akapit", t: "**Podstawa przekazania:** {{podstawa}}" },
      { k: "podtytul", t: "Przedmiot przekazania" },
      { k: "tabela", pole: "przedmiot" },
      { k: "podtytul", t: "Stwierdzone uwagi i usterki" },
      { k: "akapit", t: "{{uwagi}}" },
      {
        k: "akapit",
        t: "Termin usunięcia usterek: {{usterki_do}}.",
        jesli: "usterki",
      },
      { k: "podtytul", t: "Oświadczenia" },
      {
        k: "lista",
        items: [
          "Odbierający potwierdza, że przedmiot został mu przekazany w opisanym stanie.",
          "Strony potwierdzają, że nie mają wobec siebie innych uwag w zakresie objętym protokołem, z wyjątkiem wskazanych powyżej.",
          "Protokół sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.",
        ],
      },
      { k: "podpisy", et: ["Przekazujący", "Odbierający"] },
    ],
    kontrole: {},
  },
  {
    id: "wypowiedzenie-pracownika",
    nazwa: "Wypowiedzenie umowy o pracę przez pracownika",
    krotko: "Pismo pracownika do pracodawcy",
    kategoria: "Pisma",
    plik: "wypowiedzenie-umowy-o-prace",
    przepisy:
      "Kodeks pracy: art. 30 § 3 (forma pisemna), art. 33 i 34 (umowa na czas określony i okres próbny), art. 36 (okresy wypowiedzenia).",
    uwagi: [
      "Oświadczenie o wypowiedzeniu umowy o pracę składa się na piśmie (art. 30 § 3 Kodeksu pracy).",
      "Okres wypowiedzenia umowy na czas nieokreślony zależy od stażu u danego pracodawcy: 2 tygodnie, 1 miesiąc albo 3 miesiące (art. 36). Umowa na okres próbny i na czas określony ma odrębne zasady (art. 33 i 34).",
      "Datę końca okresu wypowiedzenia sprawdź w umowie albo u kadrowej. Wzór jej nie wylicza.",
    ],
    pola: [
      {
        id: "miejscowosc",
        etykieta: "Miejscowość",
        typ: "tekst",
        grupa: "Pismo",
        zast: "miejscowość",
      },
      {
        id: "data",
        etykieta: "Data pisma",
        typ: "data",
        grupa: "Pismo",
        domyslna: "dzis",
      },
      {
        id: "pr_nazwa",
        etykieta: "Imię i nazwisko",
        typ: "tekst",
        grupa: "Pracownik",
        zast: "imię i nazwisko pracownika",
      },
      {
        id: "pr_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Pracownik",
        zast: "adres pracownika",
      },
      {
        id: "pd_nazwa",
        etykieta: "Nazwa pracodawcy",
        typ: "tekst",
        grupa: "Pracodawca",
        zast: "nazwa pracodawcy",
      },
      {
        id: "pd_adres",
        etykieta: "Adres pracodawcy",
        typ: "tekst",
        grupa: "Pracodawca",
        zast: "adres pracodawcy",
      },
      {
        id: "data_umowy",
        etykieta: "Umowa zawarta w dniu",
        typ: "data",
        grupa: "Umowa",
        zast: "data zawarcia umowy",
      },
      {
        id: "stanowisko",
        etykieta: "Stanowisko",
        typ: "tekst",
        grupa: "Umowa",
        zast: "stanowisko",
      },
      {
        id: "koniec",
        etykieta: "Okres wypowiedzenia upływa w dniu",
        typ: "data",
        grupa: "Umowa",
        zast: "data",
      },
      {
        id: "urlop_dni",
        etykieta: "Dni urlopu",
        typ: "liczba",
        grupa: "Urlop w okresie wypowiedzenia",
        jesli: "urlop",
      },
      {
        id: "urlop_od",
        etykieta: "Urlop od",
        typ: "data",
        grupa: "Urlop w okresie wypowiedzenia",
        jesli: "urlop",
        zast: "data",
      },
      {
        id: "urlop_do",
        etykieta: "Urlop do",
        typ: "data",
        grupa: "Urlop w okresie wypowiedzenia",
        jesli: "urlop",
        zast: "data",
      },
    ],
    klauzule: [
      {
        id: "urlop",
        etykieta: "Wniosek o urlop w okresie wypowiedzenia",
        domyslnie: false,
      },
      {
        id: "swiadectwo",
        etykieta: "Prośba o wydanie świadectwa pracy",
        domyslnie: true,
      },
      {
        id: "przekazanie",
        etykieta: "Deklaracja pomocy w przekazaniu obowiązków",
        domyslnie: false,
      },
    ],
    szablon: [
      { k: "prawo", t: "{{miejscowosc}}, dnia {{data}}" },
      { k: "akapit", t: "{{pr_nazwa}}\n{{pr_adres}}" },
      { k: "prawo", t: "{{pd_nazwa}}\n{{pd_adres}}" },
      { k: "tytul", t: "WYPOWIEDZENIE UMOWY O PRACĘ" },
      {
        k: "akapit",
        t: "Niniejszym wypowiadam umowę o pracę zawartą w dniu {{data_umowy}} na stanowisku {{stanowisko}} z zachowaniem obowiązującego mnie okresu wypowiedzenia.",
      },
      {
        k: "akapit",
        t: "Zgodnie z umową i przepisami okres wypowiedzenia upływa w dniu {{koniec}}.",
      },
      {
        k: "akapit",
        t: "Proszę o udzielenie mi niewykorzystanego urlopu wypoczynkowego w okresie wypowiedzenia w wymiarze {{urlop_dni|dzień,dni,dni}}, w terminie od {{urlop_od}} do {{urlop_do}}.",
        jesli: "urlop",
      },
      {
        k: "akapit",
        t: "Proszę o wydanie świadectwa pracy w terminie wynikającym z przepisów.",
        jesli: "swiadectwo",
      },
      {
        k: "akapit",
        t: "Deklaruję pomoc w przekazaniu obowiązków następcy oraz uporządkowaniu dokumentacji w okresie wypowiedzenia.",
        jesli: "przekazanie",
      },
      { k: "podpisy", et: ["podpis pracownika"] },
      { k: "akapit", t: "Potwierdzam odbiór w dniu ______________:" },
      { k: "podpisy", et: ["podpis pracodawcy lub osoby upoważnionej"] },
    ],
    kontrole: {
      kolejnosc: [
        [
          "urlop_od",
          "urlop_do",
          "Koniec urlopu jest wcześniejszy niż jego początek.",
        ],
      ],
    },
  },
  {
    id: "zapytanie-ofertowe",
    nazwa: "Zapytanie ofertowe",
    krotko: "Prośba o wycenę do kilku dostawców",
    kategoria: "Pisma",
    plik: "zapytanie-ofertowe",
    przepisy:
      "Zapytanie ofertowe co do zasady nie jest ofertą, lecz zaproszeniem do zawarcia umowy (art. 71 Kodeksu cywilnego).",
    uwagi: [
      "Wyślij to samo zapytanie do kilku dostawców. Dopiero wtedy oferty da się porównać.",
      "Jasne kryteria wyboru oszczędzają wymiany maili i tłumaczenia, dlaczego wygrał ktoś inny.",
      "Wagi kryteriów powinny dawać razem 100%. Generator ostrzeże, jeśli tak nie jest.",
    ],
    pola: [
      {
        id: "miejscowosc",
        etykieta: "Miejscowość",
        typ: "tekst",
        grupa: "Pismo",
        zast: "miejscowość",
      },
      {
        id: "data",
        etykieta: "Data",
        typ: "data",
        grupa: "Pismo",
        domyslna: "dzis",
      },
      {
        id: "za_nazwa",
        etykieta: "Nazwa firmy",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "nazwa firmy",
      },
      {
        id: "za_adres",
        etykieta: "Adres",
        typ: "tekst",
        grupa: "Zamawiający",
        zast: "adres",
      },
      {
        id: "za_nip",
        etykieta: "NIP",
        typ: "tekst",
        grupa: "Zamawiający",
        walidacja: "nip",
        zast: "NIP",
      },
      {
        id: "os_nazwa",
        etykieta: "Osoba kontaktowa",
        typ: "tekst",
        grupa: "Kontakt",
        zast: "imię i nazwisko",
      },
      {
        id: "os_tel",
        etykieta: "Telefon",
        typ: "tekst",
        grupa: "Kontakt",
        zast: "telefon",
      },
      {
        id: "os_mail",
        etykieta: "E-mail",
        typ: "tekst",
        grupa: "Kontakt",
        zast: "adres e-mail",
      },
      {
        id: "do",
        etykieta: "Adresat (dostawca)",
        typ: "tekst",
        grupa: "Zapytanie",
        zast: "nazwa dostawcy",
      },
      {
        id: "nazwa_zam",
        etykieta: "Nazwa zamówienia",
        typ: "tekst",
        grupa: "Zapytanie",
        zast: "nazwa zamówienia",
      },
      {
        id: "opis",
        etykieta: "Przedmiot zapytania",
        typ: "dlugi",
        grupa: "Zapytanie",
        podpowiedz:
          "Co ma zostać dostarczone lub wykonane, w jakiej ilości i standardzie.",
        zast: "opis potrzeby",
      },
      {
        id: "wymagania",
        etykieta: "Wymagania",
        typ: "lista",
        grupa: "Zapytanie",
        podpowiedz: "Jedno wymaganie w wierszu.",
        zast: "wymagania",
      },
      {
        id: "termin_real",
        etykieta: "Oczekiwany termin realizacji",
        typ: "tekst",
        grupa: "Zapytanie",
        podpowiedz:
          "Data albo okres, np. do 15 lutego lub 6 tygodni od zamówienia.",
        zast: "data lub okres",
      },
      {
        id: "termin_ofert",
        etykieta: "Oferty do dnia",
        typ: "data",
        grupa: "Zapytanie",
        zast: "termin składania ofert",
      },
      {
        id: "w_cena",
        etykieta: "Cena (%)",
        typ: "liczba",
        grupa: "Kryteria wyboru",
        jesli: "kryteria",
        domyslna: "40",
      },
      {
        id: "w_termin",
        etykieta: "Termin (%)",
        typ: "liczba",
        grupa: "Kryteria wyboru",
        jesli: "kryteria",
        domyslna: "20",
      },
      {
        id: "w_dosw",
        etykieta: "Doświadczenie i referencje (%)",
        typ: "liczba",
        grupa: "Kryteria wyboru",
        jesli: "kryteria",
        domyslna: "20",
      },
      {
        id: "w_gwar",
        etykieta: "Gwarancja i płatność (%)",
        typ: "liczba",
        grupa: "Kryteria wyboru",
        jesli: "kryteria",
        domyslna: "20",
      },
      {
        id: "podpis",
        etykieta: "Imię, nazwisko i stanowisko osoby podpisującej",
        typ: "tekst",
        grupa: "Podpis",
        zast: "imię i nazwisko, stanowisko",
      },
    ],
    klauzule: [
      {
        id: "kryteria",
        etykieta: "Podaj kryteria wyboru z wagami",
        domyslnie: true,
      },
    ],
    szablon: [
      { k: "tytul", t: "ZAPYTANIE OFERTOWE" },
      { k: "prawo", t: "{{miejscowosc}}, dnia {{data}}" },
      {
        k: "akapit",
        t: "**Zamawiający:** {{za_nazwa}}, {{za_adres}}, NIP: {{za_nip}}",
      },
      {
        k: "akapit",
        t: "**Osoba kontaktowa:** {{os_nazwa}}, tel. {{os_tel}}, e-mail: {{os_mail}}",
      },
      { k: "akapit", t: "**Do:** {{do}}" },
      {
        k: "akapit",
        t: "Zwracamy się z prośbą o przedstawienie oferty na: **{{nazwa_zam}}**.",
      },
      { k: "sekcja", t: "Przedmiot zapytania" },
      { k: "akapit", t: "{{opis}}" },
      { k: "sekcja", t: "Wymagania" },
      { k: "numerowana", pole: "wymagania" },
      { k: "sekcja", t: "Termin realizacji" },
      {
        k: "akapit",
        t: "Oczekiwany termin: {{termin_real}}. Prosimy o wskazanie terminu możliwego do zrealizowania.",
      },
      { k: "sekcja", t: "Co powinna zawierać oferta" },
      {
        k: "lista",
        items: [
          "cenę netto i brutto z rozbiciem na elementy,",
          "zakres i harmonogram prac,",
          "warunki płatności i gwarancji,",
          "referencje lub przykłady podobnych realizacji,",
          "okres ważności oferty.",
        ],
      },
      { k: "sekcja", t: "Kryteria wyboru", jesli: "kryteria" },
      {
        k: "akapit",
        t: "Cena {{w_cena}}%, termin {{w_termin}}%, doświadczenie i referencje {{w_dosw}}%, warunki gwarancji i płatności {{w_gwar}}%.",
        jesli: "kryteria",
      },
      { k: "sekcja", t: "Termin składania ofert" },
      {
        k: "akapit",
        t: "Oferty prosimy przesłać do dnia {{termin_ofert}} na adres {{os_mail}}.",
      },
      { k: "sekcja", t: "Informacje dodatkowe" },
      {
        k: "akapit",
        t: "Zapytanie ma charakter informacyjny i nie stanowi oferty ani zobowiązania do zawarcia umowy. Zastrzegamy sobie prawo do unieważnienia zapytania bez podania przyczyn oraz do negocjacji z wybranymi dostawcami. Informacje przekazane w zapytaniu są poufne i nie mogą być wykorzystywane w innym celu.",
      },
      { k: "podpisy", et: ["{{podpis}}"] },
    ],
    kontrole: {
      suma100: {
        pola: ["w_cena", "w_termin", "w_dosw", "w_gwar"],
        komunikat: "Wagi kryteriów powinny dawać razem 100%.",
        jesli: "kryteria",
      },
    },
  },
];

export const NOTA =
  "Wzór informacyjny: dostosuj do swojej sprawy. W razie wątpliwości skonsultuj z prawnikiem. To nie jest porada prawna.";
