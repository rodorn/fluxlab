import type { Poradnik } from "./typy";

export const poradnikiSklepy: Poradnik[] = [
  {
    slug: "allegro-api-synchronizacja-ze-sklepem",
    tytul: "Allegro API: integracja ze sklepem w 5 krokach",
    akcent: "integracja",
    opis: "Integracja z Allegro przez REST API w 5 krokach: logowanie OAuth, mapowanie kategorii, limity zapytań i import zamówień bez duplikatów.",
    lead: "Allegro API to REST API, przez które sklep po logowaniu OAuth wystawia oferty, zmienia ceny i stany oraz pobiera zamówienia. Integrację zaczynasz od ustalenia, w którą stronę płyną dane.",
    klaster: "sklepy",
    ilustracja: "sklep",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Allegro API: co synchronizujesz i w którą stronę",
        p: [
          "Błąd numer jeden to założenie, że „wszystko ma się synchronizować ze wszystkim”. Dwukierunkowa zgodność wszystkich pól kończy się wojną edycji: ktoś poprawia tytuł oferty w panelu Allegro, a integracja następnego dnia nadpisuje go danymi ze sklepu. Dla każdego pola wybierz jedno źródło prawdy.",
          "W typowym sklepie źródłem prawdy dla opisu, zdjęć, ceny bazowej i stanu jest system sklepu lub magazynu. Allegro jest kanałem sprzedaży, więc dane płyną do niego. W drugą stronę płyną tylko zamówienia i dane kupującego.",
        ],
        tabela: {
          naglowki: ["Dane", "Kierunek", "Jak często", "Ryzyko przy błędzie"],
          wiersze: [
            [
              "Stan magazynowy",
              "sklep do Allegro",
              "na zdarzenie lub co kilka minut",
              "sprzedaż towaru, którego nie ma",
            ],
            [
              "Cena",
              "sklep do Allegro",
              "na zmianę lub raz dziennie",
              "sprzedaż poniżej kosztu",
            ],
            [
              "Opis, zdjęcia, parametry",
              "sklep do Allegro",
              "przy zmianie produktu",
              "odrzucona lub błędna oferta",
            ],
            [
              "Zamówienia",
              "Allegro do sklepu",
              "co 1 do 5 minut",
              "zamówienie bez realizacji lub dubel",
            ],
            [
              "Numer przesyłki",
              "sklep do Allegro",
              "po nadaniu paczki",
              "kupujący bez śledzenia, spadek ocen",
            ],
          ],
        },
      },
      {
        h: "Dostęp do konta: aplikacja, OAuth i tokeny",
        p: [
          "Allegro udostępnia publiczne REST API. Program nie loguje się loginem i hasłem, tylko przez OAuth 2.0: rejestrujesz aplikację w panelu dla deweloperów, a właściciel konta jednorazowo zatwierdza zakres uprawnień. W zamian program dostaje krótko ważny token dostępowy i token odświeżający, którym pobiera kolejne tokeny.",
          "W praktyce psuje się to w jednym miejscu: token odświeżający wygasa lub zostaje unieważniony (zmiana hasła, cofnięcie zgody), a integracja po cichu przestaje działać. Dlatego zapisuj datę ostatniego udanego odświeżenia i wysyłaj alert, gdy odświeżenie się nie powiedzie. Nowe uprawnienia zawsze najpierw sprawdź na środowisku testowym (sandbox) Allegro, a w produkcji nadawaj tylko zakresy, które są potrzebne.",
        ],
      },
      {
        h: "Mapowanie kategorii i parametrów",
        p: [
          "Kategorie sklepu nie pasują do drzewa kategorii Allegro. Potrzebujesz tabeli przekładającej kategorię sklepu na identyfikator kategorii Allegro, a dla każdej kategorii listy wymaganych parametrów. Parametry mają typy: liczba, tekst albo wartość ze słownika. Wartość „czarny” ze sklepu trzeba przełożyć na identyfikator wartości słownikowej, inaczej API odrzuci ofertę.",
          "W wielu kategoriach oferta musi być powiązana z produktem z katalogu Allegro, a dopasowanie opiera się na kodzie EAN (GTIN). Jeśli w sklepie brakuje kodów, to najczęstsza przyczyna odrzuceń. Zanim zaczniesz import, policz, ile produktów ma poprawny EAN.",
        ],
        lista: [
          "Tabela kategorii: kategoria sklepu, identyfikator Allegro, lista wymaganych parametrów.",
          "Tabela wartości: tekst ze sklepu, identyfikator wartości słownikowej.",
          "Raport braków po każdym imporcie: produkt, brakujący parametr, powód odrzucenia.",
          "Pierwszy import na 20 produktach z różnych kategorii, dopiero potem na całym katalogu.",
        ],
      },
      {
        h: "Limity zapytań i kolejka zmian",
        p: [
          "API ma limity zapytań w jednostce czasu. Gdy je przekroczysz, dostajesz błąd 429 (zbyt wiele zapytań) i musisz poczekać. Aktualne wartości sprawdź w dokumentacji Allegro, bo się zmieniają. Poniższy rachunek używa założenia 100 zapytań na minutę, tylko po to, by pokazać skalę.",
          "Masz 3 000 ofert i chcesz zmienić ceny po zmianie kursu. Edycja jedna po jednej to 3 000 zapytań, czyli 30 minut przy założonym limicie, i to bez miejsca na zamówienia. Allegro oferuje polecenia zbiorcze zmiany ceny i stanu, w których jedno zapytanie obejmuje wiele ofert (limit paczki sprawdź w dokumentacji). Przy paczkach po 200 ofert wystarczy 15 zapytań i kilka sekund.",
        ],
        kroki: [
          "Każdą zmianę zapisz w kolejce z numerem próby, zamiast wysyłać ją od razu.",
          "Wysyłaj paczkami i sprawdzaj wynik polecenia zbiorczego, bo przyjęcie zapytania nie oznacza, że wszystkie oferty zostały zmienione.",
          "Po błędzie 429 odczekaj i ponów z rosnącym odstępem (1, 2, 4 minuty).",
          "Po trzech nieudanych próbach przenieś zmianę do listy błędów dla człowieka.",
        ],
        uwaga:
          "Zamówienia mają pierwszeństwo przed edycją katalogu: kolejka zmian ofert nie może blokować pobierania nowych zamówień.",
      },
      {
        h: "Zamówienia: pobieranie bez duplikatów",
        p: [
          "Nowe zamówienia pobierasz cyklicznie (co 1 do 5 minut) przez strumień zdarzeń zamówień, a szczegóły przez formularz zamówienia. Zapamiętujesz identyfikator ostatniego przetworzonego zdarzenia, żeby po awarii ruszyć od właściwego miejsca.",
          "Zabezpieczenie przed dublami jest obowiązkowe: przed utworzeniem zamówienia w sklepie sprawdź, czy zamówienie o danym identyfikatorze Allegro już istnieje. Bez tego każdy restart integracji albo ponowione zapytanie daje drugi dokument, drugą rezerwację stanu i drugą wysyłkę.",
          "Z Allegro bierzesz też dane do wysyłki (adres, punkt odbioru), informację o płatności i o tym, czy kupujący prosi o fakturę. Statusy zmieniasz w obie strony: po nadaniu paczki wysyłasz do Allegro numer przesyłki i nazwę przewoźnika.",
        ],
      },
      {
        h: "Rozjazdy: jak je wykryć, zanim zrobi to klient",
        p: [
          "Nawet dobra integracja się rozjeżdża: ktoś edytuje ofertę ręcznie, sieć gubi zapytanie, a oferta zostaje zakończona przez Allegro. Raz w tygodniu uruchom porównanie: pobierz wszystkie aktywne oferty, zestaw je z katalogiem sklepu po identyfikatorze lub SKU i wypisz różnice w cenie, stanie i statusie.",
          "Ustal też zasadę, komu wolno edytować oferty ręcznie. Najprościej: w panelu Allegro nie zmienia się nic, co synchronizuje integracja. Ręcznie wolno tylko pola, których integracja nie dotyka, na przykład promocje czasowe.",
        ],
        lista: [
          "Alert po nieudanym odświeżeniu tokenu.",
          "Alert, gdy kolejka błędów przekroczy ustalony próg, na przykład 20 pozycji.",
          "Cotygodniowy raport różnic cen i stanów.",
          "Test zamówienia próbnego po każdej zmianie w integracji.",
        ],
      },
      {
        h: "Przykład: pierwszy tydzień po uruchomieniu",
        p: [
          "Założenia: 3 000 ofert, 40 zamówień dziennie z Allegro, 22 dni robocze. Ręczne przepisanie jednego zamówienia do systemu sklepu lub magazynu, wraz z wpisaniem numeru przesyłki z powrotem, zajmuje około 3 minuty. To 120 minut dziennie, czyli 44 godziny miesięcznie, a przy koszcie pracy 60 zł za godzinę 2 640 zł miesięcznie.",
          "Nie włączaj wszystkiego naraz. Rozkład uruchomienia, który ogranicza ryzyko, wygląda tak.",
        ],
        kroki: [
          "Dzień 1: import próbny 20 ofert z różnych kategorii na środowisku testowym, przegląd błędów mapowania.",
          "Dzień 2: te same 20 ofert w produkcji, jedno zamówienie próbne przez cały obieg do numeru przesyłki.",
          "Dzień 3 do 4: reszta katalogu paczkami po kilkaset ofert, po każdej paczce raport odrzuceń.",
          "Dzień 5: włączenie automatycznego pobierania zamówień, kontrola ręczna każdego zamówienia z pierwszego dnia.",
          "Dzień 7: pierwsze porównanie cen i stanów ofert ze sklepem, lista różnic do wyjaśnienia.",
        ],
        uwaga: "Przez pierwszy tydzień trzymaj ręczną procedurę awaryjną: jeśli integracja stanie, ktoś musi umieć pobrać zamówienia z panelu Allegro.",
      },
    ],
    faq: [
      {
        q: "Czy da się połączyć sklep z Allegro bez programowania?",
        a: "Tak, jeśli twoja platforma sklepowa ma gotową wtyczkę lub korzystasz z programu pośredniczącego. Ograniczeniem jest wtedy elastyczność: nietypowe reguły cen, własne mapowanie parametrów i niestandardowe statusy zwykle wymagają integracji przez API.",
      },
      {
        q: "Jak często powinny się aktualizować stany na Allegro?",
        a: "Dla towarów, które sprzedają się szybko, najlepiej na zdarzenie, czyli zaraz po zmianie stanu. Dla pozostałych wystarcza kilka minut. Kluczowy jest bufor bezpieczeństwa, który pokrywa okno między zmianą a jej widocznością w drugim kanale.",
      },
      {
        q: "Co się stanie, gdy token dostępu wygaśnie?",
        a: "Integracja przestanie pobierać zamówienia i aktualizować oferty, najczęściej bez widocznego błędu. Dlatego zapisuj datę ostatniego udanego odświeżenia tokenu i wysyłaj alert, gdy odświeżenie się nie powiedzie.",
      },
      {
        q: "Ile kosztuje taka integracja?",
        a: "Zależy od liczby ofert, reguł cen i systemów po stronie sklepu. Orientacyjne widełki i rachunek znajdziesz w tekście o kosztach integracji sklepu.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/synchronizacja-stanow-magazynowych",
        tytul: "Synchronizacja stanów magazynowych w wielu kanałach",
      },
      {
        href: "/strefa-wiedzy/koszt-integracji-sklepu",
        tytul: "Od czego zależy koszt integracji sklepu",
      },
      {
        href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto",
        tytul: "Integracje API w firmie: kiedy warto",
      },
      {
        href: "/automatyzacja-dla-ecommerce",
        tytul: "Automatyzacja dla e-commerce",
      },
      { href: "/strefa-wiedzy/wordpress-w-2027-koszt-strony-na-5-lat", tytul: "WordPress w 2027: koszt strony na 5 lat" },
    ],
    cta: {
      tytul: "Chcesz połączyć sklep z Allegro?",
      opis: "Opisz liczbę ofert i platformę sklepu, a dostaniesz zakres i wycenę integracji.",
      href: "#formularz",
      przycisk: "Wyceń integrację",
    },
  },
  {
    slug: "automatyczne-ceny-i-marza",
    tytul: "Automatyczne ceny i marża w sklepie internetowym",
    akcent: "marża",
    opis: "Narzut to nie marża: przykład 80 zł kosztu daje 30% narzutu i 23% marży. Reguły cen, zaokrąglanie i cena minimalna na Allegro z prowizją.",
    lead: "Automatyczne ceny działają tylko wtedy, gdy każda reguła jest oparta na marży, którą chcesz zarobić, a nie na narzucie wpisanym z przyzwyczajenia. Poniżej rachunek, zestaw reguł i sposób liczenia ceny minimalnej, poniżej której kanał sprzedaży przestaje się opłacać.",
    klaster: "sklepy",
    ilustracja: "sklep",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Narzut i marża to dwie różne liczby",
        p: [
          "Narzut liczysz od kosztu zakupu, marżę od ceny sprzedaży. Mylą je nawet doświadczeni sprzedawcy, a skutek to ceny niższe, niż się wydaje.",
          "Przykład: produkt kosztuje 80 zł netto. Dajesz 30% narzutu, więc cena netto wynosi 104 zł. Zysk to 24 zł, a marża to 24 / 104 = 23,1%. Chcesz marżę 30%? Wtedy cena netto to 80 / (1 - 0,30) = 114,29 zł, czyli narzut 42,9%.",
        ],
        tabela: {
          naglowki: [
            "Docelowa marża",
            "Potrzebny narzut",
            "Cena netto przy koszcie 80 zł",
          ],
          wiersze: [
            ["15%", "17,6%", "94,12 zł"],
            ["20%", "25,0%", "100,00 zł"],
            ["25%", "33,3%", "106,67 zł"],
            ["30%", "42,9%", "114,29 zł"],
            ["40%", "66,7%", "133,33 zł"],
          ],
          podpis: "Wzór: cena = koszt / (1 - marża). Ceny netto, bez VAT.",
        },
      },
      {
        h: "Reguły cenowe: od czego zacząć",
        p: [
          "Reguła to warunek plus działanie, na przykład „kategoria X: marża 28%”. Zacznij od małej liczby reguł, które da się wyjaśnić jednym zdaniem. Gdy reguł jest kilkanaście i nakładają się na siebie, nikt nie wie, dlaczego produkt kosztuje tyle, ile kosztuje.",
          "Ustal kolejność: reguły szczegółowe (konkretny produkt lub marka) wygrywają z ogólnymi (kategoria), a te z domyślną. Ceny wpisane ręcznie oznacz osobno, żeby automat ich nie nadpisał.",
        ],
        lista: [
          "Domyślna marża dla całego katalogu, na przykład 25%.",
          "Marża per kategoria: akcesoria wyżej (40%), produkty porównywane w porównywarkach cen niżej (15 do 18%).",
          "Cena minimalna na produkt: koszt plus pakowanie plus prowizja plus minimalna marża.",
          "Wyjątki ręczne z datą końca, żeby promocja sama wygasała.",
        ],
        uwaga:
          "Przy każdej zmianie ceny zapisuj starą cenę, nową cenę i regułę, która ją wywołała. To jedyny sposób, by później wyjaśnić dziwną cenę.",
      },
      {
        h: "Zaokrąglanie i ceny psychologiczne",
        p: [
          "Wyliczona cena brutto 143,81 zł wygląda przypadkowo. Zaokrąglaj w górę do końcówki 0,99 lub 0,00 zależnie od przyjętej konwencji sklepu. Zaokrąglenie w górę zwiększa marżę o ułamki procenta, w dół obniża ją, więc liczysz je po zaokrągleniu, nie przed.",
          "Zaokrąglaj dopiero cenę brutto, bo to ją widzi klient. Netto wyliczasz wstecz i zapisujesz w dokumentach. Jeśli robisz odwrotnie, na fakturach pojawiają się groszowe rozbieżności.",
        ],
      },
      {
        h: "Cena minimalna na Allegro z prowizją",
        p: [
          "Na marketplace cena musi pokryć prowizję, której nie ma w sklepie własnym. Prowizje zależą od kategorii i się zmieniają, więc poniżej założenie: 10% ceny brutto. Sprawdź aktualną tabelę dla swojej kategorii i podstaw własną wartość.",
          "Założenia: koszt zakupu 80 zł netto, pakowanie 5 zł, czyli koszt całkowity 85 zł netto. VAT 23%. Chcesz marżę 15% liczoną od ceny netto, po prowizji. Szukana cena brutto B spełnia równanie: B / 1,23 - 0,10 × B - 85 = 0,15 × B / 1,23. Po przekształceniu B = 85 / (0,85 / 1,23 - 0,10) = 143,81 zł brutto.",
          "Sprawdzenie: netto 116,92 zł, prowizja 14,38 zł, po odjęciu kosztu 85 zł zostaje 17,54 zł, czyli 15% z 116,92 zł. To cena minimalna dla tego kanału: po zaokrągleniu 143,99 zł. Poniżej niej sprzedajesz, ale nie zarabiasz tyle, ile zakładałeś.",
        ],
        uwaga:
          "Do kosztu doliczaj koszty zwrotów i reklamacji, jeśli w kanale występują często. Dla niektórych kategorii to kilka punktów marży.",
      },
      {
        h: "Monitorowanie cen konkurencji: gdzie postawić granicę",
        p: [
          "Pobieranie cen konkurentów z ich publicznych stron lub porównywarek bywa używane do automatycznego dopasowania ceny. Technicznie to proste, ale ma dwa ryzyka. Pierwsze: regulamin serwisu może zakazywać automatycznego pobierania danych. Drugie: reguła „zawsze najniżej” prowadzi do wyścigu cen, w którym przegrywa ten, kto ma wyższe koszty.",
          "Bezpieczniejsze podejście: konkurencja jest sygnałem, nie rozkazem. Automat proponuje zmianę ceny w dozwolonym zakresie (na przykład nie niżej niż cena minimalna i nie wyżej niż 10% powyżej obecnej), a człowiek zatwierdza zmiany na kluczowych produktach. W razie wątpliwości co do legalności pobierania danych skonsultuj się z prawnikiem.",
        ],
      },
      {
        h: "Jak wdrożyć to bez ryzyka",
        p: [
          "Najpierw uruchom automat w trybie podglądu: liczy ceny, ale nie zapisuje ich. Porównaj wynik z obecnymi cenami na 50 produktach i sprawdź, czy rozbieżności są wyjaśnialne.",
        ],
        kroki: [
          "Zbierz koszty zakupu i sprawdź, czy są aktualne oraz w tej samej walucie.",
          "Zapisz reguły na papierze, zanim trafią do systemu.",
          "Uruchom podgląd i przejrzyj produkty o największej zmianie ceny.",
          "Włącz zapis dla jednej kategorii, a po tygodniu dla reszty.",
          "Ustaw alert na zmiany ceny większe niż 20% w jednej aktualizacji.",
        ],
      },
      {
        h: "Przykład reguł na małym katalogu",
        p: [
          "Trzy kategorie i trzy reguły wystarczą, by zobaczyć, jak działa wzór cena = koszt / (1 - marża). Stawka VAT 23%, ceny końcowe przed zaokrągleniem do końcówki sklepu.",
          "Zwróć uwagę na rozrzut: ta sama marża 25% daje 26,67 zł zysku na produkcie głównym, a marża 15% na elektronice aż 70,59 zł, bo cena jest wyższa. Procenty porównują opłacalność, ale rachunek firmy zamykają złotówki, więc raport powinien pokazywać obie wielkości.",
        ],
        tabela: {
          naglowki: ["Kategoria", "Koszt netto", "Marża", "Cena netto", "Cena brutto"],
          wiersze: [
            ["Akcesoria", "20,00 zł", "40%", "33,33 zł", "41,00 zł"],
            ["Produkty główne", "80,00 zł", "25%", "106,67 zł", "131,20 zł"],
            ["Elektronika", "400,00 zł", "15%", "470,59 zł", "578,82 zł"],
          ],
          podpis: "Przy niskiej marży na elektronice mała zmiana kosztu szybko zjada zysk, więc ta kategoria wymaga najczęstszego przeliczania.",
        },
      },
    ],
    faq: [
      {
        q: "Czym się różni marża od narzutu?",
        a: "Narzut liczy się od kosztu zakupu, marża od ceny sprzedaży. Przy koszcie 80 zł i cenie 104 zł narzut wynosi 30%, a marża 23,1%. Dlatego żeby zarobić 30% marży, potrzebujesz narzutu ok. 43%.",
      },
      {
        q: "Czy ceny na Allegro mogą być wyższe niż w sklepie?",
        a: "Tak, i często powinny, jeśli prowizja i koszty obsługi kanału są wyższe. Ważne, by różnica była świadoma i wynikała z reguły, a nie z zapomnienia o prowizji. Zwróć uwagę na regulamin kanału dotyczący zgodności cen.",
      },
      {
        q: "Jak często przeliczać ceny?",
        a: "Przy zmianie kosztu zakupu lub kursu waluty. Dla zwykłego katalogu wystarcza raz dziennie. Częstsze przeliczenia mają sens przy produktach importowanych za walutę lub przy dynamicznej konkurencji.",
      },
    ],
    powiazane: [
      { href: "/scraping-danych", tytul: "Web scraping cen na zlecenie, od 49 zł" },
      {
        href: "/strefa-wiedzy/allegro-api-synchronizacja-ze-sklepem",
        tytul: "Allegro API: synchronizacja ofert ze sklepem",
      },
      {
        href: "/strefa-wiedzy/integracja-sklepu-z-hurtownia",
        tytul: "Integracja sklepu z hurtownią",
      },
      {
        href: "/narzedzia/koszt-obslugi-zamowienia",
        tytul: "Koszt obsługi zamówienia",
      },
      {
        href: "/automatyzacja-dla-ecommerce",
        tytul: "Automatyzacja dla e-commerce",
      },
    ],
    cta: {
      tytul: "Policz, ile kosztuje cię jedno zamówienie",
      opis: "Narzędzie zsumuje koszty obsługi i pokaże, jaka cena minimalna zostawia ci zysk.",
      href: "/narzedzia/koszt-obslugi-zamowienia",
      przycisk: "Oblicz koszt zamówienia",
    },
  },
  {
    slug: "automatyczne-faktury-w-sklepie",
    tytul: "Automatyczne faktury w sklepie internetowym: jak to ustawić",
    akcent: "faktury",
    opis:
      "Jak zautomatyzować faktury w sklepie: dane nabywcy i NIP, moment wystawienia, korekty zwrotów, KSeF dla firm. Rachunek: 30 godzin pracy miesięcznie mniej.",
    lead:
      "Automatyczna faktura to nie tylko przycisk w systemie księgowym. Trzeba ustalić, kiedy dokument powstaje, skąd bierze dane nabywcy, jak wygląda korekta po zwrocie i co zmienia KSeF dla klientów firmowych. Tekst prowadzi przez te decyzje po kolei.",
    klaster: "sklepy",
    ilustracja: "sklep",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Kiedy w sklepie powstaje faktura",
        p: [
          "Sklep może wystawiać fakturę w różnych momentach, a wybór wpływa na księgowość i obsługę klienta. Najczęstsze warianty to wystawienie po opłaceniu, po wysyłce lub na żądanie klienta zgłoszone przy zamówieniu.",
          "Sprzedaż detaliczna dla osób prywatnych zwykle jest dokumentowana paragonem lub fakturą na żądanie. Czasy i zasady wystawiania faktury na żądanie zależą od przepisów o VAT, więc ustal je z księgową i wpisz do regulaminu, zamiast zgadywać.",
        ],
        tabela: {
          naglowki: ["Moment", "Zaleta", "Wada"],
          wiersze: [
            ["Po opłaceniu zamówienia", "dokument od razu w mailu z potwierdzeniem", "zwrot przed wysyłką wymaga korekty"],
            ["Po nadaniu paczki", "faktura odpowiada temu, co wysłano", "klient czeka na dokument dzień lub dwa"],
            ["Na żądanie klienta", "mało dokumentów do korygowania", "wymaga formularza i obsługi próśb"],
            ["Proforma, potem faktura", "dobre przy płatności przelewem", "dwa dokumenty do pilnowania"],
          ],
        },
      },
      {
        h: "Dane nabywcy: skąd je brać i jak sprawdzać",
        p: [
          "Błędne dane nabywcy to najczęstsza przyczyna korekt. W koszyku dodaj pole „kupuję jako firma” i pole NIP, które po wpisaniu sprawdza poprawność numeru. Prosta weryfikacja to suma kontrolna NIP: odrzuca literówki, zanim zamówienie trafi do systemu.",
          "Dokładniejszy wariant to pobranie nazwy i adresu z publicznego rejestru po NIP i podstawienie ich do formularza. Klient poprawia tylko to, co się nie zgadza. Dane z rejestru zawsze pokaż klientowi do zatwierdzenia, bo adres do wysyłki bywa inny niż adres siedziby.",
        ],
        lista: [
          "NIP z sumą kontrolną i bez spacji i myślników.",
          "Nazwa firmy i adres z rejestru lub wpisane ręcznie, ale zatwierdzone przez klienta.",
          "Osobno adres do faktury i adres dostawy.",
          "Adres e-mail do wysłania dokumentu, osobny od adresu logowania, jeśli klient chce.",
        ],
      },
      {
        h: "Przepływ krok po kroku",
        p: ["Zakładamy sklep, który przyjmuje płatność online i wystawia fakturę po jej potwierdzeniu."],
        kroki: [
          "Płatność zostaje potwierdzona (webhook od operatora płatności zmienia status zamówienia).",
          "Automat sprawdza, czy zamówienie ma dane do faktury i czy faktura nie została już wystawiona.",
          "System fakturujący dostaje pozycje, ceny, stawki VAT i dane nabywcy przez API.",
          "System zwraca numer i plik PDF, a sklep zapisuje je przy zamówieniu.",
          "Klient dostaje mail z fakturą, a księgowość widzi dokument w swoim systemie.",
        ],
        uwaga: "Warunek „czy faktura już istnieje” musi być sprawdzany przed wystawieniem. Powtórzony webhook płatności bez tego zabezpieczenia daje dwie faktury do jednego zamówienia.",
      },
      {
        h: "KSeF: co zmienia dla sklepu",
        p: [
          "Krajowy System e-Faktur (KSeF) dotyczy faktur wystawianych między podmiotami gospodarczymi. Faktury dla konsumentów nie są wysyłane do KSeF w obowiązkowym trybie, więc sprzedaż do osób prywatnych działa bez zmian. Klienci firmowi to inna sprawa: faktura trafia do KSeF i zyskuje numer nadany przez system.",
          "Praktyczny skutek dla automatu: system fakturujący musi umieć wysłać dokument do KSeF i zwrócić jego numer, który sklep zapisuje przy zamówieniu. Terminy wejścia obowiązku zależą od wielkości firmy, więc sprawdź, który dotyczy ciebie. Sprawy wyjątków, na przykład faktury do paragonu, opisujemy w osobnych tekstach.",
        ],
      },
      {
        h: "Zwroty i korekty",
        p: [
          "Po zwrocie towaru potrzebna jest faktura korygująca. Automat rozpoznaje, że zamówienie z fakturą dostało status zwrotu, i tworzy korektę tych pozycji, które wróciły. Kwoty bierze z oryginalnej faktury, a nie z aktualnego cennika, bo cena mogła się zmienić.",
          "Częściowy zwrot to korekta tylko wybranych pozycji. Jeśli zwracasz też koszt dostawy, korekta musi go zawierać. Wymaga to, żeby koszt dostawy był osobną pozycją na fakturze, a nie wliczony w cenę produktów.",
        ],
      },
      {
        h: "Rachunek: ile czasu oszczędzasz",
        p: [
          "Założenia: 40 zamówień dziennie, w tym 12 z fakturą na firmę, 22 dni robocze. Ręczne przepisanie danych, wystawienie i wysłanie faktury zajmuje przeciętnie 2 minuty. Zamówienia bez faktury też wymagają obsługi paragonu, uproszczone na 0,5 minuty.",
          "Ręcznie: 12 × 2 min + 28 × 0,5 min = 38 minut dziennie, czyli około 14 godzin miesięcznie. Jeśli ręcznie wystawiasz dokument dla wszystkich 40 zamówień po 2 minuty, wychodzi 80 minut dziennie i 29,3 godziny miesięcznie.",
          "Przy koszcie pracy 60 zł za godzinę to od 840 do 1 760 zł miesięcznie. Do tego dochodzą korekty po literówkach, których automat z walidacją NIP unika. Koszt wdrożenia porównaj z tą kwotą, nie z ceną samego programu do fakturowania.",
        ],
      },
      {
        h: "Błędy, które wychodzą po wdrożeniu",
        p: ["Po uruchomieniu automatu powtarzają się te same problemy. Warto je sprawdzić na zamówieniach próbnych, zanim zrobią to klienci."],
        lista: [
          "Rabaty i kody promocyjne rozdzielone na pozycje w złe proporcje, przez co suma faktury różni się o grosze od kwoty zapłaconej.",
          "Koszt dostawy bez stawki VAT lub z inną stawką niż w sklepie.",
          "Zamówienie z kilkoma stawkami VAT, na przykład produkt i usługa, zapisane po jednej stawce.",
          "Faktura wystawiona dla zamówienia, które klient anulował przed wysyłką.",
          "Zmiana adresu klienta po wystawieniu faktury, bez korekty danych nabywcy.",
        ],
        uwaga: "Dobry test to dziesięć zamówień próbnych: z rabatem, z dostawą za pobraniem, z kilkoma stawkami VAT, firmowe i prywatne. Porównaj sumy faktury z kwotą płatności co do grosza.",
      },
    ],
    faq: [
      {
        q: "Czy automatyczna faktura wymaga zgody klienta?",
        a: "Na wystawienie faktury na żądanie klient zwykle sam się decyduje, zaznaczając pole przy zamówieniu. Wysyłka dokumentu w formie elektronicznej wymaga akceptacji nabywcy. Sposób zapisania zgody uzgodnij z księgową, bo zależy od tego, co wpisano do regulaminu.",
      },
      {
        q: "Co jeśli klient poda zły NIP?",
        a: "Walidacja sumy kontrolnej w koszyku wyłapie literówki. Jeśli NIP jest poprawny formalnie, ale nie należy do tej firmy, wychodzi to dopiero po kontakcie z klientem. Dlatego pokazuj dane pobrane z rejestru do zatwierdzenia i dawaj możliwość poprawy przed wystawieniem faktury.",
      },
      {
        q: "Czy da się połączyć sklep z moim programem księgowym?",
        a: "Zwykle tak, jeśli program ma API lub gotowy konektor. Sprawdź, czy pozwala dodać fakturę z wieloma pozycjami, ustawić stawki VAT i zwrócić numer dokumentu. Programy bez API wymagają pośrednich rozwiązań, na przykład importu plików.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/faktura-dla-osoby-prywatnej-ksef", tytul: "Faktura dla osoby prywatnej a KSeF" },
      { href: "/strefa-wiedzy/zwroty-i-reklamacje-w-sklepie", tytul: "Zwroty i reklamacje w sklepie internetowym" },
      { href: "/strefa-wiedzy/proforma-ksef", tytul: "Proforma a KSeF" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Zautomatyzuj fakturowanie w swoim sklepie",
      opis: "Opisz platformę sklepu i program księgowy, a policzymy zakres połączenia.",
      href: "#formularz",
      przycisk: "Wyceń połączenie",
    },
  },
  {
    slug: "integracja-sklepu-z-hurtownia",
    tytul: "Integracja sklepu z hurtownią: feedy, stany i ceny",
    akcent: "hurtownią",
    opis:
      "Jak podłączyć sklep do hurtowni przez feed XML, CSV lub API: klucz EAN, przeliczanie cen, bufor stanów i rachunek spadku marży przy zmianie kosztu.",
    lead:
      "Integracja z hurtownią to ciągły import trzech rzeczy: listy produktów, stanów i cen zakupu. Sklep dopisuje do nich własną marżę i bufor bezpieczeństwa, a zamówienie przekazuje dalej. Najwięcej problemów powstaje nie na imporcie, lecz na dopasowaniu produktów i na zmianach kosztu.",
    klaster: "sklepy",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Feed, API czy plik: co wybrać",
        p: [
          "Hurtownie udostępniają dane na trzy sposoby. Feed to plik (najczęściej XML lub CSV) pod stałym adresem, który pobierasz cyklicznie i wczytujesz w całości. API pozwala pytać o pojedyncze dane na bieżąco. Pliki wysyłane mailem lub na serwer FTP to najstarszy wariant, ale wciąż spotykany.",
        ],
        tabela: {
          naglowki: ["Sposób", "Aktualność", "Prostota", "Kiedy wybrać"],
          wiersze: [
            ["Feed XML lub CSV", "odświeżany co kilka minut lub godzin", "wysoka", "duży katalog, standardowe dane"],
            ["API hurtowni", "na bieżąco", "średnia", "stany krytyczne, zamówienia do hurtowni"],
            ["Plik na FTP lub mailem", "raz dziennie", "niska (ręczne kroki)", "gdy hurtownia nie oferuje nic innego"],
          ],
        },
        uwaga: "Często łączy się oba: feed do katalogu i cen, API do sprawdzenia stanu w momencie zamówienia.",
      },
      {
        h: "Klucz łączący: jak dopasować produkty",
        p: [
          "Produkt w sklepie i w hurtowni trzeba połączyć jednym stabilnym kluczem. Najlepszy jest kod EAN (GTIN) producenta, bo nie zależy od dostawcy. Drugi wybór to numer katalogowy producenta, trzeci to kod hurtowni. Kod hurtowni jest najgorszy: przy zmianie dostawcy tracisz wszystkie powiązania.",
          "Zanim ruszysz import, policz, ile produktów w feedzie ma EAN i ile z nich ma duplikaty. Ten sam EAN pod dwoma kodami to dwa warianty tego samego towaru albo błąd hurtowni. Taką sprawę rozstrzygasz raz, regułą, a nie przy każdym imporcie.",
        ],
        lista: [
          "Klucz główny: EAN, rezerwowy: numer katalogowy producenta plus marka.",
          "Tabela powiązań zapisana w twojej bazie, a nie tylko w pliku hurtowni.",
          "Lista produktów bez dopasowania wysyłana do człowieka po każdym imporcie.",
          "Osobna obsługa wariantów (rozmiar, kolor), które w feedzie bywają osobnymi wierszami.",
        ],
      },
      {
        h: "Z ceny hurtowej do ceny w sklepie",
        p: [
          "Feed zawiera cenę zakupu. Cenę w sklepie wylicza reguła: koszt plus marża z danej kategorii, zaokrąglona do ceny końcowej. Cenę liczysz przy każdym imporcie, ale zapisujesz tylko wtedy, gdy się zmieniła.",
          "Rachunek ilustrujący ryzyko: produkt kosztuje w hurtowni 62 zł netto, a sprzedajesz go za 79 zł netto. Marża to (79 - 62) / 79 = 21,5%. Hurtownia podnosi cenę do 66 zł, a ty nie zdążyłeś zmienić ceny: marża spada do (79 - 66) / 79 = 16,5%. Przy tysiącu sprzedanych sztuk różnica to 4 000 zł zysku.",
          "Wniosek: nie ograniczaj importu cen do godziny z nocy. Dla produktów o dużym obrocie przelicz cenę przy każdej zmianie kosztu i ustaw alert, gdy marża spada poniżej progu.",
        ],
      },
      {
        h: "Stany, bufor i częstotliwość pobierania",
        p: [
          "Stan z hurtowni to nie twój stan. Dostawca może go sprzedać komuś innemu między pobraniem feedu a zamówieniem klienta. Dlatego sklep pokazuje stan pomniejszony o bufor, na przykład stan hurtowni minus 1, a produkty z małym zapasem (poniżej 3 sztuk) wyłącza ze sprzedaży.",
          "Częstotliwość pobierania dobierz do tempa zmian w feedzie. Przykład: katalog 5 000 produktów, hurtownia odświeża feed co godzinę, więc pobieranie co 30 minut nic nie daje. Pobieranie co godzinę to 24 pobrania na dobę. Po pobraniu porównaj nowy plik z poprzednim i wyślij do sklepu tylko zmienione wiersze: przy 12% zmian to 600 produktów, a nie 5 000.",
        ],
      },
      {
        h: "Zamówienie trafia do hurtowni",
        p: [
          "W dropshippingu klient zamawia u ciebie, a hurtownia wysyła towar bezpośrednio na jego adres. Zamówienie do hurtowni można przekazać mailem, plikiem albo przez API. Przy API dostajesz potwierdzenie przyjęcia, numer przesyłki i status, co pozwala wszystko pokazać klientowi.",
          "Ustal z hurtownią, co dzieje się z brakiem towaru po przyjęciu zamówienia, jak wygląda zwrot i kto drukuje dokumenty. Zasady zwrotów dla klienta (14 dni) nie znikają dlatego, że towar leży u dostawcy, więc proces zwrotu musi być opisany w całym łańcuchu.",
        ],
      },
      {
        h: "Co najczęściej się psuje",
        p: ["Wymienione sytuacje powtarzają się w niemal każdej integracji z hurtownią."],
        lista: [
          "Hurtownia zmienia strukturę feedu lub nazwy pól i import cicho przestaje działać: sprawdzaj, czy plik ma oczekiwane pola, i alarmuj przy brakach.",
          "Produkty wycofane z oferty zostają w sklepie: oznacz produkty nieobecne w feedzie jako niedostępne po kilku cyklach.",
          "Pusty lub obcięty plik jest wczytany jako „wszystko na zero”: odrzuć import, jeśli liczba produktów spadła o więcej niż 20%.",
          "Zmieniony kurs lub rabat hurtowy nie jest widoczny w feedzie: porównuj fakturę zakupu z ceną z importu raz w miesiącu.",
        ],
        uwaga: "Zasada ochronna: import, który zmieniłby większość katalogu naraz, wymaga potwierdzenia człowieka.",
      },
      {
        h: "Lista kontrolna przed uruchomieniem",
        p: [
          "Zanim import ruszy na całym katalogu, sprawdź go na małej próbce. Poniższy przykład pokazuje, jak działa bufor: hurtownia ma 3 sztuki produktu, bufor wynosi 1, więc sklep pokazuje 2 sztuki. Gdy w hurtowni zostaje 1 sztuka, sklep pokazuje 0 i produkt znika ze sprzedaży, choć fizycznie jeszcze jest. To świadomy koszt: tracisz pojedyncze sprzedaże, ale nie odwołujesz zamówień.",
        ],
        kroki: [
          "Pobierz feed i policz produkty, kody EAN i duplikaty.",
          "Zaimportuj 50 produktów z różnych kategorii i porównaj ceny, stany i opisy z hurtownią.",
          "Złóż zamówienie próbne i sprawdź, co trafia do hurtowni i w jakiej formie.",
          "Wywołaj celowo awarię: podmień feed na pusty plik i sprawdź, czy import go odrzuci.",
          "Dopiero wtedy uruchom cały katalog i zostaw alerty na różnice w liczbie produktów.",
        ],
      },
    ],
    faq: [
      {
        q: "Czym się różni feed od API?",
        a: "Feed to plik, który pobierasz co jakiś czas i wczytujesz w całości. API pozwala pytać o pojedyncze dane na bieżąco, na przykład o stan jednego produktu. Feed jest prostszy, API daje większą aktualność, dlatego często stosuje się oba.",
      },
      {
        q: "Jak często aktualizować stany z hurtowni?",
        a: "Nie częściej, niż hurtownia odświeża swoje dane. Dla szybko rotujących produktów dodaj sprawdzenie przez API w chwili zamówienia. Wolnorotujące wystarczy odświeżać rzadziej, byle z buforem bezpieczeństwa.",
      },
      {
        q: "Dropshipping czy własny magazyn?",
        a: "Dropshipping nie zamraża pieniędzy w towarze, ale uzależnia cię od stanów i terminów hurtowni. Własny magazyn daje kontrolę nad wysyłką i jakością kosztem kapitału i miejsca. Wiele sklepów łączy oba modele w zależności od produktu.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/automatyczne-ceny-i-marza", tytul: "Automatyczne ceny i marża w sklepie" },
      { href: "/strefa-wiedzy/synchronizacja-stanow-magazynowych", tytul: "Synchronizacja stanów magazynowych" },
      { href: "/strefa-wiedzy/koszt-integracji-sklepu", tytul: "Koszt integracji sklepu" },
      { href: "/n8n", tytul: "Automatyzacje w n8n" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Podłącz sklep do hurtowni",
      opis: "Podaj nazwę hurtowni i platformę sklepu, a ocenimy, czy wystarczy feed, czy potrzebne jest API.",
      href: "#formularz",
      przycisk: "Wyceń integrację",
    },
    oferta: {
      tytul: "Podłączymy Twój sklep do hurtowni od 299 zł netto",
      tekst: "Import produktów, stanów i cen z feedu lub API. Jedno połączenie w jedną stronę to 299 do 990 zł.",
      href: "#formularz",
      przycisk: "Zapytaj o cenę",
    },
  },
  {
    slug: "integracja-z-kurierami",
    tytul: "Integracja sklepu z kurierami i paczkomatami: jak to działa",
    akcent: "paczkomatami",
    opis:
      "Jak połączyć sklep z kurierami: API przewoźnika czy broker, wybór paczkomatu w koszyku, etykiety, śledzenie i pobranie. Rachunek: 60 paczek dziennie.",
    lead:
      "Integracja z kurierem usuwa trzy ręczne czynności: przepisywanie adresu, drukowanie etykiety i wysyłanie numeru przesyłki klientowi. Najpierw wybierz sposób połączenia, potem zadbaj o wybór punktu odbioru w koszyku, bo to tu popełnia się najwięcej błędów.",
    klaster: "sklepy",
    ilustracja: "sklep",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Trzy sposoby połączenia z przewoźnikami",
        p: [
          "Możesz łączyć sklep bezpośrednio z API każdego przewoźnika, użyć pośrednika (brokera) z jedną integracją do wielu kurierów albo gotowej wtyczki platformy sklepowej. Wybór zależy od liczby przewoźników i tego, jak dużo masz niestandardowych reguł.",
        ],
        tabela: {
          naglowki: ["Sposób", "Zalety", "Ograniczenia"],
          wiersze: [
            ["API przewoźnika", "pełna kontrola, brak pośrednika", "osobna integracja dla każdego kuriera"],
            ["Broker lub agregator", "jedna integracja, porównanie kurierów", "opłata lub marża pośrednika, zależność od jego stabilności"],
            ["Wtyczka platformy", "szybkie uruchomienie", "ograniczona elastyczność reguł"],
          ],
        },
      },
      {
        h: "Wybór paczkomatu lub punktu w koszyku",
        p: [
          "Dostawa do punktu odbioru wymaga, żeby klient wybrał konkretny punkt na mapie w koszyku. Przewoźnicy udostępniają gotowe widżety map, które po wyborze zwracają identyfikator punktu. Ten identyfikator zapisujesz przy zamówieniu, bo etykieta jest później generowana właśnie dla niego.",
          "Najczęstsze błędy: brak walidacji (klient przechodzi dalej bez wyboru punktu), zamówienie zapisane tylko z nazwą ulicy zamiast identyfikatora i zmiana punktu po opłaceniu, której system nie przenosi do etykiety. Ustal, do kiedy klient może zmienić punkt, i pokaż to w mailu.",
        ],
        lista: [
          "Walidacja: bez wybranego punktu nie można przejść do płatności.",
          "Zapis identyfikatora punktu i jego adresu przy zamówieniu.",
          "Wymagane dane odbiorcy: numer telefonu i e-mail w poprawnym formacie, bo przewoźnik wysyła kod odbioru.",
          "Osobna reguła dla gabarytu: duże paczki nie mogą trafić do małego automatu.",
        ],
      },
      {
        h: "Etykieta i numer przesyłki",
        p: ["Po zmianie statusu zamówienia na „do wysyłki” integracja tworzy przesyłkę u przewoźnika i pobiera etykietę oraz numer listu."],
        kroki: [
          "Reguły wybierają przewoźnika i usługę: według wagi, wymiarów, kraju i metody dostawy zamówienia.",
          "Integracja wysyła dane odbiorcy, wymiary i wartość przesyłki do przewoźnika.",
          "Przewoźnik zwraca numer przesyłki i etykietę (PDF lub format dla drukarki etykiet).",
          "Sklep zapisuje numer przy zamówieniu, drukuje etykietę i ustawia status „wysłane”.",
          "Klient dostaje mail z linkiem do śledzenia, a jeśli zamówienie pochodzi z Allegro, numer wraca tam przez API.",
        ],
        uwaga: "Wymiary i waga produktów muszą być w katalogu. Bez nich integracja zgaduje gabaryt, a przewoźnik dolicza opłatę za niezgodność.",
      },
      {
        h: "Śledzenie i powiadomienia",
        p: [
          "Przewoźnicy zgłaszają zmiany statusów przez webhook (przewoźnik wysyła informację do sklepu) albo trzeba je odpytywać. Zmiany takie jak „doręczono”, „awizo” czy „zwrot do nadawcy” steruj kolejnymi działaniami: mailem do klienta, zmianą statusu zamówienia, a przy „zwrocie do nadawcy” zadaniem dla obsługi.",
          "Dobrze działa alert o paczce bez ruchu: jeśli status nie zmienia się przez 3 dni robocze, obsługa dostaje zgłoszenie, zanim zrobi to klient.",
        ],
      },
      {
        h: "Pobranie, czyli płatność przy odbiorze",
        p: [
          "Przesyłka za pobraniem wymaga kwoty do pobrania w etykiecie i późniejszego rozliczenia: przewoźnik przekazuje pieniądze zbiorczo po kilku dniach. Zamówienie zostaje „nieopłacone”, dopóki pieniądze nie wpłyną, więc potrzebujesz dopasowania wpłat zbiorczych do paczek.",
          "Jeśli nie masz jeszcze takiego dopasowania, najprościej oznaczać zamówienie „opłacone” po statusie „doręczono”, a rozliczenie kontrolować raz w tygodniu. Z danych przewoźnika zbierz też, jaki odsetek paczek za pobraniem wraca: to ważny wskaźnik dla opłacalności tej metody.",
        ],
      },
      {
        h: "Rachunek: co daje automat przy 60 paczkach dziennie",
        p: [
          "Założenia: 60 paczek dziennie, 22 dni robocze. Ręcznie: przepisanie danych do panelu przewoźnika i pobranie etykiety to 2 minuty na paczkę, a wpisanie numeru do sklepu 0,5 minuty. Razem 150 minut dziennie, czyli 55 godzin miesięcznie.",
          "Po integracji ręcznie zostaje kontrola wyjątków i wydruk, przyjmijmy 0,5 minuty na paczkę: 30 minut dziennie, 11 godzin miesięcznie. Oszczędność to 44 godziny, czyli przy koszcie pracy 60 zł za godzinę 2 640 zł miesięcznie. Do tego mniej literówek w adresach, które kończą się zwrotem przesyłki.",
          "Rachunek jest przykładowy: sprawdź własny czas na kilku paczkach, zanim zdecydujesz o zakresie.",
          "Jedno połączenie sklepu z kurierem w jedną stronę kosztuje u nas 299 do 990 zł netto. Kolejni kurierzy i odsyłanie numeru przesyłki do sklepu podnoszą kwotę, a wiążącą cenę podajemy po bezpłatnej diagnozie.",
        ],
      },
      {
        h: "Reguły wyboru przewoźnika",
        p: [
          "Gdy sklep używa kilku przewoźników, automat wybiera usługę według reguł. Zapisz je jako tabelę warunków, a nie ukryj w kodzie: ktoś z obsługi powinien móc je przeczytać i zmienić.",
          "Regułę sprawdzaj na przykładach: weź dziesięć ostatnich zamówień, przepuść je przez tabelę i porównaj wynik z tym, co wybrała obsługa. Rozbieżności pokażą brakujące warunki, najczęściej gabaryt i dostawy zagraniczne. Pilnuj też kolejności: reguła dla przesyłek gabarytowych musi być sprawdzana przed regułą punktu odbioru.",
        ],
        tabela: {
          naglowki: ["Warunek", "Usługa", "Uwagi"],
          wiersze: [
            ["Klient wybrał punkt odbioru, paczka mieści się w gabarycie", "paczkomat lub punkt", "wymaga identyfikatora punktu"],
            ["Dostawa pod adres, paczka standardowa", "kurier krajowy", "numer telefonu odbiorcy obowiązkowy"],
            ["Waga lub wymiary powyżej limitu paczki", "przesyłka paletowa lub gabarytowa", "ręczne potwierdzenie terminu"],
            ["Adres poza Polską", "usługa międzynarodowa", "dane celne tylko poza Unią"],
            ["Płatność za pobraniem", "usługa z pobraniem", "kwota w etykiecie, rozliczenie zbiorcze"],
          ],
        },
        uwaga: "Dodaj regułę awaryjną: jeśli przewoźnik nie odpowiada, zamówienie trafia do kolejki do ręcznej obsługi, a nie ginie.",
      },
    ],
    faq: [
      {
        q: "Czy potrzebna jest osobna integracja dla każdego kuriera?",
        a: "Nie, jeśli użyjesz brokera, który łączy wielu przewoźników jednym interfejsem. Płacisz za to prowizją lub opłatą, ale unikasz utrzymywania kilku połączeń. Przy jednym lub dwóch kurierach bezpośrednie API bywa tańsze.",
      },
      {
        q: "Jak obsłużyć zmianę punktu odbioru po zamówieniu?",
        a: "Do momentu nadania przesyłki możesz zmienić punkt w zamówieniu i wygenerować etykietę ponownie. Po nadaniu zmiana zależy od przewoźnika. Ustal w regulaminie, do kiedy klient może zmienić punkt, i pokaż to w mailu potwierdzającym.",
      },
      {
        q: "Skąd system zna wymiary paczki?",
        a: "Z katalogu produktów, w którym każdy produkt ma wagę i wymiary, albo z reguł zestawiania paczek (na przykład „do 3 produktów mieści się w paczce małej”). Bez tych danych etykieta jest tworzona na podstawie przypuszczeń.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/allegro-api-synchronizacja-ze-sklepem", tytul: "Allegro API: synchronizacja ofert ze sklepem" },
      { href: "/strefa-wiedzy/zwroty-i-reklamacje-w-sklepie", tytul: "Zwroty i reklamacje w sklepie" },
      { href: "/narzedzia/koszt-obslugi-zamowienia", tytul: "Koszt obsługi zamówienia" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Połączymy Twój sklep z kurierem",
      opis: "Napisz, na czym działa sklep, z jakich kurierów korzystasz i ile paczek wysyłasz dziennie. Odpiszemy z ceną.",
      href: "#formularz",
      przycisk: "Zapytaj o cenę",
    },
    oferta: {
      tytul: "Połączymy Twój sklep z kurierem od 299 zł netto",
      tekst: "Etykieta i numer przesyłki bez przepisywania adresów. Jedno połączenie w jedną stronę to 299 do 990 zł.",
      href: "#formularz",
      przycisk: "Zapytaj o cenę",
    },
  },
  {
    slug: "synchronizacja-stanow-magazynowych",
    tytul: "Synchronizacja stanów magazynowych w sklepie, Allegro i ERP",
    akcent: "stanów magazynowych",
    opis:
      "Jak uniknąć sprzedaży towaru, którego nie ma: źródło prawdy, webhooki kontra odpytywanie, bufor i rezerwacje. Rachunek buforu dla bestsellera 6 szt. na godzinę.",
    lead:
      "Podwójna sprzedaż tego samego towaru bierze się z opóźnienia między sprzedażą w jednym kanale a informacją o niej w pozostałych. Rozwiązaniem jest jedno źródło prawdy o stanie, szybki sposób przekazywania zmian i bufor, który pokrywa okno opóźnienia.",
    klaster: "sklepy",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Po czym poznasz, że potrzebujesz integracji z magazynem",
        p: [
          "Sygnały są konkretne: zdarza się, że sprzedajesz towar, którego fizycznie nie masz, ktoś ręcznie przepisuje stany z programu magazynowego do sklepu, inwentaryzacja kończy się rozbieżnościami, a stan w Allegro odbiega od stanu w sklepie. Jeśli występują dwa z tych objawów, ręczna synchronizacja już kosztuje więcej, niż się wydaje.",
          "Integracja nie zastępuje porządku w magazynie. Jeżeli dokumenty przyjęć i wydań nie są wystawiane na bieżąco, system będzie wiernie przekazywał błędny stan. Najpierw uporządkuj proces, potem go połącz.",
        ],
      },
      {
        h: "Źródło prawdy i dane, które się synchronizują",
        p: [
          "Wybierz jeden system, w którym stan jest rozstrzygany: program magazynowy, ERP lub sklep. Reszta kanałów dostaje stan stamtąd. Dwa systemy zmieniające ten sam stan bez uzgodnienia to przepis na rozjazd.",
        ],
        tabela: {
          naglowki: ["Dane", "Kierunek", "Uwagi"],
          wiersze: [
            ["Stan dostępny", "magazyn do kanałów sprzedaży", "stan fizyczny minus rezerwacje minus bufor"],
            ["Zamówienie", "kanał do magazynu", "tworzy rezerwację, potem dokument wydania"],
            ["Przyjęcie dostawy", "magazyn do kanałów", "zwiększa stan po przyjęciu, nie po zamówieniu u dostawcy"],
            ["Zwrot", "sklep do magazynu", "stan rośnie dopiero po ocenie towaru"],
            ["Ceny i karty produktów", "ERP do sklepu", "opcjonalnie, jeśli ERP jest źródłem katalogu"],
          ],
        },
        uwaga: "Stan dostępny to nie stan fizyczny. Towar z zamówienia czeka na pakowanie, więc sprzedać można tylko to, co zostaje po odjęciu rezerwacji.",
      },
      {
        h: "Webhook czy odpytywanie",
        p: [
          "Zmiany stanu przekazujesz dwoma sposobami. Webhook oznacza, że system źródłowy sam wysyła informację po każdej zmianie: jest szybki, ale wymaga obsługi niedostarczonych wiadomości. Odpytywanie (polling) to cykliczne pytanie, czy coś się zmieniło: prostsze i odporniejsze na awarie, za to opóźnione o cały odstęp.",
          "Dobrym rozwiązaniem jest połączenie obu: webhook dla szybkości i cykliczne pełne porównanie (na przykład co godzinę lub w nocy), które naprawia to, co webhook zgubił.",
        ],
        lista: [
          "Webhook: reakcja w sekundach, trzeba pilnować ponowień i kolejności zdarzeń.",
          "Polling co 5 do 15 minut: prosta kontrola, ale okno opóźnienia równe odstępowi.",
          "Pełne porównanie raz na dobę: wyłapuje rozjazdy z dowolnej przyczyny.",
        ],
      },
      {
        h: "Bufor bezpieczeństwa: rachunek",
        p: [
          "Bufor to liczba sztuk, które zostawiasz poza sprzedażą w kanałach, żeby opóźnienie synchronizacji nie skończyło się dubletem. Jego wielkość wynika z tempa sprzedaży i okna opóźnienia.",
          "Założenia: bestseller sprzedaje się 6 sztuk na godzinę we wszystkich kanałach razem, synchronizacja przez odpytywanie co 15 minut. W oknie 15 minut sprzedaje się średnio 6 × 0,25 = 1,5 sztuki, których inne kanały jeszcze nie widzą. Bufor 2 sztuki pokrywa średni przypadek, a przy skokach sprzedaży (promocja) podnieś go do 4 lub skróć odstęp.",
          "Produkty wolnorotujące, sprzedawane kilka sztuk w miesiącu, mają mały bufor lub nie mają go wcale. Najtańsza zasada to bufor zależny od rotacji: im szybciej się sprzedaje, tym wyższy. Zapisz go w danych produktu, a nie w kodzie.",
        ],
      },
      {
        h: "Rezerwacje i kilka kanałów jednocześnie",
        p: [
          "Gdy klient wkłada towar do koszyka lub płaci, system powinien zarezerwować sztuki. Rezerwacja ważna do końca płatności (na przykład 30 minut dla płatności online) i zwalniana po jej wygaśnięciu chroni przed sprzedażą tej samej sztuki dwóm osobom.",
          "Przy kilku kanałach masz dwie strategie. Wspólna pula: każdy kanał widzi cały dostępny stan, a bufor chroni przed przesprzedażą. Podział (alokacja): na każdy kanał przypada część, na przykład z 10 sztuk po odjęciu buforu 2 zostaje 8, z czego 4 na sklep, 2 na Allegro i 2 na drugi marketplace. Alokacja jest bezpieczniejsza, ale towar bywa zamrożony w kanale, który akurat nie sprzedaje.",
        ],
      },
      {
        h: "Integracja z ERP i księgowością",
        p: [
          "ERP to program, który prowadzi magazyn, dokumenty sprzedaży i zakupu. Połączenie ze sklepem zwykle obejmuje stany, zamówienia (jako dokumenty zamówienia lub sprzedaży) oraz klientów. Pytania, które warto zadać przed wyborem sposobu połączenia: czy ERP ma API, czy udostępnia tylko eksport plików, jak szybko odpowiada przy większej liczbie zapytań i kto utrzymuje połączenie po aktualizacji programu.",
          "Wybór metody zależy od możliwości ERP. Gotowy konektor jest najszybszy, ale ogranicza reguły. API pozwala dopasować proces, kosztem większej pracy. Wymiana plików jest najprostsza, ale najwolniejsza i podatna na błędy formatu.",
        ],
        kroki: [
          "Opisz proces sprzedaży od koszyka do wydania towaru i zaznacz, gdzie zmienia się stan.",
          "Wybierz źródło prawdy i zapisz, które pola przepływają w którą stronę.",
          "Uruchom synchronizację dla jednej kategorii produktów i porównaj stany po tygodniu.",
          "Dodaj codzienne porównanie pełne z listą różnic dla człowieka.",
        ],
      },
      {
        h: "Przykład: jeden dzień z trzema kanałami",
        p: [
          "Założenia: produkt ma 10 sztuk w magazynie, bufor 2, wspólna pula dla sklepu, Allegro i drugiego marketplace. Każdy kanał widzi więc stan 8.",
        ],
        tabela: {
          naglowki: ["Godzina", "Zdarzenie", "Stan fizyczny", "Stan widoczny w kanałach"],
          wiersze: [
            ["9:00", "start dnia", "10", "8"],
            ["10:10", "sprzedaż 3 szt. w sklepie, synchronizacja po 1 minucie", "10 (czeka na wydanie)", "5"],
            ["11:30", "sprzedaż 2 szt. na Allegro", "10", "3"],
            ["13:00", "magazyn wydaje 5 szt. z dokumentami", "5", "3"],
            ["15:00", "przyjęcie dostawy 20 szt.", "25", "23"],
          ],
          podpis: "Stan widoczny = stan fizyczny minus rezerwacje minus bufor.",
        },
        uwaga: "Gdyby synchronizacja co 15 minut spóźniła się przy sprzedaży o 10:10, drugi kanał pokazywałby jeszcze 8. Bufor 2 zostawia margines, by nie sprzedać więcej niż 10.",
      },
    ],
    faq: [
      {
        q: "Czy muszę mieć program magazynowy, żeby synchronizować stany?",
        a: "Nie. Stan może być prowadzony w samym sklepie, a inne kanały synchronizują się z nim. Program magazynowy staje się potrzebny, gdy masz wiele lokalizacji, dokumenty WZ i PZ albo inwentaryzację wymagającą historii ruchów.",
      },
      {
        q: "Jak duży bufor ustawić?",
        a: "Policz średnią sprzedaż w oknie opóźnienia synchronizacji. Dla bestsellera 6 sztuk na godzinę i odstępu 15 minut wychodzi 1,5 sztuki, więc bufor 2 do 3 sztuk. Przy promocjach podnieś go albo skróć odstęp.",
      },
      {
        q: "Co robić, gdy stany mimo wszystko się rozjadą?",
        a: "Uruchom pełne porównanie, wskaż źródło prawdy i nadpisz stany w kanałach. Potem znajdź przyczynę: najczęściej niedostarczony webhook, ręczna edycja stanu w panelu kanału albo dokument magazynowy wystawiony po czasie.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/allegro-api-synchronizacja-ze-sklepem", tytul: "Allegro API: synchronizacja ofert ze sklepem" },
      { href: "/strefa-wiedzy/integracja-sklepu-z-hurtownia", tytul: "Integracja sklepu z hurtownią" },
      { href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto", tytul: "Integracje API w firmie: kiedy warto" },
      { href: "/integracja-crm-z-erp", tytul: "Integracja CRM z ERP" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Połącz magazyn ze sklepem",
      opis: "Opisz program magazynowy lub ERP i kanały sprzedaży, a przygotujemy plan integracji.",
      href: "#formularz",
      przycisk: "Wyceń integrację",
    },
  },
  {
    slug: "porzucone-koszyki-automatyzacja",
    tytul: "Porzucone koszyki: automatyczne przypomnienia w sklepie",
    akcent: "Porzucone koszyki",
    opis:
      "Przypomnienia o koszyku: moment wysyłki, sekwencja maili, zgody i wyłączenia. Rachunek na 1 000 koszyków i 40 odzyskanych zamówień.",
    lead:
      "Automat przypomnień o koszyku sprawdza, czy klient zostawił produkty bez płatności, wysyła krótką sekwencję maili i przerywa ją, gdy zamówienie zostanie złożone. Zysk zależy od trzech rzeczy: poprawnego wykrycia koszyka, odstępów między wiadomościami i podstawy prawnej do kontaktu.",
    klaster: "sklepy",
    ilustracja: "przeplyw",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Skąd wiadomo, że koszyk jest porzucony",
        p: [
          "Koszyk jest porzucony, gdy ma produkty, znamy adres e-mail klienta i nie powstało z niego zamówienie w ustalonym czasie. Najtrudniejszy jest drugi warunek: bez adresu nie masz do kogo napisać. Adres zbierasz najwcześniej, jak się da: w pierwszym kroku zamówienia, przed polami adresu dostawy, lub u klientów zalogowanych.",
          "Technicznie sklep zapisuje koszyk wraz z adresem w bazie, a automat co kilka minut wybiera te, które starsze niż próg (na przykład 60 minut) i nie mają zamówienia. Zamówienie złożone po wysłaniu pierwszej wiadomości musi zatrzymać pozostałe, co wymaga powiązania koszyka z zamówieniem.",
        ],
      },
      {
        h: "Sekwencja wiadomości i odstępy",
        p: [
          "Krótka sekwencja działa lepiej niż długa. Dwie lub trzy wiadomości w ciągu kilku dni wystarczą, kolejne zaczynają irytować. Każda ma inny cel.",
        ],
        tabela: {
          naglowki: ["Wiadomość", "Czas po porzuceniu", "Cel i treść"],
          wiersze: [
            ["1", "około 1 godziny", "przypomnienie: lista produktów, zdjęcia, przycisk powrotu do koszyka"],
            ["2", "około 24 godzin", "pytanie o przeszkodę: koszt dostawy, sposób płatności, kontakt do obsługi"],
            ["3", "około 72 godzin", "ostatnia wiadomość, ewentualnie z rabatem lub informacją o niskim stanie"],
          ],
          podpis: "Odstępy są punktem wyjścia. Sprawdź własne dane i testuj zmiany.",
        },
        uwaga: "Rabat w trzeciej wiadomości stosuj ostrożnie: uczysz klientów, że warto porzucić koszyk i poczekać na kod. Zacznij od wersji bez rabatu.",
      },
      {
        h: "Zgody i prawo",
        p: [
          "Wiadomość o koszyku to kontakt z klientem, który nie złożył zamówienia. W zależności od treści i okoliczności może być uznana za informację handlową, na którą potrzebna jest zgoda. W praktyce obowiązują przepisy o ochronie danych (RODO) oraz o świadczeniu usług drogą elektroniczną i prawo komunikacji elektronicznej.",
          "Bezpieczna praktyka: osobna zgoda na kontakt w sprawie koszyka lub zgoda marketingowa zebrana w koszyku, jasny opis w polityce prywatności i link do rezygnacji w każdej wiadomości. Szczegółową ocenę zgodności z przepisami zleć prawnikowi lub inspektorowi ochrony danych, bo zależy od twojego sklepu i treści wiadomości.",
        ],
        lista: [
          "Pole zgody niezaznaczone domyślnie i niepowiązane z innymi zgodami.",
          "Zapis daty i treści zgody przy adresie e-mail.",
          "Link rezygnacji w każdej wiadomości, który od razu zatrzymuje sekwencję.",
          "Brak wiadomości do osób, które wcześniej zrezygnowały.",
        ],
      },
      {
        h: "Jak zbudować automat krok po kroku",
        kroki: [
          "Zapisuj koszyki z adresem e-mail, listą produktów, wartością i znacznikiem czasu ostatniej zmiany.",
          "Co 10 minut wybieraj koszyki starsze niż 60 minut, bez zamówienia i ze zgodą na kontakt.",
          "Sprawdź przed wysyłką aktualność: czy produkty są dostępne i ceny się nie zmieniły.",
          "Wyślij wiadomość nr 1 i zapisz fakt wysyłki, żeby nie wysłać jej ponownie.",
          "Przy wiadomości 2 i 3 ponów sprawdzenie zamówienia i rezygnacji.",
          "Po zamówieniu oznacz koszyk jako odzyskany, razem z numerem wiadomości, która do niego doprowadziła.",
        ],
        p: ["Taki scenariusz da się zbudować w narzędziu do automatyzacji (n8n, Make) połączonym z bazą sklepu i systemem wysyłki maili."],
      },
      {
        h: "Rachunek: czy to się opłaca",
        p: [
          "Założenia przykładowe: 1 000 porzuconych koszyków miesięcznie z adresem i zgodą, średnia wartość koszyka 180 zł brutto, marża 25%, sekwencja dwóch wiadomości bez rabatu. Odzysk przyjmij jako 4%, czyli 40 zamówień. To założenie, nie wynik: prawdziwy odsetek zależy od branży, ceny i jakości wiadomości, a zmierzysz go dopiero po wdrożeniu.",
          "Przychód z odzyskanych zamówień to 40 × 180 zł = 7 200 zł brutto, a zysk przy marży 25% około 1 800 zł miesięcznie. Koszt to wdrożenie i wysyłka maili. Przy odzysku 2% zysk spada do 900 zł, a przy 6% rośnie do 2 700 zł. Zanim uruchomisz całość, zmierz u siebie liczbę koszyków z adresem: bywa, że to połowa, a nie wszystkie.",
        ],
      },
      {
        h: "Błędy, które psują efekt",
        p: ["Najczęściej zawodzi nie sama wiadomość, lecz otoczenie. Pierwszy test po wdrożeniu: złóż próbny koszyk, poczekaj na wiadomość, kliknij przycisk na telefonie i dokończ zamówienie. Sprawdź, czy sekwencja się zatrzymała i czy zamówienie zostało oznaczone jako odzyskane."],
        lista: [
          "Wiadomość po zamówieniu, bo koszyk nie został powiązany z zamówieniem.",
          "Link wraca do pustego koszyka, bo produkty nie są zapisane po stronie serwera.",
          "Przypomnienie o produkcie, którego już nie ma na stanie.",
          "Brak testu na kliencie pocztowym w telefonie: przycisk jest za mały.",
          "Brak pomiaru: nie wiesz, która wiadomość przyniosła zamówienie.",
        ],
      },
      {
        h: "Przykład sekwencji dla koszyka za 180 zł",
        p: [
          "Klient dodał do koszyka dwa produkty za 180 zł, podał adres e-mail i wyszedł o 14:00. Poniższy przebieg pokazuje, jak automat prowadzi ten koszyk i jak go mierzyć.",
        ],
        tabela: {
          naglowki: ["Czas", "Działanie automatu", "Warunek"],
          wiersze: [
            ["15:00", "wiadomość 1: lista produktów i przycisk powrotu", "brak zamówienia, zgoda aktywna, produkty dostępne"],
            ["następny dzień 15:00", "wiadomość 2: pytanie o dostawę i płatność, kontakt do obsługi", "brak zamówienia i rezygnacji"],
            ["po 3 dniach", "wiadomość 3 lub koniec sekwencji", "brak zamówienia, produkty nadal dostępne"],
            ["w dowolnym momencie", "przerwanie sekwencji", "zamówienie, rezygnacja lub produkt niedostępny"],
          ],
        },
        lista: [
          "Mierz osobno: liczbę wysłanych wiadomości, otwarć, kliknięć i zamówień po każdej wiadomości.",
          "Porównuj z grupą kontrolną, której nie wysyłasz nic, żeby wiedzieć, ilu klientów wróciłoby sami.",
          "Przeglądaj co miesiąc powody rezygnacji i odpowiedzi klientów na drugą wiadomość: to najtańsze badanie przeszkód w koszyku.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile wiadomości o koszyku wysyłać?",
        a: "Dwie lub trzy w ciągu około trzech dni. Pierwsza po godzinie jako przypomnienie, druga po dobie z pytaniem o przeszkodę, trzecia opcjonalnie. Więcej wiadomości zwykle pogarsza odbiór sklepu.",
      },
      {
        q: "Czy potrzebuję zgody klienta na przypomnienie o koszyku?",
        a: "Zależy od treści wiadomości i podstawy prawnej, na której opierasz kontakt. Najbezpieczniej zebrać zgodę w koszyku i zachować jej zapis. Sprawę zgodności omów z prawnikiem lub inspektorem ochrony danych.",
      },
      {
        q: "Jak mierzyć skuteczność?",
        a: "Zlicz koszyki, do których wysłano wiadomość, i ile z nich zakończyło się zamówieniem w ciągu 7 dni od wysyłki. Dla porównania zostaw niewielką grupę kontrolną bez wiadomości, żeby odróżnić klientów, którzy wróciliby sami.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/zwroty-i-reklamacje-w-sklepie", tytul: "Zwroty i reklamacje w sklepie" },
      { href: "/strefa-wiedzy/zapier-make-n8n-porownanie", tytul: "Zapier, Make i n8n: porównanie" },
      { href: "/narzedzia/koszt-obslugi-zamowienia", tytul: "Koszt obsługi zamówienia" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Uruchom przypomnienia o koszyku",
      opis: "Sprawdź, jaki zakres obejmuje automatyzacja sklepu i ile kosztuje wdrożenie.",
      href: "/automatyzacja-dla-ecommerce",
      przycisk: "Zobacz automatyzację sklepu",
    },
  },
  {
    slug: "zwroty-i-reklamacje-w-sklepie",
    tytul: "Zwroty i reklamacje w sklepie internetowym: automatyzacja",
    akcent: "reklamacje",
    opis:
      "Zwrot i reklamacja to dwie ścieżki. Statusy, formularz, zwrot płatności w 14 dni, korekta faktury i magazyn zwrotów: co automatyzować, a co nie.",
    lead:
      "Zwrot (odstąpienie od umowy) i reklamacja (rękojmia) to dwie różne procedury o innych terminach i skutkach. Automatyzacja polega na wspólnym formularzu, jasnych statusach i połączeniu z płatnościami, fakturą i magazynem. Decyzje o uznaniu reklamacji zostają u człowieka.",
    klaster: "sklepy",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Zwrot a reklamacja: dwie różne ścieżki",
        p: [
          "Zwrot to prawo konsumenta do odstąpienia od umowy zawartej na odległość bez podawania przyczyny. Reklamacja dotyczy towaru z wadą i opiera się na rękojmi. Mieszanie obu pojęć w jednym formularzu kończy się błędnymi terminami i niewłaściwymi decyzjami.",
          "Zasady dla konsumentów wynikają z ustawy o prawach konsumenta i kodeksu cywilnego. Tekst ma charakter ogólny: szczegóły, wyjątki i brzmienie regulaminu skonsultuj z prawnikiem.",
        ],
        tabela: {
          naglowki: ["Cecha", "Zwrot (odstąpienie)", "Reklamacja (rękojmia)"],
          wiersze: [
            ["Podstawa", "prawo konsumenta przy sprzedaży na odległość", "wada towaru"],
            ["Czas na zgłoszenie", "14 dni od otrzymania towaru", "w okresie rękojmi, co do zasady 2 lata od wydania"],
            ["Przyczyna", "nie trzeba podawać", "opis wady jest potrzebny"],
            ["Termin odpowiedzi sklepu", "zwrot płatności w 14 dni od otrzymania oświadczenia", "14 dni na odpowiedź; brak odpowiedzi oznacza uznanie żądania"],
            ["Wynik", "zwrot pieniędzy", "naprawa, wymiana, obniżka ceny lub zwrot pieniędzy"],
          ],
        },
        uwaga: "Wyjątki od prawa odstąpienia dotyczą na przykład towarów wykonanych na miarę i zapieczętowanych produktów higienicznych po otwarciu. Sprawdź je dla swojej oferty.",
      },
      {
        h: "Formularz i statusy",
        p: [
          "Jeden formularz w koncie klienta lub pod linkiem z maila prowadzi dwie ścieżki. Klient wybiera zamówienie, produkty, rodzaj zgłoszenia (zwrot czy wada) i dołącza zdjęcia, jeśli to wada. Dane zamówienia system wypełnia sam, więc klient nie przepisuje numerów.",
          "Każde zgłoszenie ma status widoczny dla klienta i obsługi, a zmiana statusu wysyła mail. Statusy są prostym modelem przebiegu, a nie dekoracją: na ich podstawie działają automaty i raporty.",
        ],
        lista: [
          "Zgłoszone: zapisano formularz, klient dostał potwierdzenie z terminami.",
          "Oczekuje na towar: klient dostaje etykietę zwrotną lub instrukcję odesłania.",
          "Towar otrzymany: magazyn przyjął paczkę i ocenia stan.",
          "Zaakceptowane lub odrzucone: decyzja z uzasadnieniem.",
          "Zrealizowane: pieniądze zwrócone lub towar wymieniony.",
        ],
      },
      {
        h: "Zwrot płatności i korekta faktury: przykład",
        p: [
          "Założenia: zamówienie na 240 zł brutto za produkty plus 15 zł dostawy, płatne online, wystawiona faktura. Klient odstępuje od umowy i odsyła cały towar. Sklep zwraca cenę produktów oraz koszt dostawy w wysokości najtańszego standardowego sposobu oferowanego w sklepie. Jeśli klient wybrał droższy sposób, różnicy nie zwracasz.",
          "Zwrot wynosi więc 240 zł plus do 15 zł dostawy, razem 255 zł, tą samą metodą płatności, której użył klient, chyba że wyrazi zgodę na inną. Sklep może wstrzymać wypłatę do czasu otrzymania towaru lub dowodu jego odesłania.",
        ],
        kroki: [
          "Zgłoszenie zwrotu zmienia status zamówienia i wysyła klientowi etykietę lub instrukcję.",
          "Magazyn przyjmuje towar i zmienia status na „otrzymano”.",
          "Automat tworzy fakturę korygującą na zwracane pozycje i, jeśli trzeba, dostawę.",
          "Operator płatności dostaje polecenie zwrotu na tę samą metodę płatności.",
          "Klient dostaje mail z kwotą, korektą i przewidywaną datą zaksięgowania.",
        ],
      },
      {
        h: "Magazyn zwrotów: co dzieje się z towarem",
        p: [
          "Wrócony towar nie powinien automatycznie zwiększać stanu sprzedażowego. Najpierw ocena: nieuszkodzony i kompletny wraca na stan, uszkodzony trafia do osobnej lokalizacji (wyprzedaż, outlet, naprawa), a wadliwy do kontroli z dostawcą.",
          "W systemie dobrze mieć osobny status stanu „do oceny”, dostępny tylko dla magazynu. Dopiero po decyzji pracownika system przenosi sztuki na stan sprzedażowy i wysyła aktualizację do kanałów. Ten krok łączy się z synchronizacją stanów w wielu kanałach.",
        ],
      },
      {
        h: "Co automatyzować, a co zostawić człowiekowi",
        p: [
          "Automat dobrze radzi sobie z czynnościami powtarzalnymi i regułowymi. Decyzje oceniające wymagają człowieka: czy wada wynika z użytkowania, czy stan towaru uzasadnia pomniejszenie zwrotu o utratę wartości, czy proponować wymianę.",
        ],
        tabela: {
          naglowki: ["Automat", "Człowiek"],
          wiersze: [
            ["Formularz, numer zgłoszenia, potwierdzenie z terminami", "ocena, czy zgłoszenie jest reklamacją czy zwrotem"],
            ["Etykieta zwrotna i statusy", "ocena wady i stanu towaru"],
            ["Korekta faktury i zwrot płatności po akceptacji", "decyzja przy sporze i pomniejszeniu zwrotu"],
            ["Przypomnienie o terminie 14 dni dla obsługi", "rozmowa z klientem w trudnych sprawach"],
          ],
        },
        uwaga: "Najważniejsza automatyka dla reklamacji to alarm przed końcem terminu odpowiedzi, bo brak odpowiedzi oznacza uznanie żądania klienta.",
      },
      {
        h: "Przykład terminów dla reklamacji",
        p: [
          "Klient zgłasza wadę w czwartek 3 grudnia. Termin odpowiedzi to 17 grudnia, czyli 14 dni. Automat dla takiej sprawy robi pięć rzeczy bez udziału człowieka: wysyła potwierdzenie z terminem, tworzy zadanie dla obsługi, po 10 dniach (13 grudnia) przypomina o zbliżającym się terminie, w dniu 16 grudnia podnosi priorytet, a po wydaniu decyzji wysyła ją klientowi i zamyka licznik.",
          "Nie zastępuje to oceny. Obsługa decyduje, czy uznać reklamację, czy zaproponować wymianę, i dokumentuje przyczynę. Licznik terminów to jedyny element, którego nie wolno zostawić pamięci pracownika.",
          "Dla zwrotów licznik działa podobnie, ale liczy dwa terminy: 14 dni klienta na odstąpienie od otrzymania towaru oraz 14 dni sklepu na zwrot pieniędzy od otrzymania oświadczenia. Automat powinien pokazywać oba w widoku zgłoszenia, żeby obsługa nie liczyła dat w kalendarzu.",
        ],
        lista: [
          "Zapisuj datę zgłoszenia i datę odpowiedzi osobno, żeby dało się wykazać dotrzymanie terminu.",
          "Trzymaj zdjęcia i korespondencję przy zgłoszeniu, nie w skrzynce pracownika.",
          "Raz w miesiącu policz najczęstsze wady i dostawców, których dotyczą: to dane do rozmowy z hurtownią.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy muszę zwrócić koszt wysyłki przy odstąpieniu od umowy?",
        a: "Zwracasz koszt dostawy do wysokości najtańszego standardowego sposobu oferowanego w sklepie. Droższą opcję wybraną przez klienta możesz pominąć w zwrocie. Koszt odesłania towaru ponosi klient, jeśli został o tym poinformowany przed zakupem.",
      },
      {
        q: "Co jeśli klient odeśle towar zużyty?",
        a: "Konsument odpowiada za zmniejszenie wartości towaru wynikające z korzystania w sposób wykraczający poza konieczny do sprawdzenia jego cech. Sprawę oceń na podstawie zdjęć i stanu towaru, a w sporze skonsultuj z prawnikiem.",
      },
      {
        q: "Jak szybko trzeba odpowiedzieć na reklamację?",
        a: "W ciągu 14 dni od zgłoszenia przy sprzedaży konsumentowi. Brak odpowiedzi w tym terminie oznacza uznanie żądania klienta za uzasadnione, dlatego automat powinien alarmować przed upływem terminu.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/automatyczne-faktury-w-sklepie", tytul: "Automatyczne faktury w sklepie" },
      { href: "/strefa-wiedzy/synchronizacja-stanow-magazynowych", tytul: "Synchronizacja stanów magazynowych" },
      { href: "/strefa-wiedzy/integracja-z-kurierami", tytul: "Integracja sklepu z kurierami" },
      { href: "/automatyzacja-dla-ecommerce", tytul: "Automatyzacja dla e-commerce" },
    ],
    cta: {
      tytul: "Uporządkuj obsługę zwrotów",
      opis: "Zaplanujemy formularz, statusy i połączenie z płatnościami, fakturami i magazynem.",
      href: "/automatyzacja-procesow-biznesowych",
      przycisk: "Zaplanuj automatyzację",
    },
  },
  {
    slug: "koszt-integracji-sklepu",
    tytul: "Od czego zależy koszt integracji sklepu internetowego",
    akcent: "koszt integracji",
    opis:
      "Co składa się na koszt integracji sklepu: liczba systemów, jakość API, reguły, testy, utrzymanie. Widełki godzin i rachunek zwrotu przy stawce 150 zł/h.",
    lead:
      "Koszt integracji sklepu to nie cena jednego połączenia, tylko suma pracy nad analizą, mapowaniem danych, obsługą błędów, testami i późniejszym utrzymaniem. Poniżej czynniki, które ją podnoszą, orientacyjne widełki godzin i rachunek, po ilu miesiącach wdrożenie się zwraca.",
    klaster: "sklepy",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Z czego składa się koszt",
        p: [
          "Pisanie samego połączenia to zwykle mniejsza część pracy. Reszta to rzeczy, których z zewnątrz nie widać: analiza procesu, ustalenie reguł, obsługa sytuacji wyjątkowych, testy z prawdziwymi danymi i opisanie, co robić, gdy coś padnie.",
        ],
        tabela: {
          naglowki: ["Etap", "Co obejmuje", "Udział w pracy (orientacyjnie)"],
          wiersze: [
            ["Analiza", "proces, dane, systemy, reguły, ryzyka", "10 do 15%"],
            ["Mapowanie i budowa", "przepływ danych, przekształcenia, zapis", "35 do 45%"],
            ["Obsługa błędów", "ponowienia, alerty, kolejka, duplikaty", "15 do 20%"],
            ["Testy", "dane próbne, scenariusze wyjątków, porównanie z procesem ręcznym", "15 do 20%"],
            ["Uruchomienie i odbiór", "migracja, szkolenie, instrukcja", "5 do 10%"],
          ],
          podpis: "Udziały są przybliżeniem do planowania, nie wynikiem badania. Różnią się między projektami.",
        },
      },
      {
        h: "Czynniki, które podnoszą cenę",
        p: ["Największy wpływ na liczbę godzin mają cechy samych systemów, a nie sklepu."],
        lista: [
          "Liczba systemów: każdy kolejny system to osobne mapowanie, testy i utrzymanie.",
          "Jakość interfejsu: dobrze udokumentowane API to godziny, plik CSV w nietypowym formacie to dni.",
          "Brak API: integracja przez eksport plików, import ręczny lub inne obejścia jest wolniejsza i mniej niezawodna.",
          "Reguły biznesowe: nietypowe ceny, rabaty, warianty, zestawy.",
          "Jakość danych: brakujące kody EAN, niespójne kategorie i wymiary wymagają czyszczenia.",
          "Kierunek przepływu: dane dwukierunkowe są droższe niż jednokierunkowe.",
          "Wymagania co do czasu reakcji: aktualizacja w sekundach kosztuje więcej niż raz na godzinę.",
        ],
      },
      {
        h: "Orientacyjne widełki godzin",
        p: [
          "Widełki godzin to szacunki do rozmowy z wykonawcą, przy przykładowej stawce 150 zł za godzinę. Obok są nasze ceny netto.",
        ],
        tabela: {
          naglowki: ["Zakres", "U nas", "Godziny", "Przy 150 zł/h"],
          wiersze: [
            ["Gotowy konektor: konfiguracja i testy", "299 do 990 zł", "8 do 16", "1 200 do 2 400 zł"],
            ["Integracja z jednym API w jedną stronę (kurier lub faktury)", "299 do 990 zł", "20 do 40", "3 000 do 6 000 zł"],
            ["Hurtownia: feed, ceny, stany, reguły", "wycena po bezpłatnej diagnozie", "30 do 60", "4 500 do 9 000 zł"],
            ["Allegro: oferty, stany, zamówienia, statusy", "wycena po bezpłatnej diagnozie", "40 do 80", "6 000 do 12 000 zł"],
            ["ERP lub magazyn z dwukierunkową wymianą", "wycena po bezpłatnej diagnozie", "60 do 120", "9 000 do 18 000 zł"],
          ],
        },
        uwaga: "Nasza cena dotyczy połączenia dwóch systemów w jedną stronę. Przy każdej ofercie, także naszej, zapytaj, czy obejmuje obsługę błędów i testy.",
      },
      {
        h: "Utrzymanie: koszt, o którym się zapomina",
        p: [
          "Integracja wymaga opieki. API zmieniają się, tokeny wygasają, hurtownie modyfikują feedy, a platformy sklepowe wydają aktualizacje. Brak opieki oznacza, że pierwsza zmiana po stronie zewnętrznego systemu wyłącza integrację w najmniej odpowiednim momencie.",
          "Do budżetu dodaj miesięczną rezerwę godzin na zmiany i monitoring, a w umowie ustal, kto reaguje na awarię i w jakim czasie. Dla przykładu przyjmijmy 3 godziny miesięcznie, czyli 450 zł przy stawce 150 zł za godzinę.",
          "Utrzymanie obejmuje trzy czynności: przegląd alertów i kolejki błędów (raz w tygodniu), reakcję na zmiany w dokumentacji zewnętrznych systemów oraz sprawdzenie, czy zamówienia próbne nadal przechodzą cały obieg po aktualizacji platformy sklepowej. Dobrze, gdy te czynności są wpisane do umowy jako stały zakres, a nie zlecane za każdym razem osobno.",
        ],
      },
      {
        h: "Rachunek: po ilu miesiącach się zwraca",
        p: [
          "Założenia: integracja hurtowni i kurierów, 40 godzin pracy, czyli 6 000 zł przy stawce 150 zł za godzinę. Po wdrożeniu odpada 20 godzin ręcznej pracy miesięcznie (przepisywanie stanów, etykiety, numery przesyłek) wycenionej na 60 zł za godzinę, czyli 1 200 zł miesięcznie. Utrzymanie kosztuje 450 zł miesięcznie.",
          "Miesięczna korzyść netto wynosi 1 200 - 450 = 750 zł. Zwrot po 6 000 / 750 = 8 miesiącach. Rachunek pomija mniejszą liczbę błędów i szybszą obsługę, a także zakłada, że godziny faktycznie przestajesz poświęcać na tę pracę. Jeśli są tylko przesunięte na inne zadania, korzyść jest niższa.",
          "Najbardziej niepewnym składnikiem jest liczba godzin oszczędzanych. Zmierz ją przez tydzień, zanim zamówisz wycenę.",
        ],
      },
      {
        h: "Jak zamówić wycenę, żeby była porównywalna",
        p: ["Wycena jest porównywalna, gdy każdy wykonawca dostaje te same informacje."],
        kroki: [
          "Wypisz systemy (platforma sklepu, magazyn, hurtownie, kurierzy, księgowość) i zaznacz, które mają API.",
          "Opisz proces od zamówienia do wysyłki i zaznacz, co dziś jest ręczne.",
          "Podaj liczby: produkty, zamówienia dziennie, kanały sprzedaży.",
          "Zapytaj, co obejmuje cena: obsługę błędów, testy, instrukcję, szkolenie.",
          "Zapytaj o utrzymanie: kto naprawia i w jakim czasie, ile to kosztuje.",
        ],
      },
      {
        h: "Na co uważać w ofercie",
        p: ["Przy porównywaniu ofert pomaga lista sygnałów, które powinny wywołać pytania."],
        lista: [
          "Brak obsługi błędów w zakresie: integracja działa tylko wtedy, gdy nic nie idzie źle.",
          "Cena za „integrację” bez wskazania, które dane i w którą stronę przepływają.",
          "Brak testów na prawdziwych danych sklepu, tylko na przykładowych.",
          "Brak dokumentacji i dostępów po zakończeniu: zależność od jednej osoby.",
          "Obietnica aktualizacji w czasie rzeczywistym bez sprawdzenia, czy system po drugiej stronie to udźwignie.",
        ],
        uwaga: "Poproś o przykład podobnej integracji i o rozpisanie godzin na etapy. Jeśli wykonawca nie potrafi ich nazwać, szacunek jest zgadywaniem.",
      },
    ],
    faq: [
      {
        q: "Czy gotowa wtyczka jest tańsza niż integracja na zamówienie?",
        a: "Na starcie tak: koszt to licencja i kilka godzin konfiguracji. Ograniczeniem są reguły niestandardowe. Jeśli twój proces się w nie mieści, wtyczka jest rozsądna. Jeśli wymagasz własnych reguł cen, statusów lub mapowania, integracja na zamówienie okazuje się tańsza w dłuższym okresie.",
      },
      {
        q: "Dlaczego dwie wyceny tej samej integracji tak się różnią?",
        a: "Najczęściej przez zakres: jedna obejmuje obsługę błędów, testy i utrzymanie, druga tylko połączenie. Drugi powód to założenia dotyczące jakości danych i liczby wyjątków. Poproś obie strony o rozpisanie godzin na etapy.",
      },
      {
        q: "Czy da się zacząć od mniejszego zakresu?",
        a: "Tak, i to zwykle dobry pomysł. Zacznij od procesu, który zabiera najwięcej czasu lub generuje najwięcej błędów, na przykład stanów i etykiet. Po zmierzeniu efektu dołączaj kolejne obszary.",
      },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/integracja-z-kurierami", tytul: "Integracja z kurierami i paczkomatami" },
      { href: "/strefa-wiedzy/ile-kosztuje-automatyzacja-procesu", tytul: "Ile kosztuje automatyzacja procesu" },
      { href: "/strefa-wiedzy/integracja-sklepu-z-hurtownia", tytul: "Integracja sklepu z hurtownią" },
      { href: "/strefa-wiedzy/allegro-api-synchronizacja-ze-sklepem", tytul: "Allegro API: synchronizacja ofert ze sklepem" },
      { href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto", tytul: "Integracje API w firmie: kiedy warto" },
      { href: "/narzedzia/koszt-obslugi-zamowienia", tytul: "Koszt obsługi zamówienia" },
    ],
    cta: {
      tytul: "Sprawdź koszt swojej integracji",
      opis: "Napisz, jakie systemy chcesz połączyć i co ma się między nimi przenosić. Odpiszemy z ceną.",
      href: "#formularz",
      przycisk: "Zapytaj o wycenę",
    },
  },
];
