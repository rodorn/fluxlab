export interface OpisFormularza {
  podpowiedzi: string[];
  placeholder: string;
}

const OGOLNY: OpisFormularza = {
  podpowiedzi: [
    "Nowa strona",
    "Sklep internetowy",
    "Automatyzacja",
    "Połączenie z CRM",
    "Raporty",
    "Nie wiem, doradźcie",
  ],
  placeholder: "Jedno zdanie, np. „strona dla firmy budowlanej”",
};

export const OPIS_STRONY: OpisFormularza = {
  podpowiedzi: [
    "Nie mam jeszcze strony",
    "Mam stronę do wymiany",
    "Mam domenę",
    "Mam logo i zdjęcia",
  ],
  placeholder: "Jedno zdanie, np. „strona dla firmy budowlanej z cennikiem”",
};

/** Formularz bez wpisu poniżej nie pokazuje podpowiedzi, bo ogólne
 *  („Nowa strona”, „Sklep internetowy”) nie pasują do strony jednej usługi. */
const NEUTRALNY: OpisFormularza = {
  podpowiedzi: [],
  placeholder: "Jedno zdanie wystarczy, o resztę dopytamy",
};

const OPISY: Record<string, OpisFormularza> = {
  home: OGOLNY,
  narzedzia_wycena: OGOLNY,
  diagnosis_web: OPIS_STRONY,
  diagnosis_landing: {
    podpowiedzi: ["Pod reklamy Google", "Pod reklamy na Facebooku", "Zapisy na wydarzenie", "Jeden produkt"],
    placeholder: "Co ma sprzedawać landing i skąd będzie ruch?",
  },
  diagnosis_lp_leadow: {
    podpowiedzi: ["Pipedrive", "HubSpot", "Inny CRM", "Nie mamy CRM"],
    placeholder: "np. leady z formularza i Facebooka, przepisujemy je do Pipedrive",
  },
  diagnosis_pipedrive: {
    podpowiedzi: ["Leady z formularza", "Przypomnienia po ofercie", "Raport sprzedaży", "Faktury"],
    placeholder: "np. leady z maila przepisujemy ręcznie do Pipedrive",
  },
  diagnosis_salesforce: {
    podpowiedzi: ["Leady z formularza", "Przypomnienia po ofercie", "Raport sprzedaży", "Połączenie z ERP"],
    placeholder: "np. handlowcy ręcznie przepisują zamówienia do ERP",
  },
  diagnosis_raport: {
    podpowiedzi: ["Excel", "CRM", "Google Ads", "Google Analytics", "Program do faktur"],
    placeholder: "np. co poniedziałek składam sprzedaż z CRM i Excela",
  },
  diagnosis_procesy: {
    podpowiedzi: ["Faktury", "Zapytania od klientów", "Zamówienia", "Raporty"],
    placeholder: "np. przepisywanie zamówień z maila do programu",
  },
  diagnosis_ai: {
    podpowiedzi: ["Odpowiedzi na maile", "Czytanie dokumentów", "Obsługa zapytań", "Oferty"],
    placeholder: "np. codziennie czytamy 50 maili i wpisujemy dane do arkusza",
  },
  diagnosis_api: {
    podpowiedzi: ["Formularz z CRM", "Sklep z fakturami", "Allegro", "CRM z ERP"],
    placeholder: "np. WooCommerce i Fakturownia",
  },
  diagnosis_n8n: {
    podpowiedzi: ["Nowe wdrożenie", "Naprawa scenariusza", "Przejście z Make lub Zapiera", "Serwer i opieka"],
    placeholder: "np. zamówienia ze sklepu do CRM, ok. 200 dziennie",
  },
  diagnosis_zapier_make: {
    podpowiedzi: ["Nowy scenariusz", "Naprawa scenariusza", "Za wysoki rachunek", "Przejście na n8n"],
    placeholder: "np. formularz, Google Sheets i mail do klienta",
  },
  diagnosis_scraping: {
    podpowiedzi: ["Ceny konkurencji", "Lista firm", "Ogłoszenia", "Raz", "Co tydzień"],
    placeholder: "Adres strony i jakie dane, np. nazwa i cena produktu",
  },
  ksef_2027_wycena: {
    podpowiedzi: ["Odbiór faktur kosztowych", "Wystawianie faktur", "Faktury z Excela", "Połączenie z ERP"],
    placeholder: "np. ok. 100 faktur miesięcznie, wystawiamy w Excelu",
  },
  edoreczenia: {
    podpowiedzi: ["Obieg dokumentów", "CRM", "Skrzynka mailowa", "Kilka spółek"],
    placeholder: "np. 40 pism miesięcznie, chcemy je w obiegu dokumentów",
  },
  ksef: {
    podpowiedzi: ["ERP", "Sklep internetowy", "Własny program", "Excel"],
    placeholder: "np. faktury wystawiamy w Subiekcie, ok. 100 miesięcznie",
  },
  diagnosis_oze: {
    podpowiedzi: ["Pompa ciepła", "Fotowoltaika", "Magazyn energii", "Zapytania do CRM"],
    placeholder: "np. kalkulator pomp ciepła, zapytania na maila handlowca",
  },
  order_sprawdz_auto: {
    podpowiedzi: ["Price-check, 5 zł", "Pełny raport, 15 zł"],
    placeholder: "Link do ogłoszenia z Otomoto lub OLX",
  },
  order_import_radar: {
    podpowiedzi: [],
    placeholder: "Link do oferty albo budżet i typ auta",
  },
  order_sprawdz_kontrahenta: {
    podpowiedzi: [],
    placeholder: "NIP firmy, numer konta, adres strony",
  },
  order_audyt_google_ads: {
    podpowiedzi: [],
    placeholder: "np. budżet 3 000 zł miesięcznie, kampanie od pół roku",
  },
};

export function opisFormularza(formId: string): OpisFormularza {
  return OPISY[formId] ?? NEUTRALNY;
}
