import { zl } from "@/lib/wycena";

export type Oferta = {
  nazwa: string;
  netto: number;
  miesiecznie: boolean;
  strona: string;
  pole?: string;
  pole2?: string;
  wgraj?: "umowa" | "porownanie" | "pytanie" | "faktury" | "adres" | "ankieta";
  dostep?: string;
  /** Abonament płatny od razu, bez okresu próbnego (pracę wykonuje człowiek). */
  bezProby?: boolean;
};

export const maProbe = (o: Oferta) => o.miesiecznie && !o.bezProby;

const ADRES = "Adres strony";
const KONKURENCI = "Konkurenci: adresy po przecinku (opcjonalnie)";

export const OFERTA: Record<string, Oferta> = {
  "wlamanie-diagnoza": {
    nazwa: "Diagnoza strony po włamaniu",
    netto: 49,
    miesiecznie: false,
    strona: "/strona-po-wlamaniu",
    pole: ADRES,
  },
  "wlamanie-czyszczenie": {
    nazwa: "Czyszczenie strony po włamaniu",
    netto: 299,
    miesiecznie: false,
    strona: "/strona-po-wlamaniu",
    pole: ADRES,
  },
  "pogotowie-diagnoza": {
    nazwa: "Diagnoza automatyzacji",
    netto: 49,
    miesiecznie: false,
    strona: "/pogotowie-automatyzacji",
  },
  "pogotowie-opieka": {
    nazwa: "Opieka nad automatyzacjami",
    netto: 299,
    miesiecznie: true,
    bezProby: true,
    strona: "/pogotowie-automatyzacji",
  },
  "chatbot-audyt": {
    nazwa: "Audyt chatbota",
    netto: 69,
    miesiecznie: false,
    strona: "/audyt-chatbota",
    pole: ADRES,
  },
  "chatbot-regresja": {
    nazwa: "Audyt chatbota z regresją",
    netto: 199,
    miesiecznie: true,
    strona: "/audyt-chatbota",
    pole: ADRES,
  },
  "marze-audyt": {
    nazwa: "Audyt marż",
    netto: 49,
    miesiecznie: false,
    strona: "/audyt-marz",
  },
  "marze-rachunek": {
    nazwa: "Comiesięczny rachunek marż",
    netto: 149,
    miesiecznie: true,
    strona: "/audyt-marz",
  },
  "wizytowka-prowadzenie": {
    nazwa: "Prowadzenie profilu firmy w Google",
    netto: 349,
    miesiecznie: true,
    bezProby: true,
    strona: "/profil-firmy-google",
    pole: "Nazwa firmy lub link do wizytówki",
  },
  "sprzedaz-stripe-dzien": {
    nazwa: "Sprzedaż ze Stripe co dzień",
    netto: 19,
    miesiecznie: true,
    strona: "/sprzedaz-stripe-codziennie",
    pole: "Klucz API Stripe tylko do odczytu (rk_live_…)",
  },
  "formularz-zgloszenia": {
    nazwa: "Formularz do arkusza i Teams lub Slacka",
    netto: 19,
    miesiecznie: true,
    strona: "/formularz-do-arkusza-i-teams",
    pole: "Nazwa formularza (np. Zapytania ze strony)",
  },
  "firma-raport": {
    nazwa: "Firma w internecie: raport PDF",
    netto: 29,
    miesiecznie: false,
    strona: "/raport-o-firmie-w-internecie",
    pole: "Adres strony firmy (np. twojafirma.pl)",
  },
  "wcag-raport": {
    nazwa: "Raport dostępności WCAG",
    netto: 49,
    miesiecznie: false,
    strona: "/raport-dostepnosci-wcag",
    pole: "Adres strony (np. twojafirma.pl)",
  },
  "zalaczniki-z-maila": {
    nazwa: "Załączniki z maila do folderów na Dysku",
    netto: 19,
    miesiecznie: true,
    strona: "/zalaczniki-z-maila-do-folderow",
    pole: "Adresy nadawców po przecinku (np. biuro@firma.pl, kadry@firma.pl)",
    dostep: "/polacz-google",
  },
  "faktury-z-maila": {
    nazwa: "Faktury z maila na Dysk i do arkusza",
    netto: 29,
    miesiecznie: true,
    strona: "/faktury-z-maila-na-dysk",
    pole: "Adresy nadawców faktur po przecinku (albo wpisz: wszyscy)",
    dostep: "/polacz-google",
  },
  "transkrypcja-nagran": {
    nazwa: "Transkrypcja nagrań ze streszczeniem",
    netto: 49,
    miesiecznie: true,
    strona: "/transkrypcja-nagran",
    pole: "Link do pierwszego nagrania (do 25 MB)",
  },
  "protokol-spotkania": {
    nazwa: "Protokół ze spotkania z listą zadań",
    netto: 79,
    miesiecznie: true,
    strona: "/protokol-ze-spotkania",
    pole: "Link do pierwszego nagrania (do 25 MB)",
  },
  "posty-z-artykulow": {
    nazwa: "Posty z artykułów: LinkedIn i Facebook",
    netto: 49,
    miesiecznie: true,
    strona: "/posty-z-artykulow-bloga",
    pole: "Adres bloga (np. twojafirma.pl/blog)",
  },
  "omnibus-sklep": {
    nazwa: "Omnibus w sklepie: raport",
    netto: 29,
    miesiecznie: false,
    strona: "/omnibus-w-sklepie",
    pole: "Adres sklepu (np. twojsklep.pl)",
  },
  "benchmarking-miesiac": {
    nazwa: "Benchmarking konkurencji raz w miesiącu",
    netto: 39,
    miesiecznie: true,
    strona: "/benchmarking-konkurencji",
    pole: ADRES,
    pole2: KONKURENCI,
  },
  "benchmarking-tydzien": {
    nazwa: "Benchmarking konkurencji raz w tygodniu",
    netto: 49,
    miesiecznie: true,
    strona: "/benchmarking-konkurencji",
    pole: ADRES,
    pole2: KONKURENCI,
  },
  "benchmarking-dzien": {
    nazwa: "Benchmarking konkurencji codziennie",
    netto: 69,
    miesiecznie: true,
    strona: "/benchmarking-konkurencji",
    pole: ADRES,
    pole2: KONKURENCI,
  },
  "domeny-wyszukiwanie": {
    nazwa: "Skaner domen: wyszukiwanie",
    netto: 29,
    miesiecznie: false,
    strona: "/skaner-domen",
    pole: "Frazy albo nazwa firmy",
  },
  "spf-dkim-dmarc": {
    nazwa: "SPF, DKIM i DMARC z instrukcją",
    netto: 19,
    miesiecznie: false,
    strona: "/spf-dkim-dmarc",
    pole: "Domena firmowej poczty (firma.pl)",
  },
  "polityka-hasel": {
    nazwa: "Polityka haseł dla firmy",
    netto: 19,
    miesiecznie: false,
    strona: "/polityka-hasel",
    pole: "Nazwa firmy",
  },
  "dns-pilnowanie": {
    nazwa: "Pilnowanie rekordów DNS jednej domeny",
    netto: 9,
    miesiecznie: true,
    strona: "/pilnowanie-dns",
    pole: "Domena do pilnowania (firma.pl)",
  },
  "bezpieczny-odbior": {
    nazwa: "Bezpieczny odbiór plików od klientów",
    netto: 19,
    miesiecznie: true,
    strona: "/bezpieczny-odbior-plikow",
    pole: "Nazwa firmy (widoczna dla nadawców)",
  },
  "cookies-skan": {
    nazwa: "Polityka cookies ze skanu strony",
    netto: 49,
    miesiecznie: false,
    strona: "/polityka-cookies",
    pole: "Adres strony (firma.pl)",
  },
  "kopia-wp": {
    nazwa: "Kopia zapasowa WordPressa",
    netto: 29,
    miesiecznie: true,
    strona: "/kopia-wordpressa",
    pole: "Adres strony na WordPressie (firma.pl)",
  },
  "wp-wtyczki": {
    nazwa: "Miesięczny skan wtyczek WordPressa",
    netto: 29,
    miesiecznie: true,
    strona: "/skan-wtyczek-wordpress",
    pole: "Adres strony na WordPressie (firma.pl)",
  },
  "konkurenci-pilnowanie": {
    nazwa: "Pilnowanie zmian u konkurentów",
    netto: 29,
    miesiecznie: true,
    strona: "/pilnowanie-konkurentow",
    pole: "Adresy stron konkurentów (do 3, po spacji)",
  },
  "artykul-z-filmu": {
    nazwa: "Artykuł z filmu YouTube co tydzień",
    netto: 99,
    miesiecznie: true,
    strona: "/artykul-z-filmu-youtube",
    pole: "Link do kanału albo do dowolnego filmu na YouTube",
  },
  "baner-cookies": {
    nazwa: "Kontrola banera cookies i Consent Mode v2",
    netto: 19,
    miesiecznie: false,
    strona: "/kontrola-banera-cookies",
    pole: "Adres strony (firma.pl)",
  },
  "wizytowka-strona": {
    nazwa: "Strona firmy z wizytówki Google",
    netto: 99,
    miesiecznie: false,
    strona: "/strona-wizytowka",
    pole: "Nazwa firmy i miasto albo link do Map Google",
  },
  "wizytowka-utrzymanie": {
    nazwa: "Utrzymanie strony z wizytówki Google",
    netto: 19,
    miesiecznie: true,
    strona: "/strona-wizytowka",
  },
  "ga4-raport": {
    nazwa: "Raport Google Analytics prostym językiem",
    netto: 29,
    miesiecznie: true,
    strona: "/raport-google-analytics",
    pole: "Numer usługi Google Analytics 4 (same cyfry)",
  },
  "ads-raport": {
    nazwa: "Raport Google Ads z alertem przepalania",
    netto: 49,
    miesiecznie: true,
    strona: "/raport-google-ads",
  },
  "czytelnosc-tekstow": {
    nazwa: "Czytelność i poprawność tekstów strony",
    netto: 19,
    miesiecznie: false,
    strona: "/czytelnosc-tekstow",
    pole: "Adres strony (firma.pl)",
  },
  "domeny-pilnowanie": {
    nazwa: "Skaner domen: pilnowanie do 20 domen",
    netto: 9,
    miesiecznie: true,
    strona: "/skaner-domen",
    pole: "Domeny do pilnowania, po przecinku",
  },
  "jezyki-monitoring": {
    nazwa: "Monitoring wersji językowych",
    netto: 99,
    miesiecznie: true,
    strona: "/kontrola-jezykow",
    pole: ADRES,
  },
  "ceny-skan": {
    nazwa: "Skan przecen w sklepie",
    netto: 49,
    miesiecznie: false,
    strona: "/rejestr-cen",
    pole: "Adres sklepu",
  },
  "ceny-rejestr": {
    nazwa: "Rejestr cen",
    netto: 99,
    miesiecznie: true,
    strona: "/rejestr-cen",
    pole: "Adres sklepu",
  },
  "paliwo-monitoring": {
    nazwa: "Monitoring kart paliwowych",
    netto: 149,
    miesiecznie: true,
    strona: "/kontrola-paliwa",
  },
  "mapa-pilnowanie": {
    nazwa: "Pilnowanie mapy strony",
    netto: 99,
    miesiecznie: true,
    strona: "/mapa-strony",
    pole: ADRES,
  },
  "monitoring-dostepnosc": {
    nazwa: "Monitoring dostępności strony",
    netto: 19,
    miesiecznie: true,
    strona: "/monitoring-dostepnosci",
    pole: "Adres strony",
  },
  "monitoring-ceny": {
    nazwa: "Pilnowanie cen konkurencji",
    netto: 39,
    miesiecznie: true,
    strona: "/pilnowanie-cen-konkurencji",
    pole: "Adresy produktów (do 3, po spacji)",
  },
  "monitoring-szybkosc": {
    nazwa: "Szybkość strony co miesiąc",
    netto: 19,
    miesiecznie: true,
    strona: "/szybkosc-strony-co-miesiac",
    pole: "Adres strony",
  },
  "monitoring-wizytowka": {
    nazwa: "Pilnowanie wizytówki Google",
    netto: 29,
    miesiecznie: true,
    strona: "/pilnowanie-wizytowki-google",
    pole: "Nazwa firmy i miasto",
  },
  "monitoring-widocznosc": {
    nazwa: "Widoczność na frazy w Google",
    netto: 39,
    miesiecznie: true,
    strona: "/widocznosc-na-frazy-w-google",
    pole: "Domena, potem frazy po przecinku (do 20)",
  },
  "monitoring-audyt": {
    nazwa: "Audyt strony co miesiąc",
    netto: 19,
    miesiecznie: true,
    strona: "/audyt-strony-co-miesiac",
    pole: "Adres strony",
  },
  "monitoring-konwersje": {
    nazwa: "Strażnik konwersji",
    netto: 29,
    miesiecznie: true,
    strona: "/straznik-konwersji",
    pole: "Adresy stron ze znacznikami (do 3, po spacji)",
  },
  "monitoring-krs": {
    nazwa: "Zmiany w KRS kontrahentów",
    netto: 29,
    miesiecznie: true,
    strona: "/zmiany-w-krs-kontrahentow",
    pole: "Numery KRS lub NIP firm (do 20, po spacji)",
  },
  "monitoring-msig": {
    nazwa: "Alert MSiG",
    netto: 39,
    miesiecznie: true,
    strona: "/alert-msig",
    pole: "Numery KRS lub NIP firm (do 20, po spacji)",
  },
  "monitoring-wyciek": {
    nazwa: "Alert wycieku haseł",
    netto: 19,
    miesiecznie: true,
    strona: "/alert-wycieku-hasel",
  },
  "monitoring-formularz": {
    nazwa: "Strażnik formularza kontaktowego",
    netto: 19,
    miesiecznie: true,
    strona: "/straznik-formularza",
    pole: "Adres strony z formularzem",
  },
  "https-pilnowanie": {
    nazwa: "Pilnowanie ważności certyfikatu",
    netto: 39,
    miesiecznie: true,
    strona: "/naprawa-https",
    pole: ADRES,
  },
  "google-monitoring": {
    nazwa: "Monitoring widoczności w Google",
    netto: 39,
    miesiecznie: true,
    strona: "/widocznosc-w-google",
    pole: ADRES,
  },
  "domena-pilnowanie": {
    nazwa: "Pilnowanie domeny",
    netto: 49,
    miesiecznie: true,
    strona: "/wlasnosc-domeny",
    pole: "Domena",
  },
  "landing-kampania": {
    nazwa: "Landing na jedną kampanię",
    netto: 299,
    miesiecznie: false,
    strona: "/landing-z-platnoscia",
  },
  "landing-platnosc": {
    nazwa: "Landing z płatnością",
    netto: 790,
    miesiecznie: false,
    strona: "/landing-z-platnoscia",
  },
  "landing-kolejna": {
    nazwa: "Landing na kolejną kampanię",
    netto: 190,
    miesiecznie: false,
    strona: "/landing-z-platnoscia",
  },
  "ai-warunki": {
    nazwa: "Naprawa warunków wstępnych widoczności w AI",
    netto: 890,
    miesiecznie: false,
    strona: "/widocznosc-w-ai",
    pole: ADRES,
  },
  "n8n-przeplyw": {
    nazwa: "Wdrożenie pojedynczego przepływu n8n",
    netto: 790,
    miesiecznie: false,
    strona: "/wdrozenie-n8n-cena",
  },
  "n8n-opieka": {
    nazwa: "Opieka nad n8n",
    netto: 190,
    miesiecznie: true,
    bezProby: true,
    strona: "/wdrozenie-n8n-cena",
  },
  "lead-formularz": {
    nazwa: "Formularz leadów z listą zgłoszeń",
    netto: 49,
    miesiecznie: true,
    strona: "/formularz-leadow",
  },
  "lead-odpowiedz": {
    nazwa: "Odpowiedź na leada w minutę",
    netto: 29,
    miesiecznie: true,
    strona: "/odpowiedz-na-leada",
  },
  "lead-opinia": {
    nazwa: "Prośba o opinię Google",
    netto: 29,
    miesiecznie: true,
    strona: "/prosba-o-opinie-google",
  },
  "lead-kalkulator": {
    nazwa: "Kalkulator wyceny na stronę",
    netto: 49,
    miesiecznie: true,
    strona: "/kalkulator-wyceny",
  },
  "lead-widget-opinii": {
    nazwa: "Widget opinii na stronę",
    netto: 39,
    miesiecznie: true,
    strona: "/widget-opinii",
  },
  "lead-cookies": {
    nazwa: "Baner cookies i Consent Mode v2",
    netto: 29,
    miesiecznie: true,
    strona: "/baner-cookies",
  },
  "lead-czat": {
    nazwa: "Czat AI z wiedzy strony",
    netto: 99,
    miesiecznie: true,
    strona: "/czat-ai-na-strone",
  },
  "lead-bzp": {
    nazwa: "Zamówienia publiczne BZP",
    netto: 49,
    miesiecznie: true,
    strona: "/zamowienia-publiczne-bzp",
  },
  "lead-rezerwacje": {
    nazwa: "Rezerwacje online",
    netto: 39,
    miesiecznie: true,
    strona: "/rezerwacje-online",
  },
  "lead-nps": {
    nazwa: "Ankieta NPS",
    netto: 29,
    miesiecznie: true,
    strona: "/ankieta-nps",
  },
  "lead-ocena": {
    nazwa: "Ocena leada przez AI",
    netto: 29,
    miesiecznie: true,
    strona: "/ocena-leada-ai",
  },
  "lead-nip": {
    nazwa: "Dane firmy do leada z NIP",
    netto: 19,
    miesiecznie: true,
    strona: "/dane-firmy-z-nip",
  },
  "asystent-audyt": {
    nazwa: "Audyt asystenta AI",
    netto: 69,
    miesiecznie: false,
    strona: "/audyt-chatbota",
    pole: ADRES,
  },
  "umowa-streszczenie": {
    nazwa: "Streszczenie umowy i ryzyk",
    netto: 29,
    miesiecznie: false,
    strona: "/streszczenie-umowy",
    wgraj: "umowa",
  },
  "umowa-porownanie": {
    nazwa: "Porównanie dwóch wersji umowy",
    netto: 19,
    miesiecznie: false,
    strona: "/porownanie-umow",
    wgraj: "porownanie",
  },
  "faktury-excel": {
    nazwa: "Faktury PDF do Excela",
    netto: 49,
    miesiecznie: true,
    strona: "/faktury-pdf-do-excela",
    wgraj: "faktury",
  },
  "tlumaczenie-strony": {
    nazwa: "Tłumaczenie strony na angielski i niemiecki",
    netto: 199,
    miesiecznie: false,
    strona: "/tlumaczenie-strony-en-de",
    wgraj: "adres",
  },
  "regulamin-ankieta": {
    nazwa: "Regulamin sklepu i polityka prywatności",
    netto: 99,
    miesiecznie: false,
    strona: "/regulamin-sklepu-z-ankiety",
    wgraj: "ankieta",
  },
  "tax-ai": {
    nazwa: "Wstępna odpowiedź podatkowa",
    netto: 29,
    miesiecznie: false,
    strona: "/odpowiedz-podatkowa",
    wgraj: "pytanie",
  },
  "strona-3-dni": {
    nazwa: "Strona w 2 dni, do 5 podstron",
    netto: 1050,
    miesiecznie: false,
    strona: "/strony-www",
    pole: "Nazwa firmy i adres obecnej strony (jeśli jest)",
  },
  "opieka-300": {
    nazwa: "Opieka nad stroną: 2 poprawki na kwartał, monitoring",
    netto: 300,
    miesiecznie: true,
    strona: "/opieka-nad-strona",
    pole: ADRES,
    bezProby: true,
  },
  "opieka-600": {
    nazwa: "Opieka nad stroną: 5 poprawek na kwartał, monitoring",
    netto: 600,
    miesiecznie: true,
    strona: "/opieka-nad-strona",
    pole: ADRES,
    bezProby: true,
  },
  "opieka-1280": {
    nazwa: "Opieka nad stroną: 10 poprawek na kwartał, monitoring",
    netto: 1280,
    miesiecznie: true,
    strona: "/opieka-nad-strona",
    pole: ADRES,
    bezProby: true,
  },
  "crm-pakiet": {
    nazwa: "Formularz, CRM i mail: gotowy pakiet",
    netto: 1200,
    miesiecznie: false,
    strona: "/pakiet-formularz-crm-mail",
    pole: "Adres strony i nazwa CRM",
  },
};

