/** Menu w nagłówku: każda pozycja ma panel o podobnej wielkości
 *  (kolumny po 4–7 linków i kafelek z najważniejszą ofertą). Nazwy stron
 *  bierzemy z lib/sekcje.ts, żeby były takie same jak w stopce i mapie. */

import { SEKCJE, type Strona } from "@/lib/sekcje";
import { categories } from "@/lib/categories";
import { nazwaFilaru } from "@/lib/filary";

export type LinkMenu = Strona & { cena?: string };
export type Kolumna = { tytul: string; linki: LinkMenu[] };
export type Kafel = { tytul: string; opis: string; href: string; cta: string };
export type PozycjaMenu = {
  id: string;
  etykieta: string;
  krotko?: string;
  href: string;
  kolumny: Kolumna[];
  kafel: Kafel;
};

const NAZWY = new Map(
  SEKCJE.flatMap((s) => s.grupy.flatMap((g) => g.strony)).map((x) => [
    x.href,
    x.nazwa,
  ]),
);

const l = (href: string, cena?: string): LinkMenu => {
  const nazwa = NAZWY.get(href);
  if (!nazwa) throw new Error(`Brak ${href} w lib/sekcje.ts`);
  return cena ? { href, nazwa, cena } : { href, nazwa };
};

const kategorie = categories.filter((c) => !c.slug.startsWith("poradniki-")).map((c) => ({
  href: `/strefa-wiedzy/kategoria/${c.slug}`,
  nazwa: c.name,
}));
const polowa = Math.ceil(kategorie.length / 2);

