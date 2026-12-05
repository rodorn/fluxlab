import type { Poradnik } from "./typy";

export const poradnikiMvp: Poradnik[] = [
  {
    slug: "czym-jest-mvp",
    tytul: "Czym jest MVP aplikacji i czym nie jest",
    akcent: "MVP",
    opis: "MVP to najmniejsza wersja aplikacji, która sprawdza jedno założenie biznesowe. Definicja, 5 mitów, test minimalności i rachunek: 42 000 zł zamiast 135 000 zł.",
    lead: "MVP (minimum viable product) nie jest tanią wersją całego produktu, tylko narzędziem do nauki: ma odpowiedzieć na jedno pytanie o rynek najmniejszym możliwym kosztem. Jeśli po jego wdrożeniu nie wiesz nic nowego o klientach, to była po prostu mała aplikacja.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Definicja, którą da się zastosować",
        p: [
          "Skrót MVP oznacza „minimum viable product”, czyli minimalny produkt zdatny do użycia. W praktyce słyszy się go w trzech znaczeniach: jako tanią wersję produktu, jako pierwszą wersję do pokazania inwestorom albo jako listę funkcji, które „muszą być na start”. Żadne z nich nie oddaje sedna.",
          "Użyteczna definicja brzmi tak: MVP to najmniejsza rzecz, którą możesz oddać prawdziwym użytkownikom, żeby sprawdzić jedno konkretne założenie, od którego zależy cały biznes. Założenie ma postać hipotezy z liczbą, na przykład „co najmniej 20 z 100 zaproszonych salonów fryzjerskich zapłaci 99 zł miesięcznie za rezerwacje online”.",
        ],
        lista: [
          "Minimum oznacza tyle, ile potrzeba do sprawdzenia hipotezy, a nie tyle, ile da się szybko zbudować.",
          "Viable oznacza, że użytkownik naprawdę przejdzie cały scenariusz i dostanie wartość, a nie obejrzy atrapę.",
          "Product oznacza, że ktoś realnie z tego korzysta: ma konto, wpisuje dane, płaci albo przynajmniej poświęca czas.",
        ],
      },
      {
        h: "Pięć nieporozumień wokół MVP",
        p: [
          "Większość nieudanych MVP nie przegrywa technologią, tylko źle zrozumianym celem. Poniższa tabela zbiera pomyłki, które powtarzają się najczęściej.",
        ],
        tabela: {
          naglowki: ["Nieporozumienie", "Jak jest naprawdę"],
          wiersze: [
            ["MVP to wersja z cięciem jakości", "Jakość podstawowego scenariusza ma być dobra. Tniesz zakres, a nie stabilność tego, co zostaje."],
            ["MVP musi być aplikacją", "Bywa stroną z formularzem i ręczną obsługą zgłoszeń. Liczy się to, czego się uczysz."],
            ["MVP to prototyp do pokazania inwestorowi", "Prototyp odpowiada na pytanie „czy zrozumieją”, MVP na pytanie „czy użyją i zapłacą”."],
            ["MVP robi się raz i jest gotowe", "To pierwszy z kilku obiegów: zbuduj, zmierz, wyciągnij wniosek, zmień zakres."],
            ["Im więcej funkcji, tym większa szansa", "Każda funkcja ponad niezbędne minimum opóźnia odpowiedź i zaciemnia, co zadziałało."],
          ],
        },
      },
      {
        h: "Trzy formy MVP, od najtańszej",
        p: [
          "Forma MVP zależy od tego, co chcesz sprawdzić. Często da się to zrobić bez pisania aplikacji.",
        ],
        tabela: {
          naglowki: ["Forma", "Jak wygląda", "Kiedy wystarcza"],
          wiersze: [
            ["Strona i ręczna obsługa", "Opis oferty, formularz, a usługę wykonujesz ręcznie za kulisami (tzw. „Czarnoksiężnik z Oz”).", "Gdy sprawdzasz, czy ktoś chce kupić wynik, a nie czy potrafisz go zautomatyzować."],
            ["Jedna funkcja w aplikacji", "Logowanie, jeden scenariusz, proste panele, płatność tylko jeśli jest sednem hipotezy.", "Gdy wartość polega na samej obsłudze w aplikacji, na przykład rezerwacja lub rozliczenie."],
            ["Aplikacja na gotowych klockach", "Narzędzia no-code lub automatyzacje (n8n, Make) połączone z bazą i formularzami.", "Gdy zależy ci na tygodniach, a nie miesiącach, a skala na starcie jest mała."],
          ],
        },
        uwaga: "Pierwsza forma jest niedoceniana: jeśli nikt nie chce zapłacić za ręcznie wykonaną usługę, aplikacja tego nie naprawi.",
      },
      {
        h: "Przykład: 42 000 zł zamiast 135 000 zł",
        p: [
          "Załóżmy pomysł: aplikacja do rezerwacji wizyt dla salonów fryzjerskich. Pełna wizja zawiera 12 funkcji: kalendarz pracowników, rezerwacje, przypomnienia SMS, płatności online, vouchery, program lojalnościowy, raporty, aplikację mobilną i kilka innych. Rachunek przy stawce 150 zł/h, czyli wyłącznie przykład do porównania.",
          "Wersja pełna: ok. 900 godzin pracy, czyli 135 000 zł. MVP z trzema funkcjami (kalendarz, rezerwacja przez link, przypomnienie e-mailem) to ok. 280 godzin, czyli 42 000 zł. Różnica to 93 000 zł, które zostają w kieszeni, dopóki hipoteza nie jest potwierdzona.",
          "Jeśli założenie „20 salonów zapłaci po 99 zł miesięcznie” się sprawdzi, przychód wyniesie 1 980 zł miesięcznie i MVP zwróci się po ok. 21 miesiącach (42 000 zł podzielone przez 1 980 zł). Jeśli się nie sprawdzi, stracisz 42 000 zł, a nie 135 000 zł, i wiesz to najpóźniej po trzech miesiącach. To jest cała wartość MVP: tańsza porażka i szybsza informacja.",
        ],
      },
      {
        h: "Test: czy twoje MVP jest naprawdę minimalne",
        p: [
          "Przejdź przez listę dla każdej planowanej funkcji. Jeśli odpowiedź na pierwsze pytanie brzmi „nie”, funkcja wypada.",
        ],
        kroki: [
          "Czy bez tej funkcji użytkownik nie przejdzie głównego scenariusza do końca?",
          "Czy ta funkcja jest potrzebna do sprawdzenia hipotezy, a nie tylko „miła do posiadania”?",
          "Czy da się ją zastąpić ręczną obsługą, e-mailem albo gotowym narzędziem na pierwsze tygodnie?",
          "Czy po jej pominięciu nadal zmierzysz wynik, na którym ci zależy?",
        ],
      },
      {
        h: "Co dzieje się po MVP",
        p: [
          "Po kilku tygodniach od startu (zwykle 6 do 12) zbierasz dane i podejmujesz jedną z trzech decyzji: rozwijasz produkt, zmieniasz kierunek (zmieniasz grupę docelową, ofertę lub scenariusz) albo kończysz. Decyzja ma być oparta na liczbach, które ustaliłeś przed startem, a nie na wrażeniu. Sposób wycięcia zakresu opisuje tekst o zakresie MVP.",
          "Jeżeli chcesz sprawdzić własny pomysł, rozpisz hipotezę, scenariusz i funkcje w planerze MVP, a przybliżony koszt zweryfikuj w kalkulatorze wyceny.",
        ],
      },
      {
        h: "Co mierzyć, żeby MVP czegoś nauczyło",
        p: [
          "Bez z góry ustalonej miary MVP kończy się wrażeniem, a nie decyzją. Każdej hipotezie przypisz jedną metrykę i próg, po którego przekroczeniu uznajesz ją za potwierdzoną. Próg zapisz, zanim zobaczysz dane, bo po fakcie łatwo uznać każdy wynik za zachęcający.",
          "Metryka powinna mierzyć zachowanie, a nie deklaracje. Liczba osób, które zapisały się na listę, mówi mniej niż liczba osób, które wróciły po tygodniu, a ta mniej niż liczba tych, które zapłaciły. Im dalej w kierunku pieniędzy i powtarzalnego użycia, tym mocniejszy sygnał.",
        ],
        tabela: {
          naglowki: ["Hipoteza", "Metryka", "Przykładowy próg"],
          wiersze: [
            ["Problem jest dotkliwy", "Odsetek zaproszonych, którzy zakładają konto i przechodzą scenariusz", "co najmniej 30 z 100 zaproszonych"],
            ["Produkt daje wartość", "Odsetek użytkowników, którzy wracają w drugim tygodniu", "co najmniej 40 procent"],
            ["Ktoś za to zapłaci", "Liczba płacących klientów po okresie próbnym", "co najmniej 20 płatnych kont"],
            ["Da się to obsługiwać", "Czas ręcznej obsługi jednego klienta w tygodniu", "poniżej 30 minut"],
          ],
          podpis: "Progi są przykładowe. Własne ustal na podstawie kosztu pozyskania klienta i ceny, jaką chcesz pobierać.",
        },
      },
    ],
    faq: [
      { q: "Czy MVP może być płatne od pierwszego dnia?", a: "Tak, i często powinno. Płatność jest najmocniejszym sygnałem, że problem jest realny. Jeśli nie możesz pobrać opłaty, zbierz choćby wpłatę zaliczkową lub podpisane zobowiązanie do zakupu." },
      { q: "Ile trwa zbudowanie MVP?", a: "Typowo od 6 do 12 tygodni dla jednego scenariusza użytkownika, przy zespole kilku osób. Wersja na gotowych klockach (no-code, automatyzacje) bywa gotowa w kilka tygodni. Czas zależy głównie od zakresu, nie od technologii." },
      { q: "Czy MVP trzeba potem przepisać od zera?", a: "Nie zawsze. Jeśli kod powstał z rozsądnym podziałem i testami głównego scenariusza, rozwija się go dalej. Przepisanie jest częstsze po MVP zbudowanym wyłącznie w narzędziach no-code, gdy skala lub wymagania je przerosną." },
      { q: "Czym MVP różni się od wersji beta?", a: "Wersja beta to prawie gotowy produkt testowany pod kątem błędów. MVP jest wcześniej: sprawdza, czy produkt w ogóle powinien istnieć i w jakiej formie." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/prototyp-poc-mvp-roznice", tytul: "Prototyp, PoC i MVP: czym się różnią" },
      { href: "/strefa-wiedzy/zakres-mvp", tytul: "Jak ustalić zakres MVP" },
      { href: "/kalkulator-wyceny", tytul: "Kalkulator wyceny" },
    ],
    cta: { tytul: "Rozpisz swoje MVP", opis: "Hipoteza, scenariusz i lista funkcji w jednym miejscu, z orientacyjnym kosztem.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
  {
    slug: "prototyp-poc-mvp-roznice",
    tytul: "Prototyp, PoC i MVP: czym się różnią i co zrobić pierwsze",
    akcent: "PoC",
    opis: "Prototyp sprawdza zrozumiałość, PoC wykonalność, MVP popyt. Tabela różnic, kolejność prac i rachunek: PoC za 4 500 zł chroni przed budową za 60 000 zł.",
    lead: "Prototyp odpowiada na pytanie „czy użytkownik zrozumie”, PoC na pytanie „czy da się to zrobić”, a MVP na pytanie „czy ktoś tego użyje i zapłaci”. Nie każdy projekt potrzebuje wszystkich trzech, ale każdy powinien świadomie wybrać, które ryzyko sprawdza najpierw.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Trzy pojęcia, trzy różne ryzyka",
        p: [
          "Pojęcia te bywają używane zamiennie, przez co zlecenia są źle wyceniane i źle rozliczane. Różnią się tym, jakie ryzyko redukują. Prototyp zmniejsza ryzyko, że zbudujesz coś niezrozumiałego. PoC (proof of concept, dowód wykonalności) zmniejsza ryzyko techniczne: że założenie, na którym opiera się pomysł, w ogóle nie działa. MVP zmniejsza ryzyko rynkowe: że nikt tego nie chce.",
        ],
        tabela: {
          naglowki: ["", "Prototyp", "PoC", "MVP"],
          wiersze: [
            ["Pytanie", "Czy użytkownik zrozumie i przejdzie scenariusz?", "Czy to technicznie działa z wymaganą jakością?", "Czy ktoś będzie z tego korzystał i płacił?"],
            ["Forma", "Klikalne makiety lub uproszczona wersja w kodzie", "Skrypt lub mały moduł sprawdzający jedną trudność", "Działająca aplikacja z jednym scenariuszem"],
            ["Odbiorca", "Kilku potencjalnych użytkowników", "Zespół techniczny, decydent", "Prawdziwi klienci"],
            ["Orientacyjny czas", "kilka dni do dwóch tygodni", "kilka dni do trzech tygodni", "6 do 12 tygodni"],
            ["Co po nim zostaje", "Wzór dla projektantów i programistów", "Decyzja: jedziemy lub zmieniamy podejście", "Dane o zachowaniu i płatnościach"],
          ],
          podpis: "Czasy są orientacyjne i zależą od złożoności scenariusza oraz dostępności osób do testów.",
        },
      },
      {
        h: "Prototyp: kiedy ma sens i jak go testować",
        p: [
          "Prototyp opłaca się, gdy scenariusz ma kilka kroków, a użytkownik może się w nim pogubić: rejestracja, konfiguracja, składanie zamówienia, wypełnianie złożonych formularzy. Poprawka jednego ekranu na makiecie trwa minuty, a ta sama zmiana w gotowym kodzie to godziny pracy i testów.",
          "Sam prototyp bez testu nic nie mówi. Pokaż go pięciu osobom z grupy docelowej, daj każdej zadanie („zarezerwuj wizytę na przyszły wtorek”) i obserwuj, bez podpowiadania. Zapisuj, w którym miejscu ktoś się zatrzymał. Pięć rozmów zwykle wystarcza, by wychwycić powtarzające się problemy, bo te największe pojawiają się u kilku osób naraz.",
        ],
        lista: [
          "Ustal jedno zadanie na test i kryterium sukcesu, na przykład „cztery z pięciu osób kończą rezerwację bez pomocy w mniej niż dwie minuty”.",
          "Nie tłumacz interfejsu, dopóki ktoś o to nie poprosi. To, że musisz tłumaczyć, jest wynikiem testu.",
          "Po teście popraw makiety i sprawdź ponownie z innymi osobami.",
        ],
      },
      {
        h: "PoC: kiedy jest potrzebny, a kiedy to strata czasu",
        p: [
          "Przy zwykłej aplikacji biznesowej, takiej jak panel, formularze, powiadomienia i płatności, technologia jest dobrze znana i PoC zwykle nie jest potrzebny. Ma sens, gdy cały pomysł stoi na jednym niepewnym założeniu.",
        ],
        lista: [
          "Integracja z zewnętrznym systemem, którego API jest słabo opisane lub działa z ograniczeniami.",
          "Automatyczne odczytywanie dokumentów, obrazów lub tekstu, gdzie jakość wyniku jest niepewna.",
          "Wymagania wydajnościowe, na przykład przetwarzanie dużych plików w kilka sekund.",
          "Dane, do których nie masz pewności dostępu (czy dostawca je udostępni, na jakich warunkach).",
        ],
        uwaga: "Dobry PoC ma z góry ustalony próg sukcesu. Bez niego każdy wynik da się uznać za „obiecujący”.",
      },
      {
        h: "Przykład: PoC za 4 500 zł zamiast budowy za 60 000 zł",
        p: [
          "Założenia rachunku (stawka 150 zł/h, wyłącznie dla przykładu): pomysł to aplikacja, która z fotografii paragonów odczytuje kwotę, datę i NIP sprzedawcy. Pełne MVP to ok. 400 godzin, czyli 60 000 zł. Kluczowe założenie: odczyt z telefonu działa wystarczająco dokładnie.",
          "PoC to ok. 30 godzin, czyli 4 500 zł. Zbierasz 100 prawdziwych zdjęć paragonów w różnych warunkach (zagięte, wyblakłe, krzywe), uruchamiasz na nich wybrane rozwiązanie do rozpoznawania tekstu i liczysz, w ilu przypadkach wszystkie trzy pola są poprawne. Próg ustalasz przed startem: co najmniej 90 z 100.",
          "Jeśli wynik to 62 z 100, masz odpowiedź za 4 500 zł: albo zmieniasz podejście (np. użytkownik poprawia pola ręcznie, co zmienia produkt), albo rezygnujesz. Gdybyś zaczął budować MVP, ten sam problem odkryłbyś po kilku tygodniach i kilkudziesięciu tysiącach złotych. Wartość PoC to różnica między kosztem odkrycia na wczesnym a na późnym etapie.",
        ],
      },
      {
        h: "Jaka kolejność, żeby nie przepłacić",
        p: [
          "Nie ma obowiązku przechodzenia przez wszystkie trzy. Zacznij od ryzyka, które najbardziej zagraża pomysłowi, i sprawdzaj je najtańszą metodą.",
        ],
        kroki: [
          "Zapisz największe ryzyko jednym zdaniem: „użytkownik nie zrozumie”, „technologia nie da rady” albo „nikt nie zapłaci”.",
          "Jeśli największe jest ryzyko techniczne, zrób PoC z progiem sukcesu. Jeśli niezrozumienie, zrób prototyp i pięć testów. Jeśli popyt, zacznij od rozmów i przedsprzedaży, potem MVP.",
          "Po każdym kroku zdecyduj: dalej, zmiana kierunku albo koniec. Ta decyzja jest wartością samego kroku.",
          "Wynik prototypu i PoC przenieś do specyfikacji MVP, żeby nie powtarzać pracy.",
        ],
      },
      {
        h: "Na co uważać przy zlecaniu",
        p: [
          "W ofertach wykonawców „prototyp” bywa nazwą dla wszystkiego, od makiet po półgotową aplikację. Przed podpisaniem ustal na piśmie, co dokładnie dostaniesz: pliki projektowe, kod, działającą wersję testową. Zapytaj też, czy to, co powstanie, jest przeznaczone do wyrzucenia, czy do dalszego rozwijania. Kod napisany jako szybki PoC rzadko nadaje się do produkcji bez porządków, a płacenie dwa razy za ten sam fragment to częsty koszt ukryty.",
        ],
      },
      {
        h: "Najczęstsze błędy przy sprawdzaniu pomysłu",
        p: [
          "Wiele projektów przepala budżet nie dlatego, że wybrano zły etap, tylko dlatego, że etap przeprowadzono bez kryteriów. Kilka błędów powtarza się niezależnie od branży.",
        ],
        lista: [
          "Prototyp pokazywany tylko osobom, które znają pomysł i są mu życzliwe. Test ma sens z osobami, które widzą go po raz pierwszy.",
          "PoC bez progu sukcesu, po którym każdy wynik da się uznać za „obiecujący”.",
          "MVP budowane jako prototyp, czyli bez prawdziwych danych i płatności, więc nie da się z niego odczytać popytu.",
          "Mylenie polerowania z wartością: dopracowywanie szaty graficznej MVP, zanim wiadomo, czy scenariusz działa.",
          "Przeskakiwanie etapów z pośpiechu: zlecenie pełnej aplikacji na podstawie pomysłu, który nigdy nie trafił do użytkownika.",
        ],
        uwaga: "Przed każdym etapem zapisz jedno zdanie: „po tym etapie wiem, że ..., albo wiem, że nie”. Jeśli nie umiesz go ułożyć, etap jest zbyt szeroki.",
      },
    ],
    faq: [
      { q: "Czy mogę pominąć prototyp i od razu budować MVP?", a: "Możesz, jeśli interfejs jest prosty i dobrze znasz użytkowników. Przy bardziej złożonych przepływach prototyp pozwala wychwycić problemy z użytecznością za ułamek kosztu ich poprawiania w gotowym kodzie." },
      { q: "Czy kod prototypu da się wykorzystać w MVP?", a: "Zależy od tego, jak powstał. Klikalne makiety w narzędziu projektowym nie są kodem, ale są dokładnym wzorem dla programistów. Prototyp napisany w kodzie bywa wykorzystany częściowo, najczęściej po oczyszczeniu." },
      { q: "Czy PoC jest potrzebny przy zwykłej aplikacji biznesowej?", a: "Zwykle nie, bo technologie są dobrze znane. PoC ma sens przy ryzykownych założeniach: nietypowych integracjach, przetwarzaniu obrazów lub tekstu, algorytmach o niepewnej skuteczności albo wymaganiach wydajnościowych." },
      { q: "Ile osób wystarczy do testu prototypu?", a: "Do wychwycenia powtarzających się problemów wystarcza zwykle około pięciu osób z grupy docelowej. Po poprawkach powtórz test z kolejnymi pięcioma, zamiast zwiększać liczbę uczestników w jednej rundzie." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/czym-jest-mvp", tytul: "Czym jest MVP i czym nie jest" },
      { href: "/strefa-wiedzy/walidacja-pomyslu-przed-mvp", tytul: "Walidacja pomysłu przed MVP" },
      { href: "/kalkulator-wyceny", tytul: "Kalkulator wyceny" },
    ],
    cta: { tytul: "Zaplanuj kolejność prac", opis: "Wpisz pomysł i zobacz, które ryzyko sprawdzić najpierw oraz ile to orientacyjnie kosztuje.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
  {
    slug: "zakres-mvp",
    tytul: "Jak ustalić zakres MVP: MoSCoW, historie i lista „nie robimy”",
    akcent: "zakres MVP",
    opis: "Jak wyciąć zakres MVP: scenariusz użytkownika, MoSCoW, historie z kryteriami akceptacji i lista „nie robimy”. Rachunek: 14 funkcji spada do 5 i 110 godzin.",
    lead: "Zakres MVP wyznacza jeden scenariusz użytkownika, który użytkownik ma przejść od początku do końca, a nie lista wszystkich pomysłów. Funkcje dzielisz na konieczne do tego scenariusza i resztę, a resztę zapisujesz na liście „nie robimy teraz”.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Zacznij od scenariusza, a nie od funkcji",
        p: [
          "Najczęstszy błąd to spisywanie funkcji w kolejności, w jakiej przychodzą do głowy. Wychodzi z tego lista kilkudziesięciu pozycji, z których każda wydaje się ważna. Zacznij odwrotnie: opisz jedną osobę i jedną drogę od problemu do rezultatu, na przykład „właściciel salonu zakłada konto, dodaje pracowników, wysyła klientom link, klient rezerwuje, właściciel widzi rezerwację”.",
          "Taki scenariusz jest szkieletem zakresu. Funkcja należy do MVP tylko wtedy, gdy bez niej któryś krok scenariusza się nie wykona. Pozostałe wchodzą w kolejne wersje.",
        ],
      },
      {
        h: "Metoda MoSCoW w praktyce",
        p: [
          "MoSCoW dzieli funkcje na cztery grupy: Must (konieczne), Should (ważne), Could (mile widziane) i Won't (nie teraz). Metoda działa tylko wtedy, gdy trzymasz proporcje: do Must powinno trafić niewiele, a Won't zawierać wyraźnie więcej, niż jest komfortowe.",
        ],
        tabela: {
          naglowki: ["Grupa", "Kryterium", "Przykład (rezerwacje w salonie)"],
          wiersze: [
            ["Must", "Bez tego scenariusz się nie wykona", "Konto, kalendarz, rezerwacja przez link, powiadomienie właściciela"],
            ["Should", "Poprawia scenariusz, ale da się obejść", "Przypomnienie e-mailem dla klienta, odwołanie wizyty"],
            ["Could", "Zwiększa wygodę, bez wpływu na hipotezę", "Własny kolor strony rezerwacji, eksport do arkusza"],
            ["Won't", "Świadomie odkładamy", "Płatności online, vouchery, aplikacja mobilna, program lojalnościowy"],
          ],
        },
        uwaga: "Sygnał ostrzegawczy: wszystko jest oznaczone jako Must. Wtedy nie ma zakresu, jest tylko wizja.",
      },
      {
        h: "Historie użytkownika i kryteria akceptacji",
        p: [
          "Każdą funkcję z grupy Must zapisz jako krótką historię: „Jako [kto] chcę [co], żeby [po co]”. Do każdej dopisz kryteria akceptacji, czyli sprawdzalne warunki, po których wiadomo, że jest gotowa. Dzięki nim wykonawca i zamawiający mierzą to samo, a spory o to, co było w cenie, kończą się na etapie odbioru, a nie na etapie fakturowania.",
        ],
        lista: [
          "Historia: „Jako klient chcę zarezerwować wizytę przez link, żeby nie dzwonić do salonu”.",
          "Kryterium 1: lista wolnych terminów pokazuje tylko godziny, w których pracownik nie ma innej rezerwacji.",
          "Kryterium 2: po rezerwacji klient widzi potwierdzenie, a salon dostaje e-mail w ciągu minuty.",
          "Kryterium 3: dwie osoby nie mogą zarezerwować tego samego terminu jednocześnie.",
        ],
      },
      {
        h: "Przykład: z 14 funkcji do 5 i 110 godzin",
        p: [
          "Załóżmy, że wstępna lista zawiera 14 funkcji. Dla uproszczenia przyjmujemy średnio 25 godzin na funkcję, co daje 350 godzin. Przy stawce 150 zł/h (przykład rachunkowy) to 52 500 zł.",
          "Po zastosowaniu scenariusza i MoSCoW do Must trafia 5 funkcji: konto, kalendarz, rezerwacja przez link, powiadomienie właściciela, widok listy rezerwacji. Część z nich jest tańsza niż średnia (np. konto na gotowym module logowania), więc łącznie to ok. 110 godzin, czyli 16 500 zł. Z Should wybierasz dwie najtańsze i ustawiasz je jako opcjonalne, jeśli zostanie budżet.",
          "Oszczędność 36 000 zł jest mniej ważna niż to, że po zbudowaniu wiesz, czy salony w ogóle korzystają z linku. Dopiero wtedy decydujesz, które z odłożonych 9 funkcji mają sens.",
        ],
      },
      {
        h: "Lista „nie robimy teraz” jest równie ważna",
        p: [
          "Zapisz ją tak samo starannie jak listę funkcji i pokaż wykonawcy. Chroni przed dwiema rzeczami: przed cichym rozszerzaniem zakresu w trakcie prac („skoro i tak robimy kalendarz, dorzućmy płatności”) oraz przed niezgodą co do wyceny. Przy każdej odłożonej pozycji dopisz warunek powrotu, na przykład „wracamy do płatności online, gdy 10 salonów poprosi o nie bez naszej inicjatywy”.",
        ],
      },
      {
        h: "Kontrola zakresu w trakcie prac",
        p: [
          "Nowy pomysł w trakcie prac jest normalny. Potrzebujesz tylko reguły, co z nim zrobić. Bez niej zakres rośnie po cichu: każda drobna prośba „przy okazji” dodaje godzinę lub dwie, a po kilku tygodniach okazuje się, że budżet jest wyczerpany, a scenariusz wciąż nie działa od początku do końca.",
        ],
        kroki: [
          "Zapisz pomysł na liście zmian, nie przerywając bieżącej pracy.",
          "Oceń go względem scenariusza: czy blokuje któryś krok, czy tylko ulepsza?",
          "Jeśli blokuje, określ, co zostanie zdjęte z zakresu w zamian, by czas i koszt się nie zmieniły.",
          "Jeśli ulepsza, wpisz do kolejnej iteracji z wyceną.",
        ],
      },
      {
        h: "Jednostronicowy opis zakresu: co ma zawierać",
        p: [
          "Wynikiem pracy nad zakresem jest dokument, który zmieści się na jednej stronie i który zrozumie osoba spoza projektu. Służy zarówno do wyceny, jak i do odbioru, więc powinien być konkretny.",
          "Dobry opis zakresu da się przeczytać w pięć minut i zrozumieć bez znajomości projektu. Jeśli wykonawca po jego lekturze zadaje pytania o to, co jest w cenie, a co nie, to znak, że opis jest niejednoznaczny. Poprawki na tym etapie kosztują minuty, a po zbudowaniu funkcji godziny, więc nie spiesz się z podpisaniem umowy, dopóki oboje nie rozumiecie dokumentu tak samo.",
        ],
        kroki: [
          "Cel i hipoteza w jednym zdaniu, z mierzalnym progiem sukcesu.",
          "Grupa docelowa: kto korzysta, w jakich okolicznościach.",
          "Scenariusz: kroki od początku do końca, po jednym zdaniu.",
          "Lista funkcji Must z kryteriami akceptacji.",
          "Lista „nie robimy teraz” z warunkiem powrotu do każdej pozycji.",
          "Założenia i zależności: dane od ciebie, dostępy, usługi zewnętrzne.",
        ],
        uwaga: "Jeśli któryś punkt trudno wypełnić, to znak, że decyzja nie zapadła. Lepiej odkryć to przed podpisaniem umowy niż w trzecim tygodniu prac.",
      },
    ],
    faq: [
      { q: "Ile funkcji powinno mieć MVP?", a: "Nie ma stałej liczby. Praktyczna miara to jeden scenariusz użytkownika przeprowadzony do końca, zwykle od 3 do 7 funkcji w grupie Must. Jeśli ich jest kilkanaście, zakres jest prawdopodobnie za szeroki." },
      { q: "Czy lista „nie robimy” musi być w umowie?", a: "Warto ją dołączyć do specyfikacji, która jest załącznikiem do umowy. Samo to, że funkcja jest wymieniona jako wyłączona, ogranicza późniejsze spory o to, co było w cenie." },
      { q: "Co zrobić, gdy klient po testach chce nowej funkcji?", a: "Sprawdź, czy dane to potwierdzają: czy prosi o nią kilku użytkowników i czy blokuje im to korzystanie. Jedna prośba jednej osoby to sygnał do obserwacji, a nie do zmiany zakresu." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/czym-jest-mvp", tytul: "Czym jest MVP i czym nie jest" },
      { href: "/strefa-wiedzy/etapy-budowy-mvp", tytul: "Etapy budowy MVP" },
      { href: "/kalkulator-wyceny", tytul: "Kalkulator wyceny" },
    ],
    cta: { tytul: "Wytnij zakres swojego MVP", opis: "Rozpisz scenariusz, podziel funkcje na Must i Won't i zobacz orientacyjny koszt.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
  {
    slug: "walidacja-pomyslu-przed-mvp",
    tytul: "Walidacja pomysłu przed MVP: 5 sprawdzeń zamiast 42 000 zł",
    akcent: "Walidacja pomysłu",
    opis: "Jak sprawdzić pomysł na aplikację, zanim zapłacisz za kod: rozmowy, obejścia, strona z zapisem, przedsprzedaż. Rachunek: 1 500 zł zamiast 42 000 zł.",
    lead: "Walidacja to sprawdzenie, czy problem jest realny i czy ktoś zapłaci za jego rozwiązanie, zanim powstanie linijka kodu. Najlepszym dowodem nie jest pochwała pomysłu, tylko zachowanie: czas, dane kontaktowe lub pieniądze, które ktoś oddaje.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Walidacja to nie pytanie „czy to się podoba”",
        p: [
          "Najgorszy sposób na sprawdzenie pomysłu to opowiedzieć go znajomym i zapytać, co sądzą. Uprzejmi ludzie odpowiedzą, że świetny. Zamiast opinii szukasz dowodów: czy problem występuje często, czy ludzie już coś z nim robią, czy mają budżet i czy są gotowi zmienić zwyczaj.",
          "Zacznij od zapisania hipotezy w trzech częściach: kto ma problem, jaki dokładnie i ile jest gotów za rozwiązanie zapłacić. Przykład: „Właściciele salonów fryzjerskich z 3 do 10 pracownikami tracą co tydzień kilka godzin na telefony z rezerwacjami i zapłacą 99 zł miesięcznie za rezerwację przez link”. Wszystkie kolejne kroki mają ją potwierdzić albo obalić.",
        ],
      },
      {
        h: "Pięć sprawdzeń, od najtańszego",
        p: [
          "Poniższe sprawdzenia możesz robić po kolei. Każde kolejne jest droższe i silniej potwierdza popyt.",
        ],
        tabela: {
          naglowki: ["Sprawdzenie", "Co robisz", "Co jest sygnałem popytu"],
          wiersze: [
            ["1. Rozmowy o problemie", "10 do 15 rozmów po 30 minut z osobami z grupy docelowej, bez prezentowania rozwiązania", "Opowiadają o ostatnim razie, gdy problem wystąpił, i o tym, co wtedy zrobili"],
            ["2. Analiza obejść", "Pytasz, z czego korzystają dziś: arkusz, zeszyt, konkurencyjna aplikacja", "Obejście kosztuje ich czas lub pieniądze i szukają lepszego"],
            ["3. Strona z zapisem", "Opis oferty, cena, przycisk „zapisz się”, kilka wejść z płatnych lub bezpośrednich źródeł", "Odsetek wejść, które zostawiają e-mail, jest wyraźnie ponad zerem i rośnie po poprawkach"],
            ["4. Ręczna usługa", "Wykonujesz wynik ręcznie dla kilku klientów", "Wracają i rozmawiają o kolejnych potrzebach"],
            ["5. Przedsprzedaż", "Pobierasz zaliczkę lub podpisujesz list intencyjny", "Ktoś płaci przed istnieniem produktu"],
          ],
        },
      },
      {
        h: "Jak prowadzić rozmowy, żeby nie uzyskać komplementów",
        p: [
          "Pytaj o przeszłość, nie o przyszłość. „Czy użyłbyś takiej aplikacji?” zawsze kończy się „tak”. „Opowiedz o ostatnim razie, gdy odwołana wizyta kosztowała cię pieniądze” daje fakty.",
        ],
        lista: [
          "Nie zaczynaj od przedstawiania pomysłu. Najpierw problem, potem dopiero ewentualnie rozwiązanie.",
          "Pytaj, ile razy w miesiącu problem się zdarza i ile to kosztuje w czasie lub złotówkach.",
          "Pytaj, co próbowano zrobić i dlaczego to nie wystarczyło. Brak jakichkolwiek obejść zwykle oznacza, że problem nie jest dotkliwy.",
          "Na koniec poproś o konkret: kolejna rozmowa, próbna wersja, wpłata. Odmowa jest cenną informacją.",
        ],
        uwaga: "Jeśli wszyscy mówią, że pomysł jest świetny, ale nikt nie umie opowiedzieć, jak radzi sobie z problemem dziś, masz grzeczność, a nie popyt.",
      },
      {
        h: "Przykład: 1 500 zł zamiast 42 000 zł",
        p: [
          "Założenia (stawka własna 150 zł/h dla porównania): zbudowanie MVP rezerwacji dla salonów to ok. 280 godzin, czyli 42 000 zł. Walidacja przed budową: 10 rozmów po 30 minut, razem z przygotowaniem i analizą ok. 8 godzin pracy, czyli 1 200 zł wartości czasu (przy własnej pracy wydatek gotówkowy jest zerowy). Do tego strona z zapisem na gotowym kreatorze i reklamy za 300 zł. Łącznie ok. 1 500 zł.",
          "Wynik oceniasz względem progów przyjętych z góry. Przykładowy próg: co najmniej 7 z 10 rozmówców opisuje konkretny, kosztowny incydent oraz co najmniej 3 z nich zgadza się na wpłatę zaliczki 100 zł za pierwsze trzy miesiące. Jeśli próg zostanie spełniony, budujesz MVP z większą pewnością. Jeśli nie, zmieniasz grupę, problem lub ofertę, a koszt błędnej ścieżki to około 1 500 zł, nie 42 000 zł.",
          "Zwróć uwagę, że to nie gwarantuje sukcesu. Walidacja nie zastępuje MVP, tylko zmniejsza liczbę MVP, które wiadomo z góry, że są chybione.",
        ],
      },
      {
        h: "Kiedy uznać, że pomysł się nie broni",
        p: [
          "Z góry ustal, jaki wynik oznacza rezygnację albo zmianę, i zapisz go, zanim zobaczysz dane. Po fakcie łatwo uznać każdy wynik za zachęcający. Typowe sygnały, że trzeba zmienić kierunek: rozmówcy nie potrafią wskazać ostatniego razu, gdy problem wystąpił, nikt nie chce poświęcić czasu na drugą rozmowę, ruch na stronie jest, a zapisów brak, albo klienci chcą, ale nie za twoją cenę i nie chcą negocjować.",
        ],
        kroki: [
          "Zapisz hipotezę z progami przed rozpoczęciem rozmów.",
          "Przeprowadź rozmowy i strony z zapisem równolegle w ciągu dwóch do czterech tygodni.",
          "Porównaj wyniki z progami, bez dopasowywania progów do wyników.",
          "Zdecyduj: budowa MVP, zmiana hipotezy albo koniec.",
        ],
      },
      {
        h: "Błędy, które fałszują wynik walidacji",
        p: [
          "Sama liczba rozmów nie wystarczy, jeśli sposób ich prowadzenia zniekształca odpowiedzi. Poniższe pułapki zdarzają się najczęściej.",
          "Dobrym nawykiem jest prowadzenie jednego arkusza ze wszystkimi rozmowami: kto, kiedy, co opowiedział o ostatnim przypadku, jakie obejście stosuje, co zadeklarował. Po dziesięciu rozmowach wzorce widać gołym okiem, a ty nie polegasz na pamięci, która wybiera te odpowiedzi, które potwierdzają pomysł.",
        ],
        tabela: {
          naglowki: ["Błąd", "Skutek", "Jak go uniknąć"],
          wiersze: [
            ["Rozmowy tylko ze znajomymi", "Uprzejme „tak”, brak prawdziwej oceny", "Szukaj osób z grupy docelowej, które cię nie znają"],
            ["Pytania o przyszłość („czy byś kupił”)", "Deklaracje bez pokrycia", "Pytaj o ostatni przypadek i o to, co zrobiono"],
            ["Zbyt szeroka grupa", "Sprzeczne odpowiedzi, brak wzorca", "Zawęź do jednej, dokładnie opisanej grupy"],
            ["Zmiana progu po zobaczeniu wyników", "Każdy wynik wygląda na sukces", "Zapisz próg przed rozpoczęciem"],
            ["Płatna reklama bez przemyślanej oferty", "Ruch bez zapisów, błędny wniosek o braku popytu", "Najpierw popraw komunikat, potem oceniaj popyt"],
          ],
        },
      },
    ],
    faq: [
      { q: "Ile rozmów z klientami wystarczy?", a: "Zwykle 10 do 15 rozmów z jedną, dobrze zdefiniowaną grupą. Jeśli po kilku rozmowach wszystkie odpowiedzi się powtarzają, kolejne dają niewiele nowego. Gdy odpowiedzi są sprzeczne, grupa jest zbyt szeroka." },
      { q: "Czy ankieta online wystarczy do walidacji?", a: "Ankieta dobrze liczy to, co już wiesz, że warto policzyć, ale słabo odkrywa nowe problemy, a deklaracje w ankietach często nie przekładają się na zakupy. Lepsza jest rozmowa, a potem sprawdzenie zachowania, na przykład zapis lub zaliczka." },
      { q: "Czy mogę walidować pomysł bez własnej strony?", a: "Tak. Wystarczy rozmowa i ręczna usługa albo makieta w arkuszu czy prezentacji. Strona z zapisem jest wygodnym sposobem na zliczenie zainteresowania, ale nie jest konieczna." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/czym-jest-mvp", tytul: "Czym jest MVP i czym nie jest" },
      { href: "/strefa-wiedzy/prototyp-poc-mvp-roznice", tytul: "Prototyp, PoC i MVP: czym się różnią" },
      { href: "/strefa-wiedzy/zakres-mvp", tytul: "Jak ustalić zakres MVP" },
    ],
    cta: { tytul: "Zapisz hipotezę i zakres", opis: "Rozpisz hipotezę, grupę i funkcje, zanim zapłacisz za pierwszą linijkę kodu.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
  {
    slug: "etapy-budowy-mvp",
    tytul: "Etapy budowy MVP aplikacji: od pomysłu do pierwszych użytkowników",
    akcent: "Etapy budowy MVP",
    opis: "Siedem etapów budowy aplikacji na zamówienie: hipoteza, zakres, projekt, budowa, testy, start i pomiar. Rezultaty, czasy i rachunek: 180 godzin, 27 000 zł.",
    lead: "Budowa MVP to siedem etapów, a w każdym powstaje konkretny dokument lub działający element, który możesz zobaczyć i odebrać. Jeśli wykonawca nie potrafi powiedzieć, co dokładnie dostaniesz na koniec etapu, trudno będzie ocenić postęp.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Siedem etapów w skrócie",
        p: [
          "Poniższy podział stosuje się zarówno przy aplikacji budowanej jako MVP, jak i przy aplikacji dla firmy na zamówienie, na przykład systemu zamówień, panelu klienta albo narzędzia wewnętrznego. Czasy są orientacyjne dla jednego scenariusza i małego zespołu, a rzeczywiste zależą od zakresu i tego, jak szybko odpowiadasz na pytania.",
        ],
        tabela: {
          naglowki: ["Etap", "Co powstaje", "Orientacyjny czas"],
          wiersze: [
            ["1. Hipoteza i cel", "Jednostronicowy opis problemu, grupy i mierzalnego celu", "kilka dni"],
            ["2. Zakres", "Scenariusz, lista Must i „nie robimy”, kryteria akceptacji", "około tygodnia"],
            ["3. Projekt", "Makiety głównego scenariusza, model danych, wybór technologii", "1 do 2 tygodni"],
            ["4. Budowa", "Działająca aplikacja w krótkich iteracjach z pokazem co tydzień lub dwa", "3 do 8 tygodni"],
            ["5. Testy i poprawki", "Lista błędów, naprawy, test z prawdziwymi osobami", "1 do 2 tygodni"],
            ["6. Wdrożenie", "Działająca wersja na serwerze, kopie zapasowe, monitoring", "kilka dni"],
            ["7. Pomiar i decyzja", "Zebrane dane i decyzja: rozwijamy, zmieniamy, kończymy", "4 do 8 tygodni po starcie"],
          ],
        },
      },
      {
        h: "Etapy 1 i 2: wiedza, zanim ruszy kod",
        p: [
          "Na początku zapisujesz hipotezę: kto, jaki problem, jaki wynik uznasz za sukces. Pomaga w tym walidacja pomysłu, opisana osobno. Sygnał ostrzegawczy: wszyscy rozmówcy chwalą pomysł, ale nikt nie umie opowiedzieć, jak radzi sobie z problemem dziś.",
          "Potem z hipotezy wyprowadzasz jeden scenariusz i dzielisz funkcje na konieczne i resztę (metoda MoSCoW opisana w tekście o zakresie MVP). Rezultatem jest jednostronicowy opis zakresu z kryteriami akceptacji. Sygnał ostrzegawczy: każda funkcja jest oznaczona jako konieczna.",
        ],
      },
      {
        h: "Etap 3: projekt i decyzje, które trudno cofnąć",
        p: [
          "Powstają szkice ekranów lub makiety głównego scenariusza, prosty model danych (jakie rzeczy system przechowuje i jak się łączą) oraz decyzja o technologii. Model danych jest decyzją droższą do zmiany niż wygląd, bo dotyczy tego, co jest zapisane w bazie. Kilka godzin na jego przemyślenie oszczędza tygodnie przeróbek, gdy po starcie okaże się, że jeden klient może mieć wiele lokalizacji, a system zakładał jedną.",
          "Na tym etapie ustalasz też, kto jest właścicielem kont: usług hostingowych, domeny, repozytorium kodu i narzędzi analitycznych. Powinny być założone na twoją firmę, a wykonawca dostaje dostęp.",
        ],
      },
      {
        h: "Etap 4: budowa w krótkich iteracjach",
        p: [
          "Budowę prowadzi się w iteracjach, na przykład dwutygodniowych, z pokazem działającej wersji na koniec każdej. Pokaz to nie prezentacja slajdów, tylko aplikacja, w której sam klikasz. Dzięki temu błędne rozumienie zakresu wychodzi po dwóch tygodniach, a nie po dwóch miesiącach.",
        ],
        lista: [
          "Pierwsza iteracja powinna dać przechodzenie najważniejszego scenariusza, nawet w surowej formie, a dopiero potem dokładanie reszty.",
          "Każda funkcja jest odbierana według kryteriów akceptacji spisanych na etapie 2.",
          "Zmiany zakresu trafiają na listę i są wyceniane osobno, zamiast cicho wchłaniane.",
          "Dostęp do wersji testowej i kodu masz od pierwszych dni, nie dopiero na końcu.",
        ],
      },
      {
        h: "Przykład: harmonogram i koszt jednego MVP",
        p: [
          "Załóżmy MVP z pięcioma funkcjami z listy Must, czyli ok. 110 godzin budowy, i stawkę 150 zł/h jako przykład rachunkowy. Do budowy dochodzą pozostałe etapy: zakres i projekt ok. 25 godzin, testy i poprawki ok. 20 godzin, wdrożenie i konfiguracja ok. 10 godzin, zarządzanie projektem ok. 15 godzin.",
          "Łącznie: 110 + 25 + 20 + 10 + 15 = 180 godzin, czyli 27 000 zł. Budowa stanowi tylko około 60 procent całości (110 z 180 godzin). Dlatego oferta, która wycenia samo „programowanie”, a pomija testy, wdrożenie i zarządzanie, jest tańsza tylko na papierze: brakujące godziny pojawią się w trakcie jako „dodatkowe prace”.",
          "Czas kalendarzowy to od 7 do 10 tygodni, przy założeniu że odpowiadasz na pytania w ciągu dwóch dni roboczych. Każde opóźnienie decyzji po twojej stronie wydłuża harmonogram.",
        ],
      },
      {
        h: "Etapy 5 do 7: od testów do decyzji",
        p: [
          "Testy kończą się listą błędów z priorytetami: krytyczne naprawiasz przed startem, drobne trafiają do kolejnej iteracji. Warto, by przed startem sprawdziły aplikację osoby, które jej nie budowały, najlepiej z docelowej grupy.",
          "Wdrożenie obejmuje nie tylko wgranie kodu, ale także kopie zapasowe, monitoring awarii i plan, kto reaguje, gdy coś przestanie działać. Pomiar i decyzja zamykają cykl: porównujesz dane z celem z etapu 1 i podejmujesz decyzję, zamiast „jeszcze trochę poczekać”.",
        ],
        kroki: [
          "Przed startem ustal, które liczby będą miarą sukcesu i kto je co tydzień sprawdza.",
          "Zaproś pierwszych użytkowników ręcznie i rozmawiaj z nimi, nie tylko patrz na dane.",
          "Po 4 do 8 tygodniach porównaj wyniki z celem i podejmij jedną z trzech decyzji.",
        ],
      },
      {
        h: "Role po twojej stronie podczas projektu",
        p: [
          "Wykonawca nie zastąpi decyzji, które należą do właściciela produktu. Z doświadczenia wynika, że projekty opóźniają się częściej przez brak osoby decyzyjnej po stronie zamawiającego niż przez trudności techniczne. Wyznacz je przed startem.",
          "Ustal też, kto zastępuje właściciela produktu, gdy ten jest nieobecny, oraz w jakim czasie odpowiadacie na pytania wykonawcy (rozsądny cel to jeden do dwóch dni roboczych). Wykonawca czekający trzy dni na decyzję nie przestaje kosztować, a w rozliczeniu godzinowym zwykle płacisz za to, że zespół musi się potem wdrożyć w temat od nowa.",
        ],
        tabela: {
          naglowki: ["Rola", "Zadanie", "Czas w tygodniu (orientacyjnie)"],
          wiersze: [
            ["Właściciel produktu", "Decyduje o zakresie, priorytetach i odbiorze", "3 do 5 godzin"],
            ["Ekspert dziedzinowy", "Odpowiada na pytania o procesy, przepisy i dane", "1 do 3 godzin"],
            ["Tester", "Przechodzi scenariusze na wersji testowej i zgłasza uwagi", "2 do 4 godzin w fazie testów"],
            ["Osoba od treści i danych", "Dostarcza teksty, logo, dane do importu", "zależnie od potrzeb"],
          ],
          podpis: "Czasy są szacunkowe i zależą od wielkości projektu. Nie planuj tych ról jako dodatku do pełnego etatu bez zdjęcia innych obowiązków.",
        },
      },
    ],
    faq: [
      { q: "Ile trwa zbudowanie aplikacji dla firmy na zamówienie?", a: "Przy jednym scenariuszu i małym zespole zwykle od 7 do 12 tygodni od ustaleń do wdrożenia. System z wieloma rolami użytkowników, integracjami i raportami to raczej kilka miesięcy. Czas zależy od zakresu i tempa decyzji po stronie zamawiającego." },
      { q: "Czy muszę uczestniczyć w każdym etapie?", a: "Nie w całej pracy, ale w decyzjach: przy zakresie, odbiorze pokazów i testach z prawdziwymi użytkownikami. Brak osoby, która szybko decyduje po stronie firmy, jest jedną z częstszych przyczyn opóźnień." },
      { q: "Co dostanę na koniec projektu poza działającą aplikacją?", a: "Powinieneś dostać dostęp do kodu i kont, opis uruchomienia i konfiguracji, listę znanych usterek oraz dokumentację na tyle, by inny programista mógł przejąć pracę. Uzgodnij to w umowie przed startem." },
      { q: "Co jeśli w trakcie prac zmienią się założenia?", a: "To normalne. Zmiana trafia na listę, jest wyceniona i uzgodniona, a zakres iteracji jest odpowiednio zmieniony. Ważne, by zmiana nie była ukryta w „drobnych poprawkach” bez rozliczenia." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/zakres-mvp", tytul: "Jak ustalić zakres MVP" },
      { href: "/strefa-wiedzy/ile-kosztuje-mvp", tytul: "Ile kosztuje MVP aplikacji" },
      { href: "/strefa-wiedzy/jak-wybrac-wykonawce-mvp", tytul: "Jak wybrać wykonawcę MVP" },
      { href: "/kalkulator-wyceny", tytul: "Kalkulator wyceny" },
    ],
    cta: { tytul: "Zaplanuj etapy swojego projektu", opis: "Rozpisz zakres i zobacz orientacyjny harmonogram oraz koszt aplikacji.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
  {
    slug: "wybor-technologii-mvp",
    tytul: "Wybór technologii do MVP: 6 kryteriów zamiast mody",
    akcent: "Wybór technologii",
    opis: "Jak wybrać technologię do MVP aplikacji: 6 kryteriów, tabela typów rozwiązań, przykład punktacji i pytania do wykonawcy. Bez wojen frameworków, z liczbami.",
    lead: "Do MVP wybierasz technologię, którą wykonawca zna najlepiej, która ma szeroką pulę specjalistów na rynku i która pozwala szybko zmieniać zakres. Nowość i popularność w mediach to najgorsze kryteria, bo koszt zmiany technologii po starcie wielokrotnie przewyższa oszczędność z wyboru „lepszej”.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dlaczego wybór technologii jest mniej ważny, niż się wydaje",
        p: [
          "Dla większości aplikacji biznesowych (panel, formularze, rezerwacje, płatności, powiadomienia) działa kilka dojrzałych rozwiązań i różnice między nimi mają mniejsze znaczenie niż jakość pracy zespołu. Aplikację tego typu da się napisać dobrze i źle w każdym popularnym frameworku.",
          "Wybór ma jednak znaczenie dla trzech rzeczy: szybkości budowy, kosztu późniejszego utrzymania oraz łatwości znalezienia kolejnego programisty, gdy wykonawca przestanie być dostępny. To na nich się skup, a nie na dyskusjach o wydajności, która w MVP z setką użytkowników jest nieistotna.",
          "Dobrą praktyką jest też zapytać wykonawcę, jak wyglądałby plan awaryjny: co zrobicie, jeśli ten wybór okaże się błędny po trzech miesiącach. Wykonawca, który potrafi to opisać (które części da się wymienić, co zostaje), zwykle projektuje aplikację z podziałem na moduły, a taka jest tańsza w zmianie niż jedna zwarta całość.",
        ],
      },
      {
        h: "Sześć kryteriów wyboru",
        p: [
          "Poniższe kryteria zastosuj do każdej proponowanej technologii. Poproś wykonawcę o odpowiedź na każde, zanim zaakceptujesz propozycję.",
        ],
        tabela: {
          naglowki: ["Kryterium", "Pytanie kontrolne", "Sygnał ostrzegawczy"],
          wiersze: [
            ["Doświadczenie zespołu", "Ile podobnych aplikacji zespół zbudował w tej technologii?", "„Chcemy się nauczyć” na twoim projekcie"],
            ["Dostępność ludzi", "Czy znajdziesz innego programistę w ciągu miesiąca?", "Egzotyczny język lub framework znany garstce osób"],
            ["Dojrzałość", "Jak długo istnieje i czy ma wsparcie aktualizacji zabezpieczeń?", "Projekt porzucony lub utrzymywany przez jedną osobę"],
            ["Koszt utrzymania", "Ile kosztują serwery, licencje i aktualizacje rocznie?", "Brak odpowiedzi lub opłaty rosnące z liczbą użytkowników bez limitu"],
            ["Elastyczność zmian", "Jak trudno zmienić model danych i dodać funkcję?", "Platforma zamknięta, w której zmiana wymaga ręcznej przebudowy"],
            ["Niezależność", "Czy kod i dane możesz zabrać i uruchomić gdzie indziej?", "Blokada u jednego dostawcy bez eksportu danych"],
          ],
        },
      },
      {
        h: "Typowe układy dla MVP aplikacji webowej",
        p: [
          "Poniżej trzy najczęstsze podejścia. Nie są to rekomendacje konkretnych marek, tylko typy rozwiązań, między którymi wybierasz.",
        ],
        tabela: {
          naglowki: ["Typ", "Zalety", "Ograniczenia", "Kiedy wybrać"],
          wiersze: [
            ["Framework pełnostosowy (np. aplikacja w JavaScript lub TypeScript z bazą PostgreSQL)", "Jedna baza kodu, dużo programistów na rynku, pełna swoboda", "Wymaga zespołu, który umie i frontend, i backend", "Gdy produkt ma być rozwijany latami"],
            ["Backend jako usługa (gotowa baza, logowanie i pliki od dostawcy) z własnym interfejsem", "Szybki start, mniej kodu serwerowego", "Zależność od dostawcy, koszty rosną ze skalą", "Gdy liczy się czas, a wymagania serwerowe są proste"],
            ["Gotowy system lub no-code z automatyzacjami", "Najszybszy, najtańszy start", "Ograniczenia ekranów i logiki, trudniejsza migracja", "Gdy sprawdzasz hipotezę w tygodnie, nie miesiące"],
          ],
        },
        uwaga: "Szczegółowe porównanie ostatniej opcji z własnym kodem znajdziesz w tekście o wyborze między no-code a kodem.",
      },
      {
        h: "Przykład: punktacja trzech propozycji",
        p: [
          "Załóżmy, że trzech wykonawców proponuje trzy różne technologie dla aplikacji rezerwacji. Oceniasz każdą w skali od 1 do 5 według sześciu kryteriów powyżej, z wagami zależnymi od twoich priorytetów. Waga to liczba, przez którą mnożysz ocenę: ważniejsze kryterium dostaje wyższą.",
          "Przyjmijmy wagi: doświadczenie zespołu 3, dostępność ludzi 2, koszt utrzymania 2, pozostałe po 1. Suma wag to 3 + 2 + 2 + 1 + 1 + 1 = 10, więc maksimum to 50 punktów.",
        ],
        tabela: {
          naglowki: ["Propozycja", "Doświadczenie (x3)", "Dostępność (x2)", "Utrzymanie (x2)", "Pozostałe 3 (po x1)", "Suma"],
          wiersze: [
            ["A: framework pełnostosowy", "5 (15)", "5 (10)", "4 (8)", "4+4+4 (12)", "45"],
            ["B: backend jako usługa", "4 (12)", "4 (8)", "3 (6)", "3+4+2 (9)", "35"],
            ["C: rzadki framework", "5 (15)", "2 (4)", "4 (8)", "3+3+4 (10)", "37"],
          ],
          podpis: "Oceny są przykładowe i pokazują sposób liczenia. Wynik zależy od twoich wag i realnych odpowiedzi wykonawców.",
        },
      },
      {
        h: "Co zapisać w umowie i dokumentacji",
        p: [
          "Wybór technologii to także zobowiązania praktyczne. Zanim podpiszesz umowę, ustal listę usług zewnętrznych z kosztami miesięcznymi (hosting, baza, wysyłka e-maili, płatności), konta zakładane na twoją firmę oraz sposób przekazania kodu. Przy usługach, których cennik zależy od liczby użytkowników, poproś o prosty rachunek dla 100, 1 000 i 10 000 użytkowników, żeby zobaczyć, kiedy koszty zaczną rosnąć.",
        ],
        kroki: [
          "Poproś o opis wybranej technologii i uzasadnienie według sześciu kryteriów.",
          "Zapytaj o alternatywę, którą wykonawca odrzucił, i dlaczego.",
          "Ustal, kto jest właścicielem kont i repozytorium kodu.",
          "Poproś o szacunek miesięcznych kosztów utrzymania po starcie.",
        ],
      },
      {
        h: "Pułapki przy wyborze technologii",
        p: [
          "Kilka błędów powtarza się w projektach MVP bez względu na branżę. Znajomość ich pozwala szybko wyłapać, że rozmowa z wykonawcą idzie w złą stronę.",
          "Każdą z tych pułapek można wychwycić jednym pytaniem na rozmowie ofertowej: co się stanie z aplikacją, jeśli za rok zmienimy wykonawcę, i ile będzie kosztować przeniesienie danych. Odpowiedź bez konkretów jest sama w sobie odpowiedzią.",
        ],
        lista: [
          "Przedwczesne skalowanie: budowa rozproszonej architektury pod miliony użytkowników, gdy produkt nie ma jeszcze stu. Koszt i czas rosną, korzyści nie widać.",
          "Moda zamiast doświadczenia: wybór nowego narzędzia, bo jest głośne. Nowe narzędzie to mniej programistów, mniej odpowiedzi w dokumentacji i więcej błędów.",
          "Blokada u dostawcy: aplikacja zależna od jednej platformy bez możliwości wyeksportowania danych. Zapytaj o to wprost.",
          "Brak kopii zapasowych i środowiska testowego, bo „to tylko MVP”. Utrata danych pierwszych klientów kosztuje reputację, której na starcie nie masz.",
          "Zbyt wiele technologii naraz: im więcej różnych narzędzi, tym droższe utrzymanie i trudniejsza zmiana wykonawcy.",
        ],
      },
    ],
    faq: [
      { q: "Czy muszę znać się na technologii, żeby wybrać dobrze?", a: "Nie. Wystarczy, że zadasz pytania z tabeli kryteriów i ocenisz, czy odpowiedzi są konkretne. Dobry wykonawca potrafi wyjaśnić wybór bez żargonu i wskazać odrzuconą alternatywę." },
      { q: "Czy MVP trzeba pisać w technologii, która „udźwignie” miliony użytkowników?", a: "Nie. Do pierwszych setek lub tysięcy użytkowników wystarczy prosta, dobrze zrobiona architektura. Przedwczesna rozbudowa na skalę, której nie ma, to jedna z częstszych przyczyn przepłacania." },
      { q: "Czy mogę zmienić technologię po MVP?", a: "Możesz, ale to prawie przepisanie aplikacji. Dlatego warto od początku wybrać rozwiązanie z szeroką pulą programistów i możliwością eksportu danych, a zmianę ograniczyć do wymiany pojedynczych elementów." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/no-code-czy-kod-mvp", tytul: "No-code czy kod: co wybrać do MVP" },
      { href: "/strefa-wiedzy/ile-kosztuje-mvp", tytul: "Ile kosztuje MVP aplikacji" },
      { href: "/strefa-wiedzy/jak-wybrac-wykonawce-mvp", tytul: "Jak wybrać wykonawcę MVP" },
    ],
    cta: { tytul: "Porównaj oferty wykonawców", opis: "Zestaw propozycje obok siebie według zakresu, technologii i kosztów utrzymania.", href: "/narzedzia/porownywarka-ofert-it", przycisk: "Otwórz porównywarkę ofert" },
  },
  {
    slug: "no-code-czy-kod-mvp",
    tytul: "No-code czy kod: co wybrać do MVP aplikacji",
    akcent: "No-code",
    opis: "No-code czy kod do MVP: porównanie kosztu, szybkości, ograniczeń i migracji. Rachunek na 24 miesiące: kiedy tańszy jest no-code, a kiedy własny kod.",
    lead: "No-code wygrywa, gdy sprawdzasz hipotezę w tygodnie i masz prosty scenariusz oraz mało użytkowników. Własny kod wygrywa, gdy potrzebujesz nietypowej logiki, kontroli nad danymi albo produkt ma być rozwijany latami. Najdroższy jest wybór, który po kilku miesiącach trzeba przepisać.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Czym jest no-code i gdzie przebiega granica",
        p: [
          "No-code (z angielskiego: bez kodu) to narzędzia, w których aplikację składa się z gotowych klocków: formularzy, tabel, ekranów i reguł, bez pisania programu. Bywają to konstruktory aplikacji z własną bazą danych, arkusze z nakładką ekranów albo połączenie formularzy, bazy i automatyzacji w narzędziach takich jak n8n czy Make. Odmianą jest low-code, gdzie większość złożysz z klocków, a trudniejsze fragmenty dopiszesz kodem.",
          "Granica nie przebiega między „prostym” a „skomplikowanym” pomysłem, tylko między tym, co platforma przewiduje, a tym, czego nie przewiduje. Dopóki twoja aplikacja mieści się w możliwościach narzędzia, jest szybka i tania. Gdy potrzebujesz czegoś spoza nich, koszty obejść szybko rosną.",
        ],
      },
      {
        h: "Porównanie w siedmiu wymiarach",
        p: ["Poniżej najważniejsze różnice, które wpływają na koszt i ryzyko w pierwszych dwóch latach."],
        tabela: {
          naglowki: ["Wymiar", "No-code", "Własny kod"],
          wiersze: [
            ["Czas do pierwszej wersji", "dni do kilku tygodni", "kilka tygodni do kilku miesięcy"],
            ["Koszt startu", "niski", "wyższy"],
            ["Koszt przy wzroście", "rośnie z liczbą użytkowników i rekordów (opłaty za plan)", "rośnie wolniej, głównie utrzymanie i serwery"],
            ["Nietypowa logika", "ograniczona do tego, co oferuje platforma", "praktycznie bez ograniczeń"],
            ["Wygląd i doświadczenie użytkownika", "szablony, ograniczone dopasowanie", "pełna swoboda"],
            ["Własność i przenoszenie", "zależność od dostawcy, eksport zwykle tylko danych", "kod i dane są twoje, można zmienić hosting"],
            ["Zmiany po starcie", "szybkie w obrębie platformy", "zależne od jakości kodu i dostępności programisty"],
          ],
        },
      },
      {
        h: "Kiedy no-code jest dobrym wyborem",
        p: [
          "No-code ma sens jako narzędzie nauki, czyli dokładnie do tego, do czego służy MVP. Jeżeli potrzebujesz sprawdzić, czy ktoś będzie wpisywał zamówienia przez formularz albo korzystał z prostej listy zgłoszeń, składasz to w kilka dni i nie angażujesz zespołu programistów.",
        ],
        lista: [
          "Hipoteza jest niepewna i prawdopodobnie zmieni się po pierwszych tygodniach.",
          "Scenariusz mieści się w formularzach, tabelach, powiadomieniach i prostych regułach.",
          "Liczba użytkowników na start jest rzędu dziesiątek lub setek, nie tysięcy.",
          "Dane nie są szczególnie wrażliwe albo dostawca spełnia twoje wymagania ochrony danych.",
          "Tylko ty lub mały zespół wewnętrzny korzysta z narzędzia (aplikacje wewnętrzne to najlepszy przypadek).",
        ],
      },
      {
        h: "Kiedy lepiej od razu napisać kod",
        p: [
          "Własny kod wybierz, gdy sedno produktu jest w czymś, czego narzędzia nie dają: własny algorytm wyceny, złożone uprawnienia, nietypowa integracja, szczegółowa kontrola nad bezpieczeństwem. Także gdy wiesz, że produkt będzie sprzedawany wielu klientom i musi być w pełni twój, a jego wartość dla inwestora lub nabywcy wiąże się z własnością kodu.",
          "Częsta strategia pośrednia to no-code jako pierwszy krok i planowane przepisanie po potwierdzeniu popytu. Działa, jeśli od początku zakładasz, że zbudowana wersja jest wyrzucana, i nie wiążesz z nią dużych inwestycji.",
        ],
      },
      {
        h: "Przykład: koszt przez 24 miesiące",
        p: [
          "Założenia (stawka 150 zł/h, wartości przykładowe do porównania, nie cennik): aplikacja do obsługi zgłoszeń. Wersja no-code: 60 godzin budowy, czyli 9 000 zł, plus abonament platformy 400 zł miesięcznie. Wersja w kodzie: 180 godzin, czyli 27 000 zł, plus hosting i usługi 150 zł miesięcznie oraz utrzymanie 6 godzin miesięcznie, czyli 900 zł.",
          "Koszt po 24 miesiącach. No-code: 9 000 + 24 × 400 = 18 600 zł. Kod: 27 000 + 24 × (150 + 900) = 52 200 zł. Przy tych założeniach no-code jest wyraźnie tańszy. Zmienia się to, gdy abonament rośnie wraz z użytkownikami: przy 1 800 zł miesięcznie no-code kosztuje 9 000 + 24 × 1 800 = 52 200 zł, czyli tyle samo co kod.",
          "Wniosek nie jest taki, że jedno jest lepsze, tylko że liczysz punkt przecięcia. Zapytaj dostawcę no-code, jak rośnie cena z liczbą użytkowników i rekordów, i podstaw to do rachunku dla wartości, które możesz osiągnąć w ciągu dwóch lat.",
        ],
        uwaga: "Do rachunku dodaj ryzyko przepisania. Jeśli po roku zbudujesz to samo w kodzie za 27 000 zł, no-code kosztowało swoje abonamenty plus tę kwotę.",
      },
      {
        h: "Jak zdecydować w pięciu krokach",
        p: ["Kolejność kroków ma znaczenie: pierwsze dwa wykluczają część rozwiązań, zanim zaczniesz się spierać o preferencje."],
        kroki: [
          "Zapisz scenariusz i sprawdź, czy każdy jego krok da się wykonać w wybranym narzędziu no-code bez obejść.",
          "Policz koszt na 24 miesiące dla obu wariantów, z założeniem liczby użytkowników po roku.",
          "Sprawdź, jak wyeksportować dane i czy możesz je przenieść bez utraty historii.",
          "Zapytaj o bezpieczeństwo i miejsce przechowywania danych, jeśli przetwarzasz dane osobowe.",
          "Zdecyduj, czy wersja jest do wyrzucenia po teście, czy ma być fundamentem. Od tego zależy, czy no-code to rozsądny krok.",
        ],
      },
      {
        h: "Ukryte koszty no-code, o które warto zapytać",
        p: [
          "Cena abonamentu to nie cały koszt. Przed wyborem platformy dopytaj o elementy, które w rachunku łatwo pominąć.",
        ],
        lista: [
          "Limity planu: liczba rekordów, użytkowników, wywołań automatyzacji i miejsca na pliki. Po przekroczeniu przechodzisz na droższy plan.",
          "Opłaty za każdego użytkownika: przy rosnącym zespole koszt rośnie liniowo.",
          "Dodatki płatne osobno: własna domena, adres nadawcy e-maili, role i uprawnienia, kopie zapasowe.",
          "Koszt obejść: jeśli platforma nie ma jakiejś funkcji, jej zastąpienie bywa droższe niż napisanie jej w kodzie.",
          "Koszt wyjścia: czas potrzebny na przeniesienie danych i odtworzenie logiki, gdy zdecydujesz się zmienić narzędzie.",
        ],
        uwaga: "Przed podpisaniem rocznego abonamentu sprawdź, czy da się pobrać wszystkie dane w formacie, który otworzysz poza platformą.",
      },
    ],
    faq: [
      { q: "Czy aplikację z no-code można później rozbudować kodem?", a: "Częściowo. Wiele platform pozwala dodać własne fragmenty kodu lub połączyć się przez API, ale rdzeń zwykle zostaje w ich ekosystemie. Jeśli planujesz duży rozwój, zakładaj przepisanie i nie inwestuj zbyt dużo w pierwszą wersję." },
      { q: "Czy no-code jest bezpieczny dla danych klientów?", a: "Zależy od dostawcy i konfiguracji. Sprawdź miejsce przechowywania danych, możliwość umowy powierzenia przetwarzania i kontrolę uprawnień. Przy danych wrażliwych albo szczególnych wymogach zwykle bezpieczniej mieć pełną kontrolę nad rozwiązaniem." },
      { q: "Co z automatyzacjami typu n8n lub Make: to no-code czy kod?", a: "To narzędzia no-code lub low-code do łączenia systemów. Dobrze sprawdzają się jako warstwa łącząca MVP z płatnościami, e-mailem, CRM czy arkuszami, nawet jeśli sama aplikacja jest napisana w kodzie." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/wybor-technologii-mvp", tytul: "Wybór technologii do MVP" },
      { href: "/strefa-wiedzy/ile-kosztuje-mvp", tytul: "Ile kosztuje MVP aplikacji" },
      { href: "/n8n", tytul: "Automatyzacje w n8n" },
    ],
    cta: { tytul: "Policz koszt obu wariantów", opis: "Wpisz zakres aplikacji i zobacz orientacyjną wycenę, zanim wybierzesz drogę.", href: "/kalkulator-wyceny", przycisk: "Otwórz kalkulator wyceny" },
  },
  {
    slug: "ile-kosztuje-mvp",
    tytul: "Ile kosztuje MVP aplikacji: z czego składa się cena",
    akcent: "Ile kosztuje MVP",
    opis: "Z czego składa się koszt MVP aplikacji i jak go obniżyć bez utraty sensu. Rachunek: 31 050 zł budowy i 43 050 zł w pierwszym roku.",
    lead: "Koszt MVP to przede wszystkim liczba godzin pracy zespołu, a ta wynika z zakresu. Typowa aplikacja z jednym scenariuszem to od kilkuset do kilkudziesięciu tysięcy złotych, a o cenie decyduje liczba funkcji, integracji i ról użytkowników, a nie wybór języka programowania.",
    klaster: "mvp",
    ilustracja: "kroki",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Z czego składa się cena",
        p: [
          "Wycena MVP to suma godzin pracy pomnożona przez stawkę, plus koszty usług zewnętrznych. Godziny nie kończą się na programowaniu. Zespół poświęca czas na ustalenie zakresu, projekt ekranów, testy, wdrożenie i zarządzanie projektem, a to zwykle od 30 do 50 procent całości.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Udział w godzinach (orientacyjnie)", "Co obejmuje"],
          wiersze: [
            ["Zakres i projekt", "10 do 15%", "Scenariusz, makiety, model danych, wybór technologii"],
            ["Budowa", "50 do 60%", "Programowanie funkcji, integracje, panel"],
            ["Testy i poprawki", "10 do 15%", "Testy scenariusza, naprawa błędów, testy z użytkownikami"],
            ["Wdrożenie", "5 do 8%", "Serwer, domena, kopie zapasowe, monitoring"],
            ["Zarządzanie projektem", "8 do 12%", "Pokazy, ustalenia, kontrola zakresu"],
          ],
          podpis: "Udziały są orientacyjne i różnią się między projektami.",
        },
      },
      {
        h: "Co najbardziej podnosi koszt",
        p: [
          "Dwa projekty o podobnym opisie mogą różnić się wyceną kilkukrotnie. Różnicę robią cechy, które w rozmowie brzmią niewinnie.",
        ],
        lista: [
          "Role i uprawnienia: aplikacja z jedną rolą jest wyraźnie tańsza niż z kilkoma rolami i różnymi widokami.",
          "Integracje z zewnętrznymi systemami: każda to osobna praca, a słabo udokumentowane API potrafi ją podwoić.",
          "Płatności i subskrypcje: logika rozliczeń, faktury, odnowienia i obsługa błędów płatności to zwykle kilkanaście do kilkudziesięciu godzin.",
          "Aplikacja mobilna obok webowej: zwykle znaczący dodatkowy zakres.",
          "Własny wygląd na zamówienie zamiast gotowych komponentów.",
          "Import danych z poprzedniego systemu.",
        ],
      },
      {
        h: "Przykład: wycena krok po kroku",
        p: [
          "Założenia (stawka 150 zł/h jako przykład rachunkowy): MVP rezerwacji z pięcioma funkcjami Must. Budowa: konto i logowanie 14 godzin, kalendarz pracowników 30 godzin, rezerwacja przez link 28 godzin, powiadomienia e-mail 12 godzin, lista rezerwacji i panel 26 godzin. Razem 110 godzin budowy.",
          "Wszystkie pozostałe pozycje liczysz jako udział: skoro budowa to 60 procent, całość to 110 podzielone przez 0,6, czyli ok. 183 godziny. Dla ułatwienia przyjmujemy 180 godzin: 27 000 zł. Do tego rezerwa na niepewność, zwykle od 10 do 20 procent, czyli np. 15 procent: 4 050 zł. Łącznie 31 050 zł netto.",
          "Koszty usług zewnętrznych po starcie: hosting i baza ok. 100 do 300 zł miesięcznie dla małej aplikacji, wysyłka e-maili, domena, monitoring. Przyjmijmy 250 zł miesięcznie, czyli 3 000 zł rocznie. Utrzymanie (poprawki, aktualizacje zabezpieczeń, drobne zmiany) to zwykle kilka godzin miesięcznie: 5 godzin to 750 zł miesięcznie, czyli 9 000 zł rocznie. Koszt pierwszego roku: 31 050 + 3 000 + 9 000 = 43 050 zł.",
        ],
        uwaga: "Wartości są wyłącznie ilustracją rachunku. Realna wycena wymaga opisu zakresu i potwierdzenia przez wykonawcę.",
      },
      {
        h: "Pozycje, które oferty często pomijają",
        p: [
          "Najtańsza oferta bywa najdroższa po rozliczeniu. Przed porównaniem cen sprawdź, czy każda zawiera te same elementy.",
        ],
        lista: [
          "Testy i poprawki po odbiorze oraz okres gwarancji na błędy.",
          "Wdrożenie, kopie zapasowe i monitoring.",
          "Przekazanie kodu, dokumentacji i dostępów.",
          "Koszty usług zewnętrznych po starcie i kto je ponosi.",
          "Zarządzanie projektem i pokazy.",
          "Zasady wyceny zmian zakresu: stawka i sposób zatwierdzania.",
        ],
      },
      {
        h: "Jak obniżyć koszt bez utraty sensu",
        p: ["Poniższe działania obniżają cenę, nie odbierając MVP jego sensu. Największy efekt daje pierwsze."],
        kroki: [
          "Zmniejsz zakres do jednego scenariusza i listy Must. Każda wycięta funkcja to realna oszczędność godzin.",
          "Użyj gotowych klocków tam, gdzie wartość nie leży: logowanie, płatności, wysyłka e-maili, edytor treści.",
          "Zrezygnuj z aplikacji mobilnej na start, jeśli wersja webowa działa na telefonie.",
          "Dostarczaj materiały sam: treści, logo, dane do importu. Brak ich po twojej stronie wydłuża pracę i podnosi koszt.",
          "Szybko odpowiadaj i decyduj. Oczekiwanie na decyzje to godziny nieproduktywne, za które często płacisz.",
          "Rozważ etapowanie: pierwsza część za mniejszą kwotę, a następne po zobaczeniu wyników.",
        ],
        uwaga: "Nie tnij testów i wdrożenia. To one decydują, czy aplikacja działa po starcie.",
      },
      {
        h: "Trzy poziomy złożoności i ich widełki godzinowe",
        p: [
          "Zamiast jednej kwoty łatwiej myśleć poziomami złożoności. Poniższe widełki to przykład rachunkowy przy stawce 150 zł/h, oparty na godzinach, a nie cennik. Rzeczywista wycena zależy od opisu zakresu i wybranego wykonawcy.",
          "Poziom wyznaczasz liczbą ról użytkowników, integracji i funkcji, a nie wrażeniem „to będzie proste”. Aplikacja z jedną rolą i trzema funkcjami często jest prosta, ale dodanie płatności cyklicznych lub importu danych z poprzedniego systemu potrafi przenieść ją z poziomu prostego do średniego. Dlatego zadaj sobie pytanie, które z tych elementów naprawdę są potrzebne do sprawdzenia hipotezy.",
        ],
        tabela: {
          naglowki: ["Poziom", "Typowy zakres", "Godziny", "Koszt przy 150 zł/h"],
          wiersze: [
            ["Prosty", "Jedna rola użytkownika, 3 do 4 funkcji, bez integracji", "80 do 150", "12 000 do 22 500 zł"],
            ["Średni", "Dwie role, 5 do 8 funkcji, 1 do 2 integracji lub płatności", "150 do 300", "22 500 do 45 000 zł"],
            ["Złożony", "Kilka ról, wiele funkcji, integracje, import danych", "300 do 600", "45 000 do 90 000 zł"],
          ],
          podpis: "Kwoty netto, bez usług zewnętrznych po starcie i bez rezerwy na zmiany.",
        },
      },
    ],
    faq: [
      { q: "Ile kosztuje proste MVP aplikacji webowej?", a: "Przy jednym scenariuszu i kilku funkcjach to orientacyjnie od kilkunastu do kilkudziesięciu tysięcy złotych netto, zależnie od zakresu, integracji i liczby ról. Konkretną kwotę da dopiero opis zakresu, więc potraktuj widełki jako punkt wyjścia do rozmowy." },
      { q: "Czy wycena ryczałtowa jest lepsza niż godzinowa?", a: "Ryczałt daje przewidywalny koszt, ale tylko przy dobrze opisanym zakresie i ze sztywnymi zasadami zmian. Rozliczenie godzinowe jest elastyczne, ale wymaga limitu i regularnych raportów. Częsty kompromis to ryczałt na etap z jasnymi kryteriami odbioru." },
      { q: "Ile kosztuje utrzymanie aplikacji po starcie?", a: "Zwykle to kilkaset do kilku tysięcy złotych miesięcznie w zależności od usług zewnętrznych i zakresu opieki." },
      { q: "Dlaczego wyceny od różnych wykonawców tak się różnią?", a: "Różni się zakres ukryty w opisie, liczba godzin na testy i wdrożenie oraz stawki. Poproś wszystkich o wycenę tej samej specyfikacji z rozbiciem na etapy, wtedy porównanie ma sens." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/zakres-mvp", tytul: "Jak ustalić zakres MVP" },
      { href: "/strefa-wiedzy/etapy-budowy-mvp", tytul: "Etapy budowy MVP" },
      { href: "/strefa-wiedzy/no-code-czy-kod-mvp", tytul: "No-code czy kod" },
      { href: "/kalkulator-wyceny", tytul: "Kalkulator wyceny" },
    ],
    cta: { tytul: "Oszacuj koszt swojego MVP", opis: "Wybierz funkcje i zobacz orientacyjny koszt budowy oraz pierwszego roku.", href: "/kalkulator-wyceny", przycisk: "Otwórz kalkulator wyceny" },
  },
  {
    slug: "jak-wybrac-wykonawce-mvp",
    tytul: "Jak wybrać wykonawcę MVP: pytania, ryzyka i sygnały ostrzegawcze",
    akcent: "wykonawcę MVP",
    opis: "Jak wybrać wykonawcę MVP: 10 pytań, sygnały ostrzegawcze, porównanie trzech ofert w godzinach i płatny etap próbny za 3 000 zł.",
    lead: "Dobrego wykonawcę poznasz po tym, że pyta o cel biznesowy, tnie zakres i potrafi pokazać podobne działające aplikacje, a nie po cenie i liczbie technologii w ofercie. Najpewniejszy test to płatny, krótki etap próbny przed umową na całość.",
    klaster: "mvp",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Trzy rodzaje wykonawców i czego się po nich spodziewać",
        p: [
          "Przy MVP wybierasz zwykle między freelancerem, małą pracownią i dużym software house'em. Żaden nie jest z zasady lepszy, ale każdy ma inne ryzyka, które warto znać przed rozmową.",
        ],
        tabela: {
          naglowki: ["Typ", "Mocne strony", "Ryzyka"],
          wiersze: [
            ["Freelancer", "Niższy koszt, bezpośredni kontakt, elastyczność", "Zależność od jednej osoby, choroba lub urlop zatrzymuje projekt, brak zastępstwa"],
            ["Mała pracownia", "Zespół z kilkoma rolami, rozsądna cena, bliski kontakt", "Ograniczona liczba zespołów równolegle, ryzyko rotacji"],
            ["Duży software house", "Zasoby, procesy, ciągłość", "Wyższa cena, narzut zarządzania, MVP traktowane jako mały projekt"],
          ],
        },
      },
      {
        h: "Dziesięć pytań na pierwszą rozmowę",
        p: [
          "Odpowiedzi mówią więcej o dojrzałości wykonawcy niż prezentacja firmy. Zwróć uwagę, czy są konkretne i czy wykonawca pyta o twój biznes, a nie tylko o funkcje.",
        ],
        kroki: [
          "Jakie aplikacje podobnej wielkości zbudowaliście i czy mogę porozmawiać z ich zamawiającym?",
          "Kto konkretnie będzie pracował nad moim projektem i jaką rolę pełni?",
          "Jak ustalacie zakres i co robicie, gdy zmieniam zdanie w trakcie?",
          "Jak wygląda pokaz postępu i jak często go zobaczę?",
          "Co jest w cenie: testy, wdrożenie, dokumentacja, gwarancja?",
          "Kto będzie właścicielem kodu i kont usług po zakończeniu?",
          "Co się stanie, jeśli osoba kluczowa odejdzie z projektu?",
          "Jak rozliczacie zmiany i prace dodatkowe?",
          "Jakie ryzyka widzicie w moim pomyśle?",
          "Co proponujecie wyciąć z zakresu, żeby było taniej i szybciej?",
        ],
        uwaga: "Dziesiąte pytanie jest testem: wykonawca, który nigdy nie proponuje wycięcia czegokolwiek, ma interes w rozszerzaniu zakresu.",
      },
      {
        h: "Sygnały ostrzegawcze",
        p: [
          "Niektóre zachowania w trakcie wyceny i rozmów zwykle zapowiadają kłopoty. Pojedynczy sygnał nie przekreśla wykonawcy, ale kilka naraz powinno zatrzymać decyzję.",
        ],
        tabela: {
          naglowki: ["Sygnał", "Co zwykle oznacza"],
          wiersze: [
            ["Wycena po jednym zdaniu opisu", "Cena nie opiera się na zakresie, więc później wzrośnie lub zakres zostanie okrojony"],
            ["Brak pytań o użytkowników i cel", "Wykonawca zrealizuje listę funkcji, a nie twoją hipotezę"],
            ["Cena wyraźnie niższa od pozostałych", "Pominięte testy i wdrożenie albo plan dopłat w trakcie"],
            ["Odmowa pokazania wcześniejszych prac lub kontaktu do klienta", "Brak porównywalnych realizacji lub niezadowoleni zamawiający"],
            ["Prawa do kodu zostają u wykonawcy", "Uzależnienie od niego przy każdej zmianie, utrudniona zmiana dostawcy"],
            ["Brak pokazów, „zobaczy pan na końcu”", "Wykonawca odsuwa moment, w którym wyjdą rozbieżności"],
            ["Presja czasu na podpisanie", "Brak miejsca na porównanie ofert"],
          ],
        },
      },
      {
        h: "Przykład: porównanie trzech ofert na jednej specyfikacji",
        p: [
          "Poproś wszystkich o wycenę tego samego opisu zakresu (listy Must i „nie robimy”). Załóżmy trzy oferty na MVP z pięcioma funkcjami: A za 22 000 zł, B za 31 000 zł i C za 48 000 zł. Najtańsza nie musi być najgorsza, ale trzeba zapytać, skąd różnica.",
          "Rozbij każdą na godziny i pozycje. Przyjmijmy, że oferta A ma 120 godzin w sumie, bez testów i wdrożenia, oferta B ma 205 godzin z testami, wdrożeniem i trzymiesięczną gwarancją, a oferta C ma 320 godzin z rozbudowanym projektem graficznym i dwoma dodatkowymi funkcjami spoza listy Must. Po przeliczeniu stawek: A to ok. 183 zł/h, B ok. 151 zł/h, C ok. 150 zł/h.",
          "Wniosek z liczb jest inny niż z ceny: A ma najwyższą stawkę efektywną i najmniejszy zakres. Gdy dodasz do niej testy i wdrożenie (ok. 40 godzin), jej koszt zbliża się do B. C jest droższa głównie przez zakres, którego nie ma w twojej specyfikacji, więc prosisz o wycenę wersji zgodnej z nią.",
        ],
      },
      {
        h: "Płatny etap próbny zamiast umowy na całość",
        p: [
          "Najlepszym sposobem na sprawdzenie wykonawcy jest krótka, płatna praca z jasnym wynikiem: zakres i makiety głównego scenariusza albo jedna działająca funkcja. Przy stawce 150 zł/h (przykład) 20 godzin to 3 000 zł. Za tę kwotę oceniasz jakość pytań, komunikację, tempo i jakość materiałów, zanim zobowiążesz się do kilkudziesięciu tysięcy złotych.",
        ],
        lista: [
          "Ustal z góry kryteria oceny etapu próbnego i termin.",
          "Zadbaj, żeby wynik był twój niezależnie od dalszej współpracy: dokumenty i kod przekazane na piśmie.",
          "Porównaj, czy wykonawca dotrzymał terminu, i jak reagował na uwagi.",
          "Dopiero po tym podpisuj umowę na budowę.",
        ],
      },
      {
        h: "Referencje i portfolio: co naprawdę sprawdzić",
        p: [
          "Lista logotypów na stronie wykonawcy nie jest dowodem. Zwróć uwagę na rzeczy, które da się zweryfikować w kilkanaście minut.",
          "Jeśli wykonawca powołuje się na dużą markę, zapytaj, czy był podwykonawcą większej firmy i czy robił całość, czy fragment. To nie dyskwalifikuje, ale zmienia wartość referencji. Warto też poprosić o krótki opis jednego projektu, który się nie udał, i wyciągnięte wnioski: sposób, w jaki wykonawca o tym mówi, jest lepszą miarą niż lista sukcesów.",
        ],
        lista: [
          "Czy aplikacje z portfolio działają dziś i czy możesz zobaczyć je w użyciu, a nie tylko zrzuty ekranu.",
          "Jaka była w nich rola wykonawcy: całość, część, tylko projekt graficzny?",
          "Czy są podobne do twojej: ten sam typ użytkowników, podobna złożoność, podobny budżet.",
          "Czy dawny klient potwierdzi dotrzymanie terminów i budżetu oraz to, jak wyglądały zmiany w trakcie.",
          "Jak długo wykonawca działa i czy te same osoby pracowały nad projektami z portfolio.",
        ],
        uwaga: "Najlepszą referencją jest klient, który po zakończeniu projektu zlecił wykonawcy kolejny.",
      },
    ],
    faq: [
      { q: "Czy lepiej wybrać freelancera czy firmę?", a: "Zależy od zakresu i ryzyka. Freelancer jest tańszy, ale jedna osoba to pojedynczy punkt awarii. Mała pracownia daje zespół i zastępowalność przy umiarkowanej cenie. Przy każdym wariancie ustal przekazanie kodu i dostępów." },
      { q: "Ile ofert porównać?", a: "Trzy do pięciu na tej samej specyfikacji. Mniej daje zbyt mało punktów odniesienia, a więcej zabiera czas, który lepiej poświęcić na dokładny opis zakresu." },
      { q: "Czy mogę sprawdzić wykonawcę przed podpisaniem umowy?", a: "Tak: poproś o kontakt do poprzedniego klienta, obejrzyj działające aplikacje i zleć płatny etap próbny. Warto też sprawdzić dane firmy w rejestrach, w tym KRS lub CEIDG i NIP." },
      { q: "Co zrobić, gdy współpraca się nie układa w trakcie?", a: "Wykorzystaj zapisy umowy o odbiorach etapowych i prawie do wypowiedzenia z przekazaniem dotychczasowych prac. Dlatego dostęp do kodu i kont od początku jest ważniejszy niż się wydaje." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/umowa-i-prawa-autorskie-mvp", tytul: "Umowa i prawa autorskie przy MVP" },
      { href: "/strefa-wiedzy/ile-kosztuje-mvp", tytul: "Ile kosztuje MVP aplikacji" },
      { href: "/strefa-wiedzy/etapy-budowy-mvp", tytul: "Etapy budowy MVP" },
    ],
    cta: { tytul: "Porównaj oferty na jednej specyfikacji", opis: "Wpisz godziny i pozycje z ofert i zobacz stawki efektywne oraz brakujące elementy.", href: "/narzedzia/porownywarka-ofert-it", przycisk: "Otwórz porównywarkę ofert" },
  },
  {
    slug: "umowa-i-prawa-autorskie-mvp",
    tytul: "Umowa na MVP i prawa autorskie do kodu: co zapisać",
    akcent: "prawa autorskie",
    opis: "Co zapisać w umowie na MVP: zakres, odbiór, pola eksploatacji, przeniesienie praw autorskich, biblioteki open source, gwarancja i dostęp do kodu.",
    lead: "Sama zapłata za aplikację nie przenosi na ciebie praw autorskich do kodu. Przeniesienie wymaga zapisu w umowie na piśmie, z określonymi polami eksploatacji, dlatego umowa na MVP powinna rozstrzygać, kto jest właścicielem kodu, jak przebiega odbiór i co dzieje się po zakończeniu współpracy.",
    klaster: "mvp",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dlaczego zapłata nie wystarczy",
        p: [
          "Kod aplikacji jest utworem w rozumieniu prawa autorskiego, a prawa autorskie majątkowe co do zasady przysługują twórcy, czyli programiście lub firmie, która go zatrudnia na odpowiedniej podstawie. Zapłacenie faktury nie powoduje automatycznego przeniesienia tych praw. Bez właściwego zapisu możesz mieć działającą aplikację, ale nie masz prawa jej dalej rozwijać, sprzedawać ani przekazać innemu wykonawcy.",
          "Ustawa o prawie autorskim i prawach pokrewnych wymaga formy pisemnej dla umowy przenoszącej autorskie prawa majątkowe (art. 53) i stanowi, że umowa obejmuje tylko te pola eksploatacji, które w niej wyszczególniono (art. 41 ust. 2). Pola eksploatacji to sposoby korzystania z utworu: na przykład zwielokrotnianie, modyfikowanie, rozpowszechnianie, udostępnianie online. Jeśli czegoś w umowie nie ma, nie masz do tego prawa. Zawsze potwierdź aktualne brzmienie przepisów z prawnikiem.",
        ],
        uwaga: "Ten tekst jest informacją ogólną i nie zastępuje porady prawnej. Przed podpisaniem umowy na większą kwotę skonsultuj ją z prawnikiem.",
      },
      {
        h: "Dwa modele: przeniesienie praw albo licencja",
        p: [
          "Wykonawca może przenieść na ciebie prawa majątkowe do kodu napisanego dla ciebie albo udzielić licencji, czyli zgody na korzystanie. Wybór wpływa na to, co możesz zrobić po zakończeniu współpracy.",
        ],
        tabela: {
          naglowki: ["Model", "Co zyskujesz", "Na co uważać"],
          wiersze: [
            ["Przeniesienie praw majątkowych", "Jesteś właścicielem kodu, możesz go zmieniać, sprzedawać i oddać innemu zespołowi", "Wymaga pisemnej umowy z wyszczególnionymi polami eksploatacji i momentem przejścia (np. po zapłacie)"],
            ["Licencja wyłączna", "Tylko ty możesz korzystać, ale własność zostaje u wykonawcy", "Zasady wypowiedzenia, zakres terytorialny i czasowy, możliwość sublicencji"],
            ["Licencja niewyłączna", "Tańsza, wykonawca może sprzedawać ten kod innym", "Ryzyko, że twoja przewaga trafi do konkurentów; zwykle nie dla produktu, który ma być unikalny"],
          ],
        },
      },
      {
        h: "Elementy umowy na MVP",
        p: [
          "Poniższa lista dotyczy treści, które w umowie powinny być jasne. Gotowego wzoru tu nie dajemy, bo szczegóły zależą od projektu i powinien je sprawdzić prawnik.",
        ],
        lista: [
          "Zakres prac: odwołanie do specyfikacji z listą Must i listą rzeczy wyłączonych jako załącznik.",
          "Harmonogram i etapy, z kryteriami odbioru każdego z nich (kryteria akceptacji funkcji).",
          "Wynagrodzenie: ryczałt lub stawka, terminy płatności, zasady wyceny zmian zakresu.",
          "Odbiór: ile dni masz na zgłoszenie uwag, jak wygląda poprawa i co oznacza odbiór (czy uruchamia zapłatę i przejście praw).",
          "Prawa autorskie: przeniesienie lub licencja, pola eksploatacji, moment przejścia, prawa zależne (zmiany kodu przez ciebie).",
          "Biblioteki i komponenty zewnętrzne: wykaz oraz rodzaje licencji.",
          "Gwarancja i rękojmia: okres, na co obejmuje, czas reakcji na błędy krytyczne.",
          "Przekazanie kodu, dokumentacji i dostępów po odbiorze, w tym kont w usługach zewnętrznych.",
          "Poufność, a gdy wykonawca widzi dane osobowe, osobna umowa powierzenia przetwarzania.",
          "Zasady rozwiązania umowy i wynik prac na ten moment.",
        ],
      },
      {
        h: "Biblioteki open source i komponenty zewnętrzne",
        p: [
          "Prawie każda aplikacja zawiera cudzy kod: biblioteki, frameworki, gotowe moduły. Ich licencje są różne. Licencje takie jak MIT są bardzo liberalne, a licencje typu GPL mogą nakładać obowiązki, na przykład udostępnienia kodu własnej aplikacji w określonych sytuacjach. Wykonawca nie może przenieść na ciebie praw do cudzych bibliotek, może tylko zapewnić, że ich użycie jest zgodne z licencją.",
          "Dlatego w umowie warto wpisać, że wykonawca wskaże użyte komponenty zewnętrzne i ich licencje oraz że nie użyje komponentów, które ograniczyłyby komercyjne wykorzystanie aplikacji bez twojej zgody.",
        ],
      },
      {
        h: "Przykład: co kosztuje brak zapisu",
        p: [
          "Załóżmy MVP za 31 000 zł, po którym aplikacja zyskuje klientów i chcesz ją rozwijać z innym zespołem. Umowa nie zawierała przeniesienia praw, tylko ogólne „wykonanie aplikacji”. Wykonawca żąda zgody i opłaty za przeniesienie praw. Przyjmijmy, że wycenia ją na 30 procent wartości, czyli 9 300 zł (31 000 × 0,3), a negocjacje trwają kilka tygodni.",
          "To przykładowa wartość rachunkowa, a nie stawka rynkowa. Pokazuje jednak, że brak jednego akapitu w umowie na początku zamienia się w koszt i opóźnienie wtedy, gdy masz najmniejszą siłę negocjacyjną. Zapis o przeniesieniu praw po zapłacie pełnej kwoty kosztuje w negocjacjach początkowych zwykle znacznie mniej.",
        ],
        kroki: [
          "Przed podpisaniem poproś o projekt umowy i sprawdź zapisy o prawach autorskich i odbiorze.",
          "Ustal listę komponentów zewnętrznych i licencji.",
          "Ustal, że przekazanie kodu i dostępów jest warunkiem końcowej płatności.",
          "Przy większej kwocie poproś prawnika o przejrzenie umowy.",
        ],
      },
      {
        h: "Odbiór i gwarancja w praktyce",
        p: [
          "Odbiór to moment, w którym wykonawca przekazuje wynik, a ty potwierdzasz, że spełnia ustalone kryteria. Zwykle uruchamia on płatność i termin gwarancji, więc powinien być opisany precyzyjnie. Zapis „odbiór nastąpi po akceptacji zamawiającego” bez terminu zostawia obie strony w niepewności.",
        ],
        kroki: [
          "Wykonawca zgłasza gotowość do odbioru i udostępnia wersję testową.",
          "Ty sprawdzasz funkcje według kryteriów akceptacji z załącznika i zgłaszasz uwagi na piśmie w uzgodnionym terminie.",
          "Wykonawca poprawia usterki w ustalonym czasie, a ty potwierdzasz poprawki.",
          "Po odbiorze następuje przekazanie kodu i dostępów, końcowa płatność oraz start okresu gwarancji.",
        ],
        uwaga: "Gwarancja dotyczy błędów w zakresie umowy, a nie nowych funkcji. Opisz, co jest błędem, a co zmianą zakresu, i jakie są czasy reakcji dla błędów krytycznych.",
      },
    ],
    faq: [
      { q: "Czy muszę mieć prawa autorskie do kodu, jeśli aplikacja ma tylko działać?", a: "Jeśli planujesz tylko korzystać z aplikacji w obecnej formie, licencja może wystarczyć. Jeśli chcesz zmieniać ją z innym wykonawcą, sprzedać firmę lub przyciągnąć inwestora, prawa majątkowe do kodu mają znaczenie. Inwestorzy zwykle pytają o to w pierwszej kolejności." },
      { q: "Co z kodem napisanym przez podwykonawców wykonawcy?", a: "Wykonawca powinien mieć prawa do kodu od swoich pracowników i podwykonawców i zobowiązać się do ich przeniesienia. Poproś o oświadczenie w umowie, że ma prawa do przekazywanego kodu i że nie narusza praw osób trzecich." },
      { q: "Czy mogę wymagać kodu źródłowego?", a: "Tak, i warto to zapisać wprost: przekazanie kodu źródłowego, dokumentacji uruchomieniowej i dostępów do repozytorium. Bez tego masz aplikację, której nie da się utrzymać bez pierwotnego wykonawcy." },
      { q: "Kiedy potrzebna jest umowa powierzenia przetwarzania danych?", a: "Gdy wykonawca w ramach prac ma dostęp do danych osobowych użytkowników, na przykład w bazie testowej lub produkcyjnej. Wtedy ty jesteś administratorem, a on podmiotem przetwarzającym. Szczegóły to temat dla prawnika lub inspektora ochrony danych." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/jak-wybrac-wykonawce-mvp", tytul: "Jak wybrać wykonawcę MVP" },
      { href: "/strefa-wiedzy/etapy-budowy-mvp", tytul: "Etapy budowy MVP" },
      { href: "/strefa-wiedzy/zakres-mvp", tytul: "Jak ustalić zakres MVP" },
    ],
    cta: { tytul: "Zacznij od opisu zakresu", opis: "Specyfikacja z listą Must i wyłączeń to najważniejszy załącznik do umowy. Rozpisz ją w planerze.", href: "/narzedzia/planer-mvp", przycisk: "Otwórz planer MVP" },
  },
];