const DLA_KOGO = "Dla kogo: dom czy firma";

OFERTA["dotacje-oze"] = {
  nazwa: "Nabory dotacji OZE: alert o zmianach na stronach programów",
  netto: 19,
  miesiecznie: true,
  strona: "/nabory-dotacji-oze",
  pole: DLA_KOGO,
};
OFERTA["faktury-kosztowe"] = {
  nazwa: "Faktury kosztowe z KSeF na maila, codziennie",
  netto: 29,
  miesiecznie: true,
  strona: "/faktury-kosztowe-z-ksef-na-mail",
  dostep: "/ksef-dostep",
};
OFERTA["kontrola-faktur"] = {
  nazwa: "Kontrola faktur kosztowych z KSeF przed zapłatą",
  netto: 39,
  miesiecznie: true,
  strona: "/kontrola-faktur-kosztowych",
  dostep: "/ksef-dostep",
};
OFERTA["faktury-z-excela"] = {
  nazwa: "Faktury z Excela do KSeF",
  netto: 49,
  miesiecznie: true,
  strona: "/faktury-z-excela-do-ksef",
  dostep: "/ksef-wystawianie",
};
OFERTA["paragon-do-arkusza"] = {
  nazwa: "Paragon do arkusza",
  netto: 29,
  miesiecznie: true,
  strona: "/paragon-do-arkusza",
  dostep: "/paragony-dostep",
};
OFERTA["wzmianki"] = {
  nazwa: "Wzmianki o firmie w sieci co tydzień",
  netto: 39,
  miesiecznie: true,
  strona: "/wzmianki-o-firmie-w-sieci",
  dostep: "/wzmianki-dostep",
};
OFERTA["nowe-firmy"] = {
  nazwa: "Nowe spółki w branży i regionie co tydzień",
  netto: 49,
  miesiecznie: true,
  strona: "/nowe-spolki-w-branzy-i-regionie",
  dostep: "/nowe-firmy-dostep",
};
OFERTA["przypomnienia"] = {
  nazwa: "Przypomnienia o płatnościach faktur z KSeF",
  netto: 39,
  miesiecznie: true,
  strona: "/przypomnienia-o-platnosciach",
  dostep: "/ksef-dostep",
};
OFERTA["naleznosci"] = {
  nazwa: "Należności i przeterminowane faktury z KSeF co tydzień",
  netto: 29,
  miesiecznie: true,
  strona: "/naleznosci-i-przeterminowane-faktury",
  dostep: "/ksef-dostep",
};
OFERTA["paczka-biuro"] = {
  nazwa: "Paczka miesięczna faktur z KSeF dla biura rachunkowego",
  netto: 19,
  miesiecznie: true,
  strona: "/paczka-miesieczna-dla-biura",
  dostep: "/ksef-dostep",
};

