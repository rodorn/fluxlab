import type { Poradnik } from "./typy";

export const poradnikiStrony: Poradnik[] = [
  {
    slug: "umowa-na-strone-internetowa",
    tytul: "Umowa na stronę internetową: na co zwrócić uwagę przed podpisem",
    akcent: "Umowa na stronę",
    opis: "Umowa na stronę internetową: 8 zapisów, które decydują, czy strona będzie Twoja, ile kosztuje poprawka i co dzieje się po odbiorze. Z harmonogramem płatności.",
    lead: "Najczęstszy spór wokół strony nie dotyczy wyglądu, tylko tego, kto jest właścicielem plików, domeny i kodu oraz co wchodzi w cenę. Osiem zapisów w umowie rozstrzyga to z góry i kosztuje kilka godzin uwagi przed podpisem.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co powinna zawierać umowa na stronę",
        p: [
          "Umowa na stronę internetową opisuje trzy rzeczy: co dokładnie powstanie, za ile i kiedy, oraz czyje jest to po zapłacie. Większość problemów bierze się z tego, że pierwszy punkt jest zapisany jednym zdaniem: „wykonanie strony internetowej zgodnie z ofertą”. Oferta bywa slajdem z trzema akapitami i nie rozstrzyga, ile podstron, jakich funkcji i w jakiej technologii.",
          "Dobra umowa ma załącznik ze specyfikacją: listę podstron, listę funkcji (formularz, blog, wersja językowa, integracja z kalendarzem), wymagania dotyczące urządzeń i przeglądarek oraz wskazanie, kto dostarcza treści i zdjęcia. Jeśli dostawcą treści jesteś Ty, umowa powinna mówić, do kiedy, bo opóźnienie po Twojej stronie zwykle przesuwa termin wykonawcy.",
        ],
        lista: [
          "przedmiot: lista podstron i funkcji w załączniku, nie w mailach",
          "termin oddania i terminy etapów, z zastrzeżeniem, co przesuwa termin (np. brak treści)",
          "cena, harmonogram płatności i to, co jest w cenie (poprawki, szkolenie, hosting)",
          "przeniesienie praw autorskich i zgoda na modyfikacje",
          "domena, hosting i dostępy: na kogo zarejestrowane",
          "odbiór, poprawki i okres wsparcia po wdrożeniu",
          "ochrona danych, jeśli wykonawca dotyka danych osobowych",
          "rozwiązanie umowy i kary",
        ],
      },
      {
        h: "Prawa autorskie: o co pytać wprost",
        p: [
          "Strona to zbiór utworów: projekt graficzny, kod, teksty, zdjęcia. Zgodnie z ustawą o prawie autorskim i prawach pokrewnych przeniesienie autorskich praw majątkowych wymaga pisemnej umowy, a przeniesienie obejmuje tylko pola eksploatacji, które w niej wymieniono. Zapis „wykonawca przenosi wszelkie prawa” nic nie wyjaśnia, jeśli nie wymienia pól: utrwalanie, zwielokrotnianie, publikacja w internecie, modyfikacje, tworzenie opracowań.",
          "Zapytaj też o moment przejścia praw. Korzystny dla zamawiającego jest zapis, że prawa przechodzą z chwilą odbioru, a nie dopiero po zapłacie ostatniej faktury lub, odwrotnie, w momencie podpisu, gdy wykonawca nic jeszcze nie oddał. Uczciwy kompromis to przejście praw po zapłacie całości wynagrodzenia, o ile umowa pozwala do tego czasu korzystać ze strony.",
          "Osobny temat to elementy cudze: szablon z płatnej biblioteki, czcionki, zdjęcia stockowe, wtyczki. Tych wykonawca nie może przenieść, może tylko udostępnić licencję. Umowa powinna mówić, jakie licencje są użyte i czy odnawiają się rocznie, bo to ukryty koszt, który wraca po roku.",
        ],
        uwaga:
          "Pytanie kontrolne: czy po zakończeniu współpracy możesz przenieść stronę do innego wykonawcy bez zgody pierwszego? Jeśli odpowiedź to „nie”, umowa jest niekorzystna.",
      },
      {
        h: "Domena, hosting i dostępy",
        p: [
          "Domena powinna być zarejestrowana na Twoją firmę, jako abonent, z Twoim adresem e-mail do kontaktu. Wykonawca może ją opłacać i administrować, ale to Ty jesteś stroną rejestracji. Jeśli domena jest na wykonawcę, wyjście ze współpracy zamienia się w negocjacje o przeniesienie.",
          "Tak samo z hostingiem i kontem w usłudze wdrożeniowej: umowa powinna wskazywać, kto jest właścicielem konta, i zobowiązywać wykonawcę do przekazania dostępów administratora wraz z odbiorem. To samo dotyczy repozytorium kodu, panelu analityki i konta w Google Search Console.",
        ],
      },
      {
        h: "Harmonogram płatności i odbiór: przykład",
        p: [
          "Płatność w całości z góry zwalnia wykonawcę z presji, płatność w całości po odbiorze zwalnia Ciebie z kosztów, ale większość wykonawców jej nie przyjmie. Typowy kompromis to trzy transze powiązane z faktami, nie z datami. Przykład dla strony za 6 000 zł netto:",
        ],
        tabela: {
          naglowki: ["Etap", "Udział", "Kwota netto", "Warunek wypłaty"],
          wiersze: [
            ["Zaliczka", "30%", "1 800 zł", "podpisanie umowy i specyfikacji"],
            [
              "Po projekcie",
              "40%",
              "2 400 zł",
              "akceptacja makiet i działającej wersji testowej",
            ],
            [
              "Po odbiorze",
              "30%",
              "1 800 zł",
              "podpisany protokół odbioru i przekazane dostępy",
            ],
          ],
          podpis:
            "Założenia: cena 6 000 zł netto, trzy transze; podział jest przykładem, nie normą rynkową.",
        },
        kroki: [
          "Wykonawca zgłasza gotowość do odbioru na piśmie lub mailem.",
          "Masz ustalony czas (np. 7 dni roboczych) na testy i zgłoszenie uwag w jednym zestawieniu.",
          "Wykonawca usuwa wady w ustalonym terminie, bez dodatkowej opłaty.",
          "Podpisujecie protokół odbioru, od którego liczy się okres wsparcia i przejście praw.",
        ],
      },
      {
        h: "Poprawki, zmiany zakresu i wsparcie po wdrożeniu",
        p: [
          "Rozróżnij dwie rzeczy. Poprawka to naprawa czegoś, co nie działa zgodnie ze specyfikacją, i należy się bez dopłaty. Zmiana to coś nowego lub inaczej niż w specyfikacji, i podlega wycenie. Umowa powinna mówić, ile rund uwag do projektu graficznego jest w cenie (zwykle dwie lub trzy) oraz jak wycenia się kolejne, np. godzinowo, z zatwierdzeniem kosztu przed pracą.",
          "Okres wsparcia po odbiorze, w którym wykonawca usuwa błędy za darmo, bywa nazywany gwarancją. Dla prostej strony 30 do 90 dni to częsty zakres, ale liczy się to, co zapisano: od kiedy, jakie błędy i w jakim czasie reakcji. Pamiętaj, że odpowiedzialność za wady dzieła wynika też z przepisów Kodeksu cywilnego i nie znika, gdy umowa o niej milczy, choć może ją doprecyzować.",
        ],
      },
      {
        h: "Dane osobowe, kary i wyjście z umowy",
        p: [
          "Jeśli wykonawca ma dostęp do panelu z danymi klientów (formularze, newsletter, sklep), działa w imieniu Twojej firmy jako podmiot przetwarzający i wtedy potrzebna jest umowa powierzenia przetwarzania danych (art. 28 RODO). Zwykle jest to krótki aneks do umowy głównej.",
          "Kary umowne za opóźnienie ustalaj symetrycznie i proporcjonalnie: np. 0,5% wartości za każdy dzień zwłoki z limitem 10% to częsta konstrukcja. Zapis o wypowiedzeniu powinien mówić, co dzieje się z wykonanym zakresem: płacisz za zrealizowane etapy i dostajesz to, co powstało, wraz z dostępami.",
        ],
        uwaga:
          "To materiał informacyjny, nie porada prawna. Umowę o wartości kilkunastu tysięcy złotych lub większej warto przejrzeć z prawnikiem, zwłaszcza w części o prawach autorskich.",
      },
    ],
    faq: [
      {
        q: "Czy do strony potrzebna jest umowa pisemna?",
        a: "Przeniesienie autorskich praw majątkowych wymaga formy pisemnej, więc bez umowy trudno wykazać, że strona jest Twoja. Sama oferta zaakceptowana mailem rozstrzyga niewiele. Przy prostej stronie wystarczy krótka umowa z załącznikiem ze specyfikacją.",
      },
      {
        q: "Kto powinien być właścicielem domeny?",
        a: "Zamawiający, czyli Twoja firma, jako abonent w rejestrze. Wykonawca może ją obsługiwać, ale dane abonenta powinny być Twoje, bo od tego zależy możliwość przeniesienia strony.",
      },
      {
        q: "Ile rund poprawek powinno być w cenie?",
        a: "Zwykle dwie lub trzy rundy uwag do projektu graficznego i jedna runda po testach. Ważniejsze od liczby jest to, żeby umowa mówiła wprost, co jest poprawką, a co zmianą zakresu.",
      },
      {
        q: "Co jeśli wykonawca zniknie przed odbiorem?",
        a: "Pomaga płatność w transzach powiązanych z etapami i zapis o przekazaniu dostępów oraz kodu po zapłacie za wykonany etap. Bez nich zostajesz z niedokończonym projektem i bez dostępu do niego.",
      },
    ],
    powiazane: [
      { href: "/opieka-nad-strona", tytul: "Opieka nad stroną internetową, od 300 zł/mies." },
      {
        href: "/strefa-wiedzy/jak-zamowic-strone-brief",
        tytul: "Jak zamówić stronę i napisać brief",
      },
      {
        href: "/strefa-wiedzy/strona-ktora-sprzedaje",
        tytul: "Strona, która sprzedaje",
      },
      { href: "/wlasnosc-domeny", tytul: "Sprawdzenie własności domeny" },
    ],
    cta: {
      tytul: "Policz, ile powinna kosztować Twoja strona",
      opis: "Kalkulator pokaże cenę dla Twojego zakresu, zanim porównasz oferty i umowy.",
      href: "/ile-kosztuje-strona-internetowa",
      przycisk: "Policz cenę strony",
    },
  },
  {
    slug: "rodo-na-stronie-firmowej",
    tytul: "RODO na stronie firmowej: co trzeba mieć w polityce prywatności",
    akcent: "RODO na stronie",
    opis: "RODO na stronie firmowej: polityka prywatności, klauzula przy formularzu, cookies i umowy z dostawcami. Lista kontrolna i przykład z formularzem kontaktowym.",
    lead: "Strona firmowa przetwarza dane osobowe w co najmniej trzech miejscach: w formularzu, w statystykach i w wtyczkach zewnętrznych. Dla każdego z nich potrzebujesz podstawy prawnej, informacji dla użytkownika i w części przypadków zgody.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Gdzie strona firmowa zbiera dane osobowe",
        p: [
          "Dane osobowe to każda informacja pozwalająca zidentyfikować osobę: imię, e-mail, numer telefonu, ale także identyfikator w ciasteczku czy adres IP w połączeniu z innymi danymi. Strona, która nie ma ani sklepu, ani logowania, i tak ich zwykle używa.",
        ],
        tabela: {
          naglowki: [
            "Miejsce",
            "Jakie dane",
            "Typowa podstawa prawna",
            "Co trzeba zrobić",
          ],
          wiersze: [
            [
              "Formularz kontaktowy",
              "imię, e-mail, treść wiadomości",
              "odpowiedź na zapytanie (art. 6 ust. 1 lit. b lub f RODO)",
              "klauzula informacyjna przy formularzu",
            ],
            [
              "Newsletter",
              "e-mail, imię",
              "zgoda (lit. a)",
              "osobny, niezaznaczony checkbox",
            ],
            [
              "Analityka i piksele reklamowe",
              "identyfikatory, dane o zachowaniu",
              "zgoda na cookies",
              "baner z możliwością odmowy",
            ],
            [
              "Mapa, wideo, czat",
              "adres IP, identyfikatory dostawcy",
              "zależnie od narzędzia, często zgoda",
              "wczytanie po zgodzie lub informacja",
            ],
            [
              "Logi serwera",
              "adres IP, przeglądarka",
              "uzasadniony interes (lit. f)",
              "wzmianka w polityce",
            ],
          ],
        },
      },
      {
        h: "Co powinna zawierać polityka prywatności",
        p: [
          "Polityka prywatności to dokument informacyjny, który realizuje obowiązek z art. 13 RODO: powiedzieć użytkownikowi, kto i po co przetwarza jego dane. Ma być napisana zrozumiałym językiem i dostępna z każdej podstrony, zwykle z stopki.",
        ],
        lista: [
          "tożsamość i dane kontaktowe administratora (Twojej firmy)",
          "cele przetwarzania i podstawa prawna dla każdego celu osobno",
          "odbiorcy danych: hosting, narzędzia analityczne, system mailingowy, biuro rachunkowe",
          "okres przechowywania lub kryteria jego ustalenia",
          "prawa użytkownika: dostęp, sprostowanie, usunięcie, ograniczenie, sprzeciw, przenoszenie, cofnięcie zgody",
          "prawo skargi do Prezesa UODO",
          "informacja o przekazywaniu danych poza Europejski Obszar Gospodarczy, jeśli ma miejsce",
          "informacja o profilowaniu lub zautomatyzowanych decyzjach, jeśli występują",
        ],
        uwaga:
          "Kopiowanie polityki z cudzej strony jest ryzykowne: opisuje cudze narzędzia i cele. Spis własnych narzędzi musi być prawdziwy.",
      },
      {
        h: "Klauzula przy formularzu: przykład",
        p: [
          "Pod formularzem kontaktowym wystarczy krótka klauzula z odnośnikiem do pełnej polityki. Nie wymaga zaznaczania zgody, jeśli dane służą tylko do odpowiedzi na zapytanie, ale musi być widoczna przed wysłaniem. Przykład treści:",
          "„Administratorem danych jest [nazwa firmy], [adres]. Dane z formularza przetwarzamy w celu odpowiedzi na wiadomość, na podstawie naszego uzasadnionego interesu lub w celu podjęcia działań na Twoje żądanie przed zawarciem umowy. Szczegóły i prawa: polityka prywatności.”",
          "Zgoda marketingowa jest osobną sprawą. Jeśli chcesz wysyłać newsletter lub oferty, potrzebujesz oddzielnego, niezaznaczonego domyślnie pola wyboru i zapisu, kiedy i na jaki tekst zgoda została udzielona.",
        ],
      },
      {
        h: "Cookies i narzędzia zewnętrzne",
        p: [
          "Zgodnie z przepisami o komunikacji elektronicznej (w Polsce Prawo komunikacji elektronicznej) zapisywanie informacji na urządzeniu użytkownika wymaga jego zgody, z wyjątkiem plików niezbędnych do działania usługi. Cookies analityczne i reklamowe wymagają zgody, a baner powinien pozwalać równie łatwo odmówić, jak zaakceptować.",
          "Technicznie oznacza to, że skrypty Google Analytics, Meta Pixel czy podobne nie powinny się uruchamiać przed zgodą. W praktyce wdraża się to przez menedżer tagów i tryb zgody (Consent Mode), który przekazuje do narzędzia informację o decyzji użytkownika.",
        ],
        kroki: [
          "Zrób spis wszystkich skryptów na stronie (narzędzia deweloperskie przeglądarki, zakładka Sieć).",
          "Przypisz każdemu kategorię: niezbędny, analityczny, reklamowy, funkcjonalny.",
          "Zablokuj do czasu zgody wszystko poza niezbędnymi.",
          "Opisz każdy w polityce lub w ustawieniach banera.",
          "Przetestuj: odmów zgody i sprawdź, czy ciasteczka analityczne się nie zapisały.",
        ],
      },
      {
        h: "Umowy z dostawcami i rejestr",
        p: [
          "Gdy dostawca przetwarza dane w Twoim imieniu (hosting, system mailingowy, CRM, agencja prowadząca stronę), potrzebna jest umowa powierzenia przetwarzania danych (art. 28 RODO). Duże usługi mają ją w regulaminie lub w panelu do zaakceptowania, mniejsi dostawcy wymagają osobnego dokumentu. Brak takiej umowy to częsty, łatwy do wykrycia błąd.",
          "Małe firmy zwykle prowadzą też rejestr czynności przetwarzania (art. 30 RODO), choć dla firm poniżej 250 osób przepis przewiduje wyjątki; w praktyce przy regularnym przetwarzaniu danych klientów i tak warto go mieć. Rejestr to tabela: cel, kategorie danych, odbiorcy, okres, zabezpieczenia.",
        ],
      },
      {
        h: "Przykład: strona usługowa z formularzem i analityką",
        p: [
          "Firma sprzątająca ma stronę wizytówkę z formularzem, Google Analytics i mapą. Rachunek obowiązków przy założeniach: bez sklepu, bez newslettera, hosting i analityka zewnętrzne.",
        ],
        tabela: {
          naglowki: [
            "Element",
            "Dokument lub działanie",
            "Czas przygotowania (szacunek)",
          ],
          wiersze: [
            [
              "Polityka prywatności z cookies",
              "jeden dokument, 5 do 6 sekcji",
              "1 do 2 godzin",
            ],
            ["Klauzula pod formularzem", "2 zdania i link", "15 minut"],
            [
              "Baner cookies z blokadą skryptów",
              "wdrożenie przez menedżer tagów",
              "1 do 3 godzin",
            ],
            [
              "Umowy powierzenia",
              "hosting i dostawca poczty",
              "po 15 minut, najczęściej w panelu",
            ],
            ["Rejestr czynności", "tabela z 4 do 6 wierszami", "1 godzina"],
          ],
          podpis:
            "Czasy to orientacyjny szacunek dla prostej strony, zależą od liczby narzędzi.",
        },
      },
    ],
    faq: [
      {
        q: "Czy firma bez sklepu musi mieć politykę prywatności?",
        a: "Jeśli strona zbiera jakiekolwiek dane (formularz, analityka, mapa), obowiązek informacyjny z RODO dotyczy także Ciebie. Polityka prywatności jest zwykłym sposobem jego spełnienia.",
      },
      {
        q: "Czy pod formularzem kontaktowym musi być checkbox zgody?",
        a: "Nie, jeśli dane służą tylko do odpowiedzi na zapytanie. Wystarczy widoczna klauzula informacyjna. Checkbox jest potrzebny dla zgody marketingowej, newslettera lub zapisu na ofertę.",
      },
      {
        q: "Czy Google Analytics wymaga zgody?",
        a: "Zapisuje cookies analityczne, więc co do zasady tak. Skrypt nie powinien się uruchamiać przed zgodą, a użytkownik powinien móc ją odmówić równie łatwo, jak wyrazić.",
      },
      {
        q: "Kiedy zgłosić się do prawnika lub inspektora ochrony danych?",
        a: "Gdy przetwarzasz dane wrażliwe (zdrowie), dane dzieci, prowadzisz monitoring lub masz rozbudowany sklep z profilowaniem. Dla prostej strony wizytówki zwykle wystarcza dobrze przygotowany standardowy zestaw dokumentów.",
      },
    ],
    powiazane: [
      { href: "/baner-cookies", tytul: "Baner cookies i generator polityki" },
      { href: "/polityka-prywatnosci", tytul: "Polityka prywatności" },
      {
        href: "/strefa-wiedzy/umowa-na-strone-internetowa",
        tytul: "Umowa na stronę internetową",
      },
    ],
    cta: {
      tytul: "Baner cookies zgodny z Consent Mode v2",
      opis: "Generator polityki, blokada skryptów do czasu zgody i archiwum zgód w jednym narzędziu.",
      href: "/baner-cookies",
      przycisk: "Zobacz baner cookies",
    },
  },
  {
    slug: "jak-zrobic-landing-page",
    tytul: "Landing page: co to jest i jak go zrobić krok po kroku",
    akcent: "Landing page",
    opis: "Landing page to jedna strona z jednym celem. Kiedy go potrzebujesz, z czego się składa i ile zapytań da przy 2% i 5% konwersji: rachunek na budżecie 3000 zł.",
    lead: "Landing page to osobna strona stworzona pod jedną akcję: zapytanie, rejestrację lub zakup. Różni się od strony głównej tym, że nie ma menu prowadzącego gdzie indziej. Potrzebujesz go wtedy, gdy kierujesz na niego płatny lub celowany ruch.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Czym landing page różni się od strony firmowej",
        p: [
          "Strona firmowa ma kilka zadań naraz: przedstawić firmę, pokazać ofertę, dać kontakt, zbudować zaufanie. Landing page ma jedno: doprowadzić odwiedzającego do jednej, z góry określonej akcji. Dlatego zwykle nie ma głównego menu, a każdy element (nagłówek, obrazek, opinia, przycisk) pracuje na tę akcję.",
          "Przekłada się to na wynik. Osoba, która kliknęła reklamę „czyszczenie dachów dla firm”, nie szuka historii firmy ani bloga. Chce zobaczyć, czy rozwiązujesz jej problem, ile to kosztuje (lub jak to sprawdzić) i jak się zgłosić. Jeśli trafi na stronę główną z dziesięcioma ścieżkami, część z nich wybierze inną niż zgłoszenie.",
        ],
        tabela: {
          naglowki: ["", "Strona firmowa", "Landing page"],
          wiersze: [
            ["Cel", "informacja i zaufanie, wiele celów", "jedna akcja"],
            ["Nawigacja", "menu i stopka", "brak lub minimalna"],
            [
              "Źródło ruchu",
              "Google, polecenia, bezpośrednie",
              "reklama, mailing, kampania",
            ],
            ["Treść", "pełna oferta", "jedna oferta, jeden problem"],
            [
              "Pomiar",
              "ogólny ruch",
              "konwersja, czyli odsetek, który wykonał akcję",
            ],
          ],
        },
      },
      {
        h: "Kiedy mała firma naprawdę go potrzebuje",
        p: [
          "Landing page ma sens, gdy masz do niego ruch, który możesz zmierzyć i skierować: płatną reklamę, mailing, kod QR na ulotce, kampanię sezonową. Bez ruchu to strona, której nikt nie zobaczy, a pozycjonowanie jednej strony pod wiele zapytań jest trudne.",
          "Nie potrzebujesz go, jeśli oferta jest jedna i prosta, a cała firma to jedna usługa: wtedy dobra strona główna sama jest landing page. Potrzebujesz kilku, gdy sprzedajesz kilka różnych usług różnym grupom, bo wtedy każda reklama powinna prowadzić do strony mówiącej językiem konkretnej grupy.",
        ],
      },
      {
        h: "Z czego składa się skuteczny landing page",
        p: [
          "Kolejność ma znaczenie, bo odwiedzający czyta od góry i wychodzi, gdy nie znajdzie odpowiedzi. Sprawdzony układ ma sześć bloków.",
        ],
        kroki: [
          "Nagłówek mówiący, co dostaje klient i dla kogo, zgodny z treścią reklamy, z której przyszedł.",
          "Jedno zdanie lub trzy punkty rozwijające obietnicę, z konkretem (czas, zakres, wynik).",
          "Dowód: realizacje, liczba wykonanych projektów (tylko prawdziwa), logotypy klientów za ich zgodą, zdjęcia z pracy.",
          "Jak to działa: 3 do 4 kroków od zgłoszenia do efektu, żeby zdjąć obawę przed nieznanym.",
          "Cena lub sposób jej ustalenia: widełki, przykład, jasna zasada wyceny.",
          "Formularz lub przycisk: krótki, z jednym polem więcej niż konieczne i z numerem telefonu obok.",
        ],
        uwaga:
          "Każde dodatkowe pole formularza zmniejsza odsetek wysłanych zgłoszeń. Pytaj tylko o to, bez czego nie możesz odpowiedzieć.",
      },
      {
        h: "Rachunek: ile zapytań daje landing page",
        p: [
          "Przykład dla firmy usługowej, która kupuje ruch z reklamy w wyszukiwarce. Założenia: budżet reklamowy 3 000 zł miesięcznie, średni koszt kliknięcia 2,50 zł. Przy tych założeniach strona dostaje 1 200 wejść. Różnica jest w konwersji, czyli w odsetku wejść kończących się zapytaniem.",
        ],
        tabela: {
          naglowki: [
            "Konwersja",
            "Zapytania",
            "Koszt zapytania",
            "Przy 20% zamkniętych ofert: klienci",
          ],
          wiersze: [
            ["1%", "12", "250 zł", "2,4"],
            ["2%", "24", "125 zł", "4,8"],
            ["5%", "60", "50 zł", "12"],
          ],
          podpis:
            "1 200 wejść = 3 000 zł / 2,50 zł. Wartości konwersji są hipotetyczne, nie zapowiedzią wyniku. Liczy się mnożnik: dwukrotnie wyższa konwersja to dwukrotnie mniejszy koszt zapytania przy tym samym budżecie.",
        },
        lista: [
          "Przy tym samym wydatku zmiana konwersji z 2% na 5% daje 36 dodatkowych zapytań miesięcznie.",
          "Stąd bierze się sens pracy nad treścią i formularzem: reklama jest kosztem stałym, konwersja jest tym, na co masz wpływ.",
        ],
      },
      {
        h: "Jak go zrobić: kroki od celu do pierwszych zapytań",
        p: [
          "Dobry proces trwa od kilku dni do dwóch tygodni dla jednej strony, jeśli treści są gotowe wcześniej. Najdłużej trwa zwykle czekanie na materiały, nie programowanie.",
        ],
        kroki: [
          "Określ jeden cel i jedną liczbę: np. „20 zapytań miesięcznie z reklamy”.",
          "Określ jedną grupę odbiorców i jej główny problem, najlepiej na podstawie realnych pytań z rozmów z klientami.",
          "Napisz treść przed projektem graficznym: nagłówek, 3 punkty, dowody, kroki, cena, formularz.",
          "Przygotuj stronę w prostej technologii (statyczna strona ładuje się szybciej, a szybkość wpływa na konwersję i koszt reklamy).",
          "Zainstaluj pomiar: zdarzenie wysłania formularza i kliknięcia w numer telefonu.",
          "Uruchom ruch i po 100 do 200 wejściach zmień jedną rzecz (np. nagłówek) i porównaj.",
        ],
      },
      {
        h: "Błędy, które obniżają konwersję",
        p: [
          "Najczęstszy błąd to niezgodność reklamy i strony: reklama obiecuje jedno, nagłówek mówi o czymś ogólnym. Drugi to zbyt wiele celów: jednocześnie przycisk zapisu, telefon, link do bloga i zakładka cennika. Trzeci to wolna strona na telefonie, bo większość ruchu z reklamy przychodzi z urządzeń mobilnych. Czwarty to brak pomiaru, przez który nie wiesz, co poprawiać.",
        ],
        uwaga:
          "Zanim zainwestujesz w kolejny landing page, sprawdź na telefonie, czy formularz da się wypełnić jedną ręką w czasie krótszym niż minuta.",
      },
    ],
    faq: [
      {
        q: "Ile kosztuje landing page?",
        a: "U nas landing page na zamówienie kosztuje od 490 zł netto: jedna podstrona, formularz podpięty do CRM i hosting w cenie, gotowe w 2 dni. Strona firmowa do 5 podstron to 1 050 zł netto.",
      },
      {
        q: "Czy landing page pomoże w pozycjonowaniu?",
        a: "Rzadko jest tworzony pod pozycjonowanie, bo skupia się na jednej akcji i ma mało treści. Może się pozycjonować na wąską frazę lokalną, ale głównie służy do obsługi płatnego i celowanego ruchu.",
      },
      {
        q: "Czy landing page może być częścią istniejącej strony?",
        a: "Tak. Często jest to podstrona bez menu głównego pod własnym adresem. Ważne, żeby nie prowadziła w tysiąc miejsc i żeby mierzyć jej konwersję osobno.",
      },
      {
        q: "Po jakim czasie ocenić landing page?",
        a: "Po kilkuset wejściach. Przy 1 200 wejściach miesięcznie warto porównywać wersje co dwa tygodnie, zmieniając jedną rzecz naraz, żeby wiedzieć, co zadziałało.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/strona-ktora-sprzedaje",
        tytul: "Strona, która sprzedaje",
      },
      {
        href: "/strefa-wiedzy/szybkosc-strony-dla-malej-firmy",
        tytul: "Szybkość strony małej firmy",
      },
      { href: "/audyt-strony", tytul: "Audyt strony" },
    ],
    cta: {
      tytul: "Zrobimy Twój landing page od 490 zł netto",
      opis: "Jedna podstrona pod jedną akcję, formularz podpięty do CRM, hosting w cenie wdrożenia. Dokładną cenę znasz przed startem.",
      href: "/landing-page-na-zamowienie",
      przycisk: "Zamów landing page",
    },
    oferta: {
      tytul: "Projektowanie landing page od 490 zł netto",
      tekst: "Jedna podstrona pod jedną akcję, formularz podpięty do CRM, hosting w cenie. Dokładną cenę znasz przed startem.",
      href: "/landing-page-na-zamowienie",
      przycisk: "Landing page na zamówienie",
    },
  },
  {
    slug: "domena-i-hosting-dla-firmy",
    tytul: "Domena i hosting dla firmy: jak wybrać i czego pilnować",
    akcent: "Domena i hosting",
    opis: "Domena i hosting dla firmy: na kogo rejestrować, jak wybrać rodzaj hostingu, co z pocztą i certyfikatem SSL. Tabela porównawcza i lista kontrolna przed zakupem.",
    lead: "Domena to adres, hosting to miejsce, w którym leży strona. Dwie najważniejsze zasady: domena ma być zarejestrowana na Twoją firmę, a hosting dobierasz do rodzaju strony, nie do reklamy w ofercie.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Domena: jak wybrać i gdzie zarejestrować",
        p: [
          "Domena to unikalny adres strony, np. firma.pl. Rejestrujesz ją u rejestratora (podmiotu pośredniczącego w rejestrze) na okres od roku, z możliwością odnawiania. Dla polskich firm podstawowa jest końcówka .pl, którą prowadzi NASK, obok niej używa się .com.pl i .eu. Koszt rejestracji zależy od rejestratora i promocji; orientacyjnie to kilkadziesiąt złotych rocznie, a odnowienie bywa droższe niż pierwszy rok, więc sprawdź cenę przedłużenia.",
          "Dobra nazwa jest krótka, łatwa do przeliterowania przez telefon i bez myślników. Jeśli to możliwe, wybierz nazwę firmy lub nazwę usługi z miastem tylko wtedy, gdy rzeczywiście działasz lokalnie. Zarezerwuj też najbardziej oczywiste błędne pisownie, jeśli nazwa jest łatwa do pomylenia, i przekieruj je na główną.",
        ],
        lista: [
          "abonentem domeny jest Twoja firma, z Twoim adresem e-mail kontaktowym",
          "włączone automatyczne odnawianie i przypomnienia na adres, który czytasz",
          "włączona blokada transferu, aby nikt nie przeniósł domeny bez Twojej zgody",
          "dostęp do panelu rejestratora zapisany w menedżerze haseł, a nie u jednej osoby",
        ],
        uwaga:
          "Najczęstsza przyczyna wyłączenia strony to nie awaria, tylko wygasła domena, bo przypomnienia szły na nieaktualny adres.",
      },
      {
        h: "Rodzaje hostingu i dla kogo się nadają",
        p: [
          "Hosting to usługa udostępniająca miejsce i moc obliczeniową dla Twojej strony. Rodzaje różnią się izolacją zasobów, możliwością konfiguracji i koniecznością obsługi technicznej.",
        ],
        tabela: {
          naglowki: ["Rodzaj", "Dla kogo", "Zalety", "Ograniczenia"],
          wiersze: [
            [
              "Hosting współdzielony",
              "prosta strona, WordPress, mały ruch",
              "niska cena, panel gotowy",
              "wspólne zasoby, wolniejszy przy większym ruchu",
            ],
            [
              "VPS",
              "sklep, aplikacje, więcej kontroli",
              "własne zasoby, dowolne oprogramowanie",
              "wymaga administrowania i aktualizacji",
            ],
            [
              "Hosting dla stron statycznych (CDN)",
              "strona wizytówka, landing page, blog",
              "szybkość, bezpieczeństwo, często bezpłatny plan",
              "dynamiczne funkcje wymagają osobnych usług",
            ],
            [
              "Hosting zarządzany (WordPress, sklep)",
              "firmy bez administratora",
              "kopie, aktualizacje, wsparcie",
              "wyższa cena miesięczna",
            ],
          ],
          podpis:
            "Wybór zależy od rodzaju strony. Ceny zmieniają się często i różnią się między dostawcami, dlatego ich tu nie podajemy.",
        },
      },
      {
        h: "Poczta firmowa i rekordy DNS",
        p: [
          "Adres e-mail w domenie firmy (kontakt@firma.pl) buduje zaufanie. Pocztę możesz prowadzić na tym samym hostingu, ale lepiej oddzielić ją od strony: awaria jednej nie wyłącza drugiej, a dostawcy poczty (Google Workspace, Microsoft 365 i inni) zapewniają lepszą dostarczalność.",
          "Za powiązanie domeny ze stroną i pocztą odpowiadają rekordy DNS: A lub CNAME kierują na serwer strony, MX wskazują serwer poczty, a TXT przechowują SPF, DKIM i DMARC, czyli zabezpieczenia potwierdzające, że maile wysyłasz Ty. Bez nich wiadomości z formularza i faktury często lądują w spamie.",
        ],
      },
      {
        h: "Certyfikat SSL i bezpieczeństwo",
        p: [
          "Certyfikat SSL (TLS) szyfruje połączenie i powoduje, że w pasku adresu jest https. Dla większości firm jest bezpłatny (np. od Let's Encrypt) i powinien być w cenie hostingu, z automatycznym odnawianiem. Strona bez https jest oznaczana w przeglądarce jako niezabezpieczona, a formularze na niej nie powinny działać.",
          "Dodatkowo sprawdź: kopie zapasowe (jak często, gdzie, jak długo, czy możesz je odtworzyć), aktualizacje oprogramowania, uwierzytelnianie dwuskładnikowe na koncie hostingu i ochronę przed atakami typu brute force na panel logowania.",
        ],
        kroki: [
          "Zapytaj dostawcę, jak często robi kopię i czy możesz ją pobrać.",
          "Odtwórz stronę z kopii na środowisku testowym przynajmniej raz.",
          "Włącz 2FA na koncie rejestratora i hostingu.",
          "Ustaw alert o wygasaniu domeny i certyfikatu 30 dni wcześniej.",
        ],
      },
      {
        h: "Rachunek: koszt roczny wizytówki a małego sklepu",
        p: [
          "Poniższa tabela pokazuje strukturę kosztów, nie ceny rynkowe. Wartości w nawiasach są założeniami do podstawienia ofertą wybranego dostawcy.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Strona wizytówka", "Mały sklep"],
          wiersze: [
            ["Domena", "1 rejestracja rocznie", "1 do 2 rejestracji"],
            [
              "Hosting",
              "plan dla stron statycznych lub współdzielony",
              "VPS lub hosting zarządzany",
            ],
            [
              "Certyfikat SSL",
              "w cenie lub bezpłatny",
              "w cenie lub bezpłatny",
            ],
            ["Poczta", "1 do 3 skrzynek", "3 do 10 skrzynek"],
            [
              "Kopie zapasowe",
              "w cenie lub proste",
              "codzienne, z testem odtwarzania",
            ],
            ["Opieka techniczna", "doraźna", "miesięczna, z aktualizacjami"],
          ],
          podpis:
            "Podstaw ceny z ofert dostawców i dodaj odnowienie domeny w drugim roku, które bywa wyższe.",
        },
      },
      {
        h: "Lista kontrolna przed zakupem",
        p: [
          "Zanim zapłacisz za domenę i hosting, przejdź krótką listę. Każdy punkt to realny problem, który firmy zgłaszają po roku współpracy.",
        ],
        lista: [
          "czy dane abonenta domeny są Twoje, a nie wykonawcy",
          "czy cena odnowienia jest jawna i podobna do ceny pierwszego roku",
          "czy hosting pozwala przenieść stronę (eksport plików i bazy)",
          "czy kopie są poza serwerem strony",
          "gdzie leżą dane (kraj, europejski obszar gospodarczy), co ma znaczenie przy RODO",
          "kto reaguje na awarię i w jakim czasie",
        ],
      },
    ],
    faq: [
      {
        q: "Czy domenę może kupić wykonawca strony?",
        a: "Może ją opłacać, ale abonentem powinna być Twoja firma. Przy zmianie wykonawcy lub sporze to rozstrzyga, czy możesz przenieść domenę bez jego zgody.",
      },
      {
        q: "Czy potrzebuję osobnego hostingu, jeśli mam stronę statyczną?",
        a: "Tak, ale jest to prostsza usługa: pliki strony leżą na serwerach dostawcy hostingu statycznego, często z bezpłatnym planem dla małych stron. Nie potrzebujesz bazy danych ani panelu administracyjnego.",
      },
      {
        q: "Gdzie trzymać pocztę firmową?",
        a: "Najlepiej u wyspecjalizowanego dostawcy poczty, oddzielnie od hostingu strony. Dzięki temu awaria strony nie wyłącza maili, a wiadomości rzadziej trafiają do spamu.",
      },
      {
        q: "Jak sprawdzić, kto jest abonentem mojej domeny?",
        a: "Zapytaj rejestratora lub zaloguj się do panelu. Dla domen .pl dane abonenta są w rejestrze, choć część jest ukryta w publicznym wyszukiwaniu. Jeśli nie masz dostępu do panelu, to sygnał do uporządkowania.",
      },
    ],
    powiazane: [
      { href: "/opieka-nad-strona", tytul: "Opieka nad stroną internetową, od 300 zł/mies." },
      { href: "/wlasnosc-domeny", tytul: "Sprawdzenie własności domeny" },
      { href: "/spf-dkim-dmarc", tytul: "SPF, DKIM i DMARC" },
      {
        href: "/strefa-wiedzy/umowa-na-strone-internetowa",
        tytul: "Umowa na stronę internetową",
      },
    ],
    cta: {
      tytul: "Sprawdź swoją domenę i pocztę",
      opis: "Zobacz, na kogo jest domena, czy poczta ma SPF, DKIM i DMARC oraz czy strona działa po https.",
      href: "/wlasnosc-domeny",
      przycisk: "Sprawdź domenę",
    },
  },
  {
    slug: "szybkosc-strony-dla-malej-firmy",
    tytul: "Szybkość strony internetowej: co przyspiesza stronę małej firmy",
    akcent: "Szybkość strony",
    opis: "Szybkość strony małej firmy: LCP do 2,5 s, INP do 200 ms, CLS do 0,1. Obrazy, czcionki, skrypty i hosting z rachunkiem: 15 MB zdjęć zamiast 0,9 MB.",
    lead: "Największy zysk szybkości daje zwykle zmniejszenie zdjęć i usunięcie zbędnych skryptów, nie zmiana hostingu. Mierzysz to trzema wskaźnikami Google: LCP, INP i CLS.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co mierzyć: trzy wskaźniki, które mają znaczenie",
        p: [
          "Google ocenia doświadczenie użytkownika za pomocą Core Web Vitals, czyli trzech wskaźników mierzonych na prawdziwych urządzeniach. Ich progi „dobrego wyniku” są jawne i stabilne od kilku lat.",
        ],
        tabela: {
          naglowki: [
            "Wskaźnik",
            "Co mierzy",
            "Próg dobrego wyniku",
            "Typowa przyczyna złego",
          ],
          wiersze: [
            [
              "LCP",
              "kiedy pojawia się największy element (zwykle zdjęcie lub nagłówek)",
              "do 2,5 s",
              "ciężkie zdjęcie u góry strony, wolny serwer",
            ],
            [
              "INP",
              "jak szybko strona reaguje na kliknięcie",
              "do 200 ms",
              "dużo skryptów, ciężkie wtyczki",
            ],
            [
              "CLS",
              "czy elementy przeskakują podczas ładowania",
              "do 0,1",
              "obrazy bez zadeklarowanych wymiarów, banery dosuwane z opóźnieniem",
            ],
          ],
        },
        uwaga:
          "Mierz na telefonie i na łączu mobilnym. Wynik z mocnego komputera na światłowodzie daje fałszywe poczucie spokoju.",
      },
      {
        h: "Obrazy: największy i najtańszy zysk",
        p: [
          "Zdjęcia to zwykle 70% do 90% wagi strony. Typowy błąd to wgranie zdjęć prosto z aparatu lub z banku zdjęć w pełnej rozdzielczości, po czym pokazanie ich w szerokości 600 pikseli.",
          "Rachunek dla strony z sześcioma zdjęciami. Założenia: zdjęcie z telefonu 2,5 MB, po konwersji do formatu WebP i zmniejszeniu do rzeczywistej szerokości wyświetlania około 150 KB, łącze mobilne 10 Mb/s.",
        ],
        tabela: {
          naglowki: [
            "Wariant",
            "Waga zdjęć",
            "Czas pobrania zdjęć przy 10 Mb/s",
          ],
          wiersze: [
            ["Oryginały", "6 x 2,5 MB = 15 MB", "około 12 s"],
            ["WebP, właściwy rozmiar", "6 x 150 KB = 0,9 MB", "około 0,7 s"],
          ],
          podpis:
            "15 MB = 120 Mb, podzielone przez 10 Mb/s daje 12 s. 0,9 MB = 7,2 Mb, czyli 0,72 s. Pomijamy opóźnienia sieci i równoległe pobieranie.",
        },
        lista: [
          "używaj formatów WebP lub AVIF zamiast wielkich JPG",
          "ładuj obrazy poniżej pierwszego ekranu z opóźnieniem (lazy loading), ale nie ten największy u góry",
          "podawaj wymiary obrazów w kodzie, żeby uniknąć przeskakiwania (CLS)",
          "zamiast wideo w tle użyj zdjęcia lub krótkiego, lekkiego klipu",
        ],
      },
      {
        h: "Skrypty, wtyczki i czcionki",
        p: [
          "Każdy zewnętrzny skrypt (czat, pasek cookies, piksel reklamowy, mapa, widget opinii) dodaje pobieranie i wykonywanie kodu. Pojedynczy bywa niegroźny, dziesięć razem potrafi podwoić czas reakcji strony.",
          "Zrób spis: co każdy skrypt robi, czy go naprawdę używasz i czy da się go wczytać dopiero po interakcji użytkownika (np. mapę po kliknięciu „pokaż mapę”). W WordPressie ten sam problem wywołują wtyczki, z których część ładuje swoje pliki na każdej podstronie, nawet gdy ich nie potrzebuje.",
          "Czcionki: ogranicz liczbę rodzin i grubości (zwykle wystarczą dwie), a pliki serwuj ze swojej domeny w nowoczesnym formacie. Wczytywanie z zewnętrznych serwerów dodaje połączenie i problem zgodności z RODO przy przekazywaniu adresu IP dostawcy.",
        ],
        kroki: [
          "Otwórz stronę w narzędziach deweloperskich, zakładka Sieć, i posortuj po wadze.",
          "Zapisz trzy największe pliki i trzy najdłużej ładujące się skrypty.",
          "Usuń lub odłóż to, czego nie potrzebujesz na pierwszym ekranie.",
          "Zmierz ponownie i porównaj.",
        ],
      },
      {
        h: "Hosting, pamięć podręczna i technologia strony",
        p: [
          "Wolny serwer wydłuża czas odpowiedzi, ale rzadziej bywa głównym winowajcą. Jeśli strona waży 15 MB, szybszy serwer jej nie uratuje. Dopiero po poprawie obrazów i skryptów sprawdź czas pierwszego bajtu (TTFB): powyżej 600 ms warto rozważyć hosting z lepszą infrastrukturą lub sieć CDN, która serwuje pliki z serwerów blisko użytkownika.",
          "Strona statyczna, czyli wcześniej wygenerowane pliki bez zapytań do bazy przy każdym wejściu, jest naturalnie szybka. WordPress może być szybki z pamięcią podręczną i dobrze dobranymi wtyczkami, ale wymaga utrzymania. Wybór technologii opisuje osobny tekst o WordPressie, Wixie i Next.js.",
        ],
      },
      {
        h: "Plan poprawy w jeden dzień",
        p: [
          "Dla typowej strony małej firmy kolejność działań według opłacalności wygląda tak:",
        ],
        tabela: {
          naglowki: ["Krok", "Czas", "Spodziewany efekt"],
          wiersze: [
            [
              "Kompresja i zmiana wymiarów zdjęć",
              "1 do 2 godzin",
              "największy spadek wagi i LCP",
            ],
            [
              "Usunięcie nieużywanych skryptów i wtyczek",
              "1 godzina",
              "lepszy INP, mniej zapytań",
            ],
            [
              "Ograniczenie czcionek",
              "30 minut",
              "mniej żądań, mniej przeskoków",
            ],
            [
              "Wymiary obrazów i rezerwa miejsca na banery",
              "1 godzina",
              "CLS poniżej 0,1",
            ],
            ["Pamięć podręczna lub CDN", "1 do 2 godzin", "krótszy TTFB"],
          ],
          podpis:
            "Czasy są szacunkiem dla prostej strony. Skuteczność mierz przed i po tym samym narzędziem.",
        },
      },
    ],
    faq: [
      {
        q: "Czym mierzyć szybkość strony?",
        a: "Narzędzie PageSpeed Insights pokazuje dane z prawdziwych użytkowników (jeśli strona ma wystarczający ruch) i wynik laboratoryjny. Ważniejsze są wskaźniki LCP, INP i CLS niż jedna liczba punktów.",
      },
      {
        q: "Czy szybkość strony wpływa na pozycję w Google?",
        a: "Core Web Vitals są jednym z wielu czynników, a ich wpływ jest zwykle mniejszy niż trafność treści. Szybsza strona poprawia jednak konwersję i obniża odsetek osób, które wychodzą, zanim się załaduje.",
      },
      {
        q: "Czy zmiana hostingu przyspieszy moją stronę?",
        a: "Tylko jeśli problemem jest czas odpowiedzi serwera. Najpierw sprawdź wagę obrazów i liczbę skryptów, bo to zwykle one powodują wolne ładowanie.",
      },
      {
        q: "Jak szybka powinna być strona na telefonie?",
        a: "Główny element powinien być widoczny w ciągu 2,5 sekundy, a strona powinna reagować na dotyk w mniej niż 200 milisekund. To progi uznane przez Google za dobry wynik.",
      },
    ],
    powiazane: [
      { href: "/naprawa-wordpress", tytul: "Naprawa WordPressa, od 150 zł" },
      { href: "/audyt-strony", tytul: "Audyt strony" },
      {
        href: "/szybkosc-strony-co-miesiac",
        tytul: "Pomiar szybkości strony co miesiąc",
      },
      {
        href: "/landing-page-na-zamowienie",
        tytul: "Projektowanie landing page od 490 zł",
      },
      {
        href: "/strefa-wiedzy/strona-dla-malej-firmy-wordpress-wix-czy-nextjs",
        tytul: "WordPress, Wix czy Next.js",
      },
    ],
    cta: {
      tytul: "Zmierz szybkość swojej strony co miesiąc",
      opis: "Regularny pomiar pokaże, czy zmiany pomagają, i ostrzeże, gdy wynik spadnie.",
      href: "/szybkosc-strony-co-miesiac",
      przycisk: "Włącz pomiar",
    },
  },
  {
    slug: "jak-zamowic-strone-brief",
    tytul: "Jak zamówić stronę internetową i napisać brief dla wykonawcy",
    akcent: "napisać brief",
    opis: "Jak zamówić stronę internetową: 7 kroków od celu do odbioru oraz brief na jednej stronie z 10 pytaniami. Dzięki niemu porównasz oferty w tym samym zakresie.",
    lead: "Brief to jedna strona, która opisuje cel strony, odbiorców, zakres i ograniczenia. Dzięki niemu każdy wykonawca wycenia to samo, a Ty porównujesz oferty, a nie wyobrażenia.",
    klaster: "strony",
    ilustracja: "strona",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Po co brief i co się dzieje bez niego",
        p: [
          "Bez briefu wykonawcy zgadują. Jeden wyceni stronę z czterema podstronami, drugi z piętnastoma i blogiem, trzeci doda sklep. Oferty różnią się trzykrotnie, a Ty nie wiesz, czy to kwestia jakości, czy innego zakresu. Brief usuwa tę niewiadomą i skraca rozmowy, bo odpowiedzi na podstawowe pytania są już na papierze.",
          "Dobry brief nie wymaga wiedzy technicznej. Opisujesz biznes i oczekiwany efekt, a technologię i układ proponuje wykonawca. Twoja praca polega na jasnym określeniu, po co ta strona ma istnieć.",
        ],
      },
      {
        h: "Brief na jednej stronie: 10 pytań",
        p: [
          "Odpowiedz na te pytania własnymi słowami, krótko. Brakujące odpowiedzi zaznacz jako „do ustalenia”, a wykonawca zapyta o nie.",
        ],
        kroki: [
          "Jaki jest główny cel strony: zapytania, sprzedaż, informacja, rekrutacja? Wybierz jeden.",
          "Kim są odbiorcy i z czym przychodzą? Opisz dwie typowe osoby i ich pytania.",
          "Co jest ofertą: lista usług lub produktów, które mają być na stronie.",
          "Jakie podstrony i funkcje są potrzebne: formularz, blog, galeria, kalendarz rezerwacji, wersja językowa.",
          "Jakie masz materiały: logo, zdjęcia, teksty, identyfikacja, i kto napisze brakujące.",
          "Jakie strony Ci się podobają i dlaczego, 2 do 3 przykładów z konkretnymi elementami.",
          "Co ma się integrować: CRM, system rezerwacji, płatności, newsletter, analityka.",
          "Kto będzie edytować stronę po wdrożeniu i jak często.",
          "Jaki jest termin i jego powód (np. start kampanii) oraz budżet lub widełki.",
          "Po czym poznasz, że strona działa: np. liczba zapytań miesięcznie.",
        ],
        uwaga:
          "Podanie budżetu nie jest błędem. Wykonawca dopasuje zakres do kwoty, zamiast wyceniać coś, na co Cię nie stać.",
      },
      {
        h: "Siedem kroków od pomysłu do odbioru",
        p: [
          "Cały proces dla małej strony trwa zwykle od trzech do ośmiu tygodni, z czego większość to oczekiwanie na materiały i akceptacje.",
        ],
        tabela: {
          naglowki: ["Krok", "Co robisz", "Co dostajesz"],
          wiersze: [
            [
              "1. Cel i brief",
              "piszesz jedną stronę",
              "dokument do wysłania wykonawcom",
            ],
            [
              "2. Zapytania",
              "wysyłasz brief do 3 wykonawców",
              "3 oferty w tym samym zakresie",
            ],
            [
              "3. Wybór",
              "porównujesz zakres, czas, prawa, koszty roczne",
              "decyzja z uzasadnieniem",
            ],
            [
              "4. Umowa",
              "podpisujesz ze specyfikacją i harmonogramem płatności",
              "jasne zasady",
            ],
            [
              "5. Projekt",
              "oceniasz makiety, zgłaszasz uwagi w jednym zestawieniu",
              "zaakceptowany układ",
            ],
            [
              "6. Treści i wdrożenie",
              "dostarczasz teksty i zdjęcia",
              "działająca wersja testowa",
            ],
            [
              "7. Odbiór",
              "testujesz na telefonie i komputerze, podpisujesz protokół",
              "strona, dostępy i dokumentacja",
            ],
          ],
        },
      },
      {
        h: "Jak porównać oferty: przykład liczbowy",
        p: [
          "Przykład dla trzech ofert na to samo zapytanie o stronę z pięcioma podstronami i formularzem. Zwróć uwagę, że najtańsza oferta nie zawiera rzeczy, które w pozostałych są w cenie.",
        ],
        tabela: {
          naglowki: ["", "Oferta A", "Oferta B", "Oferta C"],
          wiersze: [
            ["Cena netto", "3 500 zł", "5 800 zł", "8 900 zł"],
            ["Projekt graficzny", "szablon", "indywidualny", "indywidualny"],
            [
              "Prawa autorskie",
              "licencja",
              "pełne przeniesienie",
              "pełne przeniesienie",
            ],
            ["Wersja mobilna", "tak", "tak", "tak"],
            ["Hosting w pierwszym roku", "nie", "tak", "tak"],
            ["Szkolenie i dostępy", "nie", "tak", "tak"],
            ["Poprawki po wdrożeniu", "brak", "30 dni", "90 dni"],
            [
              "Dodatkowe koszty w roku",
              "hosting, domena, licencja szablonu",
              "domena",
              "domena, opieka",
            ],
          ],
          podpis:
            "Dane hipotetyczne. Jeśli oferta A wymaga dopłaty 600 zł na hosting i licencję szablonu oraz dodatkowych godzin na poprawki, różnica do B zmniejsza się do około 1 700 zł.",
        },
      },
      {
        h: "Czerwone flagi przy wyborze wykonawcy",
        p: [
          "Kilka sygnałów warto traktować jako powód do dodatkowych pytań: brak pytań o Twój biznes przed wyceną, wycena „na oko” bez zakresu, odmowa wskazania, kto jest właścicielem domeny i kodu, brak własnych realizacji do obejrzenia, żądanie pełnej płatności z góry bez umowy oraz obietnica pozycji w Google, której nikt nie może zagwarantować.",
          "Dobry znak to wykonawca, który kwestionuje elementy briefu (np. zbędną funkcję), pokazuje realizacje z konkretnym efektem i jasno mówi, co kosztuje dodatkowo.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile ofert zebrać?",
        a: "Trzy to rozsądna liczba. Mniej daje słaby punkt odniesienia, więcej wydłuża proces bez wartości dodanej. Wszystkim wysyłasz ten sam brief, żeby oferty były porównywalne.",
      },
      {
        q: "Czy muszę mieć gotowe teksty i zdjęcia?",
        a: "Nie na etapie zapytania, ale wykonawca powinien wiedzieć, kto je przygotuje i do kiedy. Opóźnienie materiałów jest najczęstszą przyczyną przesunięcia terminu.",
      },
      {
        q: "Czy brief zastępuje umowę?",
        a: "Nie. Brief opisuje potrzeby i jest podstawą wyceny. Umowa ze specyfikacją określa zobowiązania obu stron, terminy, płatności i prawa autorskie.",
      },
      {
        q: "Ile czasu zajmuje wykonanie strony?",
        a: "Dla małej strony zwykle od 3 do 8 tygodni, z czego większość to oczekiwanie na materiały i akceptacje. Samo programowanie bywa krótsze. Termin zależy od zakresu i szybkości Twoich odpowiedzi.",
      },
    ],
    powiazane: [
      { href: "/opieka-nad-strona", tytul: "Opieka nad stroną internetową, od 300 zł/mies." },
      {
        href: "/strefa-wiedzy/umowa-na-strone-internetowa",
        tytul: "Umowa na stronę internetową",
      },
      {
        href: "/strefa-wiedzy/strona-dla-malej-firmy-wordpress-wix-czy-nextjs",
        tytul: "WordPress, Wix czy Next.js",
      },
      { href: "/strony-www", tytul: "Strony internetowe" },
      { href: "/ile-kosztuje-strona-internetowa", tytul: "Ile kosztuje strona internetowa" },
    ],
    cta: {
      tytul: "Wyceń swoją stronę na podstawie briefu",
      opis: "Wpisz zakres z briefu do kalkulatora i zobacz cenę, zanim porozmawiasz z wykonawcami.",
      href: "/ile-kosztuje-strona-internetowa",
      przycisk: "Policz cenę strony",
    },
  },
];