export const MENU: PozycjaMenu[] = [
  {
    id: "strony",
    etykieta: nazwaFilaru("/strony-www")!,
    krotko: "Strony",
    href: "/strony-www",
    kolumny: [
      {
        tytul: "Strony",
        linki: [
          l("/strony-www"),
          l("/landing-z-platnoscia"),
          l("/mail-firmowy"),
          l("/naprawa-wordpress"),
          l("/opieka-nad-strona"),
          l("/strona-po-wlamaniu"),
          l("/naprawa-https"),
        ],
      },
      {
        tytul: "Strony dla branż",
        linki: [
          ...(
            [
              ["restauracji", "Restauracja"],
              ["firmy-budowlanej", "Firma budowlana"],
              ["warsztatu-samochodowego", "Warsztat samochodowy"],
              ["salonu-kosmetycznego", "Salon kosmetyczny"],
              ["dentysty", "Dentysta"],
              ["kancelarii", "Kancelaria"],
            ] as const
          ).map(([slug, nazwa]) => ({
            ...l(`/strona-internetowa-dla-${slug}`),
            nazwa,
          })),
          { href: "/strony-www#branze", nazwa: "Wszystkie branże" },
        ],
      },
      {
        tytul: "Sprawdź swoją stronę",
        linki: [
          l("/audyt-strony"),
          l("/audyt-sklepu"),
          l("/widocznosc-w-google"),
          l("/widocznosc-w-ai"),
          l("/mapa-strony"),
          l("/audyt-poczty"),
        ],
      },
    ],
    kafel: {
      tytul: "Strona firmowa w 2 dni za 1\u00a0050\u00a0zł",
      opis: "Do 5 podstron, hosting w cenie, cena stała. Landing page od 490 zł.",
      href: "/strony-www",
      cta: "Zobacz ofertę",
    },
  },
  {
    id: "automatyzacja",
    etykieta: nazwaFilaru("/automatyzacja-procesow-biznesowych")!,
    krotko: "Automatyzacja",
    href: "/automatyzacja-procesow-biznesowych",
    kolumny: [
      {
        tytul: "CRM i leady",
        linki: [
          l("/wlasny-crm"),
          l("/pakiet-formularz-crm-mail", "1 200 zł"),
          l("/automatyzacja-leadow-crm"),
          l("/automatyczne-przypisywanie-leadow"),
          l("/automatyzacja-follow-up"),
          l("/automatyzacja-formularza-do-pipedrive"),
          l("/raportowanie-z-pipedrive"),
        ],
      },
      {
        tytul: "Automatyzacje",
        linki: [
          l("/automatyzacja-procesow-biznesowych"),
          l("/automatyzacja-raportowania"),
          l("/automatyzacja-ai"),
          l("/automatyzacja-pipedrive"),
          l("/automatyzacja-salesforce"),
          l("/pogotowie-automatyzacji"),
        ],
      },
      {
        tytul: "n8n i integracje",
        linki: [
          l("/n8n"),
          l("/n8n-dla-crm"),
          l("/wdrozenie-n8n-cena"),
          l("/integracje-api"),
          l("/integracja-crm-z-erp"),
          l("/scraping-danych"),
        ],
      },
      {
        tytul: "Branże",
        linki: [
          l("/automatyzacja-dla-ecommerce"),
          l("/automatyzacja-dla-biur-rachunkowych"),
          l("/automatyzacja-dla-agencji-marketingowych"),
          l("/automatyzacja-crm-leasing"),
          l("/crm-dla-posrednikow-kredytowych"),
          l("/audyt-marz"),
          l("/kontrola-paliwa"),
        ],
      },
    ],
    kafel: {
      tytul: "Własny CRM, wdrożenie 1\u00a0zł",
      opis: "Wdrożenie 1 zł, abonament od 499 zł miesięcznie.",
      href: "/wlasny-crm",
      cta: "Zobacz CRM",
    },
  },
  {
    id: "narzedzia",
    etykieta: "Darmowe narzędzia",
    href: "/narzedzia",
    kolumny: [
      {
        tytul: "Firma i rejestry",
        linki: [
          l("/sprawdzenie-nip"),
          l("/sprawdz-kontrahenta"),
          l("/czujka-rejestrowa"),
          l("/analiza-lokalizacji"),
          l("/audyt-kurierski"),
        ],
      },
      {
        tytul: "KSeF i e-Doręczenia",
        linki: [
          l("/faktury-z-excela-do-ksef"),
          l("/ksef-integracja"),
          l("/ksef-2027"),
          l("/numer-ksef"),
          l("/e-doreczenia-integracja"),
          l("/e-doreczenia-dla-firm"),
          l("/szablony"),
        ],
      },
      {
        tytul: "Koszty i audyty",
        linki: [
          l("/sygnaly-automatyzacji"),
          l("/porownanie"),
          l("/tansze-automatyzacje"),
          l("/koszt-recznej-obslugi-leadow"),
          l("/audyt-crm"),
          l("/audyt-chatbota"),
          l("/audyt-google-ads"),
        ],
      },
    ],
    kafel: {
      tytul: "Wszystkie narzędzia",
      opis: "Darmowe sprawdzenia bez rejestracji, wynik w minutę.",
      href: "/narzedzia",
      cta: "Zobacz listę",
    },
  },
  {
    id: "produkty",
    etykieta: "Kup od ręki od 19 zł",
    href: "/produkty",
    kolumny: [
      {
        tytul: "Na stronę",
        linki: [
          l("/formularz-leadow", "49 zł/mies."),
          l("/czat-ai-na-strone", "99 zł/mies."),
          l("/rezerwacje-online", "39 zł/mies."),
          l("/kalkulator-wyceny", "49 zł/mies."),
          l("/widget-opinii", "39 zł/mies."),
          l("/baner-cookies", "29 zł/mies."),
        ],
      },
      {
        tytul: "Leady",
        linki: [
          l("/odpowiedz-na-leada", "29 zł/mies."),
          l("/ocena-leada-ai", "29 zł/mies."),
          l("/dane-firmy-z-nip", "19 zł/mies."),
          l("/zamowienia-publiczne-bzp", "49 zł/mies."),
          l("/czujka-rejestrowa", "od 99 zł/mies."),
        ],
      },
      {
        tytul: "Opinie i Google",
        linki: [
          l("/prosba-o-opinie-google", "29 zł/mies."),
          l("/ankieta-nps", "29 zł/mies."),
          l("/profil-firmy-google", "349 zł/mies."),
          l("/benchmarking-konkurencji", "od 39 zł/mies."),
        ],
      },
    ],
    kafel: {
      tytul: "Raport o kontrahencie, 19 zł",
      opis: "Wykaz VAT, KRS i MSiG w jednym PDF na Twój e-mail. Płacisz online.",
      href: "/raport-kontrahenta",
      cta: "Kup za 19 zł",
    },
  },
  {
    id: "cennik",
    etykieta: "Cennik",
    href: "/produkty",
    kolumny: [
      {
        tytul: "W abonamencie",
        linki: [
          l("/strony-www", "opieka od 300 zł/mies."),
          l("/profil-firmy-google", "349 zł/mies."),
          l("/benchmarking-konkurencji", "od 39 zł/mies."),
          l("/wlasny-crm", "od 499 zł/mies."),
        ],
      },
      {
        tytul: "Jednorazowo",
        linki: [
          l("/audyt-strony", "0 zł"),
          l("/pogotowie-automatyzacji", "diagnoza 49 zł"),
          l("/integracje-api", "wpięcie w CRM 299 zł"),
          l("/automatyzacja-leadow-crm", "od 900 zł"),
          l("/wdrozenie-n8n-cena", "od 790 zł"),
        ],
      },
    ],
    kafel: {
      tytul: "Pełny cennik",
      opis: "Abonamenty bez opłaty za wdrożenie i prace jednorazowe z ceną z góry.",
      href: "/produkty",
      cta: "Zobacz cennik",
    },
  },
  {
    id: "wiedza",
    etykieta: "Strefa wiedzy",
    href: "/strefa-wiedzy",
    kolumny: [
      { tytul: "Kategorie", linki: kategorie.slice(0, polowa) },
      { tytul: " ", linki: kategorie.slice(polowa) },
      {
        tytul: "Na start",
        linki: [
          l("/slownik"),
          l("/czas-reakcji-na-leada"),
          l("/crm-jako-system-pracy"),
          l("/strefa-wiedzy/automatyzacja-vs-zatrudnienie"),
        ],
      },
    ],
    kafel: {
      tytul: "Wszystkie artykuły",
      opis: "Krótko o KSeF, CRM, automatyzacji i stronach.",
      href: "/strefa-wiedzy",
      cta: "Czytaj",
    },
  },
  {
    id: "o-nas",
    etykieta: "O nas",
    href: "/jak-pracuje",
    kolumny: [
      {
        tytul: "O nas",
        linki: [
          l("/realizacje"),
          l("/case-study"),
          l("/jak-pracuje"),
          l("/dla-zespolu"),
          l("/pilotaz"),
        ],
      },
      {
        tytul: "Ta strona",
        linki: [l("/jak-zbudowana"), l("/zmiany"), l("/kontakt")],
      },
    ],
    kafel: {
      tytul: "Napisz do nas",
      opis: "Odpisujemy z ceną i terminem, w godz. 11–24.",
      href: "/kontakt",
      cta: "Kontakt",
    },
  },
];