OFERTA["alert-stop"] = {
  nazwa: "Alert zmian stóp NBP i WIRON",
  netto: 19,
  miesiecznie: true,
  strona: "/alert-stop-procentowych",
  pole: "Co obserwować: stopy NBP, WIRON albo oba",
};

OFERTA["rata-komis"] = {
  nazwa: "Kalkulator raty i leasingu dla komisu",
  netto: 49,
  miesiecznie: true,
  strona: "/kalkulator-raty-komis",
  pole: "Nazwa komisu i kontakt dla klientów (telefon lub e-mail)",
  pole2: "Oprocentowanie kredytu w %, np. 9,5 (opcjonalnie)",
};

OFERTA["auto-wycena"] = {
  nazwa: "Wycena auta z ogłoszeń",
  netto: 19,
  miesiecznie: false,
  strona: "/wycena-auta-z-ogloszen",
  pole: "Link do ogłoszenia auta na Otomoto",
};

OFERTA["auto-alert"] = {
  nazwa: "Alert nowych ogłoszeń auta",
  netto: 19,
  miesiecznie: true,
  strona: "/alert-nowych-ogloszen-auta",
  pole: "Link do wyszukiwania na Otomoto (strona z wynikami i Twoimi filtrami)",
};

OFERTA["paliwa-flota"] = {
  nazwa: "Dzienny mail z cenami paliw: hurt Orlenu i Twoje stacje",
  netto: 29,
  miesiecznie: true,
  strona: "/paliwa-dla-floty",
  pole: "Do 3 linków do stron stacji z autocentrum.pl, po spacji",
  pole2: "Kolejne do 3 linków do stacji (opcjonalnie)",
};

