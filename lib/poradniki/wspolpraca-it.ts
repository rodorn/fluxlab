import type { Poradnik } from "./typy";

export const poradnikiWspolpracaIt: Poradnik[] = [
  {
    slug: "time-and-material-czy-stala-cena",
    tytul: "Time and material czy stała cena: co wybrać w projekcie IT",
    akcent: "Time and material",
    opis: "Time and material czy stała cena: kiedy płacisz za godziny, a kiedy za wynik. Rachunek na projekcie 200 godzin przy stawce 150 zł/h i model mieszany z budżetem.",
    lead: "Stała cena sprawdza się, gdy zakres jest znany i niezmienny. Time and material (T&M, rozliczenie za przepracowany czas) wygrywa, gdy zakres się uczy w trakcie pracy. Najczęściej dobry jest model mieszany: etap z ustaloną ceną, potem godziny z limitem.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dwa modele, jedno pytanie: kto nosi ryzyko",
        p: [
          "W stałej cenie (fixed price) wykonawca zobowiązuje się dostarczyć opisany zakres za z góry ustaloną kwotę. Jeśli praca zajmie więcej godzin, niż założył, różnicę pokrywa on. Jeśli mniej, zyskuje. Ryzyko przekroczenia nakładu leży po jego stronie, a ryzyko niewłaściwego zakresu po Twojej: dostajesz dokładnie to, co opisano, nawet jeśli w trakcie okaże się, że potrzebujesz czegoś innego.",
          "W T&M płacisz za faktycznie przepracowane godziny według stawki. Ryzyko przekroczenia nakładu leży po Twojej stronie, ale zyskujesz elastyczność: zakres zmieniasz bez renegocjowania umowy i płacisz tylko za to, co powstało. Dlatego wybór nie dotyczy ceny, tylko tego, które ryzyko łatwiej Ci kontrolować.",
        ],
        tabela: {
          naglowki: ["", "Stała cena", "Time and material"],
          wiersze: [
            ["Budżet", "znany z góry", "szacowany, zależy od godzin"],
            [
              "Zmiana zakresu",
              "aneks i nowa wycena",
              "bieżąco, w ramach priorytetów",
            ],
            ["Ryzyko przekroczenia nakładu", "wykonawca", "zamawiający"],
            [
              "Wycena",
              "zawiera bufor na niewiadome",
              "bez bufora, płacisz za pracę",
            ],
            [
              "Kontrola jakości",
              "odbiór według specyfikacji",
              "bieżący wgląd w raporty i postępy",
            ],
            [
              "Dla kogo",
              "zakres jasny i stabilny",
              "zakres się rozwija, produkt jest uczony",
            ],
          ],
        },
      },
      {
        h: "Rachunek: ten sam projekt w obu modelach",
        p: [
          "Przykład. Założenia: wykonawca szacuje projekt na 200 godzin, stawka 150 zł/h, w trakcie pojawia się 20% zmian zakresu. Wartości są hipotetyczne i służą pokazaniu mechanizmu.",
        ],
        tabela: {
          naglowki: ["Scenariusz", "Stała cena", "T&M"],
          wiersze: [
            [
              "Wycena początkowa",
              "200 h x 150 zł + 25% bufora = 37 500 zł",
              "oszacowanie 200 h = 30 000 zł",
            ],
            ["Praca zajmuje 200 godzin, bez zmian", "37 500 zł", "30 000 zł"],
            [
              "Praca zajmuje 260 godzin (niedoszacowanie)",
              "37 500 zł",
              "39 000 zł",
            ],
            [
              "Zmiana zakresu o 40 godzin (20%)",
              "aneks: +6 000 zł (bez bufora)",
              "+6 000 zł (40 h x 150 zł)",
            ],
            [
              "Wynik przy 260 godzinach i zmianie zakresu",
              "43 500 zł",
              "45 000 zł",
            ],
          ],
          podpis:
            "Stała cena zawiera 25% bufora na ryzyko wykonawcy (200 h x 1,25 = 250 h wyceny). Bufor jest zapisany w cenie, nawet jeśli ryzyko się nie ziści.",
        },
        lista: [
          "Przy dobrze oszacowanym zakresie T&M jest tańszy o wartość bufora, tu o 7 500 zł.",
          "Przy niedoszacowaniu stała cena chroni budżet, ale tylko do granic zakresu.",
          "Przy zmianach zakresu różnica zanika: oba modele płacą za dodatkowe godziny.",
        ],
      },
      {
        h: "Kiedy wybrać stałą cenę",
        p: [
          "Stała cena działa, gdy potrafisz opisać wynik tak, że da się go odebrać bez dyskusji: lista funkcji, przykładowe dane, ekrany, kryteria akceptacji. Typowe przypadki to strona wizytówka, integracja dwóch systemów z udokumentowanym API, migracja danych, prosty moduł z jasnym wejściem i wyjściem.",
          "Warunki: zakres w załączniku do umowy, kryteria odbioru, ustalona liczba rund poprawek i procedura zmian. Bez nich stała cena zamienia się w spór o to, co wchodziło w cenę. Wykonawca, który nie rozumie Twojego zakresu, wycenia go z dużym zapasem lub tnie jakość, żeby się zmieścić.",
        ],
      },
      {
        h: "Kiedy wybrać time and material",
        p: [
          "T&M jest naturalny, gdy budujesz produkt, którego kształt poznajesz przez użycie: aplikacja na zamówienie, MVP, rozwój systemu po wdrożeniu, praca w sprintach (cykle 1 do 2 tygodni z nowym zestawem zadań). Wtedy wycena z góry byłaby zgadywaniem, a zmiana priorytetów jest normą.",
          "Bezpieczniki, które zmniejszają ryzyko: miesięczny limit godzin lub budżet, cotygodniowe raporty z podziałem na zadania, prawo do zatrzymania prac przy osiągnięciu limitu, spotkanie podsumowujące co sprint. Szczegóły raportowania opisujemy w tekście o rozliczaniu godzin.",
        ],
      },
      {
        h: "Model mieszany: etap stały, potem godziny",
        p: [
          "Wiele projektów dzieli się na dwie fazy. Pierwsza to rozpoznanie: warsztat, specyfikacja, prototyp lub makiety, wycena kolejnych etapów, za ustaloną, niewielką kwotę. Dopiero po niej, mając dokument, możesz wybrać model dla właściwej budowy: stała cena dla części dobrze zdefiniowanych i T&M z limitem dla reszty.",
          "Zaleta: za niewielki koszt kupujesz wiedzę o prawdziwym zakresie i kilka porównywalnych ofert na etap budowy. Wada: wymaga dwóch decyzji zamiast jednej, więc projekt startuje o kilka dni później.",
        ],
        kroki: [
          "Zamów etap rozpoznania za stałą cenę (specyfikacja, prototyp, wycena).",
          "Podziel zakres na części: pewne (stała cena) i niepewne (T&M z limitem).",
          "Ustal limit godzin na miesiąc i zasadę zatrzymania przy 80% limitu.",
          "Co sprint porównuj postęp z budżetem i decyduj o priorytetach.",
        ],
        uwaga:
          "Pytanie kontrolne przed wyborem: czy za miesiąc będę wiedział więcej o tym, czego potrzebuję? Jeśli tak, unikaj sztywnego zakresu.",
      },
    ],
    faq: [
      {
        q: "Który model jest tańszy?",
        a: "Przy dobrze oszacowanym zakresie zwykle T&M, bo nie płacisz bufora na ryzyko. Przy niepewnym zakresie stała cena bywa tańsza w skutkach, bo chroni budżet, ale zmiany są wyceniane osobno.",
      },
      {
        q: "Jak zabezpieczyć się przy T&M przed rosnącymi kosztami?",
        a: "Ustal limit godzin na miesiąc, wymagaj tygodniowych raportów i zapisz prawo do wstrzymania prac po przekroczeniu 80% limitu. Dodatkowo zatwierdzaj większe zadania przed rozpoczęciem.",
      },
      {
        q: "Czy stała cena oznacza brak dopłat?",
        a: "Nie, oznacza brak dopłat za zakres opisany w umowie. Zmiany spoza zakresu, dodatkowe rundy poprawek i nowe funkcje są wyceniane osobno, jeśli umowa tak przewiduje.",
      },
      {
        q: "Co jeśli wykonawca zawyża liczbę godzin?",
        a: "Wymagaj raportów z opisem zadań, a przy wątpliwościach porównaj wynik z oszacowaniem. Umowa powinna dawać Ci prawo wglądu w zapisy czasu pracy i spór rozstrzygać na ich podstawie.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/rozliczanie-godzin-programistow",
        tytul: "Rozliczanie godzin programistów",
      },
      {
        href: "/strefa-wiedzy/jak-porownywac-oferty-it",
        tytul: "Jak porównywać oferty IT",
      },
      { href: "/strefa-wiedzy/czym-jest-mvp", tytul: "Czym jest MVP i czym nie jest" },
    ],
    cta: {
      tytul: "Policz wycenę projektu",
      opis: "Kalkulator wyceny pokaże widełki godzin i kosztu dla Twojego zakresu, zanim wybierzesz model rozliczenia.",
      href: "/kalkulator-wyceny",
      przycisk: "Otwórz kalkulator wyceny",
    },
  },
  {
    slug: "umowa-b2b-z-programista",
    tytul: "Umowa B2B z programistą: co powinna zawierać i czego unikać",
    akcent: "Umowa B2B",
    opis: "Umowa B2B z programistą: zakres usług, prawa autorskie, poufność, rozliczenie i ryzyko uznania za etat. Lista zapisów i przykład kosztu miesięcznego.",
    lead: "Umowa B2B (współpraca z samozatrudnionym programistą) zamiast etatu jest legalna, ale musi opisywać usługę, a nie pracę pod kierownictwem. Kluczowe zapisy dotyczą zakresu, praw do kodu, poufności i sposobu rozliczania.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "B2B a etat: czym różni się usługa od pracy",
        p: [
          "Przy B2B zlecasz usługę firmie prowadzonej przez programistę. Nie jest on Twoim pracownikiem: sam organizuje czas, odpowiada za narzędzia i rozliczenia podatkowe, wystawia faktury i może pracować dla innych. W zamian dostajesz elastyczność i brak kosztów pracodawcy, ale tracisz prawo wydawania poleceń służbowych.",
          "Granica jest istotna, bo cechy stosunku pracy opisuje art. 22 § 1 Kodeksu pracy: wykonywanie pracy pod kierownictwem pracodawcy, w miejscu i czasie przez niego wyznaczonym, za wynagrodzeniem. O tym, czy to etat, decyduje faktyczny sposób współpracy, a nie nazwa umowy. Ryzyko uznania B2B za ukryty etat rośnie, gdy programista ma stałe godziny, narzucony czas pracy, urlopy do akceptacji i brak innych klientów.",
        ],
        uwaga:
          "To ogólna informacja, nie porada prawna. Przy współpracy stałej, na pełen wymiar i przez wiele lat, skonsultuj układ z prawnikiem lub doradcą podatkowym.",
      },
      {
        h: "Zapisy, które powinna zawierać umowa",
        p: [
          "Poniższa lista porządkuje elementy typowe dla umowy o współpracy z programistą. Szczegółowe sformułowania dopasuj z prawnikiem.",
        ],
        lista: [
          "strony i przedmiot: opis usługi (np. rozwój modułu, utrzymanie systemu), a nie „wykonywanie poleceń”",
          "zakres i sposób rozliczenia: stawka godzinowa, miesięczny ryczałt albo cena za wynik, z limitem godzin",
          "czas i miejsce pracy: dowolne, z ustalonymi oknami dostępności na spotkania",
          "prawa autorskie do kodu: przeniesienie na zamawiającego z wymienionymi polami eksploatacji, zob. osobny tekst",
          "poufność i dane: zobowiązanie do zachowania tajemnicy, zasady dostępów, ochrona danych osobowych",
          "podwykonawcy i zastępstwo: czy programista może skorzystać z pomocy innej osoby",
          "okres i wypowiedzenie: np. 30 dni, z obowiązkiem przekazania pracy",
          "odpowiedzialność i ubezpieczenie: limity, wady kodu, OC",
          "zakaz konkurencji: jeśli w ogóle, to ograniczony i uzasadniony",
        ],
      },
      {
        h: "Rozliczenie: stawka godzinowa, ryczałt czy rezultat",
        p: [
          "Stawka godzinowa jest najprostsza i daje elastyczność, ale wymaga raportowania czasu. Miesięczny ryczałt za ustalony wymiar dostępności (np. 80 godzin) upraszcza fakturowanie, lecz wymaga zasady na niewykorzystane i nadmiarowe godziny. Cena za rezultat (stała) pasuje do jasno opisanych zadań.",
          "W umowie wskaż, do którego dnia miesiąca programista wystawia fakturę, jakie ma terminy płatności i jaki raport czasu dołącza. Ustal, czy godziny nadliczbowe wymagają Twojej zgody z góry.",
        ],
      },
      {
        h: "Rachunek: ile kosztuje programista na B2B w miesiącu",
        p: [
          "Przykład. Założenia: stawka 130 zł netto za godzinę, 120 godzin miesięcznie, programista jest czynnym podatnikiem VAT i wystawia faktury.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Obliczenie", "Kwota"],
          wiersze: [
            ["Wartość netto faktury", "120 h x 130 zł", "15 600 zł"],
            ["VAT 23%", "15 600 zł x 0,23", "3 588 zł"],
            ["Brutto do zapłaty", "", "19 188 zł"],
            [
              "Koszt dla firmy będącej płatnikiem VAT",
              "netto, VAT jest odliczany",
              "15 600 zł",
            ],
            [
              "Koszty dodatkowe po stronie zamawiającego",
              "narzędzia, licencje, dostępy",
              "wg potrzeb",
            ],
          ],
          podpis:
            "Przy etacie dochodzą składki pracodawcy (około 20% ponad wynagrodzenie brutto), urlop i zwolnienia. Pełne porównanie opisuje tekst o koszcie rekrutacji i outsourcingu.",
        },
      },
      {
        h: "Czego unikać",
        p: [
          "Najczęstsze potknięcia w umowach B2B z programistami to: umowa zawarta „na czas nieokreślony” z miesięcznym wynagrodzeniem niezależnym od wyniku, brak zapisu o prawach autorskich (wtedy prawa do kodu mogą zostać u programisty), zapis zobowiązujący do pracy w godzinach 9 do 17 w biurze oraz brak procedury przekazania pracy po zakończeniu.",
          "Pamiętaj też o zasadzie, że umowa o przeniesienie praw wymaga formy pisemnej. Samo zapłacenie za pracę nie oznacza przeniesienia praw do kodu, jeśli umowa tego nie rozstrzyga.",
        ],
        kroki: [
          "Opisz usługę i wynik, a nie czas obecności.",
          "Wpisz prawa autorskie z polami eksploatacji i momentem przejścia.",
          "Dodaj poufność, zasady dostępu i obowiązek przekazania kodu.",
          "Ustal rozliczenie, raport czasu i limit miesięczny.",
          "Zadbaj o wypowiedzenie i przekazanie pracy.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy umowa B2B może zostać uznana za umowę o pracę?",
        a: "Tak, jeśli faktyczny sposób współpracy ma cechy stosunku pracy (podporządkowanie, stały czas i miejsce, brak własnej organizacji pracy). Nazwa umowy nie rozstrzyga. Warto zadbać, by usługa była opisana jako rezultat i by programista sam organizował pracę.",
      },
      {
        q: "Czy programista na B2B może mieć innych klientów?",
        a: "Zwykle tak, to jedna z cech samozatrudnienia. Zakaz konkurencji można zapisać, ale powinien być ograniczony i uzasadniony, bo zbyt szeroki obniża wiarygodność układu i bywa nieskuteczny.",
      },
      {
        q: "Kto ponosi odpowiedzialność za błędy w kodzie?",
        a: "Zależy od umowy. Warto zapisać zakres odpowiedzialności, okres usuwania błędów po oddaniu pracy (np. 30 do 90 dni) i ewentualne ubezpieczenie OC wykonawcy.",
      },
      {
        q: "Jak ustalić stawkę godzinową?",
        a: "Porównaj stawki rynkowe dla danej technologii i poziomu doświadczenia z kilku źródeł, a następnie przelicz, ile produktywnych godzin otrzymasz w miesiącu. Stawka to tylko część kosztu, liczy się także wydajność.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/prawa-autorskie-do-kodu",
        tytul: "Prawa autorskie do kodu",
      },
      {
        href: "/strefa-wiedzy/rekrutacja-czy-outsourcing-programisty",
        tytul: "Rekrutacja czy outsourcing",
      },
      {
        href: "/narzedzia/etat-b2b-outsourcing",
        tytul: "Porównanie: etat, B2B, outsourcing",
      },
    ],
    cta: {
      tytul: "Porównaj koszt etatu, B2B i outsourcingu",
      opis: "Wpisz stawki i wymiar pracy, a narzędzie policzy koszt całkowity w każdym modelu.",
      href: "/narzedzia/etat-b2b-outsourcing",
      przycisk: "Otwórz porównanie",
    },
  },
  {
    slug: "prawa-autorskie-do-kodu",
    tytul: "Prawa autorskie do kodu przy outsourcingu: co zapisać w umowie",
    akcent: "Prawa autorskie do kodu",
    opis: "Prawa autorskie do kodu przy outsourcingu: kto jest właścicielem, jak zapisać przeniesienie, pola eksploatacji, open source i licencje. Lista zapisów do umowy.",
    lead: "Zapłata za pracę programisty nie przenosi na Ciebie praw autorskich do kodu. Prawa przechodzą dopiero na podstawie pisemnej umowy, która wymienia pola eksploatacji. Bez tego możesz korzystać z kodu, ale nie zawsze możesz go zmieniać i przekazywać dalej.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Kto jest właścicielem kodu, który zamówiłeś",
        p: [
          "Program komputerowy jest w polskim prawie chroniony jak utwór literacki. Autorskie prawa majątkowe powstają po stronie twórcy, czyli osoby, która napisała kod. Zapłata nie zmienia tego automatycznie. Wyjątkiem jest stosunek pracy: przy umowie o pracę pracodawca z mocy ustawy nabywa majątkowe prawa do programu stworzonego przez pracownika w ramach obowiązków. Przy B2B, umowie o dzieło lub współpracy z agencją takiego automatu nie ma.",
          "To oznacza, że po zakończeniu projektu firma, która płaciła za kod, może mieć jedynie milczącą licencję na korzystanie, o niejasnym zakresie. Tymczasem potrzebujesz zwykle więcej: prawa do modyfikacji, rozwijania przez innych wykonawców, przeniesienia do innego hostingu i, przy sprzedaży firmy, przekazania nabywcy.",
        ],
        uwaga:
          "Przeniesienie autorskich praw majątkowych wymaga formy pisemnej i obejmuje tylko pola eksploatacji wskazane w umowie. Ogólne „wszystkie prawa” bywa niewystarczające.",
      },
      {
        h: "Przeniesienie praw czy licencja",
        p: [
          "Masz dwa sposoby uregulowania praw: przeniesienie (stajesz się właścicielem praw majątkowych) albo licencję (wykonawca zostaje właścicielem, a Ty możesz korzystać na ustalonych zasadach). Wybór zależy od tego, czy kod jest dla Ciebie unikalny, czy to produkt wykonawcy.",
        ],
        tabela: {
          naglowki: ["", "Przeniesienie praw", "Licencja"],
          wiersze: [
            ["Kto jest właścicielem", "zamawiający", "wykonawca"],
            [
              "Zmiany i rozwój przez innych",
              "tak",
              "tylko jeśli licencja pozwala",
            ],
            [
              "Sprzedaż firmy",
              "prawa idą z firmą",
              "zależy od zgody wykonawcy",
            ],
            [
              "Cena",
              "wyższa, bo wykonawca rezygnuje z ponownej sprzedaży",
              "niższa",
            ],
            [
              "Typowy przypadek",
              "aplikacja na zamówienie",
              "gotowy komponent, platforma, szablon",
            ],
          ],
        },
      },
      {
        h: "Pola eksploatacji i moment przejścia",
        p: [
          "Pola eksploatacji to sposoby korzystania z utworu, które musisz wymienić w umowie. Dla programu typowe obejmują: trwałe lub czasowe zwielokrotnianie (kopiowanie, instalacja), tłumaczenie, adaptację, zmiany i opracowania (rozwój kodu), publikację w internecie, rozpowszechnianie oraz udostępnianie użytkownikom, w tym w modelu usługi.",
          "Ustal też moment przejścia: często „z chwilą zapłaty całości wynagrodzenia”, a do tego czasu wykonawca udziela licencji na korzystanie. To uczciwy układ: wykonawca ma zabezpieczenie, a Ty możesz korzystać na bieżąco. Zapisz także, że przeniesienie dotyczy kodu źródłowego, dokumentacji i materiałów pomocniczych, nie tylko plików skompilowanych.",
        ],
        kroki: [
          "Wymień pola eksploatacji (zwielokrotnianie, modyfikacje, publikacja, rozpowszechnianie).",
          "Określ zakres terytorialny (świat) i czasowy (bez ograniczeń).",
          "Wskaż moment przejścia (po odbiorze lub po zapłacie).",
          "Dodaj zgodę na wykonywanie praw zależnych (rozwój kodu).",
          "Dodaj zobowiązanie do przekazania kodu źródłowego i dostępów.",
        ],
      },
      {
        h: "Kod open source i cudze komponenty",
        p: [
          "Nowoczesne oprogramowanie składa się głównie z cudzych bibliotek, zwykle na licencjach otwartych (MIT, Apache 2.0, GPL i inne). Wykonawca nie może przenieść na Ciebie praw do cudzego komponentu, może tylko wskazać licencję, na której go używa. Różnią się one wymaganiami: MIT i Apache są liberalne, a licencje typu GPL mogą wymagać udostępnienia własnego kodu przy dystrybucji.",
          "Zażądaj w umowie listy użytych komponentów z licencjami (tak zwany SBOM, czyli spis składników oprogramowania) i oświadczenia, że wykonawca nie użył kodu na licencjach niezgodnych z Twoim sposobem użycia. Dotyczy to też kodu generowanego przez narzędzia AI: ustal, czy dopuszczasz ich użycie i jak wykonawca odpowiada za zgodność z licencjami.",
        ],
      },
      {
        h: "Co zapisać w umowie: lista kontrolna",
        p: [
          "Poniższa lista jest szkicem do rozmowy z prawnikiem, nie gotowym wzorem.",
        ],
        lista: [
          "przeniesienie majątkowych praw autorskich do kodu, dokumentacji i projektów z wymienionymi polami eksploatacji",
          "moment przejścia praw i licencja tymczasowa do czasu zapłaty",
          "zezwolenie na wykonywanie praw zależnych i przekazanie ich dalej",
          "oświadczenie, że wykonawca ma prawa do przekazywanych elementów",
          "wykaz komponentów open source i cudzych licencji",
          "przekazanie kodu źródłowego, repozytorium i dokumentacji z odbiorem",
          "wykorzystanie wiedzy ogólnej: wykonawca może używać własnego know-how, ale nie Twojego kodu ani danych",
          "poufność i brak prawa do ponownej sprzedaży Twojego rozwiązania",
        ],
        uwaga:
          "Ten tekst ma charakter informacyjny. Przy aplikacji kluczowej dla firmy omów zapisy z prawnikiem od prawa własności intelektualnej.",
      },
    ],
    faq: [
      {
        q: "Czy zapłata za kod oznacza, że jest mój?",
        a: "Nie automatycznie. Prawa autorskie przechodzą na podstawie pisemnej umowy, nie samej płatności. Bez umowy możesz mieć tylko ograniczone prawo korzystania, a twórca zostaje właścicielem.",
      },
      {
        q: "Czy pracownik przenosi prawa do kodu na pracodawcę?",
        a: "Przy umowie o pracę pracodawca z mocy ustawy nabywa autorskie prawa majątkowe do programu stworzonego w ramach obowiązków pracowniczych. Przy B2B, zleceniu i dziele trzeba to zapisać w umowie.",
      },
      {
        q: "Co z kodem, który wykonawca napisał dla innych klientów?",
        a: "Pozostaje jego własnością, chyba że umowa stanowi inaczej. W umowie rozdziel Twój kod od istniejących komponentów wykonawcy i opisz licencję na te ostatnie.",
      },
      {
        q: "Czy muszę dostać kod źródłowy?",
        a: "Tak, jeśli planujesz samodzielny rozwój lub zmianę wykonawcy. Zapisz w umowie przekazanie repozytorium, dokumentacji i instrukcji uruchomienia, bo sam plik wykonywalny nie wystarcza.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/umowa-b2b-z-programista",
        tytul: "Umowa B2B z programistą",
      },
      {
        href: "/strefa-wiedzy/umowa-na-strone-internetowa",
        tytul: "Umowa na stronę internetową",
      },
      { href: "/narzedzia/planer-mvp", tytul: "Planer MVP" },
    ],
    cta: {
      tytul: "Aplikacja na zamówienie z kodem w Twoich rękach",
      opis: "Kod, repozytorium i dostępy przekazujemy po odbiorze. Zaplanuj zakres i koszt w kalkulatorze.",
      href: "/kalkulator-wyceny",
      przycisk: "Wyceń aplikację",
    },
  },
  {
    slug: "nearshore-offshore-onshore",
    tytul: "Nearshore, offshore, onshore: gdzie szukać programistów",
    akcent: "Nearshore, offshore, onshore",
    opis: "Nearshore, offshore, onshore: czym się różnią, jak liczyć koszt z różnicą stref czasowych i komunikacją. Tabela porównawcza i rachunek efektywnej stawki.",
    lead: "Onshore to wykonawca w Twoim kraju, nearshore w pobliskim (z podobną strefą czasową), offshore w odległym. Niższa stawka za godzinę nie oznacza niższego kosztu projektu: liczy się efektywna cena godziny użytecznej pracy.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Trzy modele lokalizacji",
        p: [
          "Podział dotyczy odległości między Tobą a zespołem. Z perspektywy polskiej firmy: onshore to wykonawca w Polsce, nearshore to kraje Europy Środkowo-Wschodniej, Unii Europejskiej i sąsiedztwo, w których różnica strefy czasowej wynosi najwyżej 1 do 2 godzin, a offshore to odległe regiony, np. Azja Południowa, z różnicą kilku godzin.",
          "Kluczowe nie jest samo położenie, ale to, ile godzin pracy zespołu pokrywa się z Twoimi, jak łatwo się porozumieć (język, kultura pracy) i jaki prawny reżim obowiązuje: prawo właściwe, ochrona danych, egzekucja umów i podatki.",
        ],
        tabela: {
          naglowki: ["", "Onshore", "Nearshore", "Offshore"],
          wiersze: [
            [
              "Strefa czasowa",
              "ta sama",
              "różnica 0 do 2 h",
              "różnica 3 do 9 h i więcej",
            ],
            [
              "Komunikacja",
              "język ojczysty, spotkania na miejscu",
              "zwykle angielski, wideo",
              "angielski, ograniczone nakładanie godzin",
            ],
            ["Stawka godzinowa", "najwyższa", "pośrednia", "najniższa"],
            [
              "Prawo i dane",
              "polskie, RODO",
              "często UE, RODO lub zbliżone",
              "dodatkowe wymagania przy przekazywaniu danych poza EOG",
            ],
            [
              "Kontrola i szybkość reakcji",
              "najlepsza",
              "dobra",
              "wymaga procesów i dokumentacji",
            ],
            [
              "Dla kogo",
              "projekty z dużą liczbą niewiadomych",
              "stałe zespoły, rozwój produktu",
              "dobrze opisane, powtarzalne zadania",
            ],
          ],
        },
      },
      {
        h: "Rachunek: efektywna stawka z kosztem komunikacji",
        p: [
          "Niższa stawka bywa pozorna, jeśli zespół potrzebuje więcej czasu na zrozumienie zadań, a poprawki wracają po kilku dniach. Przykład ilustruje mechanizm. Założenia: zadanie wymaga 100 godzin pracy produktywnej, a koszt koordynacji (spotkania, wyjaśnienia, poprawki) po stronie zamawiającego liczymy przy stawce 150 zł/h. Wartości są hipotetyczne.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Onshore", "Nearshore", "Offshore"],
          wiersze: [
            ["Stawka wykonawcy", "160 zł/h", "110 zł/h", "70 zł/h"],
            ["Godziny wykonawcy (z poprawkami)", "100", "115", "140"],
            ["Koszt wykonawcy", "16 000 zł", "12 650 zł", "9 800 zł"],
            ["Godziny koordynacji po Twojej stronie", "10", "15", "30"],
            [
              "Koszt koordynacji (150 zł/h)",
              "1 500 zł",
              "2 250 zł",
              "4 500 zł",
            ],
            ["Razem", "17 500 zł", "14 900 zł", "14 300 zł"],
            [
              "Efektywna cena godziny pracy produktywnej",
              "175 zł",
              "149 zł",
              "143 zł",
            ],
          ],
          podpis:
            "Różnica między onshore a offshore z 56% na stawce kurczy się do około 18% w koszcie całkowitym. Przy gorszej organizacji lub większej liczbie poprawek offshore może wyjść drożej.",
        },
      },
      {
        h: "Strefa czasowa i okno wspólnej pracy",
        p: [
          "Prosty test: ile godzin dziennie dwie strony są jednocześnie w pracy? Zespół w Indiach (UTC+5:30) pracuje o 3,5 do 4,5 godziny wcześniej niż polski (różnica zależy od zmiany czasu). Przy pracy 9 do 17 wspólne okno to zaledwie 1 do 2 godzin lub pracę przesuwa się o kilka godzin. Zespoły w sąsiednich krajach mają zwykle 7 do 8 godzin wspólnych.",
          "Krótkie okno wspólne wydłuża każdą pętlę pytanie-odpowiedź do doby. Przy zadaniach wymagających kilku iteracji dziennie to dominujący koszt. Przy zadaniach opisanych dokładnie i odbieranych raz dziennie bywa akceptowalne.",
        ],
        lista: [
          "ustal minimum 3 do 4 godzin wspólnej pracy dziennie",
          "ustal jedno stałe spotkanie dzienne i jedno przegląd tygodniowy",
          "wymagaj pisemnych opisów zadań, żeby nie zależeć od czasu rozmowy",
        ],
      },
      {
        h: "Ryzyka: prawo, dane i bezpieczeństwo",
        p: [
          "Przekazanie danych osobowych poza Europejski Obszar Gospodarczy wymaga podstawy z rozdziału V RODO (np. decyzji stwierdzającej odpowiedni poziom ochrony lub standardowych klauzul umownych). Dla zespołu pracującego na danych klientów to realny wymóg, a nie formalność. Do rozważenia jest też ochrona tajemnicy przedsiębiorstwa i możliwość dochodzenia roszczeń w innym kraju.",
          "Z tego powodu dane produkcyjne warto udostępniać zespołowi zewnętrznemu tylko w minimalnym zakresie, a pracę prowadzić na danych testowych lub zanonimizowanych. Kwestie dostępów opisuje tekst o onboardingu.",
        ],
        uwaga:
          "Wybór miejsca nie zastępuje umowy. Niezależnie od lokalizacji zadbaj o prawa autorskie, poufność i przekazanie kodu.",
      },
      {
        h: "Jak wybrać lokalizację do projektu",
        p: [
          "Zacznij od charakteru pracy, nie od cennika. Projekt z niepewnym zakresem i częstymi zmianami priorytetów wymaga bliskiej komunikacji, więc onshore lub nearshore. Rozwój dobrze opisanego produktu, zadania testowe czy migracje mogą iść do zespołu o niższej stawce, jeśli masz dokumentację i dobrego opiekuna po swojej stronie.",
        ],
        kroki: [
          "Oceń, jak dobrze potrafisz opisać zadania na piśmie.",
          "Policz efektywną stawkę z kosztem koordynacji, tak jak w tabeli powyżej.",
          "Sprawdź okno wspólnej pracy i język.",
          "Zadbaj o aspekty prawne: dane, prawa autorskie, jurysdykcja.",
          "Zacznij od małego, płatnego pilota (np. 20 do 40 godzin) i oceń jakość zanim zwiększysz zakres.",
        ],
      },
    ],
    faq: [
      {
        q: "Co to jest nearshore?",
        a: "To zlecanie prac zespołowi w pobliskim kraju o zbliżonej strefie czasowej i kulturze pracy. Dla polskich firm zwykle chodzi o kraje Europy Środkowo-Wschodniej lub Unii Europejskiej.",
      },
      {
        q: "Czy offshore zawsze jest tańszy?",
        a: "Stawka jest niższa, ale koszt całkowity zależy od poprawek, koordynacji i czasu oczekiwania. Przy słabo opisanym zakresie różnica może zniknąć lub się odwrócić.",
      },
      {
        q: "Czy mogę przekazać zespołowi z Indii dane klientów?",
        a: "Wymaga to podstawy prawnej dla przekazania danych poza EOG i odpowiednich zabezpieczeń. Zwykle bezpieczniej jest pracować na danych testowych. Szczegóły omów z prawnikiem lub inspektorem ochrony danych.",
      },
      {
        q: "Od czego zacząć współpracę z nowym zespołem?",
        a: "Od krótkiego, płatnego pilota na prawdziwym zadaniu, 20 do 40 godzin. Oceniasz jakość kodu, komunikację i terminowość zanim zobowiążesz się do dłuższej umowy.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/rekrutacja-czy-outsourcing-programisty",
        tytul: "Rekrutacja czy outsourcing",
      },
      {
        href: "/strefa-wiedzy/jak-porownywac-oferty-it",
        tytul: "Jak porównywać oferty IT",
      },
      {
        href: "/strefa-wiedzy/onboarding-zewnetrznego-programisty",
        tytul: "Onboarding zewnętrznego programisty",
      },
    ],
    cta: {
      tytul: "Porównaj oferty IT w jednej tabeli",
      opis: "Wpisz stawki, godziny i koszty dodatkowe, a narzędzie policzy realny koszt każdej oferty.",
      href: "/narzedzia/porownywarka-ofert-it",
      przycisk: "Otwórz porównywarkę",
    },
  },
  {
    slug: "staff-augmentation-a-outsourcing-projektu",
    tytul: "Staff augmentation a outsourcing projektu: różnice i wybór",
    akcent: "Staff augmentation",
    opis: "Staff augmentation to wynajęcie programistów do Twojego zespołu, outsourcing projektu to zlecenie wyniku. Porównanie odpowiedzialności, kosztu i zarządzania.",
    lead: "W staff augmentation wynajmujesz ludzi i sam nimi kierujesz. W outsourcingu projektu kupujesz rezultat, a organizacją pracy zajmuje się wykonawca. Różnica to nie cena, tylko to, kto odpowiada za wynik.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dwa modele współpracy w skrócie",
        p: [
          "Staff augmentation (rozszerzenie zespołu) polega na tym, że zewnętrzny programista lub kilku programistów dołącza do Twojego zespołu na określony czas. Przydzielasz im zadania, nadajesz priorytety i oceniasz pracę. Dostawca odpowiada za ich dostępność, umowę i kompetencje deklarowane w ofercie, ale nie za wynik projektu.",
          "W outsourcingu projektu zlecasz wykonanie opisanego rezultatu: system, moduł, integracja. Wykonawca organizuje zespół, proces i testy, a Ty odbierasz wynik. Odpowiada za jakość i termin, w granicach umowy.",
        ],
        tabela: {
          naglowki: ["", "Staff augmentation", "Outsourcing projektu"],
          wiersze: [
            ["Co kupujesz", "czas i kompetencje ludzi", "rezultat"],
            ["Kto zarządza pracą", "Ty", "wykonawca"],
            ["Odpowiedzialność za wynik", "Twoja", "wykonawcy (wg umowy)"],
            [
              "Rozliczenie",
              "godziny lub miesięczna stawka",
              "stała cena lub T&M z celem",
            ],
            [
              "Wymagania wobec Ciebie",
              "lider techniczny, proces, backlog",
              "dobra specyfikacja i odbiory",
            ],
            [
              "Elastyczność skali",
              "wysoka, zmiana liczby osób",
              "zmiana zakresu przez aneks",
            ],
          ],
        },
      },
      {
        h: "Kiedy wybrać staff augmentation",
        p: [
          "Ten model pasuje, gdy masz własny zespół i kompetencje zarządcze, a brakuje Ci rąk lub wąskiej specjalizacji: dodatkowy programista backendu na pół roku, specjalista od integracji, tester. Pozwala zachować wiedzę o produkcie wewnątrz firmy, bo kod i decyzje pozostają pod Twoją kontrolą.",
          "Warunek: ktoś po Twojej stronie musi nadawać zadania, robić przeglądy kodu i dbać o jakość. Jeśli takiej osoby nie ma, wynajęty programista pracuje bez kierunku, a koszt zarządzania i tak ponosisz, tylko nieformalnie.",
        ],
      },
      {
        h: "Kiedy wybrać outsourcing projektu",
        p: [
          "Outsourcing pasuje, gdy nie masz zespołu technicznego albo projekt jest jednorazowy: aplikacja, sklep, integracja. Płacisz za wynik, a ryzyko organizacji pracy przejmuje wykonawca. Wymaga jednak jasnej specyfikacji, kryteriów odbioru i umowy chroniącej prawa do kodu.",
          "Niewłaściwy wybór kosztuje: staff augmentation bez lidera daje chaos, a outsourcing przy niejasnym zakresie daje spór o to, co było w cenie.",
        ],
      },
      {
        h: "Rachunek: dwa scenariusze dla tego samego zadania",
        p: [
          "Zadanie: zbudować moduł integracji z systemem magazynowym. Założenia: staff augmentation, programista za 140 zł/h, 3 miesiące po 120 godzin, a Twój lider poświęca 20% czasu (około 24 godziny miesięcznie) przy stawce wewnętrznej 120 zł/h. Outsourcing: stała cena za moduł 70 000 zł. Wartości są przykładem.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Staff augmentation", "Outsourcing projektu"],
          wiersze: [
            ["Praca programisty", "3 x 120 h x 140 zł = 50 400 zł", "w cenie"],
            [
              "Zarządzanie po Twojej stronie",
              "3 x 24 h x 120 zł = 8 640 zł",
              "około 20 h odbiorów: 2 400 zł",
            ],
            [
              "Ryzyko przekroczenia czasu",
              "po Twojej stronie",
              "po stronie wykonawcy, w cenie",
            ],
            ["Razem", "59 040 zł", "72 400 zł"],
          ],
          podpis:
            "Różnica 13 360 zł to w przybliżeniu cena przeniesienia ryzyka i organizacji pracy na wykonawcę. Nie jest to reguła rynkowa.",
        },
      },
      {
        h: "Pytania przed decyzją",
        p: ["Odpowiedz na cztery pytania, a wybór zwykle staje się oczywisty."],
        kroki: [
          "Czy mam osobę, która ma czas i kompetencje, by kierować pracą programisty?",
          "Czy zakres da się opisać na tyle dokładnie, by odebrać wynik według kryteriów?",
          "Czy potrzebuję wiedzy o systemie wewnątrz firmy po zakończeniu pracy?",
          "Czy projekt jest jednorazowy, czy będzie rozwijany przez lata?",
        ],
        uwaga:
          "Wiele firm łączy modele: outsourcing zbudowania podstaw, potem rozwój własnym zespołem z pomocą staff augmentation.",
      },
    ],
    faq: [
      {
        q: "Czym różni się staff augmentation od zatrudnienia freelancera?",
        a: "Freelancer to pojedyncza osoba z własną umową. Staff augmentation to usługa dostawcy, który zapewnia dobór, zastępstwo i ciągłość, co zmniejsza ryzyko, gdy ktoś odejdzie, ale zwykle kosztuje więcej godzinowo.",
      },
      {
        q: "Kto odpowiada za jakość kodu w staff augmentation?",
        a: "W praktyce Ty, bo kierujesz pracą i robisz przeglądy kodu. Dostawca odpowiada za zgodność kompetencji z ofertą i dostępność osoby, nie za wynik projektu.",
      },
      {
        q: "Czy outsourcing projektu jest bezpieczniejszy?",
        a: "Przenosi ryzyko organizacyjne na wykonawcę, ale wymaga dobrej specyfikacji i odbiorów. Przy niejasnym zakresie ryzykiem staje się spór o to, co wchodziło w cenę.",
      },
      {
        q: "Jaki zespół jest potrzebny po Twojej stronie?",
        a: "Przy staff augmentation przynajmniej lider techniczny lub właściciel produktu z czasem na codzienne ustalenia. Przy outsourcingu wystarczy właściciel produktu, który decyduje o priorytetach i odbiera wyniki.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/time-and-material-czy-stala-cena",
        tytul: "Time and material czy stała cena",
      },
      {
        href: "/strefa-wiedzy/rekrutacja-czy-outsourcing-programisty",
        tytul: "Rekrutacja czy outsourcing",
      },
      {
        href: "/strefa-wiedzy/umowa-b2b-z-programista",
        tytul: "Umowa B2B z programistą",
      },
    ],
    cta: {
      tytul: "Zaplanuj zakres przed wyborem modelu",
      opis: "Planer MVP pomoże spisać zakres, który wykonawca wyceni jako projekt lub który przydzielisz własnemu zespołowi.",
      href: "/narzedzia/planer-mvp",
      przycisk: "Otwórz planer MVP",
    },
  },
  {
    slug: "rekrutacja-czy-outsourcing-programisty",
    tytul: "Rekrutacja programisty czy outsourcing: koszt całkowity",
    akcent: "koszt całkowity",
    opis: "Rekrutacja programisty czy outsourcing: koszt całkowity etatu 16 000 zł brutto i próg opłacalności około 1 730 godzin rocznie przy stawce 150 zł/h.",
    lead: "Etat jest tańszy za godzinę, ale tylko gdy masz pracę dla programisty przez cały rok. Dla mniejszej liczby godzin tańszy bywa wykonawca zewnętrzny. Próg opłacalności da się policzyć: w przykładzie to około 144 godzin miesięcznie.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Z czego składa się koszt zatrudnienia programisty",
        p: [
          "Wynagrodzenie brutto to dopiero część kosztu. Przy umowie o pracę pracodawca opłaca dodatkowo składki: emerytalną i rentową (łącznie około 16,26% podstawy), wypadkową (domyślnie około 1,67%), na Fundusz Pracy (2,45%) i FGŚP (0,10%). Razem to około 20,48% ponad wynagrodzenie brutto, co przy domyślnej składce wypadkowej wynosi mnożnik 1,2048.",
          "Do tego dochodzą koszty jednorazowe i okresowe: rekrutacja (ogłoszenia, czas, ewentualnie agencja), sprzęt, licencje, szkolenia, miejsce pracy, a także koszty nieobecności: urlop, zwolnienia, święta. Przez te dni płacisz za godziny, których nie dostajesz.",
        ],
        lista: [
          "składki pracodawcy, około 20,48% ponad brutto",
          "rekrutacja: czas zespołu i ewentualnie prowizja agencji",
          "sprzęt i oprogramowanie",
          "urlop, choroba, święta: płatne godziny bez pracy",
          "czas wdrożenia, w którym wydajność jest niższa",
          "koszt zastąpienia, gdy osoba odejdzie",
        ],
      },
      {
        h: "Rachunek: etat za 16 000 zł brutto",
        p: [
          "Założenia: pensja brutto 16 000 zł miesięcznie, mnożnik składek pracodawcy 1,2048, jednorazowo 15 000 zł na rekrutację i 10 000 zł na sprzęt w pierwszym roku, 3 000 zł rocznie na licencje. Roczna liczba godzin produktywnych: 2 016 godzin nominalnych minus 26 dni urlopu (208 h), minus około 5 dni zwolnień i dni bez pracy (40 h), minus czas wdrożenia i spotkania ogólne; przyjmujemy 1 750 godzin pracy nad zadaniami.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Obliczenie", "Kwota roczna"],
          wiersze: [
            [
              "Wynagrodzenie ze składkami",
              "16 000 zł x 1,2048 x 12",
              "231 322 zł",
            ],
            ["Rekrutacja (jednorazowo)", "założenie", "15 000 zł"],
            ["Sprzęt (pierwszy rok)", "założenie", "10 000 zł"],
            ["Licencje", "założenie", "3 000 zł"],
            ["Razem pierwszy rok", "", "259 322 zł"],
            [
              "Koszt godziny produktywnej",
              "259 322 zł / 1 750 h",
              "około 148 zł",
            ],
          ],
          podpis:
            "W kolejnych latach nie ma rekrutacji i sprzętu: 234 322 zł, czyli około 134 zł za godzinę produktywną.",
        },
      },
      {
        h: "Próg opłacalności względem zewnętrznego wykonawcy",
        p: [
          "Przy stawce wykonawcy 150 zł/h płacisz tylko za godziny, w których praca faktycznie powstaje. Porównajmy to z etatem w pierwszym roku.",
        ],
        tabela: {
          naglowki: [
            "Potrzebne godziny rocznie",
            "Wykonawca (150 zł/h)",
            "Etat (pierwszy rok)",
            "Taniej",
          ],
          wiersze: [
            [
              "500 h (około 42 h miesięcznie)",
              "75 000 zł",
              "259 322 zł",
              "wykonawca",
            ],
            ["1 000 h", "150 000 zł", "259 322 zł", "wykonawca"],
            ["1 500 h", "225 000 zł", "259 322 zł", "wykonawca"],
            ["1 729 h", "259 350 zł", "259 322 zł", "próg"],
            [
              "1 750 h (pełne wykorzystanie)",
              "262 500 zł",
              "259 322 zł",
              "etat",
            ],
          ],
          podpis:
            "Próg: 259 322 zł / 150 zł = około 1 729 godzin rocznie, czyli około 144 godzin miesięcznie. Wykonawca w tym rachunku nie ma kosztu rekrutacji ani składek po Twojej stronie.",
        },
      },
      {
        h: "Czego liczby nie pokazują",
        p: [
          "Pierwsza różnica to wiedza o produkcie. Pracownik zdobywa ją przez lata i zostaje w firmie, a przy wykonawcy część wiedzy odchodzi razem z nim, chyba że wymagasz dokumentacji i przekazania. Druga to dostępność: etat jest pod ręką, wykonawca ma inne projekty i terminy reakcji wynikające z umowy.",
          "Trzecia to ryzyko rynkowe. Rekrutacja programisty trwa tygodnie lub miesiące, a odejście osoby kluczowej zatrzymuje projekt. W outsourcingu to ryzyko dostawca przejmuje przez zastępstwo, jeśli umowa je przewiduje. Czwarta to elastyczność skali: w miesiącu bez zadań płacisz pensję, a wykonawcy nie.",
        ],
        uwaga:
          "Dobrym rozwiązaniem bywa model hybrydowy: pierwszy programista na etat jako właściciel produktu, a pozostała praca lub specjalizacje u wykonawcy.",
      },
      {
        h: "Jak podjąć decyzję",
        p: [
          "Zacznij od realnej liczby godzin pracy, nie od ambicji. Spisz zadania na kolejne 12 miesięcy i oszacuj ich czas. Jeśli wychodzi poniżej około 100 godzin miesięcznie, wykonawca zwykle wygrywa kosztowo. Jeśli powyżej około 140 godzin i masz stałą listę zadań, rozważ etat.",
        ],
        kroki: [
          "Oszacuj zadania na 12 miesięcy w godzinach.",
          "Policz koszt etatu z mnożnikiem składek, rekrutacją i sprzętem.",
          "Podziel przez liczbę godzin produktywnych, nie nominalnych.",
          "Porównaj ze stawką wykonawcy i progiem godzin.",
          "Oceń czynniki jakościowe: wiedza, dostępność, ryzyko, skalowanie.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy etat jest zawsze tańszy niż outsourcing?",
        a: "Za godzinę produktywną często tak, ale tylko gdy masz pracę na około 1 700 godzin rocznie. Przy mniejszym zapotrzebowaniu płacisz za czas bez zadań, więc wykonawca bywa tańszy.",
      },
      {
        q: "Ile procent kosztu dodają składki pracodawcy?",
        a: "Około 20,48% ponad wynagrodzenie brutto przy domyślnej stawce składki wypadkowej 1,67%. Rzeczywista wartość zależy od indywidualnej stawki wypadkowej firmy i ewentualnych ulg.",
      },
      {
        q: "A B2B z programistą na stałe?",
        a: "Unika składek pracodawcy, ale musisz zapłacić wyższą stawkę, bo programista pokrywa własne składki i brak płatnego urlopu. Przy współpracy stałej uważaj na ryzyko uznania umowy za stosunek pracy.",
      },
      {
        q: "Jak policzyć godziny produktywne?",
        a: "Od nominalnego czasu pracy w roku (około 2 016 godzin) odejmij urlop, zwolnienia, święta wypadające w dniach roboczych i czas na spotkania ogólne. W przykładzie przyjęto 1 750 godzin.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/umowa-b2b-z-programista",
        tytul: "Umowa B2B z programistą",
      },
      {
        href: "/strefa-wiedzy/automatyzacja-vs-zatrudnienie",
        tytul: "Automatyzacja czy zatrudnienie",
      },
      {
        href: "/narzedzia/etat-b2b-outsourcing",
        tytul: "Etat, B2B czy outsourcing",
      },
    ],
    cta: {
      tytul: "Policz swój próg opłacalności",
      opis: "Podstaw własne wynagrodzenie, godziny i stawkę wykonawcy, a narzędzie pokaże, od ilu godzin etat jest tańszy.",
      href: "/narzedzia/etat-b2b-outsourcing",
      przycisk: "Otwórz kalkulator",
    },
  },
  {
    slug: "rozliczanie-godzin-programistow",
    tytul: "Rozliczanie godzin programistów: raporty i kontrola",
    akcent: "Rozliczanie godzin",
    opis: "Rozliczanie godzin programistów: raport, który da się sprawdzić, limit miesięczny i zasady zatwierdzania. Przykład rozliczenia 62,5 godziny po 150 zł/h.",
    lead: "Dobre rozliczanie godzin opiera się na trzech rzeczach: raporcie z opisem zadań, miesięcznym limicie i regule zatwierdzania zmian z góry. Wtedy płacisz za zrealizowane zadania, a nie za niejasny czas.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Programista na godziny: jak to działa",
        p: [
          "Programista na godziny, czyli współpraca w modelu time and material, oznacza płatność za faktycznie przepracowany czas według ustalonej stawki. Zaletą jest elastyczność: zadania zmieniasz w trakcie, a płacisz tylko za to, co powstało. Wadą jest ryzyko niejasności: bez raportu trudno ocenić, czy 40 godzin spędzonych na zadaniu było potrzebnych.",
          "Dlatego kluczowa jest przejrzystość. Każda godzina powinna być przypisana do zadania, a zadanie do celu biznesowego. Wtedy rozmowa o koszcie przechodzi z „ile to trwało” na „co dostaliśmy”.",
        ],
      },
      {
        h: "Raport, który da się sprawdzić",
        p: [
          "Wymagaj raportu miesięcznego, a lepiej tygodniowego, z jednolitym formatem. Każdy wpis ma zawierać: datę, czas (w ułamkach godziny, najlepiej z dokładnością do 15 minut), identyfikator zadania i krótki opis tego, co zrobiono. Raport powinien być generowany z narzędzia (system zadań lub licznik czasu), a nie ręcznie z pamięci na koniec miesiąca.",
        ],
        tabela: {
          naglowki: ["Data", "Zadanie", "Opis", "Czas"],
          wiersze: [
            [
              "02.12",
              "ZAD-41",
              "Integracja webhooków płatności, testy odpowiedzi",
              "3,5 h",
            ],
            [
              "03.12",
              "ZAD-41",
              "Obsługa błędów i ponowień, dokumentacja",
              "2,0 h",
            ],
            [
              "04.12",
              "ZAD-44",
              "Filtr zamówień w panelu, przegląd kodu",
              "4,5 h",
            ],
            [
              "05.12",
              "ZAD-45",
              "Poprawka wyliczania rabatu po zgłoszeniu",
              "1,5 h",
            ],
          ],
          podpis:
            "Fragment przykładowego raportu. Suma tych wpisów to 11,5 godziny.",
        },
        lista: [
          "wymagaj identyfikatora zadania z systemu, w którym ustalacie priorytety",
          "zaokrąglaj do 15 minut, a nie do pełnych godzin",
          "oddzielaj pracę nad nowymi funkcjami, poprawkami i spotkaniami",
          "przy dłuższych zadaniach wymagaj dostępu do wyniku (kod, wersja testowa), a nie samego opisu",
        ],
      },
      {
        h: "Limit, estymaty i zatwierdzanie z góry",
        p: [
          "Trzy zasady chronią budżet bez nadmiernej kontroli. Po pierwsze miesięczny limit godzin, który wykonawca nie może przekroczyć bez Twojej pisemnej zgody. Po drugie estymata przed zadaniem większym niż np. 8 godzin, ze wskazaniem widełek. Po trzecie alert po wykorzystaniu 80% limitu, żeby zdążyć zdecydować o priorytetach.",
          "Estymata nie jest wyceną stałą, tylko punktem odniesienia. Jeśli rzeczywisty czas przekracza ją o więcej niż ustalony próg (np. 25%), wykonawca informuje, zanim będzie kontynuował.",
        ],
      },
      {
        h: "Rachunek: faktura za miesiąc",
        p: [
          "Przykład. Założenia: stawka 150 zł/h netto, limit miesięczny 70 godzin, wykonawca raportuje pracę tygodniowo. Przykładowy miesiąc:",
        ],
        tabela: {
          naglowki: [
            "Tydzień",
            "Godziny",
            "Kwota netto",
            "Narastająco względem limitu 70 h",
          ],
          wiersze: [
            ["1", "18,0", "2 700 zł", "26%"],
            ["2", "16,5", "2 475 zł", "49%"],
            ["3", "14,0", "2 100 zł", "69%"],
            ["4", "14,0", "2 100 zł", "89%"],
            ["Razem", "62,5", "9 375 zł", "89%, w limicie"],
          ],
          podpis:
            "62,5 h x 150 zł = 9 375 zł netto. Po przekroczeniu 80% limitu (56 h) w tygodniu 4 wykonawca informuje o stanie, a Ty decydujesz o priorytetach.",
        },
      },
      {
        h: "Kontrola bez mikrozarządzania",
        p: [
          "Skuteczna kontrola polega na odbiorze wyników, nie na liczeniu minut. Co sprint lub co dwa tygodnie przejrzyj, co faktycznie powstało, porównaj z zaplanowanym zakresem i zapytaj o rozbieżności. Wystarczy 20 do 30 minut.",
        ],
        kroki: [
          "Wymagaj raportu z identyfikatorami zadań co tydzień.",
          "Porównaj raportowane godziny z wynikiem w repozytorium i na środowisku testowym.",
          "Zapytaj o zadania, które trwały ponad 25% dłużej niż estymata.",
          "Akceptuj raport pisemnie przed wystawieniem faktury.",
          "Raz na kwartał oceń, czy stawka i tempo nadal są właściwe.",
        ],
        uwaga:
          "Zapisz w umowie prawo wglądu w zapisy czasu pracy i okres reklamacji faktury, np. 14 dni od otrzymania.",
      },
    ],
    faq: [
      {
        q: "Jak często powinien być raport godzin?",
        a: "Najlepiej tygodniowo, z zatwierdzeniem przed fakturą miesięczną. Krótszy okres pozwala wcześnie wychwycić rozbieżności i uniknąć sporów po miesiącu pracy.",
      },
      {
        q: "Czy zaokrąglać godziny do pełnych?",
        a: "Lepiej nie. Zaokrąglenie do pełnej godziny zawyża koszt przy krótkich zadaniach. Rozsądne jest 15 minut, które odzwierciedla czas pracy i nie wymaga liczenia co do minuty.",
      },
      {
        q: "Co jeśli wykonawca przekracza limit godzin?",
        a: "Zapisz w umowie, że godziny ponad limit wymagają Twojej pisemnej zgody z góry. Bez niej możesz odmówić zapłaty za nadwyżkę lub negocjować ją po przeglądzie wyniku.",
      },
      {
        q: "Jak sprawdzić, czy godziny odpowiadają pracy?",
        a: "Porównaj raport z zadaniami w systemie, historią zmian w repozytorium i działającą wersją testową. Jeśli wynik jest zawsze mniejszy, niż wynikałoby z godzin, zapytaj o szczegóły i przejdź na krótsze estymaty.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/time-and-material-czy-stala-cena",
        tytul: "Time and material czy stała cena",
      },
      {
        href: "/strefa-wiedzy/onboarding-zewnetrznego-programisty",
        tytul: "Onboarding zewnętrznego programisty",
      },
      {
        href: "/narzedzia/porownywarka-ofert-it",
        tytul: "Porównywarka ofert IT",
      },
    ],
    cta: {
      tytul: "Oszacuj, ile godzin potrzebujesz",
      opis: "Kalkulator wyceny pomoże przeliczyć zakres na godziny, żeby ustalić sensowny limit miesięczny.",
      href: "/kalkulator-wyceny",
      przycisk: "Otwórz kalkulator wyceny",
    },
  },
  {
    slug: "onboarding-zewnetrznego-programisty",
    tytul: "Onboarding zewnętrznego programisty: pierwszy tydzień i dostępy",
    akcent: "Onboarding",
    opis: "Onboarding zewnętrznego programisty: plan pierwszego tygodnia, zasada najmniejszych uprawnień, bezpieczne dostępy i zamknięcie kont po zakończeniu współpracy.",
    lead: "Pierwszy tydzień decyduje o tym, czy zewnętrzny programista zacznie pracować produktywnie, czy straci tydzień na prośby o dostępy. Przygotuj konta, dokumentację i pierwsze małe zadanie, zanim zacznie.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co przygotować przed pierwszym dniem",
        p: [
          "Najwięcej czasu przy starcie tracą zwykle nie na pisanie kodu, tylko na oczekiwanie: na dostęp do repozytorium, na hasło do środowiska testowego, na wyjaśnienie, gdzie jest dokumentacja. Każdy dzień zwłoki to opłacona, niewykorzystana godzina, jeśli rozliczacie czas.",
          "Zrób listę kontrolną i sprawdź ją dzień przed startem. Programista powinien w pierwszej godzinie mieć wszystko, by uruchomić projekt lokalnie.",
        ],
        lista: [
          "konto w systemie zadań i kanał komunikacji (czat, e-mail firmowy)",
          "dostęp do repozytorium z uprawnieniami do własnych gałęzi, bez prawa do zmian w gałęzi głównej",
          "instrukcja uruchomienia projektu i plik z przykładowymi zmiennymi środowiskowymi",
          "środowisko testowe z danymi zanonimizowanymi",
          "krótki opis architektury, słownik pojęć biznesowych i konwencje kodu",
          "wyznaczona osoba do pytań w pierwszym tygodniu",
          "podpisana umowa z poufnością i prawami autorskimi",
        ],
      },
      {
        h: "Plan pierwszego tygodnia",
        p: [
          "Plan dla programisty zewnętrznego, pracującego przez około 20 do 30 godzin tygodniowo. Cel: pierwszy poprawnie wdrożony kod do końca tygodnia, nawet mały.",
        ],
        tabela: {
          naglowki: ["Dzień", "Cel", "Wynik na koniec dnia"],
          wiersze: [
            [
              "1",
              "dostępy, uruchomienie projektu lokalnie, rozmowa o celach",
              "działa lokalna kopia, znane zasady pracy",
            ],
            [
              "2",
              "przegląd architektury i kodu, zadanie próbne (bardzo małe)",
              "pierwsza poprawka w osobnej gałęzi",
            ],
            [
              "3",
              "przegląd kodu z zespołem, uwagi, korekta",
              "zaakceptowany pierwszy kod",
            ],
            [
              "4",
              "pierwsze realne zadanie, estymata",
              "ustalony zakres i czas",
            ],
            [
              "5",
              "podsumowanie tygodnia, raport godzin, ustalenia na kolejny",
              "zgoda na tempo i priorytety",
            ],
          ],
        },
        uwaga:
          "Pierwsze zadanie ma być małe i mierzalne. Chodzi o sprawdzenie procesu (dostępy, wdrożenie, komunikacja), nie o dostarczenie dużej funkcji.",
      },
      {
        h: "Dostępy i bezpieczeństwo: zasada najmniejszych uprawnień",
        p: [
          "Zasada najmniejszych uprawnień oznacza, że programista dostaje tylko te dostępy, których potrzebuje do bieżących zadań, i nic więcej. Dane produkcyjne klientów nie są potrzebne do większości prac. Zamiast nich użyj środowiska testowego z danymi syntetycznymi lub zanonimizowanymi.",
          "Każda osoba z zewnątrz powinna mieć własne konto z imieniem, a nie wspólne hasło. Dzięki temu wiesz, kto co zrobił, i możesz odebrać dostęp jednej osobie bez zmiany haseł dla wszystkich. Włącz uwierzytelnianie dwuskładnikowe wszędzie, gdzie to możliwe.",
        ],
        tabela: {
          naglowki: [
            "Zasób",
            "Zalecane uprawnienia dla zewnętrznego programisty",
          ],
          wiersze: [
            [
              "Repozytorium kodu",
              "własne gałęzie, pull requesty, bez zmian w gałęzi głównej",
            ],
            ["Środowisko testowe", "pełny dostęp"],
            [
              "Środowisko produkcyjne",
              "brak lub odczyt logów, wdrożenia robi Twoja osoba",
            ],
            [
              "Baza danych",
              "kopia z danymi zanonimizowanymi, brak danych klientów",
            ],
            ["Hasła i klucze", "przez menedżer haseł, bez przesyłania mailem"],
            [
              "Panele (hosting, domena, analityka)",
              "tylko jeśli konieczne, z minimalną rolą",
            ],
          ],
        },
      },
      {
        h: "Zasady współpracy w pierwszym miesiącu",
        p: [
          "Ustal rytm: krótkie spotkanie codziennie lub co dwa dni, przegląd tygodniowy z raportem godzin i priorytetami, wspólne repozytorium zadań. Jedno miejsce prawdy (system zadań) zamiast ustaleń rozproszonych po mailach i czatach.",
          "Przy pierwszym zadaniu wymagaj pull requesta i przeglądu kodu przez drugą osobę. To nie brak zaufania, tylko standard jakości stosowany także wobec własnych programistów. Zwróć uwagę na pierwsze sygnały: czy programista zadaje pytania, czy raportuje blokady, czy dotrzymuje estymat.",
        ],
        kroki: [
          "Ustal kanał do pytań i czas reakcji (np. odpowiedź do końca dnia roboczego).",
          "Ustal definicję zakończenia zadania: kod, testy, opis zmian.",
          "Wymagaj pull requestów i przeglądu kodu.",
          "Po 2 tygodniach zrób krótką rozmowę o procesie, nie tylko o wynikach.",
        ],
      },
      {
        h: "Zakończenie współpracy: offboarding",
        p: [
          "Zamknięcie współpracy jest równie ważne jak jej otwarcie. W dniu zakończenia odbierz wszystkie dostępy, zmień wspólne klucze i hasła, do których miał dostęp, oraz sprawdź, czy kod i dokumentacja są w Twoim repozytorium. Zażądaj potwierdzenia usunięcia kopii danych poza ustaleniami umowy.",
        ],
        lista: [
          "wyłączenie kont w repozytorium, systemie zadań, czacie i panelach",
          "rotacja kluczy API i haseł, do których miał dostęp",
          "przekazanie dokumentacji i notatek o stanie pracy",
          "potwierdzenie, że kod źródłowy jest u Ciebie",
          "ostatni raport godzin i rozliczenie",
        ],
      },
    ],
    faq: [
      {
        q: "Jakich dostępów potrzebuje zewnętrzny programista?",
        a: "Do repozytorium z własnymi gałęziami, systemu zadań, środowiska testowego i dokumentacji. Dostęp do produkcji i danych klientów jest zwykle zbędny, a jeśli jest konieczny, ogranicz go do odczytu logów.",
      },
      {
        q: "Jak długo trwa wdrożenie nowego programisty?",
        a: "Pierwszy poprawny kod powinien pojawić się w ciągu tygodnia. Pełna samodzielność w większym systemie zajmuje zwykle kilka tygodni, zależnie od jakości dokumentacji i złożoności projektu.",
      },
      {
        q: "Czy zewnętrzny programista może pracować na danych produkcyjnych?",
        a: "Najlepiej nie. Użyj danych testowych lub zanonimizowanych. Jeśli dostęp jest konieczny, zadbaj o umowę powierzenia przetwarzania danych i ogranicz zakres.",
      },
      {
        q: "Co zrobić, gdy współpraca się kończy?",
        a: "Odbierz konta, zmień klucze i hasła, sprawdź, czy kod i dokumentacja są w Twoim repozytorium, i poproś o potwierdzenie usunięcia danych. Zrób to w dniu zakończenia, nie po tygodniu.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/rozliczanie-godzin-programistow",
        tytul: "Rozliczanie godzin programistów",
      },
      {
        href: "/strefa-wiedzy/prawa-autorskie-do-kodu",
        tytul: "Prawa autorskie do kodu",
      },
      {
        href: "/strefa-wiedzy/nearshore-offshore-onshore",
        tytul: "Nearshore, offshore, onshore",
      },
    ],
    cta: {
      tytul: "Zamów programistę z gotowym procesem współpracy",
      opis: "Opisz zakres w kalkulatorze wyceny, a ustalimy dostępy, raportowanie i pierwsze zadanie.",
      href: "/kalkulator-wyceny",
      przycisk: "Wyceń zakres",
    },
  },
  {
    slug: "jak-porownywac-oferty-it",
    tytul: "Jak porównywać oferty IT i ukryte koszty wyceny projektu",
    akcent: "porównywać oferty IT",
    opis: "Jak porównywać oferty IT: wspólny zakres, koszty roczne, ukryte koszty i pytania do wykonawcy. Przykład trzech ofert, w którym najtańsza traci przewagę.",
    lead: "Oferty IT trudno porównać, bo różnią się zakresem, a nie tylko ceną. Zacznij od sprowadzenia ich do wspólnego mianownika: ten sam zakres, ten sam okres, wszystkie koszty roczne. Dopiero wtedy cena coś mówi.",
    klaster: "wspolpraca-it",
    ilustracja: "zespol",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dlaczego oferty różnią się nawet trzykrotnie",
        p: [
          "Trzy oferty na „system do obsługi zamówień” mogą kosztować 25, 45 i 80 tysięcy złotych. Zwykle nie dlatego, że jeden wykonawca zawyża, a drugi zaniża, tylko dlatego, że każdy wyobraził sobie inny produkt: z panelem administratora lub bez, z testami lub bez, z dokumentacją lub bez, z integracją lub ręcznym importem.",
          "Dlatego pierwszy krok to jeden opis zakresu, który wysyłasz wszystkim. Im dokładniejszy brief, tym mniej zgadywania w wycenach. Pomaga lista funkcji, przykłady ekranów i wskazanie, czego nie robicie w tej wersji.",
        ],
      },
      {
        h: "Co sprawdzić w każdej ofercie: tabela porównawcza",
        p: [
          "Przenieś oferty do jednej tabeli i uzupełnij brakujące wiersze pytaniami do wykonawcy. Puste miejsca często oznaczają dodatkowy koszt.",
        ],
        tabela: {
          naglowki: ["Element", "Pytanie kontrolne"],
          wiersze: [
            ["Zakres", "czy lista funkcji pokrywa się z briefem, czego nie ma"],
            [
              "Model rozliczenia",
              "stała cena czy godziny, jaki limit, co przy przekroczeniu",
            ],
            ["Termin", "terminy etapów, co przesuwa termin"],
            [
              "Testy i odbiór",
              "kto testuje, jakie kryteria akceptacji, ile rund poprawek",
            ],
            [
              "Prawa autorskie",
              "przeniesienie czy licencja, kiedy przechodzą, kod źródłowy w cenie",
            ],
            [
              "Wsparcie po wdrożeniu",
              "ile dni gwarancji, jaki czas reakcji, cena później",
            ],
            ["Hosting i licencje", "kto płaci, w jakiej wysokości, jak często"],
            [
              "Dostępy i przeniesienie",
              "czy możesz zmienić wykonawcę bez jego zgody",
            ],
            ["Zespół", "kto faktycznie pracuje, czy stały, czy zmienny"],
          ],
        },
      },
      {
        h: "Ukryte koszty: gdzie szukać",
        p: [
          "Ukryty koszt to element, który nie jest w cenie ofertowej, a pojawi się w ciągu roku. Najczęstsze to: hosting i infrastruktura, płatne licencje komponentów i wtyczek odnawiane rocznie, koszty usług zewnętrznych (SMS, maile, mapy, AI) rosnące z użyciem, utrzymanie i aktualizacje bezpieczeństwa, godziny na zmiany niewchodzące w zakres, przeniesienie danych, szkolenie zespołu oraz koszt zmiany wykonawcy, jeśli kod jest niedostępny.",
          "Przy porównaniu licz koszt w horyzoncie 2 do 3 lat, a nie cenę wdrożenia. Pierwsza płatność jest widoczna, kolejne pojawiają się po cichu.",
        ],
        lista: [
          "opłaty miesięczne i roczne za hosting, domenę, poczty, licencje",
          "koszt użycia usług zewnętrznych przy rosnącej liczbie użytkowników",
          "stawka godzinowa za zmiany po wdrożeniu",
          "opłata za wsparcie po okresie gwarancji",
          "koszt przejęcia projektu przez innego wykonawcę",
        ],
      },
      {
        h: "Przykład: trzy oferty w jednym zakresie",
        p: [
          "Przykład hipotetyczny. Zakres: aplikacja do zarządzania zleceniami z panelem i integracją z fakturowaniem. Dodatkowe założenia: horyzont 2 lata, stawka za zmiany po wdrożeniu 150 zł/h, przewidywane 20 godzin zmian rocznie.",
        ],
        tabela: {
          naglowki: ["Pozycja", "Oferta A", "Oferta B", "Oferta C"],
          wiersze: [
            ["Cena wdrożenia", "32 000 zł", "46 000 zł", "58 000 zł"],
            ["Prawa do kodu", "licencja", "przeniesienie", "przeniesienie"],
            ["Testy i dokumentacja", "brak", "w cenie", "w cenie"],
            [
              "Hosting i licencje (rocznie)",
              "4 800 zł",
              "2 400 zł",
              "2 400 zł",
            ],
            ["Gwarancja po wdrożeniu", "14 dni", "60 dni", "90 dni"],
            [
              "Zmiany: 20 h rocznie x 150 zł",
              "3 000 zł",
              "3 000 zł",
              "3 000 zł",
            ],
            [
              "Koszt w 2 lata",
              "32 000 + 2 x 4 800 + 2 x 3 000 = 47 600 zł",
              "46 000 + 2 x 2 400 + 2 x 3 000 = 56 800 zł",
              "58 000 + 2 x 2 400 + 2 x 3 000 = 68 800 zł",
            ],
            [
              "Dodatkowo: dokumentacja i testy poza ceną",
              "około 8 000 zł",
              "0 zł",
              "0 zł",
            ],
            [
              "Koszt po uzupełnieniu zakresu",
              "55 600 zł",
              "56 800 zł",
              "68 800 zł",
            ],
          ],
          podpis:
            "Oferta A jest najtańsza o 14 000 zł na starcie, ale po uzupełnieniu o testy i dokumentację oraz po 2 latach kosztuje prawie tyle co B, bez praw do kodu.",
        },
      },
      {
        h: "Pytania do wykonawcy przed decyzją",
        p: [
          "Poniższe pytania wymuszają konkret. Odpowiedzi zapisz w mailu lub załączniku do umowy.",
        ],
        kroki: [
          "Co dokładnie jest w cenie, a co kosztuje dodatkowo?",
          "Kto będzie pracował nad projektem i jakie ma doświadczenie z podobnym zakresem?",
          "Jak wyglądają odbiory i ile rund poprawek jest w cenie?",
          "Jakie licencje i usługi zewnętrzne są potrzebne i ile kosztują rocznie?",
          "Co się dzieje, gdy chcę zmienić wykonawcę: kod, dostępy, dokumentacja?",
          "Jakie są stawki za zmiany po wdrożeniu i czas reakcji na błąd?",
          "Czy mogę zobaczyć działającą realizację i porozmawiać z klientem?",
        ],
        uwaga:
          "Wykonawca, który odpowiada konkretnie i sam zgłasza ryzyka, jest zwykle bezpieczniejszy niż ten z najniższą ceną i krótkim opisem.",
      },
    ],
    faq: [
      {
        q: "Ile ofert zebrać?",
        a: "Trzy do pięciu, wszystkie na ten sam brief. Mniej daje słaby punkt odniesienia, a więcej wydłuża proces i trudniej je porównać.",
      },
      {
        q: "Czy najtańsza oferta jest zła?",
        a: "Niekoniecznie, ale sprawdź, co jest poza ceną. Często brakuje testów, dokumentacji, praw do kodu lub gwarancji, a ich uzupełnienie wyrównuje różnicę.",
      },
      {
        q: "Jakie koszty roczne uwzględnić?",
        a: "Hosting, domena, licencje komponentów, usługi zewnętrzne zależne od użycia, wsparcie po gwarancji i szacowane godziny zmian. Przyjmij horyzont 2 do 3 lat.",
      },
      {
        q: "Jak ocenić, czy wycena jest realna?",
        a: "Poproś o rozbicie na etapy i godziny, porównaj z własnym szacunkiem i z innymi ofertami. Wycena bez rozbicia lub dużo niższa od pozostałych wymaga wyjaśnień, np. co zostało pominięte.",
      },
    ],
    powiazane: [
      {
        href: "/strefa-wiedzy/time-and-material-czy-stala-cena",
        tytul: "Time and material czy stała cena",
      },
      {
        href: "/strefa-wiedzy/prawa-autorskie-do-kodu",
        tytul: "Prawa autorskie do kodu",
      },
      {
        href: "/strefa-wiedzy/jak-zamowic-strone-brief",
        tytul: "Jak napisać brief",
      },
    ],
    cta: {
      tytul: "Zestaw oferty w jednej porównywarce",
      opis: "Wpisz ceny, koszty roczne i zakres z trzech ofert, a narzędzie policzy koszt w horyzoncie kilku lat.",
      href: "/narzedzia/porownywarka-ofert-it",
      przycisk: "Otwórz porównywarkę ofert",
    },
  },
];
