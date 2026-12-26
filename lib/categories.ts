import { poradnikiKategorie } from "@/lib/poradniki";

export interface Article {
  href: string;
  title: string;
  description: string;
  /** Strona spoza katalogu strefy wiedzy: nie ma pliku okładki, pokazujemy rysowaną. */
  bezOkladki?: true;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  /** Akapity wstępne nad listą artykułów, jeśli kategoria ich wymaga. */
  wstep?: string[];
  articles: Article[];
}

export const categories: Category[] = [
  {
    name: "Procesy",
    slug: "procesy",
    description:
      "Artykuły o automatyzacji procesów biznesowych, czym jest, jak liczyć ROI i od czego zacząć.",
    articles: [
      {
        href: "/strefa-wiedzy/konwersje-pokazuja-zero",
        title: "Licznik konwersji pokazuje zero, a zgłoszenia przychodzą",
        description:
          "Cztery przyczyny, przez które analityka nie widzi zgłoszeń docierających na skrzynkę, i kwadrans na rozstrzygnięcie, która to.",
      },
      {
        href: "/strefa-wiedzy/co-to-jest-automatyzacja-procesow-biznesowych",
        title: "Co to jest automatyzacja procesów biznesowych?",
        description:
          "Praktyczny przewodnik, czym jest, gdzie daje efekt i od czego zacząć.",
      },
      {
        href: "/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen",
        title: "Narzędzie do automatyzacji rozliczeń",
        description: "Excel, Make, Zapier czy własny skrypt: jak wybrać poziom do skali rozliczeń.",
      },
      {
        href: "/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji",
        title: "Jak policzyć ROI z automatyzacji",
        description:
          "Prosty model bez marketingowej mgły: czas, koszt pracy, błędy i skala procesu.",
      },
      {
        href: "/strefa-wiedzy/automatyzacja-vs-zatrudnienie",
        title: "Automatyzacja vs zatrudnienie, co się bardziej opłaca",
        description:
          "Realne koszty, ryzyka, framework decyzji i praktyczne scenariusze dla firm B2B.",
      },
    ],
  },
  {
    name: "CRM",
    slug: "crm",
    description:
      "Wszystko o automatyzacji CRM, wdrożenie, porządkowanie procesu sprzedaży i integracja z innymi systemami.",
    articles: [
      {
        href: "/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac",
        title: "Automatyzacja CRM z AI, od czego zacząć",
        description:
          "Audyt procesu, leady, zadania, statusy i pierwsze wdrożenia.",
      },
      {
        href: "/strefa-wiedzy/jak-uporzadkowac-proces-sprzedazy-w-crm",
        title: "Jak uporządkować proces sprzedaży w CRM",
        description:
          "Etapy, kryteria przejścia, pola obowiązkowe i raportowanie.",
      },
      {
        href: "/strefa-wiedzy/jak-polaczyc-crm-z-innymi-systemami",
        title: "Jak połączyć CRM z innymi systemami",
        description:
          "Model wdrożenia, najczęstsze błędy i jedno źródło prawdy.",
      },
      {
        href: "/strefa-wiedzy/pipedrive-vs-salesforce",
        title: "Pipedrive vs Salesforce, które CRM wybrać",
        description:
          "Porównanie cen, funkcji i modelu danych. Dla kogo Pipedrive, a dla kogo Salesforce.",
      },
      {
        href: "/strefa-wiedzy/hubspot-vs-pipedrive",
        title: "HubSpot vs Pipedrive, co wybrać",
        description:
          "Freemium HubSpot kontra prostota Pipedrive. Pricing, skalowanie, realne koszty.",
      },
      {
        href: "/strefa-wiedzy/crm-dla-jednoosobowej-firmy",
        title: "CRM dla jednoosobowej firmy",
        description:
          "Czy solo-firma potrzebuje CRM. Pipedrive, HubSpot Free, Folk, co wybrać i kiedy.",
      },
      {
        href: "/strefa-wiedzy/salesforce-dla-malej-firmy",
        title: "Salesforce dla małej firmy, czy ma sens",
        description:
          "Starter Suite, Enterprise, koszty wdrożenia i typowe pułapki w MŚP.",
      },
      {
        href: "/strefa-wiedzy/lead-w-weekend-black-friday",
        title: "Lead w weekend po Black Friday",
        description:
          "Dyżur handlowca w domu, odpoczynek i które leady mają kogoś budzić.",
      },
      {
        href: "/strefa-wiedzy/przerwa-swiateczna-w-firmie",
        title: "Przerwa świąteczna w firmie",
        description:
          "Autoodpowiedź z datą powrotu, dyżur na pilne sprawy i lista zapytań na 7 stycznia.",
      },
    ],
  },
  {
    name: "Narzędzia",
    slug: "narzedzia",
    description:
      "Porównania narzędzi automatyzacji, Zapier, Make, n8n. Kiedy co wybrać w praktyce MŚP.",
    articles: [
      {
        href: "/strefa-wiedzy/wygasajace-domeny-jak-znalezc",
        title: "Wygasające domeny: jak znaleźć dobrą",
        description:
          "Skąd wiadomo, że domena wygasa, co sprawdzić w jej historii i kiedy lepiej wybrać wolną.",
      },
      {
        href: "/strefa-wiedzy/monitoring-konkurencji-co-sprawdzac",
        title: "Monitoring konkurencji: co sprawdzać",
        description:
          "Ceny, nowe usługi, opinie i szybkość stron: co obserwować i jak często.",
      },
      {
        href: "/strefa-wiedzy/zapier-vs-make",
        title: "Zapier vs Make, co wybrać w 2026",
        description:
          "Porównanie prostoty, elastyczności i kosztów. Praktyczne scenariusze MŚP.",
      },
      {
        href: "/strefa-wiedzy/n8n-vs-zapier",
        title: "n8n vs Zapier, kiedy warto przejść na self-hosting",
        description:
          "Open-source kontra SaaS. Koszt, kontrola danych, wymagania techniczne.",
      },
      {
        href: "/strefa-wiedzy/make-vs-n8n",
        title: "Make vs n8n, porównanie dla MŚP",
        description:
          "Koszt, elastyczność, krzywa nauki i lokalizacja danych w UE.",
      },
      {
        href: "/strefa-wiedzy/zapier-make-n8n-porownanie",
        title: "Zapier vs Make vs n8n, wielkie porównanie 2026",
        description:
          "Pełne porównanie trzech największych narzędzi automatyzacji, ceny, ograniczenia, rekomendacje.",
      },
      {
        href: "/strefa-wiedzy/panel-do-sesji-ai",
        title: "Kilkanaście sesji AI naraz: jak nad tym zapanować",
        description:
          "Stan rozmów, koszty i limity w jednym miejscu. Opis narzędzia z otwartym kodem.",
      },
      {
        href: "/zapier-make",
        title: "Zapier vs Make, porównanie i wdrożenie",
        description:
          "Porównanie platform automatyzacji i wdrożenie workflow dopasowanego do firmy.",
        bezOkladki: true,
      },
      {
        href: "/make-vs-n8n-crm",
        title: "Make czy n8n do automatyzacji CRM?",
        description:
          "Pięć typowych problemów i to, jak rozwiązuje je każde z narzędzi.",
        bezOkladki: true,
      },
    ],
  },
  {
    name: "Integracje",
    slug: "integracje",
    description:
      "Integracje API w firmie, kiedy warto, jakie problemy rozwiązują i jak je wdrożyć.",
    articles: [
      {
        href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto",
        title: "Integracje API w firmie, kiedy warto?",
        description:
          "Kiedy API ma sens, jakie problemy rozwiązuje i kiedy lepiej nie komplikować.",
      },
      {
        href: "/strefa-wiedzy/biala-lista-vat-nowe-api",
        title: "Biała lista VAT: nowy adres API do 1 grudnia 2026",
        description:
          "API wykazu podatników VAT działa pod adresem wykazpodatnikowvat.mf.gov.pl/api. Stary wl-api.mf.gov.pl działa do 1.12.2026. Co zmienić w ERP, CRM i automatyzacjach.",
      },
    ],
  },
  {
    name: "Badania",
    slug: "badania",
    description:
      "Nasze pomiary publicznych rejestrów i stron firm, każdy z metodą i zastrzeżeniami.",
    articles: [
      {
        href: "/strefa-wiedzy/co-jest-nie-tak-ze-stronami-dealerow",
        title: "Sprawdziliśmy 386 stron dealerów samochodowych",
        description:
          "Ile stron nie pozwala ustalić sprzedawcy, ile nie ma mapy strony i czyje naprawdę są te domeny. Pomiar z metodą i zastrzeżeniami.",
      },
      {
        href: "/strefa-wiedzy/czy-ai-widzi-strony-dealerow",
        title: "Czy asystenci AI widzą strony dealerów samochodowych",
        description:
          "Blokuje je 0,8 procent stron, ale ponad połowa w ogóle nie mówi maszynie, czym jest firma. Badanie na tych samych 386 domenach.",
      },
      {
        href: "/strefa-wiedzy/podszywanie-pod-salony-samochodowe",
        title: "Pod 84 procent salonów można się podszyć mailowo",
        description:
          "Badanie zabezpieczeń poczty na 386 domenach dealerskich. Komplet ochrony ma tylko szesnaście procent.",
      },
      {
        href: "/strefa-wiedzy/bledy-w-rejestrze-obiektow-hotelarskich",
        title: "Rządowy rejestr hoteli gubi Kraków i Warszawę",
        description:
          "Dwa błędy w publicznym rejestrze: pięćset wpisów bez województwa i znikające rekordy przy poprawnym liczniku.",
      },
      {
        href: "/ile-spolek-znika-z-krs",
        title: "Ile spółek dziennie znika z KRS bez likwidacji",
        description:
          "Codziennie aktualizowany licznik spółek kierowanych przez sąd do rozwiązania bez likwidacji, z Monitora Sądowego.",
        bezOkladki: true,
      },
      {
        href: "/dane-z-badan",
        title: "Dane z naszych badań do pobrania",
        description:
          "Zestawienia w CSV z badania 386 domen dealerskich, do pobrania bez rejestracji.",
        bezOkladki: true,
      },
    ],
  },
  {
    name: "Poczta",
    slug: "poczta",
    description:
      "Dlaczego firmowe maile trafiają do spamu i jak zabezpieczyć domenę przed podszyciem.",
    articles: [
      {
        href: "/strefa-wiedzy/jak-zabezpieczyc-firme-przed-wlamaniem",
        title: "Jak zabezpieczyć firmę przed włamaniem",
        description:
          "Przejęta poczta, podmieniony numer konta, okup za dane. Sześć tanich ruchów na jeden weekend, od największego efektu. Dane CERT Polska za 2025.",
      },
      {
        href: "/strefa-wiedzy/maile-trafiaja-do-spamu",
        title: "Dlaczego firmowe maile trafiają do spamu",
        description:
          "Najczęstsze przyczyny lądowania ofert i faktur w spamie oraz konkretne kroki naprawy.",
      },
      {
        href: "/strefa-wiedzy/podszywanie-sie-pod-firmowy-email",
        title: "Podszywanie się pod firmowy adres",
        description:
          "Jak ktoś obcy wysyła wiadomości z Twojej domeny i co ustawić, żeby przestał.",
      },
    ],
  },
  {
    name: "Raportowanie",
    slug: "raportowanie",
    description:
      "Jak zautomatyzować raportowanie i unikać najczęstszych błędów w raportowaniu sprzedaży.",
    articles: [
      {
        href: "/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie",
        title: "Jak zautomatyzować raportowanie w firmie",
        description:
          "Krok po kroku: definicje, źródła danych, automatyczne dostarczanie.",
      },
      {
        href: "/strefa-wiedzy/najczestsze-bledy-w-raportowaniu-sprzedazy",
        title: "Najczęstsze błędy w raportowaniu sprzedaży",
        description:
          "Złe definicje, rozjazd danych, vanity metrics i ręczne arkusze.",
      },
    ],
  },
  {
    name: "AI",
    slug: "ai",
    description:
      "Praktyczne zastosowania AI w firmie, klasyfikacja, streszczenia, wsparcie obsługi i framework decyzji.",
    wstep: [
      "AI w CRM czyta treść zapytania, streszcza ją i wypełnia pola, na przykład segment albo pilność leada. Nie decyduje o rabatach ani nie wysyła wiadomości do klienta bez człowieka. Nie naprawi też procesu, którego nie ma: najpierw przydział i follow-upy na regułach, AI tam, gdzie reguła nie wystarcza.",
      "Pojedynczy krok AI w istniejącym CRM to 900, 1 200 albo 1 500 zł. Więcej w artykule o AI w automatyzacji firm poniżej.",
    ],
    articles: [
      {
        href: "/strefa-wiedzy/ai-w-automatyzacji-firm",
        title: "AI w automatyzacji firm",
        description:
          "Praktyczne zastosowania: klasyfikacja, streszczenia, wsparcie obsługi.",
      },
      {
        href: "/strefa-wiedzy/kiedy-ai-ma-sens-a-kiedy-nie",
        title: "Kiedy AI ma sens, a kiedy nie",
        description:
          "Prosty framework decyzji: wolumen, powtarzalność, jakość danych.",
      },
    ],
  },
  {
    name: "KSeF",
    slug: "ksef",
    description:
      "Faktury w KSeF krok po kroku: wystawianie, faktury kosztowe, korekty, numer KSeF w przelewie i terminy na 2026 i 2027 rok.",
    wstep: [
      "Od 2026 roku faktury między firmami przechodzą przez KSeF (duże firmy od 1 lutego, pozostałe od 1 kwietnia), a od 1 stycznia 2027 obowiązek obejmuje też najmniejsze firmy i faktury z kas. Artykuły poniżej odpowiadają na pytania, które padają przy konkretnej fakturze: kiedy odliczyć VAT, jak wystawić zaliczkową albo korektę, co zrobić, gdy KSeF nie działa.",
      "Gdy faktur jest kilka miesięcznie, wystarczy darmowa Aplikacja Podatnika KSeF. Gdy ktoś przenosi je ręcznie, pomaga mail z fakturami kosztowymi za 29 zł miesięcznie, wystawianie z Excela za 49 zł albo integracja z programem od 1 900 zł.",
    ],
    articles: [
      {
        href: "/strefa-wiedzy/kiedy-odliczyc-vat-z-faktury-ksef",
        title: "Kiedy odliczyć VAT z faktury z KSeF",
        description:
          "Liczy się dzień nadania numeru KSeF, nie data wystawienia.",
      },
      {
        href: "/strefa-wiedzy/faktura-dla-kontrahenta-zagranicznego-ksef",
        title: "Faktura dla kontrahenta zagranicznego w KSeF",
        description: "Wystawiasz w KSeF, klientowi wysyłasz PDF z kodem QR.",
      },
      {
        href: "/strefa-wiedzy/ksef-jdg-zwolniona-z-vat",
        title: "KSeF w JDG zwolnionej z VAT",
        description:
          "Faktury dla firm w KSeF od 1 kwietnia 2026, mimo zwolnienia.",
      },
      {
        href: "/strefa-wiedzy/data-wystawienia-faktury-ksef",
        title: "Data wystawienia faktury w KSeF",
        description:
          "Faktura online jest wystawiona w dniu wysyłki do KSeF, nie nadania numeru.",
      },
      {
        href: "/strefa-wiedzy/faktura-vat-rr-ksef",
        title: "Faktura VAT RR w KSeF",
        description:
          "Dobrowolnie od 1 kwietnia 2026; obowiązek, gdy rolnik wskaże nabywcę.",
      },
      {
        href: "/strefa-wiedzy/uprawnienia-ksef",
        title: "Uprawnienia w KSeF",
        description:
          "Jak nadać dostęp pracownikowi i biuru rachunkowemu w 3 krokach.",
      },
      {
        href: "/strefa-wiedzy/zaw-fa-ksef",
        title: "ZAW-FA w spółce",
        description:
          "Jedna osoba w zgłoszeniu nadaje uprawnienia pozostałym; gdy odejdzie, nowe ZAW-FA.",
      },
      {
        href: "/strefa-wiedzy/faktura-do-paragonu-ksef",
        title: "Faktura do paragonu a KSeF",
        description:
          "Faktura z kasy poza KSeF do końca 2026; od 2027 dla firm już w KSeF.",
      },
      {
        href: "/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef",
        title: "Oznaczenie FP w KSeF",
        description:
          "Faktura do paragonu z oznaczeniem FP nie podwaja sprzedaży ani VAT.",
      },
      {
        href: "/strefa-wiedzy/limit-10-tys-poza-ksef",
        title: "Limit 10 tys. zł poza KSeF",
        description:
          "Faktura, którą przekraczasz 10 tys. zł w miesiącu, i wszystkie kolejne idą przez KSeF.",
      },
      {
        href: "/strefa-wiedzy/ocr-a-ksef",
        title: "OCR a KSeF",
        description:
          "Faktury z KSeF to gotowy plik XML, OCR zostaje przy dokumentach spoza systemu.",
      },
      {
        href: "/strefa-wiedzy/upo-w-ksef",
        title: "UPO w KSeF",
        description:
          "Urzędowe poświadczenie odbioru to dowód przyjęcia faktury, nie jej numer.",
      },
      {
        href: "/strefa-wiedzy/program-do-faktur-przed-ksef-2027",
        title: "Program do faktur przed KSeF 2027",
        description:
          "Pięć rzeczy, które zależą od programu: wersja z KSeF 2.0, logowanie, uprawnienia, dokumenty i UPO.",
      },
      {
        href: "/strefa-wiedzy/token-ksef",
        title: "Token KSeF: do kiedy ważny",
        description:
          "Token sprzed 2027 roku działa do 30.11.2027, nowe są ważne do 365 dni. Terminy z rozporządzenia.",
      },
      {
        href: "/strefa-wiedzy/certyfikat-ksef",
        title: "Certyfikat KSeF",
        description:
          "Bez certyfikatu typu offline nie wystawisz faktury w awarii KSeF; wyrób go wcześniej.",
      },
      {
        href: "/strefa-wiedzy/proforma-ksef",
        title: "Proforma a KSeF",
        description:
          "Proforma nie jest fakturą i zostaje poza KSeF; fakturę wystawiasz po zapłacie.",
      },
      {
        href: "/strefa-wiedzy/faktura-wewnetrzna-ksef",
        title: "Faktura wewnętrzna a KSeF",
        description:
          "Faktura wewnętrzna nie jest fakturą w rozumieniu ustawy i zostaje poza KSeF; w JPK typ WEW.",
      },
      {
        href: "/strefa-wiedzy/gutschrift-ksef",
        title: "Gutschrift a KSeF",
        description:
          "Bez umowy o samofakturowanie to nie faktura; własną wystawiasz w KSeF.",
      },
      {
        href: "/strefa-wiedzy/zalacznik-do-faktury-ksef",
        title: "Załącznik do faktury w KSeF",
        description:
          "Tylko XML i po zgłoszeniu w e-US; PDF i protokół wysyłasz osobno.",
      },
      {
        href: "/strefa-wiedzy/numeracja-faktur-ksef-2027",
        title: "Numeracja faktur w KSeF w 2027",
        description: "Numer bez roku da w 2027 błąd 440, duplikat faktury.",
      },
      {
        href: "/strefa-wiedzy/numer-ksef-w-przelewie",
        title: "Numer KSeF w przelewie od 2027",
        description: "Od 1.01.2027 numer KSeF albo zbiorczy identyfikator w tytule, także w MPP.",
      },
      {
        href: "/strefa-wiedzy/faktury-z-ksef-po-zmianie-biura",
        title: "Faktury z KSeF po zmianie biura",
        description:
          "Nowe biuro pobierze faktury z 2026 z KSeF po nadaniu uprawnienia.",
      },
      {
        href: "/strefa-wiedzy/faktury-kosztowe-z-ksef",
        title: "Faktury kosztowe z KSeF",
        description: "KSeF nie powiadamia o fakturach, program musi pobierać je sam.",
      },
      {
        href: "/strefa-wiedzy/faktura-gdy-ksef-nie-dziala",
        title: "Faktura, gdy KSeF nie działa",
        description:
          "Offline24, niedostępność i awaria: kiedy dosłać fakturę do KSeF.",
      },
      {
        href: "/strefa-wiedzy/faktura-zaliczkowa-ksef",
        title: "Faktura zaliczkowa w KSeF",
        description:
          "Zaliczka, rozliczenie i numery KSeF zaliczek w fakturze końcowej.",
      },
      {
        href: "/strefa-wiedzy/samofakturowanie-ksef",
        title: "Samofakturowanie w KSeF",
        description: "Umowa, uprawnienie w KSeF i pole P_17.",
      },
      {
        href: "/strefa-wiedzy/oznaczenia-jpk-ksef",
        title: "Oznaczenia KSeF w JPK_VAT",
        description: "Numer KSeF, OFF, BFK czy DI: co wpisać w ewidencji.",
      },
      {
        href: "/strefa-wiedzy/blad-w-fakturze-ksef",
        title: "Błąd w fakturze w KSeF",
        description:
          "Korekta, zły NIP i odrzucony plik: jak poprawić fakturę w KSeF.",
      },
      {
        href: "/strefa-wiedzy/kody-bledow-ksef",
        title: "Kody błędów KSeF",
        description:
          "430, 440, 450 i pozostałe kody: co znaczą i co zrobić.",
      },
      {
        href: "/strefa-wiedzy/faktura-dla-osoby-prywatnej-ksef",
        title: "Faktura dla osoby prywatnej a KSeF",
        description:
          "Dla konsumenta KSeF jest dobrowolny; jak przekazać fakturę z KSeF.",
      },
    ],
  },
  {
    name: "JDG i podatki",
    slug: "jdg-i-podatki",
    description:
      "Formy opodatkowania JDG, składka zdrowotna, mały ZUS Plus i VAT, porównania i kalkulacje na 2026 rok.",
    articles: [
      {
        href: "/strefa-wiedzy/jaka-forma-opodatkowania-jdg-2026",
        title: "Jaka forma opodatkowania JDG w 2026?",
        description:
          "Porównanie skali, liniowego i ryczałtu, kryteria wyboru, progi, pułapki.",
      },
      {
        href: "/strefa-wiedzy/zmiana-formy-opodatkowania-2027",
        title: "Zmiana formy opodatkowania na 2027",
        description:
          "Termin 20 lutego (w 2027 sobota), wniosek w CEIDG i jak policzyć, czy się opłaca.",
      },
      {
        href: "/strefa-wiedzy/ryczalt-czy-liniowy",
        title: "Ryczałt czy liniowy, co się bardziej opłaca",
        description:
          "Kiedy ryczałt wygrywa, kiedy przegrywa i jak to policzyć.",
      },
      {
        href: "/strefa-wiedzy/skala-czy-liniowy-jdg",
        title: "Skala czy liniowy, porównanie dla JDG",
        description: "Kwota wolna, progi, zdrowotna i realne scenariusze.",
      },
      {
        href: "/strefa-wiedzy/jak-liczyc-zdrowotna-jdg",
        title: "Jak liczyć składkę zdrowotną w JDG",
        description: "Zasady 2026 dla skali, liniowego i ryczałtu.",
      },
      {
        href: "/strefa-wiedzy/maly-zus-plus-kiedy-sie-oplaca",
        title: "Mały ZUS Plus, kiedy się opłaca",
        description:
          "Warunki, limity, oszczędności i kiedy lepiej z niego nie korzystać.",
      },
      {
        href: "/strefa-wiedzy/vat-w-jdg-kiedy-warto",
        title: "VAT w JDG, kiedy warto być vatowcem",
        description:
          "Zwolnienie podmiotowe, próg 240 000 zł i wpływ na cashflow.",
      },
      {
        href: "/strefa-wiedzy/e-doreczenia-adres-prywatny-i-firmowy",
        title: "e-Doręczenia: adres prywatny i firmowy",
        description:
          "W JDG to dwie osobne skrzynki, prywatna nie zastąpi firmowej.",
      },
      {
        href: "/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen",
        title: "Czy firma ma adres do e-Doręczeń",
        description:
          "Adres firmy jest we wpisie w CEIDG albo KRS, urzędu w wyszukiwarce gov.pl.",
      },
    ],
  },
  {
    name: "Sprzedaż",
    slug: "sprzedaz",
    description:
      "Praktyka sprzedaży dla pośredników kredytowych, ubezpieczeniowych, w nieruchomościach i dla JDG: oferta, spotkanie, obiekcje, cena i kontakt po ofercie.",
    articles: [
      {
        href: "/strefa-wiedzy/obiekcje-klienta",
        title: "Obiekcje klienta: jak na nie odpowiadać",
        description:
          "Obiekcje klienta w sprzedaży B2B: trzy rodzaje, zasada „nie kontrargumentuj”, gotowe zdania i odpowiedzi na stronie, zanim klient zadzwoni.",
      },
      {
        href: "/strefa-wiedzy/klient-mowi-za-drogo",
        title: "Klient mówi, że za drogo: co zrobić",
        description:
          "Klient mówi, że za drogo? Pięć powodów, dla których to rzadko jest cena, trzy pytania o przewagę, sposób pokazania różnicy i pytania, które kończą spór o rabat.",
      },
      {
        href: "/strefa-wiedzy/klient-nie-odpowiada-na-oferte",
        title: "Klient nie odpowiada na ofertę",
        description:
          "Klient nie odpowiada na ofertę? Cztery powody milczenia, plan kontaktu na 14 dni, wiadomość o wycofaniu oferty i pytania, które zapobiegają ciszy.",
      },
      {
        href: "/strefa-wiedzy/spotkanie-z-klientem-przygotowanie",
        title: "Przygotowanie do spotkania z klientem",
        description:
          "Jak przygotować się do spotkania z klientem: 5 kroków przed, 6 zasad w trakcie i 2 rzeczy po spotkaniu oraz 8 błędów, które kosztują sprawę.",
      },
    ],
  },
  {
    name: "Wideo",
    slug: "wideo",
    description:
      "Filmy FluxLab jako artykuły: KSeF 2027, e-Doręczenia, automatyzacja obsługi, CRM i lejek pośrednika. Film i pełny tekst na jednej stronie.",
    articles: [
      {
        href: "/strefa-wiedzy/wordpress-w-2027-koszt-strony-na-5-lat",
        title: "WordPress w 2027: czy warto?",
        description:
          "Czy WordPress jest stabilny, bezpieczny i łatwy w edycji? Sprawdzamy na liczbach i liczymy pięć dróg do strony gabinetu na 5 lat, od kreatora po kod z AI.",
      },
      {
        href: "/strefa-wiedzy/jak-zabezpieczyc-firme-przed-wlamaniem",
        title: "Zabezpieczenie firmy: 6 ruchów",
        description:
          "Przejęta poczta, podmieniony numer konta, okup za dane. Sześć tanich ruchów na jeden weekend, od największego efektu. Dane CERT Polska za 2025.",
      },
      {
        href: "/strefa-wiedzy/forma-opodatkowania-2027-6-ruchow",
        title: "Forma opodatkowania 2027: 6 ruchów",
        description:
          "Skala, liniowy czy ryczałt w 2027: sześć legalnych ruchów na przykładzie JDG z 288 tys. zł przychodu. Różnica do 19,5 tys. zł rocznie. Stan na 19.12.2026.",
      },
      {
        href: "/strefa-wiedzy/ksef-2027-w-malej-firmie",
        title: "KSeF w małej firmie od 2027",
        description:
          "KSeF dla JDG od 1 stycznia 2027: koniec limitu 10 tys. zł, logowanie, biuro rachunkowe i praca offline. Kary dopiero od 2028. Lista na koniec roku.",
      },
      {
        href: "/strefa-wiedzy/e-doreczenia-w-firmie",
        title: "e-Doręczenia w firmie: obowiązek i 14 dni",
        description:
          "e-Doręczenia dla firm: kto musi mieć adres (JDG od 1 października 2026), jak założyć skrzynkę, zasada 14 dni i dostęp dla biura rachunkowego.",
      },
      {
        href: "/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta",
        title: "Od czego zacząć automatyzację obsługi klienta",
        description:
          "Zacznij od jednej powtarzalnej sprawy, zmierz efekt po dwóch tygodniach i dopiero wtedy bierz następną.",
      },
      {
        href: "/strefa-wiedzy/automatyzacja-obslugi-klienta",
        title: "Automatyzacja obsługi klienta",
        description:
          "Jak zautomatyzować obsługę klienta w małej firmie, nie psując relacji: 5 kroków, czego nie automatyzować i plan wdrożenia na 30 dni.",
      },
      {
        href: "/strefa-wiedzy/otwarcie-maila-z-oferta",
        title: "Otwarcie maila a przeczytanie oferty",
        description:
          "20 otwarć maila z ofertą i 0 wejść na stronę oferty w 4 tygodnie. Sprawdź, czemu otwarcie to słaby sygnał i kiedy zadzwonić do klienta.",
      },
      {
        href: "/strefa-wiedzy/crm-dla-posrednika-kredytowego-jedna-sprawa",
        title: "CRM dla pośrednika kredytowego",
        description:
          "CRM dla pośrednika kredytowego: jedna sprawa hipoteczna od formularza, przez dokumenty i wnioski do trzech banków, po umowę i prowizję. Film i opis.",
      },
      {
        href: "/strefa-wiedzy/n8n-zapier-czy-wlasny-serwer",
        title: "n8n na serwerze czy Zapier",
        description:
          "n8n na własnym serwerze, n8n cloud czy Zapier? Porównanie kosztu przy 1 tys., 10 tys. i 100 tys. operacji, limity, RODO i prosta reguła wyboru.",
      },
      {
        href: "/strefa-wiedzy/crm-dla-malej-firmy-excel-gotowy-czy-wlasny",
        title: "CRM dla małej firmy: Excel czy własny",
        description:
          "CRM dla małej firmy: arkusz, gotowy CRM czy własny? Czas startu, koszt przez trzy lata, plusy i minusy oraz trzy pytania, które rozstrzygają wybór.",
      },
      {
        href: "/strefa-wiedzy/strona-dla-malej-firmy-wordpress-wix-czy-nextjs",
        title: "Strona firmy: WordPress, Wix czy Next.js",
        description:
          "WordPress, Wix czy Next.js dla małej firmy? Czas startu, koszt przez trzy lata, plusy i minusy każdej drogi oraz trzy pytania, które rozstrzygają wybór.",
      },
      {
        href: "/strefa-wiedzy/crm-dla-posrednika-kredytowego-arkusz-czy-crm",
        title: "CRM pośrednika: arkusz, gotowy czy branżowy",
        description:
          "Arkusz z kalendarzem, gotowy CRM czy system pod pośrednika kredytowego? Tabela trzech dróg, cztery cele biura, trzy pytania przed zakupem i FAQ.",
      },
      {
        href: "/strefa-wiedzy/lejek-wazony-posrednik-kredytowy",
        title: "Lejek ważony",
        description:
          "Lejek ważony u pośrednika kredytowego: 25 otwartych spraw to 159 780 zł na papierze i 34 218 zł po ważeniu szansą. Zobacz, jak to liczyć i planować.",
      },
      {
        href: "/strefa-wiedzy/wizytowka-google-i-google-ads",
        title: "Wizytówka Google i Google Ads",
        description:
          "Jak prowadzić Profil Firmy w Google: weryfikacja, kategoria, zdjęcia, posty, opinie i statystyki. Kiedy dołożyć Google Ads, ile kosztuje i jak liczyć telefony.",
      },
      {
        href: "/strefa-wiedzy/strona-ktora-sprzedaje",
        title: "Strona, która sprzedaje: 8 rzeczy przed zleceniem",
        description:
          "Zlecasz stronę firmową? Sprawdź przed umową cel, treści, formularz, wygodę na telefonie, szybkość, własność domeny, wymagane informacje i warunki umowy.",
      },
      {
        href: "/strefa-wiedzy/crm-dla-firmy-fotowoltaicznej-zeszyt-arkusz-czy-crm",
        title: "CRM dla firmy OZE: zeszyt, arkusz, CRM",
        description:
          "Jak pilnować klienta firmy OZE przez dziewięć etapów? Zeszyt, arkusz i CRM z etapami: plusy, minusy, czas dziennie, wdrożenie, dwa dodatki i trzy sygnały do zmiany.",
      },
      {
        href: "/strefa-wiedzy/kalkulator-oze-formularz-wycena-czy-kalkulator",
        title: "Kalkulator OZE: formularz, wycena, kalkulator",
        description:
          "Jak zbierać zapytania do firmy OZE? Formularz, ręczna wycena czy kalkulator: plusy, minusy, czas pracy, wdrożenie i reguła wyboru.",
      },
    ],
  },
  ...poradnikiKategorie,
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug);
}