OFERTA["zdolnosc"] = {
  nazwa: "Kalkulator zdolności kredytowej dla pośrednika",
  netto: 49,
  miesiecznie: true,
  strona: "/kalkulator-zdolnosci-kredytowej",
  pole: "Nazwa firmy i kontakt dla klientów (telefon lub e-mail)",
  pole2: "Oprocentowanie kredytu w %, np. 7,5 (opcjonalnie)",
};

OFERTA["pv"] = {
  nazwa: "Kalkulator PV z magazynem dla instalatora",
  netto: 99,
  miesiecznie: true,
  strona: "/kalkulator-pv-z-magazynem",
  pole: "Nazwa firmy i kontakt dla klientów (telefon lub e-mail)",
  pole2:
    "Cena instalacji za kWp i magazynu za kWh w zł, np. 4500 i 2000 (opcjonalnie)",
};

OFERTA["newsletter"] = {
  nazwa: "Newsletter z bloga",
  netto: 29,
  miesiecznie: true,
  strona: "/newsletter-z-bloga",
  pole: "Adres kanału RSS bloga i nazwa nadawcy, np. https://blog.pl/feed Mój blog",
};

OFERTA["landing-formularz"] = {
  nazwa: "Landing z formularzem w 10 minut",
  netto: 29,
  miesiecznie: true,
  strona: "/landing-z-formularza",
  pole: "Nazwa firmy lub oferty",
  dostep: "/landing-ankieta",
};