/** Jedno zdanie pod nazwą linku w panelu menu. */
for (const p of MENU)
  for (const k of p.kolumny)
    if (k.linki.length > 7)
      throw new Error(
        `Menu „${p.etykieta}”, kolumna „${k.tytul}”: ${k.linki.length} linków, limit 7. Nowy produkt dopisz do /produkty albo do innej kolumny.`,
      );

export const OPIS_MENU: Record<string, string> = {
  "/strony-www": "Nowa strona albo naprawa obecnej",
  "/landing-z-platnoscia": "Sprzedaż od razu, płatność na stronie",
  "/opieka-nad-strona": "Poprawki i monitoring od 300 zł/mies.",
  "/naprawa-wordpress": "Błąd krytyczny i biały ekran naprawione",
  "/strona-po-wlamaniu": "Czyścimy, łatamy i stawiamy na nogi",
  "/mail-firmowy": "Adres w domenie, poczta bez spamu",
  "/naprawa-https": "Koniec z ostrzeżeniem w przeglądarce",
  "/kody-qr": "Kody QR, które liczą skany",
  "/audyt-strony": "Wynik w kilkanaście sekund, z ceną naprawy",
  "/audyt-sklepu": "Kategoria, produkt, koszyk i płatności",
  "/widocznosc-w-google": "Czy Google w ogóle Cię widzi",
  "/profil-firmy-google": "Wizytówka w Mapach, 349 zł/mies.",
  "/benchmarking-konkurencji": "Co zmienia konkurencja, od 39 zł/mies.",
  "/dane-firmy-z-nip": "Nazwa, adres, KRS i branża z NIP, 19 zł/mies.",
  "/ankieta-nps": "Wynik NPS od klientów, 29 zł/mies.",
  "/rezerwacje-online": "Klienci sami wybierają termin, 39 zł/mies.",
  "/zamowienia-publiczne-bzp": "Nowe przetargi z BZP co rano, 49 zł/mies.",
  "/czat-ai-na-strone":
    "Czat odpowiada klientom z Twoich informacji, 99 zł/mies.",
  "/kalkulator-wyceny": "Kalkulator cen na Twojej stronie, 49 zł/mies.",
  "/baner-cookies": "Lekki baner zgód z Consent Mode v2, 29 zł/mies.",
  "/widget-opinii": "Klikalne opinie z Google, Facebooka i innych, 39 zł/mies.",
  "/prosba-o-opinie-google": "Mail z prośbą o opinię w Google, 29 zł/mies.",
  "/formularz-leadow": "Formularz na stronę i lista zgłoszeń, 49 zł/mies.",
  "/ocena-leada-ai": "Gorący, ciepły, zimny: ocena zgłoszenia, 29 zł/mies.",
  "/odpowiedz-na-leada": "Mail z ofertą w minutę po zgłoszeniu, 29 zł/mies.",
  "/widocznosc-w-ai": "Czy ChatGPT poleca Twoją firmę",
  "/mapa-strony": "Mapa dla Google bez błędów",
  "/audyt-poczty": "SPF, DKIM, DMARC w jednym sprawdzeniu",
  "/wlasny-crm": "Lead trafia sam do handlowca",
  "/automatyzacja-leadow-crm": "Formularz, CRM, zadanie, raport",
  "/automatyczne-przypisywanie-leadow": "Każdy lead od razu ma opiekuna",
  "/automatyzacja-follow-up": "Przypomnienia, które wysyłają się same",
  "/automatyzacja-formularza-do-pipedrive": "Formularz prosto do Pipedrive",
  "/raportowanie-z-pipedrive": "Raport sprzedaży bez Excela",
  "/automatyzacja-procesow-biznesowych": "Jeden proces od początku do końca",
  "/automatyzacja-raportowania": "Raporty składają się same",
  "/automatyzacja-ai": "AI czyta, streszcza i odpowiada",
  "/automatyzacja-pipedrive": "Pipedrive, który pracuje za zespół",
  "/automatyzacja-salesforce": "Salesforce bez ręcznego klikania",
  "/pogotowie-automatyzacji": "Stanęła integracja? Naprawiamy",
  "/n8n": "Scenariusze w n8n pod klucz",
  "/n8n-dla-crm": "n8n spięty z Twoim CRM",
  "/wdrozenie-n8n-cena": "Ile kosztuje wdrożenie n8n",
  "/integracje-api": "Systemy, które same się dogadują",
  "/integracja-crm-z-erp": "CRM i ERP bez przepisywania",
  "/scraping-danych": "Dane z miejsc bez eksportu",
  "/automatyzacja-dla-ecommerce": "Zamówienia, stany, zwroty",
  "/automatyzacja-dla-biur-rachunkowych": "Dokumenty i KSeF bez przepisywania",
  "/automatyzacja-dla-agencji-marketingowych": "Raporty dla klientów same",
  "/automatyzacja-crm-leasing": "Wnioski i oferty szybciej",
  "/crm-dla-posrednikow-kredytowych": "Demo: sprawa kredytowa w CRM",
  "/audyt-marz": "Gdzie sklep traci na marży",
  "/kontrola-paliwa": "Tankowania zestawione z trasą",
  "/sprawdzenie-nip": "VAT, rachunek i status w sekundę",
  "/sprawdz-kontrahenta": "Zanim wyślesz towar na kredyt",
  "/czujka-rejestrowa": "Alarm, gdy kontrahent znika",
  "/analiza-lokalizacji": "Czy punkt ma klientów w okolicy",
  "/audyt-kurierski": "Nadpłaty na fakturach kurierów",
  "/faktury-z-excela-do-ksef": "Bez programu do faktur, 49 zł/mies.",
  "/ksef-integracja": "Faktury do KSeF z Twojego systemu",
  "/ksef-2027": "Lista rzeczy do zrobienia przed KSeF",
  "/numer-ksef": "Sprawdź numer faktury w KSeF",
  "/e-doreczenia-integracja": "Skrzynka e-Doręczeń w Twoim systemie",
  "/e-doreczenia-dla-firm": "Tysiące pism z ADE w obiegu dokumentów",
  "/szablony": "Brief i checklisty do pobrania",
  "/sygnaly-automatyzacji": "Czy automatyzacja się zwróci",
  "/porownanie": "FluxLab, SaaS, Zapier, etat czy Excel",
  "/tansze-automatyzacje": "Ile przepłacasz za Zapiera",
  "/koszt-recznej-obslugi-leadow": "Ile kosztuje ręczna praca",
  "/audyt-crm": "Czy CRM pomaga, czy przeszkadza",
  "/audyt-chatbota": "Czy chatbot nie zmyśla",
  "/audyt-google-ads": "Budżet przepalany na złe frazy",
  "/slownik": "KSeF, DMARC, webhook po ludzku",
  "/czas-reakcji-na-leada": "Dlaczego liczy się 15 minut",
  "/crm-jako-system-pracy": "CRM, który zespół lubi",
  "/strefa-wiedzy/automatyzacja-vs-zatrudnienie":
    "Kalkulator: automat czy etat",
  "/realizacje": "Strony i wdrożenia przed i po",
  "/case-study": "Gotowe przepływy krok po kroku",
  "/jak-pracuje": "Od zapytania do wdrożenia",
  "/dla-zespolu": "Jedna strona do przesłania w firmie",
  "/pilotaz": "Pilotaż CRM na start",
  "/jak-zbudowana": "Technologia tej strony",
  "/zmiany": "Co zmieniliśmy ostatnio",
  "/kontakt": "Odpisujemy w godz. 11–24",
};
