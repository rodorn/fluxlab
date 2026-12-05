export interface ChecklistaDef {
  id: string;
  nazwa: string;
  krotko: string;
  tytulDok: string;
  plik: string;
  naglowek: { id: string; etykieta: string }[];
  sekcje: { id: string; tytul: string; punkty: string[] }[];
  uwaga: string;
}

export const CHECKLISTY: ChecklistaDef[] = [
  {
    id: "onboarding",
    nazwa: "Onboarding pracownika",
    krotko: "Od podpisania umowy do rozmowy po 90 dniach",
    tytulDok: "CHECKLISTA ONBOARDINGU PRACOWNIKA",
    plik: "checklista-onboardingu",
    naglowek: [
      { id: "osoba", etykieta: "Imię i nazwisko" },
      { id: "stanowisko", etykieta: "Stanowisko" },
      { id: "start", etykieta: "Data startu" },
      { id: "opiekun", etykieta: "Opiekun" },
    ],
    uwaga: "Wymagania kadrowe i formalne sprawdź w aktualnych przepisach albo u księgowej.",
    sekcje: [
      {
        id: "przed",
        tytul: "Przed pierwszym dniem",
        punkty: [
          "Umowa podpisana, dokumenty kadrowe zebrane",
          "Zgłoszenie do ubezpieczeń i inne formalności załatwione zgodnie z przepisami",
          "Skierowanie na badania lekarskie, jeśli wymagane",
          "Wiadomość powitalna: godzina, miejsce, dress code, kto czeka, parking",
          "Sprzęt przygotowany (komputer, telefon, słuchawki, biurko)",
          "Konta i dostępy założone (mail, komunikator, CRM, dysk, system do zadań)",
          "Zespół poinformowany o nowej osobie i jej roli",
        ],
      },
      {
        id: "dzien1",
        tytul: "Pierwszy dzień",
        punkty: [
          "Powitanie przez przełożonego i krótkie oprowadzenie",
          "Szkolenie BHP i zapoznanie z regulaminami",
          "Przekazanie sprzętu, kluczy, kart dostępu (potwierdzone protokołem)",
          "Lunch lub kawa z zespołem",
          "Omówienie zakresu obowiązków i planu pierwszego tygodnia",
          "Pierwsze, proste zadanie, które można skończyć tego samego dnia",
        ],
      },
      {
        id: "tydzien1",
        tytul: "Pierwszy tydzień",
        punkty: [
          "Przekazanie opiekuna (buddy) i ustalenie, o co można go pytać",
          "Spotkania z kluczowymi osobami z zespołu",
          "Dokumentacja procesów, wewnętrzne zasady i słownik skrótów",
          "Szkolenie z narzędzi pracy",
          "Rozmowa podsumowująca pierwszy tydzień (co jest jasne, co nie)",
        ],
      },
      {
        id: "dni90",
        tytul: "30, 60 i 90 dni",
        punkty: [
          "Cele na pierwsze 30 dni zapisane i omówione",
          "Rozmowa po 30 dniach: opinia obu stron, korekta planu",
          "Rozmowa po 60 dniach: samodzielność, szkolenia dodatkowe",
          "Rozmowa po 90 dniach: ocena, plan rozwoju, ewentualne zmiany zakresu",
        ],
      },
    ],
  },
  {
    id: "rodo",
    nazwa: "RODO dla małej firmy",
    krotko: "Przegląd danych osobowych raz w roku",
    tytulDok: "CHECKLISTA RODO DLA MAŁEJ FIRMY",
    plik: "checklista-rodo",
    naglowek: [
      { id: "firma", etykieta: "Firma" },
      { id: "data", etykieta: "Data przeglądu" },
      { id: "osoba", etykieta: "Osoba odpowiedzialna" },
    ],
    uwaga: "Lista porządkuje przegląd, nie zastępuje oceny prawnej. W wątpliwych sprawach skonsultuj się z prawnikiem.",
    sekcje: [
      {
        id: "porzadek",
        tytul: "1. Porządek w danych",
        punkty: [
          "Spisane kategorie danych osobowych (klienci, pracownicy, kandydaci, kontrahenci)",
          "Dla każdej kategorii określony cel i podstawa przetwarzania",
          "Ustalone okresy przechowywania i sposób usuwania danych",
          "Rejestr czynności przetwarzania (jeśli wymagany lub prowadzony dobrowolnie)",
        ],
      },
      {
        id: "informowanie",
        tytul: "2. Informowanie osób",
        punkty: [
          "Klauzula informacyjna w formularzach i umowach",
          "Klauzula dla kandydatów do pracy",
          "Polityka prywatności i informacja o cookies na stronie internetowej",
          "Zgody tam, gdzie są potrzebne (np. marketing), zapisywane z datą i treścią",
        ],
      },
      {
        id: "podwykonawcy",
        tytul: "3. Podwykonawcy",
        punkty: [
          "Lista podmiotów przetwarzających dane na Twoje zlecenie (księgowość, hosting, mailing, CRM)",
          "Podpisane umowy powierzenia przetwarzania",
          "Sprawdzone zabezpieczenia i lokalizacja danych u podwykonawców",
        ],
      },
      {
        id: "bezpieczenstwo",
        tytul: "4. Bezpieczeństwo",
        punkty: [
          "Hasła, uwierzytelnianie dwuskładnikowe, aktualizacje oprogramowania",
          "Kopie zapasowe i test odtwarzania",
          "Ograniczone uprawnienia (każdy widzi tylko to, co potrzebuje)",
          "Zabezpieczone dokumenty papierowe i zasady czystego biurka",
          "Upoważnienia i krótkie szkolenie dla pracowników",
        ],
      },
      {
        id: "prawa",
        tytul: "5. Prawa osób i incydenty",
        punkty: [
          "Procedura odpowiedzi na wnioski o dostęp, sprostowanie, usunięcie",
          "Procedura zgłaszania i oceny incydentów, rejestr naruszeń",
          "Wyznaczona osoba kontaktowa w sprawach danych",
        ],
      },
      {
        id: "przeglad",
        tytul: "6. Przegląd",
        punkty: ["Przegląd dokumentacji co najmniej raz w roku", "Aktualizacja po zmianie procesów, narzędzi lub dostawców"],
      },
    ],
  },
  {
    id: "zamkniecie-miesiaca",
    nazwa: "Zamknięcie miesiąca",
    krotko: "Dokumenty dla księgowej bez gonienia w ostatniej chwili",
    tytulDok: "CHECKLISTA ZAMKNIĘCIA MIESIĄCA",
    plik: "checklista-zamkniecia-miesiaca",
    naglowek: [
      { id: "firma", etykieta: "Firma" },
      { id: "miesiac", etykieta: "Miesiąc" },
      { id: "wykonal", etykieta: "Wykonał" },
      { id: "data", etykieta: "Data" },
    ],
    uwaga: "Terminy rozliczeń i dokumenty ustal z własną księgową.",
    sekcje: [
      {
        id: "sprzedaz",
        tytul: "Sprzedaż",
        punkty: [
          "Wszystkie faktury sprzedaży wystawione i numeracja ciągła",
          "Sprzedaż z kasy, sklepu internetowego lub platform dopasowana do faktur",
          "Lista należności: kto zalega, o ile i od kiedy",
          "Przypomnienia wysłane do klientów po terminie",
          "Korekty i zwroty zapisane",
        ],
      },
      {
        id: "koszty",
        tytul: "Koszty",
        punkty: [
          "Faktury kosztowe zebrane (mail, papier, aplikacje, abonamenty)",
          "Opisane: cel kosztu, projekt lub dział",
          "Paragony i rachunki dopasowane do wydatków z karty",
          "Delegacje i rozliczenia podróży gotowe",
          "Zobowiązania wobec dostawców: terminy płatności sprawdzone",
        ],
      },
      {
        id: "bank",
        tytul: "Bank i gotówka",
        punkty: [
          "Wyciągi bankowe pobrane za cały miesiąc",
          "Każda wpłata i wypłata dopasowana do dokumentu",
          "Raport kasowy, jeśli firma ma kasę",
          "Saldo w systemie zgadza się z saldem w banku",
        ],
      },
      {
        id: "kadry",
        tytul: "Kadry i zlecenia",
        punkty: [
          "Listy płac i rachunki zleceniobiorców gotowe",
          "Zmiany w zatrudnieniu zgłoszone księgowej (nowi, odchodzący, urlopy)",
          "Umowy zleceń i dzieł zapisane w teczce",
        ],
      },
      {
        id: "przekazanie",
        tytul: "Przekazanie i przegląd",
        punkty: [
          "Komplet dokumentów wysłany do księgowej do ustalonego dnia",
          "Sprawdzony wynik miesiąca: przychód, koszty, zysk",
          "Zaplanowane płatności podatków i składek",
          "Notatka: co poszło nie tak i co poprawić w kolejnym miesiącu",
        ],
      },
    ],
  },
];