export const cenaOferty = (o: Oferta) =>
  `${zl(o.netto)}${o.miesiecznie ? "/mies." : ""}`;

const OFERTY_POZYCJI: Record<string, string[]> = {
  strona: ["opieka-300", "opieka-600", "opieka-1280"],
};

const PYTANIA: Record<string, string> = {
  "/benchmarking-konkurencji": "Jak często raport?",
  "/opieka-nad-strona": "Jaki zakres opieki?",
};

export type Wariant = { oferta?: string; etykieta: string; cena: string };

/** Warianty pozycji koszyka: oferty ze stałą ceną do zapłaty online
 *  i wycena, gdy cena wejścia z cennika nie odpowiada żadnej z nich. */
export function warianty(p: {
  id: string;
  nazwa: string;
  cena: string;
  href: string;
}) {
  const ids =
    OFERTY_POZYCJI[p.id] ??
    Object.keys(OFERTA).filter(
      (k) => OFERTA[k].strona === p.href && !k.startsWith("opieka-"),
    );
  const wejscie = Number(
    p.cena.replace(/(\d)\s(?=\d)/g, "$1").match(/\d+/)?.[0] ?? NaN,
  );
  const lista: Wariant[] = ids.map((k) => {
    const o = OFERTA[k];
    const reszta = o.nazwa
      .toLocaleLowerCase("pl")
      .startsWith(p.nazwa.toLocaleLowerCase("pl"))
      ? o.nazwa.slice(p.nazwa.length).replace(/^[\s:,]+/, "")
      : "";
    return {
      oferta: k,
      etykieta: reszta
        ? reszta[0].toLocaleUpperCase("pl") + reszta.slice(1)
        : o.nazwa,
      cena: cenaOferty(o),
    };
  });
  if (lista.length && !ids.some((k) => OFERTA[k].netto === wejscie))
    lista.unshift({ etykieta: `${p.nazwa}: zakres do wyceny`, cena: p.cena });
  return { pytanie: PYTANIA[p.href] ?? "Który wariant?", lista };
}

OFERTA["weryfikacja-rachunkow"] = {
  nazwa: "Weryfikacja rachunków przed przelewem",
  netto: 29,
  miesiecznie: true,
  strona: "/weryfikacja-rachunkow",
  dostep: "/weryfikacja-rachunkow/panel",
};

OFERTA["monitoring-kontrahentow"] = {
  nazwa: "Monitoring kontrahentów na białej liście VAT",
  netto: 29,
  miesiecznie: true,
  strona: "/monitoring-kontrahentow",
  dostep: "/monitoring-kontrahentow/panel",
};

OFERTA["raport-kontrahenta"] = {
  nazwa: "Raport kontrahenta w PDF",
  netto: 19,
  miesiecznie: false,
  strona: "/raport-kontrahenta",
  pole: "NIP kontrahenta (10 cyfr)",
};

OFERTA["sprawdzenie-auta"] = {
  nazwa: "Sprawdzenie auta przed zakupem",
  netto: 19,
  miesiecznie: false,
  strona: "/sprawdzenie-auta",
  pole: "VIN (17 znaków), opcjonalnie model auta",
};

OFERTA["porownanie-seo"] = {
  nazwa: "Porównanie SEO z 3 konkurentami",
  netto: 29,
  miesiecznie: false,
  strona: "/porownanie-seo",
  pole: "Twoja domena i do 3 domen konkurentów, oddzielone spacją",
};

OFERTA["wpiecie-formularza-crm"] = {
  nazwa: "Wpięcie formularza ze strony w Twój CRM",
  netto: 299,
  miesiecznie: false,
  strona: "/integracje-api",
  pole: "Adres strony z formularzem i nazwa Twojego CRM",
};

OFERTA["naprawa-krytyczna"] = {
  nazwa: "Naprawa warstwy krytycznej strony po audycie",
  netto: 150,
  miesiecznie: false,
  strona: "/audyt-strony/naprawa",
  pole: ADRES,
};

OFERTA["ksef-erp-odbior"] = {
  nazwa: "Integracja z KSeF: odbiór faktur",
  netto: 1900,
  miesiecznie: false,
  strona: "/ksef-integracja-erp",
  pole: "Nazwa systemu, w którym wystawiasz faktury",
};

OFERTA["ksef-erp-wystawianie"] = {
  nazwa: "Integracja z KSeF: wystawianie i odbiór faktur",
  netto: 3900,
  miesiecznie: false,
  strona: "/ksef-integracja-erp",
  pole: "Nazwa systemu, w którym wystawiasz faktury",
};

export const brutto = (netto: number) => Math.round(netto * 123) / 100;

export const zlGr = (kwota: number) =>
  `${kwota.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`;

/** Automaty na VPS odbierają te zamówienia co 5 minut (crontab: fluxlab-it,
 *  fluxlab-marketing, fluxlab-monitoring, fluxlab-rejestry). */
export const WYNIK_OD_RAZU = [
  "raport-kontrahenta",
  "sprawdzenie-auta",
  "porownanie-seo",
  "spf-dkim-dmarc",
  "cookies-skan",
  "baner-cookies",
  "wizytowka-strona",
];
export const START_OD_RAZU = [
  "artykul-z-filmu",
  "dns-pilnowanie",
  "konkurenci-pilnowanie",
  "kopia-wp",
  "bezpieczny-odbior",
  "wp-wtyczki",
  "monitoring-audyt",
  "ga4-raport",
];

/** Jedno zdanie: co klient dostaje zaraz po zapłacie (zgodne ze stroną /zakup/dziekujemy). */
export function poZaplacie(id: string, o: Oferta): string {
  if (id === "crm-pakiet")
    return "Po płatności dostajesz mailem krótką listę dostępów, a gotowe jest w 5 dni roboczych od ich otrzymania.";
  if (id === "naprawa-krytyczna")
    return "Po płatności odpisujemy, jakich dostępów potrzebujemy. Gdy zakres krytycznych poprawek z raportu jest większy niż 150 zł, piszemy o tym przed pracą i dopłacasz różnicę tylko za Twoją zgodą.";
  if (id === "ksef-erp-odbior" || id === "ksef-erp-wystawianie")
    return "Po płatności dostajesz mailem listę dostępów, a 5 dni roboczych liczymy od ich otrzymania. Gdy integracja mimo dostępów nie ruszy, zwracamy pieniądze.";
  if (o.dostep) return "Dostęp otwiera się od razu po zamówieniu.";
  if (o.wgraj)
    return "Zaraz po płatności wgrywasz dane, a wynik dostajesz mailem, najpóźniej w 1 dzień roboczy.";
  if (["omnibus-sklep", "firma-raport", "wcag-raport"].includes(id))
    return "Raport robi się sam i w kilka minut przychodzi na Twój adres e-mail.";
  if (id === "wizytowka-strona")
    return "Strona buduje się sama, jej adres w kilka minut przychodzi mailem.";
  if (WYNIK_OD_RAZU.includes(id))
    return "Wynik w kilka minut przychodzi na Twój adres e-mail.";
  if (
    [
      ...START_OD_RAZU,
      "sprzedaz-stripe-dzien",
      "posty-z-artykulow",
      "transkrypcja-nagran",
      "protokol-spotkania",
      "formularz-zgloszenia",
    ].includes(id) ||
    id.startsWith("lead-") ||
    id.startsWith("monitoring-") ||
    id === "https-pilnowanie"
  )
    return "Usługa uruchamia się sama, w kilka minut dostajesz mail startowy.";
  return "Dostajesz potwierdzenie mailem, a w 1 dzień roboczy odzywamy się, żeby zacząć pracę.";
}

const PRZYCISK: Record<string, string> = {
  "wlamanie-diagnoza": "Zamów diagnozę",
  "wlamanie-czyszczenie": "Zamów czyszczenie",
  "strona-3-dni": "Zamów stronę",
  "pogotowie-diagnoza": "Zamów diagnozę",
  "chatbot-audyt": "Zamów audyt chatbota",
  "marze-audyt": "Zamów audyt marż",
  "asystent-audyt": "Zamów audyt asystenta AI",
  "firma-raport": "Zamów raport o firmie",
  "wcag-raport": "Zamów raport dostępności",
  "omnibus-sklep": "Zamów raport Omnibus",
  "umowa-streszczenie": "Zamów streszczenie umowy",
  "umowa-porownanie": "Zamów porównanie umów",
  "tax-ai": "Zamów odpowiedź podatkową",
  "tlumaczenie-strony": "Zamów tłumaczenie strony",
  "cookies-skan": "Zamów politykę cookies",
  "regulamin-ankieta": "Zamów regulamin sklepu",
  "crm-pakiet": "Zamów pakiet CRM",
  "spf-dkim-dmarc": "Zamów instrukcję poczty",
  "wizytowka-prowadzenie": "Zamów prowadzenie profilu",
  "pogotowie-opieka": "Zamów opiekę",
  "n8n-opieka": "Zamów opiekę nad n8n",
  "opieka-300": "Zamów opiekę",
  "opieka-600": "Zamów opiekę",
  "opieka-1280": "Zamów opiekę",
  "polityka-hasel": "Zamów politykę haseł",
};

/** Domyślny napis przycisku zakupu: efekt zamiast „Kup online”. */
export function etykietaKup(id: string, o: Oferta): string {
  const cena = `${zl(o.netto)}${o.miesiecznie ? "/mies." : ""} netto`;
  if (maProbe(o)) return `Zacznij 14 dni za darmo, potem ${cena}`;
  return `${PRZYCISK[id] ?? "Zamów online"} za ${cena}`;
}

/** Jedna powiązana pozycja pokazywana w koszyku obok wybranej. */
export const POWIAZANE: Record<string, string> = {
  "lead-czat": "asystent-audyt",
  "wlamanie-diagnoza": "kopia-wp",
  "wp-wtyczki": "kopia-wp",
  "kopia-wp": "wp-wtyczki",
  "marze-audyt": "marze-rachunek",
  "dns-pilnowanie": "spf-dkim-dmarc",
  "domeny-pilnowanie": "dns-pilnowanie",
  "cookies-skan": "baner-cookies",
  "baner-cookies": "cookies-skan",
  "lead-formularz": "lead-odpowiedz",
  "lead-odpowiedz": "lead-opinia",
};
