import type { Demo } from "@/components/KreatorStrony";

export type StronaBranzowa = {
  slug: string;
  dla: string;
  krotko: string;
  tytul: string;
  opis: string;
  wstep: string;
  musi: [string, string][];
  faq: { q: string; a: string }[];
  przyklady: Demo[];
};

export const hrefBranzy = (slug: string) => `/strona-internetowa-dla-${slug}`;

export const STRONY_BRANZOWE: StronaBranzowa[] = [
  {
    slug: "malej-firmy",
    dla: "małej firmy",
    krotko: "Mała firma",
    tytul: "Strona internetowa dla małej firmy za 1 050 zł netto w 2 dni",
    opis: "Strona dla małej firmy do 5 podstron: projekt pod telefon, teksty, formularz, Google i hosting w cenie. 1 050 zł netto, gotowa w 2 dni, cena stała.",
    wstep:
      "Mała firma nie potrzebuje rozbudowanego serwisu, tylko strony, która w kilka sekund mówi, co robisz, gdzie i za ile, i zbiera zapytania. Taką stronę robimy w 2 dni za stałą cenę.",
    musi: [
      [
        "Oferta i ceny od",
        "Usługi opisane językiem klienta, z ceną od. Klient, który zna widełki, częściej pisze.",
      ],
      [
        "Kontakt bez szukania",
        "Telefon do kliknięcia, formularz na dole każdej podstrony, mapa i godziny.",
      ],
      [
        "Opinie i realizacje",
        "Oceny z Google, zdjęcia prac, logo klientów. To odróżnia Cię od firm bez strony.",
      ],
      [
        "Podstawy pod Google",
        "Tytuły i opisy stron, szybkie ładowanie, mapa strony zgłoszona w Search Console, dane firmy zgodne z wizytówką.",
      ],
    ],
    faq: [
      {
        q: "Czy mała firma potrzebuje strony, skoro ma Facebooka i wizytówkę Google?",
        a: "Wizytówka i Facebook pokazują adres i posty. Strona odpowiada na pytania klienta, pokazuje ceny i zbiera zapytania, a w Google wychodzi na frazy, na które wizytówka się nie pokaże.",
      },
      {
        q: "Co jeśli nie mam tekstów i zdjęć?",
        a: "Teksty piszemy my po krótkiej rozmowie albo na podstawie wizytówki Google. Zdjęcia bierzemy z Twojego profilu, z banku zdjęć albo przygotowujemy grafiki.",
      },
    ],
    przyklady: [
      { n: "Remonty Nowak", k: "budowa", c: "#c2410c", o: ["4,8", 212] },
      { n: "Fizjo Wola", k: "zdrowie", c: "#0f766e", o: ["4,9", 127] },
      { n: "Salon Bella", k: "uroda", c: "#be185d", o: ["5,0", 64] },
      { n: "Biuro Rachunkowe Lis", k: "biuro", c: "#1d4ed8", o: ["4,7", 38] },
      { n: "Auto Serwis Kowal", k: "auto", c: "#dc2626", o: ["4,8", 173] },
      { n: "Pizzeria Roma", k: "gastro", c: "#b45309", o: ["4,6", 531] },
    ],
  },
  {
    slug: "kancelarii",
    dla: "kancelarii",
    krotko: "Kancelaria",
    tytul: "Strona internetowa dla kancelarii od 1 050 zł netto w 2 dni",
    opis: "Strona kancelarii adwokackiej lub radcowskiej: specjalizacje, zespół, formularz i umówienie konsultacji. Treść w granicach kodeksu etyki. 1 050 zł netto, 2 dni.",
    wstep:
      "Klient szuka prawnika w Google, gdy sprawa już się dzieje. Strona ma w kilka sekund pokazać, czym się zajmujesz, kto prowadzi sprawy i jak umówić konsultację.",
    musi: [
      [
        "Specjalizacje zamiast listy wszystkiego",
        "Osobna podstrona dla każdej dziedziny, np. rozwody, spadki, prawo pracy. Tak ludzie wpisują to w Google.",
      ],
      [
        "Treść zgodna z kodeksem etyki",
        "Piszemy informację o kancelarii, bez obietnic wyniku sprawy i porównań z innymi kancelariami, w granicach zasad adwokatury i samorządu radców.",
      ],
      [
        "Zespół z wpisem na listę",
        "Zdjęcie, tytuł zawodowy i izba. Klient chce wiedzieć, z kim rozmawia, zanim zadzwoni.",
      ],
      [
        "Umówienie konsultacji",
        "Formularz z krótkim opisem sprawy i wyborem terminu. Zgłoszenie przychodzi na maila albo do kalendarza.",
      ],
    ],
    faq: [
      {
        q: "Czy kancelaria może mieć stronę internetową?",
        a: "Tak. Adwokaci i radcowie prawni mogą informować o swojej działalności, także na stronie. Treść nie może obiecywać wyniku sprawy ani porównywać kancelarii z innymi, więc tak ją piszemy.",
      },
      {
        q: "Czy na stronie kancelarii można podać cennik?",
        a: "Można podać stawki albo zasady rozliczeń, np. cenę konsultacji. Wiele kancelarii pisze tylko cenę pierwszej porady, a resztę wycenia po poznaniu sprawy.",
      },
    ],
    przyklady: [
      { n: "Kancelaria Wrona", k: "biuro", c: "#7f1d1d", o: ["5,0", 23] },
      { n: "Adwokat Anna Zielińska", k: "biuro", c: "#1e3a8a", o: ["4,9", 41] },
      {
        n: "Kancelaria Radcy Prawnego Lis",
        k: "biuro",
        c: "#14532d",
        o: ["4,8", 37],
      },
      {
        n: "Kancelaria Nowak i Wspólnicy",
        k: "biuro",
        c: "#44403c",
        o: ["4,9", 58],
      },
    ],
  },
  {
    slug: "restauracji",
    dla: "restauracji",
    krotko: "Restauracja",
    tytul: "Strona internetowa dla restauracji od 1 050 zł netto w 2 dni",
    opis: "Strona restauracji z menu, alergenami, godzinami, mapą i rezerwacją stolika. Działa na telefonie, hosting w cenie. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Gość sprawdza restaurację na telefonie, zwykle stojąc na ulicy albo planując wieczór. Szuka trzech rzeczy: menu, godzin otwarcia i jak zarezerwować stolik.",
    musi: [
      [
        "Menu jako tekst, nie PDF",
        "Menu w PDF źle czyta się na telefonie, a Google go nie rozumie. Robimy menu jako tekst na stronie, czytelne na telefonie i dla Google.",
      ],
      [
        "Alergeny przy daniach",
        "Przy zamówieniach na wynos i z dostawą informacja o alergenach ma być dostępna przed złożeniem zamówienia (rozporządzenie UE 1169/2011).",
      ],
      [
        "Rezerwacja stolika",
        "Formularz z datą, godziną i liczbą osób albo przycisk do Twojego systemu rezerwacji.",
      ],
      [
        "Godziny i mapa na pierwszym ekranie",
        "Telefon do kliknięcia, adres z mapą i godziny zgodne z wizytówką Google.",
      ],
    ],
    faq: [
      {
        q: "Czy restauracja potrzebuje strony, skoro ma wizytówkę Google?",
        a: "Wizytówka pokazuje adres i opinie, ale nie Twoje menu w Twojej formie i nie przyjmuje rezerwacji bez prowizji. Strona daje jedno miejsce, do którego linkujesz z wizytówki, Instagrama i ulotek.",
      },
      {
        q: "Czy mogę sam zmieniać menu i ceny?",
        a: "W stronie za 1 050 zł zmiany menu robimy my, zwykle tego samego dnia. Jeśli chcesz zmieniać menu sam, wybierz stronę z panelem edycji za 3 900 zł.",
      },
    ],
    przyklady: [
      { n: "Pizzeria Roma", k: "gastro", c: "#b45309", o: ["4,6", 531] },
      { n: "Bistro Pod Lipą", k: "gastro", c: "#15803d", o: ["4,7", 96] },
      { n: "Sushi Koi", k: "gastro", c: "#991b1b", o: ["4,8", 287] },
      {
        n: "Restauracja Stara Kuźnia",
        k: "gastro",
        c: "#78350f",
        o: ["4,7", 412],
      },
    ],
  },
  {
    slug: "firmy-budowlanej",
    dla: "firmy budowlanej",
    krotko: "Firma budowlana",
    tytul: "Strona internetowa dla firmy budowlanej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy budowlanej lub remontowej: realizacje ze zdjęciami, zakres usług, obszar działania i formularz wyceny ze zdjęciami. 1 050 zł netto, 2 dni.",
    wstep:
      "Inwestor porównuje kilka firm, zanim zadzwoni. Wygrywa ta, która pokazuje prawdziwe realizacje, mówi, gdzie pracuje, i pozwala wysłać zapytanie z opisem prac.",
    musi: [
      [
        "Realizacje z miejscem i zakresem",
        "Zdjęcia przed i po, miejscowość, metraż, czas pracy. To przekonuje bardziej niż każdy opis.",
      ],
      [
        "Obszar działania",
        "Miasta i powiaty, w których pracujesz. Dzięki temu strona pojawia się na frazy typu „remont łazienki Piaseczno”.",
      ],
      [
        "Wycena ze zdjęciami",
        "Formularz, w którym klient opisuje prace i dołącza zdjęcia. Dostajesz konkretne zapytanie zamiast „ile za remont?”.",
      ],
      [
        "Zaufanie",
        "Lata na rynku, gwarancja, ubezpieczenie OC i opinie z Google w jednym miejscu.",
      ],
    ],
    faq: [
      {
        q: "Co powinna mieć strona firmy budowlanej?",
        a: "Zakres usług, realizacje ze zdjęciami, obszar działania, opinie i formularz wyceny. Na start wystarczy do 5 podstron.",
      },
      {
        q: "Czy dodam nowe realizacje sam?",
        a: "W stronie z panelem edycji (3 900 zł) tak, prosto z telefonu. W stronie za 1 050 zł przesyłasz nam zdjęcia, a my je dodajemy.",
      },
    ],
    przyklady: [
      { n: "Remonty Nowak", k: "budowa", c: "#c2410c", o: ["4,8", 212] },
      { n: "Dekarz Mazur", k: "budowa", c: "#a16207", o: ["4,7", 29] },
      { n: "Bud-Mar Budowa Domów", k: "budowa", c: "#1e40af", o: ["4,9", 64] },
      {
        n: "Wykończenia Wnętrz Kos",
        k: "budowa",
        c: "#3f3f46",
        o: ["4,8", 87],
      },
    ],
  },
  {
    slug: "warsztatu-samochodowego",
    dla: "warsztatu samochodowego",
    krotko: "Warsztat samochodowy",
    tytul: "Strona internetowa dla warsztatu samochodowego od 1 050 zł netto",
    opis: "Strona warsztatu samochodowego: usługi i ceny orientacyjne, rezerwacja terminu, godziny, dojazd. Działa na telefonie, hosting w cenie. 1 050 zł netto, 2 dni.",
    wstep:
      "Kierowca szuka mechanika, gdy coś stuka albo zbliża się przegląd. Dzwoni do pierwszego warsztatu, który w Google wygląda pewnie i podaje, co naprawia.",
    musi: [
      [
        "Usługi z cenami „od”",
        "Wymiana oleju, klocków, rozrządu, klimatyzacja. Cena orientacyjna odsiewa telefony „ile to kosztuje”.",
      ],
      [
        "Rezerwacja terminu",
        "Klient wybiera usługę i dzień, podaje markę i model. Ty oddzwaniasz z potwierdzeniem.",
      ],
      [
        "Telefon i dojazd",
        "Przycisk „Zadzwoń”, mapa, godziny otwarcia zgodne z wizytówką Google.",
      ],
      [
        "Marki i specjalizacje",
        "Jeśli znasz się na konkretnych markach albo na dieslach, napisz to. Ludzie tego szukają.",
      ],
    ],
    faq: [
      {
        q: "Czy warsztat musi podawać ceny na stronie?",
        a: "Nie musi. Ceny „od” przy najczęstszych usługach skracają rozmowy i budują zaufanie, a dokładną wycenę i tak podajesz po oględzinach.",
      },
      {
        q: "Czy strona może przyjmować zapisy na wymianę opon?",
        a: "Tak. Formularz z wyborem dnia i godziny w sezonie oszczędza dziesiątki telefonów. Zapisy przychodzą na maila albo SMS.",
      },
    ],
    przyklady: [
      { n: "Auto Serwis Kowal", k: "auto", c: "#dc2626", o: ["4,8", 173] },
      { n: "Mechanika Pojazdowa Gaj", k: "auto", c: "#1d4ed8", o: ["4,7", 96] },
      { n: "Wulkanizacja Opona24", k: "auto", c: "#ea580c", o: ["4,6", 158] },
      {
        n: "Auto Naprawa Wiśniewski",
        k: "auto",
        c: "#334155",
        o: ["4,9", 121],
      },
    ],
  },
  {
    slug: "fryzjera",
    dla: "fryzjera",
    krotko: "Fryzjer i barber",
    tytul: "Strona internetowa dla fryzjera i barbera od 1 050 zł netto",
    opis: "Strona salonu fryzjerskiego lub barbera: cennik usług, zdjęcia fryzur, zespół i rezerwacja wizyty, także przez Booksy. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Klient wybiera fryzjera po zdjęciach i cenach, a umawia się tam, gdzie zrobi to jednym kliknięciem. Strona ma pokazać styl salonu i od razu prowadzić do rezerwacji.",
    musi: [
      [
        "Cennik usług",
        "Strzyżenie, koloryzacja, broda, z cenami i czasem trwania. Bez dzwonienia, żeby zapytać.",
      ],
      [
        "Zdjęcia prac",
        "Galeria fryzur i metamorfoz. Zdjęcia kompresujemy, więc strona ładuje się szybko także na telefonie.",
      ],
      [
        "Rezerwacja",
        "Przycisk do Booksy albo własny formularz z wyborem usługi i fryzjera.",
      ],
      ["Zespół", "Kto strzyże, w czym jest najlepszy, w jakie dni pracuje."],
    ],
    faq: [
      {
        q: "Po co strona, skoro mam Booksy?",
        a: "Booksy pokazuje Cię obok konkurencji z okolicy. Strona jest tylko Twoja: z Twoim stylem, cennikiem i przyciskiem rezerwacji, który i tak może prowadzić do Booksy.",
      },
      {
        q: "Czy mogę dodawać zdjęcia z Instagrama?",
        a: "Tak. Wybierasz zdjęcia z Instagrama, a my układamy z nich galerię. Na stronie jest też link do Twojego profilu.",
      },
    ],
    przyklady: [
      { n: "Salon Bella", k: "uroda", c: "#be185d", o: ["5,0", 64] },
      { n: "Barber Kruk", k: "uroda", c: "#27272a", o: ["4,9", 312] },
      { n: "Studio Fryzur Ania", k: "uroda", c: "#9d174d", o: ["4,8", 143] },
      { n: "Barber Shop Brzytwa", k: "uroda", c: "#7c2d12", o: ["4,9", 205] },
    ],
  },
  {
    slug: "salonu-kosmetycznego",
    dla: "salonu kosmetycznego",
    krotko: "Salon kosmetyczny",
    tytul: "Strona internetowa dla salonu kosmetycznego od 1 050 zł netto",
    opis: "Strona salonu kosmetycznego lub beauty: zabiegi z opisem i ceną, efekty, zespół, rezerwacja online i bony podarunkowe. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Klientka porównuje zabiegi, ceny i zdjęcia efektów, zanim się zapisze. Strona ma odpowiedzieć na pytania o zabieg, zanim padną przez telefon.",
    musi: [
      [
        "Zabiegi z opisem",
        "Na czym polega, ile trwa, ile kosztuje, dla kogo nie jest. Każdy zabieg to też osobna fraza w Google.",
      ],
      [
        "Efekty i opinie",
        "Zdjęcia przed i po za zgodą klientek oraz opinie z Google.",
      ],
      [
        "Rezerwacja online",
        "Przycisk do Booksy albo własny formularz z wyborem zabiegu i terminu.",
      ],
      [
        "Bony podarunkowe",
        "Bon z płatnością online sprzedaje się sam przed świętami i Dniem Matki.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie salonu można sprzedawać bony?",
        a: "Tak. Klient płaci online, a bon w PDF przychodzi mu na maila. Pieniądze trafiają na Twoje konto.",
      },
      {
        q: "Ile podstron potrzebuje salon kosmetyczny?",
        a: "Na start wystarczy 5: strona główna, zabiegi, cennik, o nas i kontakt. Opisy kolejnych zabiegów można dodać później.",
      },
    ],
    przyklady: [
      { n: "Kosmetyka Ewa", k: "uroda", c: "#9333ea", o: ["4,8", 119] },
      { n: "Instytut Urody Perła", k: "uroda", c: "#be185d", o: ["4,9", 176] },
      { n: "Studio Paznokci Mila", k: "uroda", c: "#db2777", o: ["5,0", 88] },
      {
        n: "Gabinet Kosmetyczny Lilia",
        k: "uroda",
        c: "#7e22ce",
        o: ["4,8", 63],
      },
    ],
  },
  {
    slug: "dentysty",
    dla: "dentysty",
    krotko: "Dentysta",
    tytul: "Strona internetowa dla dentysty od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu stomatologicznego: zakres leczenia, lekarze, cennik, rejestracja wizyty. Treść informacyjna, zgodna z zakazem reklamy. 1 050 zł netto, 2 dni.",
    wstep:
      "Pacjent szuka dentysty, gdy boli, albo gdy wybiera gabinet na lata. W obu przypadkach chce szybko zobaczyć zakres leczenia, lekarzy i wolny termin.",
    musi: [
      [
        "Informacja, nie reklama",
        "Informacja o świadczeniach gabinetu nie może mieć cech reklamy (art. 14 ustawy o działalności leczniczej). Piszemy rzeczowo: zakres, lekarze, ceny, terminy.",
      ],
      [
        "Zakres leczenia",
        "Leczenie zachowawcze, protetyka, implanty, ortodoncja, osobno opisane. Tak pacjenci szukają w Google.",
      ],
      [
        "Lekarze",
        "Zdjęcie, specjalizacja, numer prawa wykonywania zawodu i dni przyjęć.",
      ],
      [
        "Rejestracja",
        "Formularz z wyborem rodzaju wizyty albo przycisk do Twojego systemu rejestracji.",
      ],
    ],
    faq: [
      {
        q: "Czy gabinet stomatologiczny może się reklamować w internecie?",
        a: "Gabinet może informować o swoich świadczeniach, ale ta informacja nie może mieć cech reklamy. Strona z rzeczowym opisem leczenia, lekarzami i cennikiem mieści się w tych zasadach.",
      },
      {
        q: "Czy strona może łączyć się z systemem rejestracji?",
        a: "Tak. Przycisk prowadzi do Twojego systemu rejestracji albo formularz wysyła zgłoszenie na maila recepcji.",
      },
    ],
    przyklady: [
      {
        n: "Stomatologia Uśmiech",
        k: "zdrowie",
        c: "#0284c7",
        o: ["4,9", 248],
      },
      {
        n: "Gabinet Dentystyczny Biel",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,8", 132],
      },
      { n: "Dent-Med Kowalscy", k: "zdrowie", c: "#1d4ed8", o: ["4,9", 187] },
      { n: "Ortodoncja Prosto", k: "zdrowie", c: "#0891b2", o: ["5,0", 74] },
    ],
  },
  {
    slug: "fizjoterapeuty",
    dla: "fizjoterapeuty",
    krotko: "Fizjoterapeuta",
    tytul: "Strona internetowa dla fizjoterapeuty od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu fizjoterapii: z czym pomagasz, metody, cennik wizyt i zapis na termin. Rzeczowa treść bez cech reklamy. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Pacjent wpisuje w Google swój problem: ból kręgosłupa, kolano po operacji, rehabilitacja barku. Strona ma pokazać, że z tym pracujesz, i dać się zapisać bez dzwonienia.",
    musi: [
      [
        "Problemy, z którymi pomagasz",
        "Osobno kręgosłup, urazy sportowe, rehabilitacja po operacjach. Każdy problem to fraza, którą wpisują pacjenci.",
      ],
      [
        "Rzeczowa treść",
        "Praktyka fizjoterapeutyczna to działalność lecznicza, więc informacja o niej nie może mieć cech reklamy. Piszemy konkretnie, bez obietnic.",
      ],
      [
        "Cennik i czas wizyty",
        "Pierwsza wizyta, terapia, masaż, wizyta domowa, z ceną i czasem trwania.",
      ],
      [
        "Zapis na termin",
        "Formularz z opisem problemu albo przycisk do systemu rezerwacji.",
      ],
    ],
    faq: [
      {
        q: "Co powinna mieć strona fizjoterapeuty?",
        a: "Opis problemów, z którymi pracujesz, Twoje kwalifikacje, cennik wizyt, lokalizację i zapis na termin. Opinie pacjentów z Google wzmacniają zaufanie.",
      },
      {
        q: "Czy pacjent może zapisać się przez stronę?",
        a: "Tak. Formularz wysyła zgłoszenie z opisem problemu na maila albo SMS, a Ty potwierdzasz termin.",
      },
    ],
    przyklady: [
      { n: "Fizjo Wola", k: "zdrowie", c: "#0f766e", o: ["4,9", 127] },
      { n: "Fizjoterapia Ruch", k: "zdrowie", c: "#15803d", o: ["4,9", 93] },
      { n: "Rehabilitacja Krok", k: "zdrowie", c: "#0369a1", o: ["4,8", 156] },
      {
        n: "Gabinet Fizjoterapii Sport",
        k: "zdrowie",
        c: "#b91c1c",
        o: ["5,0", 48],
      },
    ],
  },
  {
    slug: "biura-rachunkowego",
    dla: "biura rachunkowego",
    krotko: "Biuro rachunkowe",
    tytul: "Strona internetowa dla biura rachunkowego od 1 050 zł netto",
    opis: "Strona biura rachunkowego: zakres usług, cennik abonamentu, ubezpieczenie OC, formularz wyceny księgowości. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Przedsiębiorca zmienia księgową, gdy coś poszło źle albo zakłada firmę. Porównuje ceny i szuka kogoś, komu zaufa z dokumentami. Strona ma to ułatwić.",
    musi: [
      [
        "Cennik abonamentu",
        "Cena zależna od formy działalności i liczby dokumentów. Prosty kalkulator na stronie zamiast „cena do uzgodnienia”.",
      ],
      [
        "Ubezpieczenie OC",
        "Biuro rachunkowe musi mieć OC, warto napisać to wprost razem z sumą ubezpieczenia.",
      ],
      [
        "Zakres usług",
        "KPiR, ryczałt, pełna księgowość, kadry i płace, KSeF. Każda usługa na osobnej podstronie.",
      ],
      [
        "Formularz wyceny",
        "Forma działalności, liczba faktur, pracownicy. Dostajesz zapytanie, które od razu wycenisz.",
      ],
    ],
    faq: [
      {
        q: "Czy biuro rachunkowe powinno podawać ceny na stronie?",
        a: "Warto podać ceny „od” dla typowych form działalności. Klient szybciej się decyduje, a Ty dostajesz mniej zapytań od osób szukających najtańszej oferty.",
      },
      {
        q: "Czy strona może przyjmować dokumenty od klientów?",
        a: "Tak. Dokładamy bezpieczny odbiór plików albo automatyczne pobieranie faktur z maila do folderu klienta.",
      },
    ],
    przyklady: [
      { n: "Biuro Rachunkowe Lis", k: "biuro", c: "#1d4ed8", o: ["4,7", 38] },
      { n: "Biuro Podatkowe Sowa", k: "biuro", c: "#0d9488", o: ["4,8", 47] },
      { n: "Księgowość Plus Nowak", k: "biuro", c: "#4338ca", o: ["4,9", 61] },
      {
        n: "Doradztwo Podatkowe Bilans",
        k: "biuro",
        c: "#065f46",
        o: ["4,8", 29],
      },
    ],
  },
  {
    slug: "fotografa",
    dla: "fotografa",
    krotko: "Fotograf",
    tytul: "Strona internetowa dla fotografa od 1 050 zł netto w 2 dni",
    opis: "Strona fotografa z szybkim portfolio, pakietami sesji i cenami, wolnymi terminami i formularzem rezerwacji. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Para szukająca fotografa ślubnego ogląda kilkanaście portfolio wieczorem na telefonie. Zostaje przy tym, którego zdjęcia ładują się od razu i który podaje ceny pakietów.",
    musi: [
      [
        "Portfolio, które się ładuje",
        "Zdjęcia w lekkim formacie i odpowiedniej rozdzielczości dla telefonu. Ciężkie galerie to najczęstszy problem stron fotografów.",
      ],
      [
        "Pakiety i ceny",
        "Ślub, sesja rodzinna, biznesowa: co w cenie, ile zdjęć, czas oddania.",
      ],
      [
        "Wolne terminy",
        "Formularz z datą i rodzajem sesji. Od razu wiesz, czy termin jest wolny.",
      ],
      [
        "Galeria dla klienta",
        "Gotowe zdjęcia klient pobiera z zabezpieczonej galerii na Twojej stronie.",
      ],
    ],
    faq: [
      {
        q: "Czy strona fotografa nie będzie wolna przez dużo zdjęć?",
        a: "Nie. Każde zdjęcie przygotowujemy w kilku rozmiarach, a telefon pobiera tylko mniejszy. Galeria ładuje kolejne zdjęcia dopiero przy przewijaniu.",
      },
      {
        q: "Czy mogę sam dodawać nowe sesje?",
        a: "W stronie z panelem edycji (3 900 zł) tak. W stronie za 1 050 zł przesyłasz nam folder zdjęć, a my dodajemy nową galerię.",
      },
    ],
    przyklady: [
      { n: "Fotograf Nowicki", k: "inne", c: "#4f46e5", o: ["4,9", 73] },
      { n: "Studio Foto Kadr", k: "inne", c: "#0f172a", o: ["5,0", 56] },
      {
        n: "Fotografia Ślubna Jasna",
        k: "inne",
        c: "#a16207",
        o: ["5,0", 112],
      },
      { n: "Foto Studio Migawka", k: "inne", c: "#be123c", o: ["4,9", 39] },
    ],
  },
  {
    slug: "weterynarza",
    dla: "weterynarza",
    krotko: "Weterynarz",
    tytul: "Strona internetowa dla weterynarza od 1 050 zł netto w 2 dni",
    opis: "Strona przychodni weterynaryjnej: zakres leczenia, gatunki, dyżury, cennik szczepień i rejestracja wizyty. Działa na telefonie. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Właściciel szuka weterynarza w dwóch sytuacjach: gdy planuje szczepienie i gdy zwierzę nagle choruje. W drugiej liczy się jedno: czy jesteś teraz otwarty i jak dojechać.",
    musi: [
      [
        "Godziny i dyżury na górze",
        "Czy przyjmujesz nagłe przypadki, do której jesteś otwarty, numer do kliknięcia. To pierwsze, czego szuka zdenerwowany właściciel.",
      ],
      [
        "Gatunki i zakres",
        "Psy i koty, króliki, gryzonie, gady. Chirurgia, USG, stomatologia. Właściciele zwierząt egzotycznych szukają tego wprost.",
      ],
      [
        "Cennik podstawowych usług",
        "Wizyta, szczepienie, kastracja, czipowanie. Ceny „od” oszczędzają telefony recepcji.",
      ],
      [
        "Rejestracja wizyty",
        "Formularz z gatunkiem, imieniem zwierzęcia i powodem wizyty. Recepcja oddzwania z terminem.",
      ],
    ],
    faq: [
      {
        q: "Co powinna mieć strona przychodni weterynaryjnej?",
        a: "Godziny i informację o nagłych przypadkach, zakres leczenia, gatunki, które przyjmujesz, lekarzy, cennik podstawowych usług i rejestrację wizyty.",
      },
      {
        q: "Czy strona może przypominać o szczepieniach?",
        a: "Tak, jako dodatek: właściciel zostawia datę szczepienia, a przed kolejnym dostaje SMS albo maila z linkiem do rejestracji.",
      },
    ],
    przyklady: [
      { n: "Weterynarz Azor", k: "zdrowie", c: "#16a34a", o: ["4,9", 141] },
      {
        n: "Przychodnia Weterynaryjna Łapa",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,8", 263],
      },
      {
        n: "Gabinet Weterynaryjny Mruczek",
        k: "zdrowie",
        c: "#c2410c",
        o: ["4,9", 88],
      },
      {
        n: "Klinika dla Zwierząt Arka",
        k: "zdrowie",
        c: "#1d4ed8",
        o: ["4,7", 319],
      },
    ],
  },
  {
    slug: "psychologa",
    dla: "psychologa",
    krotko: "Psycholog",
    tytul: "Strona internetowa dla psychologa od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu psychologicznego: z czym pracujesz, kwalifikacje, cennik sesji, terapia online i zapis na pierwsze spotkanie. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Ktoś, kto szuka psychologa, często długo zbiera się do pierwszego kroku. Strona ma uspokoić: pokazać, kim jesteś, jak wygląda pierwsze spotkanie i ile kosztuje, bez telefonu.",
    musi: [
      [
        "Z czym pracujesz",
        "Lęk, depresja, kryzys, terapia par, dzieci i młodzież. Osobno opisane, prostym językiem.",
      ],
      [
        "Kwalifikacje",
        "Wykształcenie, nurt terapii, certyfikaty, superwizja. To odróżnia Cię od coachów i budzi zaufanie.",
      ],
      [
        "Jak wygląda pierwsze spotkanie",
        "Ile trwa, ile kosztuje, czy można online. Odpowiedź zmniejsza obawę przed zapisem.",
      ],
      [
        "Dyskretny formularz",
        "Bez pytań o diagnozę i szczegóły. Informacje o zdrowiu to dane szczególnie chronione (art. 9 RODO), więc formularz zbiera tylko kontakt i preferowany termin.",
      ],
    ],
    faq: [
      {
        q: "Co napisać na stronie psychologa?",
        a: "Z czym pracujesz, w jakim nurcie, jakie masz kwalifikacje, jak wygląda pierwsze spotkanie i ile kosztuje sesja. Teksty przygotowujemy my na podstawie krótkiej rozmowy.",
      },
      {
        q: "Czy strona może umawiać sesje online?",
        a: "Tak. Klient wybiera termin i formę spotkania, a link do rozmowy dostaje mailem.",
      },
    ],
    przyklady: [
      { n: "Psycholog Anna Wrzos", k: "zdrowie", c: "#7c3aed", o: ["5,0", 34] },
      {
        n: "Gabinet Psychoterapii Spokój",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,9", 57],
      },
      {
        n: "Pracownia Psychologiczna Most",
        k: "zdrowie",
        c: "#9a3412",
        o: ["5,0", 21],
      },
      {
        n: "Terapia Par i Rodzin Bliżej",
        k: "zdrowie",
        c: "#be185d",
        o: ["4,9", 46],
      },
    ],
  },
  {
    slug: "firmy-sprzatajacej",
    dla: "firmy sprzątającej",
    krotko: "Firma sprzątająca",
    tytul: "Strona internetowa dla firmy sprzątającej od 1 050 zł netto",
    opis: "Strona firmy sprzątającej: usługi, cennik za metr, obszar działania, wycena online i stałe zlecenia dla biur. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Klient chce wiedzieć jedno: ile zapłaci i kiedy możecie przyjść. Strona, która policzy cenę od razu, dostaje zlecenie, zanim klient zadzwoni do konkurencji.",
    musi: [
      [
        "Wycena od razu",
        "Metraż, rodzaj sprzątania, okna, dodatki. Kalkulator pokazuje cenę, a klient zostawia kontakt.",
      ],
      [
        "Rodzaje sprzątania",
        "Mieszkania, biura, po remoncie, mycie okien, pranie tapicerki. Każda usługa to osobna fraza w Google.",
      ],
      [
        "Obszar działania",
        "Miasta i dzielnice, w których sprzątacie, i dopłata za dojazd poza nie.",
      ],
      [
        "Zaufanie",
        "Ubezpieczenie OC, stała ekipa, własne środki, opinie z Google.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być kalkulator ceny sprzątania?",
        a: "Tak. Klient wpisuje metraż i wybiera usługi, widzi cenę i od razu wysyła zlecenie. Stawki ustawiasz Ty.",
      },
      {
        q: "Czy strona pomoże zdobyć stałe zlecenia z biur?",
        a: "Osobna podstrona dla firm z ofertą abonamentu i formularzem wyceny po metrażu biura pomaga, bo firmy szukają innych fraz niż klienci prywatni.",
      },
    ],
    przyklady: [
      { n: "Czysty Dom Ewa", k: "inne", c: "#0891b2", o: ["4,9", 132] },
      { n: "Sprzątanie Błysk", k: "inne", c: "#2563eb", o: ["4,8", 87] },
      { n: "Clean Office Serwis", k: "inne", c: "#0f766e", o: ["4,7", 54] },
      {
        n: "Sprzątanie po Remoncie Lux",
        k: "inne",
        c: "#7c3aed",
        o: ["4,9", 41],
      },
    ],
  },
  {
    slug: "firmy-ogrodniczej",
    dla: "firmy ogrodniczej",
    krotko: "Firma ogrodnicza",
    tytul: "Strona internetowa dla firmy ogrodniczej od 1 050 zł netto",
    opis: "Strona firmy ogrodniczej: projekty i realizacje ogrodów, zakładanie trawników, pielęgnacja w abonamencie, wycena ze zdjęć. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Klient zaczyna szukać firmy ogrodniczej zimą i wczesną wiosną, a zamawia u tej, której ogrody mu się podobają. Strona z dobrymi zdjęciami realizacji sprzedaje sezon z wyprzedzeniem.",
    musi: [
      [
        "Realizacje ogrodów",
        "Zdjęcia przed i po, metraż, czas prac. Najlepiej z tej samej okolicy, w której pracujesz.",
      ],
      [
        "Usługi sezonowe",
        "Projekt, trawnik z rolki, nawadnianie, pielęgnacja. Osobno, bo każda ma inny termin i cenę.",
      ],
      [
        "Pielęgnacja w abonamencie",
        "Stała opieka nad ogrodem od wiosny do jesieni. Stały przychód zamiast pojedynczych zleceń.",
      ],
      [
        "Wycena ze zdjęć",
        "Klient wysyła zdjęcia działki i wymiary. Dostajesz zapytanie, które wycenisz bez dojazdu.",
      ],
    ],
    faq: [
      {
        q: "Kiedy najlepiej zrobić stronę firmy ogrodniczej?",
        a: "Przed sezonem, zimą. Google potrzebuje kilku tygodni, żeby pokazać nową stronę, a klienci planują ogród od lutego.",
      },
      {
        q: "Czy klient może przesłać zdjęcia działki?",
        a: "Tak. Formularz przyjmuje zdjęcia i wymiary, a zgłoszenie przychodzi na Twojego maila.",
      },
    ],
    przyklady: [
      { n: "Ogrody Zielińscy", k: "ogrod", c: "#4d7c0f", o: ["4,8", 57] },
      { n: "Zieleń i Kamień Studio", k: "ogrod", c: "#15803d", o: ["4,9", 38] },
      {
        n: "Trawniki z Rolki Bujak",
        k: "ogrod",
        c: "#65a30d",
        o: ["4,7", 112],
      },
      { n: "Pracownia Ogrodów Liść", k: "ogrod", c: "#166534", o: ["5,0", 29] },
    ],
  },
  {
    slug: "biura-nieruchomosci",
    dla: "biura nieruchomości",
    krotko: "Biuro nieruchomości",
    tytul: "Strona internetowa dla biura nieruchomości od 1 050 zł netto",
    opis: "Strona biura nieruchomości: oferty, wycena mieszkania, zespół agentów, formularz dla sprzedających. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Kupujący szukają ofert na portalach. Twoja strona ma przyciągnąć sprzedających: pokazać, jak sprzedajesz, ile to trwa i dlaczego warto podpisać umowę z Tobą.",
    musi: [
      [
        "Formularz dla sprzedających",
        "Adres, metraż, stan. Bezpłatna wycena mieszkania to najlepszy sposób na nowe umowy pośrednictwa.",
      ],
      [
        "Oferty",
        "Aktualne nieruchomości ze zdjęciami. Można je pobierać z programu, w którym już je prowadzisz.",
      ],
      [
        "Wyniki",
        "Sprzedane nieruchomości, średni czas sprzedaży, różnica między ceną ofertową a transakcyjną.",
      ],
      [
        "Zespół i OC",
        "Agenci ze zdjęciem i telefonem oraz informacja o obowiązkowym ubezpieczeniu OC pośrednika.",
      ],
    ],
    faq: [
      {
        q: "Czy oferty na stronie mogą aktualizować się same?",
        a: "Tak, jeśli Twój program do nieruchomości udostępnia eksport ofert. Podpinamy go jako dodatek, wtedy nowa oferta pojawia się na stronie bez przepisywania.",
      },
      {
        q: "Po co biuru strona, skoro oferty są na portalach?",
        a: "Na portalach klient widzi mieszkanie, nie Ciebie. Strona zbiera sprzedających, którzy szukają pośrednika w swojej okolicy, i buduje markę biura.",
      },
    ],
    przyklady: [
      { n: "Nieruchomości Dom i Ty", k: "biuro", c: "#1e3a8a", o: ["4,8", 92] },
      {
        n: "Biuro Nieruchomości Klucz",
        k: "biuro",
        c: "#b45309",
        o: ["4,9", 67],
      },
      { n: "Nieruchomości Wiślane", k: "biuro", c: "#0f766e", o: ["4,7", 143] },
      {
        n: "Agencja Nieruchomości Atrium",
        k: "biuro",
        c: "#44403c",
        o: ["4,8", 51],
      },
    ],
  },
  {
    slug: "agenta-ubezpieczeniowego",
    dla: "agenta ubezpieczeniowego",
    krotko: "Agent ubezpieczeniowy",
    tytul: "Strona internetowa dla agenta ubezpieczeniowego od 1 050 zł",
    opis: "Strona agenta lub multiagencji ubezpieczeniowej: ubezpieczenia, towarzystwa, wpis do rejestru KNF, formularz kalkulacji OC i polis. 1 050 zł netto, 2 dni.",
    wstep:
      "Klient porównuje ceny OC w porównywarce, ale polisę na dom, życie czy firmę woli kupić od człowieka. Strona ma pokazać, że jesteś konkretną osobą z uprawnieniami, i zebrać dane do kalkulacji.",
    musi: [
      [
        "Wpis do rejestru",
        "Numer wpisu do rejestru agentów ubezpieczeniowych prowadzonego przez KNF. Klient może go sprawdzić sam.",
      ],
      [
        "Towarzystwa, z którymi pracujesz",
        "Lista ubezpieczycieli, których reprezentujesz. Multiagencja może pokazać, że porównuje oferty.",
      ],
      [
        "Formularz do kalkulacji",
        "Dane auta i data końca polisy albo metraż domu. Dostajesz komplet informacji do wyceny.",
      ],
      [
        "Przypomnienie o końcu polisy",
        "Klient zostawia datę, a przed końcem polisy dostaje przypomnienie z prośbą o kontakt.",
      ],
    ],
    faq: [
      {
        q: "Czy agent ubezpieczeniowy może mieć własną stronę?",
        a: "Tak. Warto podać numer wpisu do rejestru agentów i towarzystwa, które reprezentujesz. Przy agencie jednego towarzystwa sprawdź też zasady używania jego logo.",
      },
      {
        q: "Czy strona może przypominać klientom o końcu polisy?",
        a: "Tak, jako dodatek: przypomnienie idzie SMS-em albo mailem kilka tygodni przed końcem polisy.",
      },
    ],
    przyklady: [
      {
        n: "Ubezpieczenia Kowalczyk",
        k: "biuro",
        c: "#1d4ed8",
        o: ["4,9", 76],
      },
      {
        n: "Multiagencja Ubezpieczeniowa Tarcza",
        k: "biuro",
        c: "#0f766e",
        o: ["4,8", 134],
      },
      {
        n: "Agent Ubezpieczeniowy Marek Sowa",
        k: "biuro",
        c: "#9a3412",
        o: ["5,0", 42],
      },
      {
        n: "Ubezpieczenia Bezpieczny Dom",
        k: "biuro",
        c: "#15803d",
        o: ["4,8", 58],
      },
    ],
  },
  {
    slug: "szkoly-jezykowej",
    dla: "szkoły językowej",
    krotko: "Szkoła językowa",
    tytul: "Strona internetowa dla szkoły językowej od 1 050 zł netto",
    opis: "Strona szkoły językowej: kursy i poziomy, ceny semestru, test poziomujący online, lektorzy i zapisy. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Zapisy w szkołach językowych to dwa szczyty: koniec sierpnia i styczeń. Strona ma wtedy szybko odpowiedzieć, jaki kurs, na jakim poziomie, kiedy start i ile kosztuje.",
    musi: [
      [
        "Kursy z poziomem i ceną",
        "Język, poziom, liczba osób w grupie, dni i godziny, cena za semestr.",
      ],
      [
        "Test poziomujący",
        "Krótki test online, po którym kandydat zostawia kontakt. Dostajesz zapis z poziomem.",
      ],
      [
        "Lektorzy",
        "Zdjęcie, języki, doświadczenie. Rodzice i dorośli chcą wiedzieć, kto uczy.",
      ],
      [
        "Zapisy",
        "Formularz z wyborem grupy albo lekcji indywidualnych, także online.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie szkoły może być test poziomujący?",
        a: "Tak, jako dodatek. Kandydat rozwiązuje kilkanaście pytań, widzi swój poziom i od razu zapisuje się do grupy.",
      },
      {
        q: "Kiedy zrobić stronę szkoły językowej?",
        a: "Najpóźniej 6 tygodni przed zapisami, czyli w lipcu przed wrześniem albo w listopadzie przed styczniem. Google potrzebuje czasu, żeby pokazać nową stronę.",
      },
    ],
    przyklady: [
      { n: "Szkoła Językowa Lingo", k: "inne", c: "#2563eb", o: ["4,9", 118] },
      { n: "Szkoła Językowa Babel", k: "inne", c: "#b91c1c", o: ["4,8", 76] },
      { n: "Akademia Językowa Most", k: "inne", c: "#0f766e", o: ["4,9", 64] },
      {
        n: "Kursy Angielskiego Speak",
        k: "inne",
        c: "#7c3aed",
        o: ["5,0", 39],
      },
    ],
  },
  {
    slug: "trenera-personalnego",
    dla: "trenera personalnego",
    krotko: "Trener personalny",
    tytul: "Strona internetowa dla trenera personalnego od 1 050 zł netto",
    opis: "Strona trenera personalnego: pakiety treningów i ceny, efekty podopiecznych, prowadzenie online, zapis na trening próbny. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Ludzie szukają trenera po Nowym Roku i przed latem. Wybierają tego, kto pokazuje efekty, jasno podaje ceny i pozwala zapisać się na pierwszy trening bez pisania na Instagramie.",
    musi: [
      [
        "Pakiety i ceny",
        "Pojedynczy trening, pakiet 10, prowadzenie online. Z ceną, a nie „napisz po cenę”.",
      ],
      ["Efekty podopiecznych", "Metamorfozy i opinie, za zgodą podopiecznych."],
      [
        "Gdzie trenujesz",
        "Siłownia, dojazd do klienta, trening online. Klient szuka trenera blisko siebie.",
      ],
      [
        "Trening próbny",
        "Formularz z celem i dostępnymi godzinami. Najprostszy pierwszy krok dla nowej osoby.",
      ],
    ],
    faq: [
      {
        q: "Po co trenerowi strona, skoro ma Instagram?",
        a: "Instagram pokazuje Cię obserwującym. Strona przyciąga ludzi, którzy wpisują w Google „trener personalny” i nazwę miasta, i daje im jasny cennik i zapis.",
      },
      {
        q: "Czy na stronie mogę sprzedawać plany treningowe?",
        a: "Tak, jako dodatek z płatnością online. Klient płaci, a plan w PDF przychodzi mu na maila.",
      },
    ],
    przyklady: [
      {
        n: "Trener Personalny Kuba Mocny",
        k: "inne",
        c: "#dc2626",
        o: ["5,0", 64],
      },
      { n: "Fit Studio Joga", k: "inne", c: "#7c3aed", o: ["4,9", 87] },
      { n: "Trening z Anią Fitness", k: "inne", c: "#db2777", o: ["5,0", 52] },
      { n: "Crossfit Box Stal", k: "inne", c: "#18181b", o: ["4,8", 143] },
    ],
  },
  {
    slug: "firmy-przeprowadzkowej",
    dla: "firmy przeprowadzkowej",
    krotko: "Przeprowadzki",
    tytul: "Strona internetowa dla firmy przeprowadzkowej od 1 050 zł",
    opis: "Strona firmy przeprowadzkowej: wycena online (metraż, piętro, winda), flota, ubezpieczenie mienia, terminy i opinie. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Przeprowadzkę zamawia się raz na kilka lat, więc klient nie zna cen i boi się o swoje rzeczy. Strona ma podać cenę od razu i pokazać, że meble dojadą całe.",
    musi: [
      [
        "Wycena online",
        "Metraż, piętro, winda, odległość, pakowanie. Klient widzi cenę orientacyjną i rezerwuje termin.",
      ],
      [
        "Ubezpieczenie mienia",
        "Na jaką kwotę i co obejmuje. To najczęstsze pytanie przed zleceniem.",
      ],
      ["Flota i ekipa", "Zdjęcia aut z wymiarami paki i ekipy przy pracy."],
      [
        "Kalendarz terminów",
        "Końce miesięcy i soboty znikają szybko. Pokaż, że warto rezerwować wcześniej.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być kalkulator ceny przeprowadzki?",
        a: "Tak. Klient podaje metraż, piętra i odległość, widzi cenę orientacyjną i zostawia kontakt. Stawki ustawiasz Ty.",
      },
      {
        q: "Czy klient może przesłać zdjęcia mebli?",
        a: "Tak. Zdjęcia pomagają dobrać auto i ekipę, a Ty wyceniasz bez oględzin.",
      },
    ],
    przyklady: [
      { n: "Przeprowadzki Tur", k: "inne", c: "#c2410c", o: ["4,8", 176] },
      {
        n: "Transport i Przeprowadzki Max",
        k: "inne",
        c: "#1d4ed8",
        o: ["4,7", 98],
      },
      {
        n: "Przeprowadzki Bez Stresu",
        k: "inne",
        c: "#15803d",
        o: ["4,9", 143],
      },
      { n: "Przewóz Mebli Kowalski", k: "inne", c: "#334155", o: ["4,8", 61] },
    ],
  },
  {
    slug: "studia-tatuazu",
    dla: "studia tatuażu",
    krotko: "Studio tatuażu",
    tytul: "Strona internetowa dla studia tatuażu od 1 050 zł netto w 2 dni",
    opis: "Strona studia tatuażu: portfolio artystów i stylów, zapytanie z projektem i miejscem na ciele, zadatek, pielęgnacja. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Klient wybiera tatuatora po stylu, nie po adresie. Strona ma pokazać portfolio każdego artysty i przyjąć zapytanie z projektem, rozmiarem i miejscem na ciele.",
    musi: [
      [
        "Portfolio według artystów",
        "Każdy tatuator ze swoim stylem i galerią. Klient trafia od razu do właściwej osoby.",
      ],
      [
        "Zapytanie z projektem",
        "Opis, zdjęcia inspiracji, rozmiar, miejsce na ciele. Wycena bez wymiany kilkunastu wiadomości.",
      ],
      [
        "Zadatek i zasady",
        "Ile wynosi zadatek, kiedy przepada, jak przełożyć termin. Mniej nieodwołanych wizyt.",
      ],
      [
        "Pielęgnacja",
        "Instrukcja po wizycie, do której odsyłasz klientów zamiast pisać ją za każdym razem.",
      ],
    ],
    faq: [
      {
        q: "Czy strona studia może pobierać zadatek?",
        a: "Tak, jako dodatek z płatnością online. Klient wpłaca zadatek przy rezerwacji, a termin potwierdza się sam.",
      },
      {
        q: "Po co studiu strona, skoro ma Instagram?",
        a: "Instagram pokazuje prace, ale zapytania giną w wiadomościach. Strona zbiera je w jednym formacie z projektem, rozmiarem i miejscem na ciele.",
      },
    ],
    przyklady: [
      { n: "Black Ink Tattoo", k: "uroda", c: "#18181b", o: ["4,9", 214] },
      { n: "Studio Tatuażu Kruk", k: "uroda", c: "#7f1d1d", o: ["5,0", 132] },
      { n: "Tattoo Atelier Linia", k: "uroda", c: "#3f3f46", o: ["4,9", 87] },
      { n: "Tatuaż Igła i Tusz", k: "uroda", c: "#1e3a8a", o: ["4,8", 66] },
    ],
  },
  {
    slug: "kawiarni",
    dla: "kawiarni",
    krotko: "Kawiarnia",
    tytul: "Strona internetowa dla kawiarni od 1 050 zł netto w 2 dni",
    opis: "Strona kawiarni: menu z cenami, godziny otwarcia, zdjęcia wnętrza, zamówienia tortów i wydarzenia. Szybka na telefonie. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Do kawiarni ludzie trafiają z mapy w telefonie, często idąc ulicą. Strona ma w 3 sekundy pokazać wnętrze, menu z cenami i godziny, bo decyzja zapada przy następnym skrzyżowaniu.",
    musi: [
      [
        "Menu z cenami",
        "Kawa, ciasta, śniadania. Tekst, nie zdjęcie karty w PDF, bo Google go czyta, a telefon szybko ładuje.",
      ],
      [
        "Zdjęcia wnętrza",
        "Stoliki, światło, ogródek. Ludzie wybierają kawiarnię na spotkanie albo do pracy po klimacie.",
      ],
      [
        "Godziny i dojazd",
        "Aktualne godziny, mapa, informacja o wi-fi, gniazdkach i miejscu dla psa.",
      ],
      [
        "Zamówienia i wydarzenia",
        "Torty na zamówienie, rezerwacja sali, koncerty i degustacje. Formularz zamiast telefonu w godzinach szczytu.",
      ],
    ],
    faq: [
      {
        q: "Czy kawiarnia potrzebuje strony, skoro ma profil w Google?",
        a: "Profil pokazuje adres i opinie. Strona daje menu, zamówienia tortów i rezerwacje sali, a do tego pozycję w Google na „kawiarnia” i nazwę dzielnicy.",
      },
      {
        q: "Kto zmienia menu na stronie?",
        a: "W wersji za 1 050 zł zmiany wprowadzamy my: wysyłasz nowe menu, a my je podmieniamy. Samodzielną edycję daje wersja z panelem za 3 900 zł.",
      },
    ],
    przyklady: [
      { n: "Kawiarnia Ziarno", k: "gastro", c: "#78350f", o: ["4,8", 214] },
      { n: "Cafe Lumen", k: "gastro", c: "#a16207", o: ["4,7", 163] },
      { n: "Kawiarnia pod Zegarem", k: "gastro", c: "#9f1239", o: ["4,9", 97] },
      { n: "Kawa i Książka", k: "gastro", c: "#365314", o: ["4,8", 76] },
    ],
  },
  {
    slug: "cukierni",
    dla: "cukierni",
    krotko: "Cukiernia",
    tytul: "Strona internetowa dla cukierni od 1 050 zł netto w 2 dni",
    opis: "Strona cukierni: torty na zamówienie z formularzem, galeria, cennik za kilogram, terminy odbioru i oferta na wesela. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Tort na urodziny, komunię albo wesele zamawia się z wyprzedzeniem i po zdjęciach. Strona z galerią tortów i formularzem zamówienia przyjmuje zamówienia, gdy Ty stoisz przy blacie.",
    musi: [
      [
        "Galeria tortów",
        "Podzielona na okazje: urodziny, komunia, wesele, firmowe. Klient pokazuje, który mu się podoba.",
      ],
      [
        "Formularz zamówienia",
        "Liczba osób, smak, data odbioru, zdjęcie inspiracji. Zamówienie przychodzi kompletne.",
      ],
      [
        "Cennik",
        "Cena za kilogram albo za porcję i dopłaty za dekoracje. Mniej pytań „ile to kosztuje”.",
      ],
      [
        "Terminy",
        "Z jakim wyprzedzeniem przyjmujesz zamówienia i kiedy są wolne terminy na wesela.",
      ],
    ],
    faq: [
      {
        q: "Czy klient może zamówić tort przez stronę?",
        a: "Tak. Formularz zbiera smak, liczbę porcji, datę odbioru i zdjęcie inspiracji. Przedpłatę online można dodać jako dodatek.",
      },
      {
        q: "Czy strona cukierni może sprzedawać wypieki z dostawą?",
        a: "Prosty sklep z odbiorem osobistym albo dostawą to osobna wycena. Na start wystarcza formularz zamówienia, który dostajesz mailem.",
      },
    ],
    przyklady: [
      { n: "Cukiernia Słodki Kąt", k: "gastro", c: "#be185d", o: ["4,9", 187] },
      { n: "Pracownia Tortów Bez", k: "gastro", c: "#9d174d", o: ["5,0", 64] },
      {
        n: "Piekarnia i Cukiernia Kłos",
        k: "gastro",
        c: "#a16207",
        o: ["4,8", 241],
      },
      { n: "Torty Ani", k: "gastro", c: "#7c3aed", o: ["4,9", 53] },
    ],
  },
  {
    slug: "notariusza",
    dla: "notariusza",
    krotko: "Notariusz",
    tytul: "Strona internetowa dla notariusza od 1 050 zł netto w 2 dni",
    opis: "Strona kancelarii notarialnej: czynności, wykaz dokumentów do aktu, taksa, godziny i rejestracja terminu. 1 050 zł netto, gotowa w 2 dni, hosting w cenie.",
    wstep:
      "Klient notariusza ma jedno pytanie: jakie dokumenty przynieść. Strona, która odpowiada na to dla każdej czynności, oszczędza telefony i przekładane terminy.",
    musi: [
      [
        "Dokumenty do każdej czynności",
        "Sprzedaż mieszkania, darowizna, testament, pełnomocnictwo. Lista do wydruku przed wizytą.",
      ],
      [
        "Taksa notarialna",
        "Informacja, od czego zależy wynagrodzenie notariusza i jakie są stawki maksymalne z rozporządzenia.",
      ],
      [
        "Rejestracja terminu",
        "Formularz z rodzajem czynności i danymi nieruchomości. Kancelaria przygotowuje projekt aktu wcześniej.",
      ],
      [
        "Godziny i dojazd",
        "Także informacja o czynnościach poza kancelarią, na przykład w szpitalu albo w domu klienta.",
      ],
    ],
    faq: [
      {
        q: "Czy notariusz może mieć stronę internetową?",
        a: "Tak, jeśli ma charakter informacyjny: czynności, dokumenty, taksa, kontakt. Treści piszemy bez sformułowań reklamowych, zgodnie z zasadami etyki zawodowej.",
      },
      {
        q: "Czy klient może przesłać dokumenty przez stronę?",
        a: "Tak, formularz przyjmuje skany, na przykład odpis księgi wieczystej. Dane osobowe przechodzą szyfrowanym połączeniem i trafiają tylko na Twoją skrzynkę.",
      },
    ],
    przyklady: [
      {
        n: "Kancelaria Notarialna Grabowska",
        k: "biuro",
        c: "#1e3a8a",
        o: ["4,9", 58],
      },
      {
        n: "Notariusz Piotr Malinowski",
        k: "biuro",
        c: "#7f1d1d",
        o: ["5,0", 37],
      },
      {
        n: "Kancelaria Notarialna Rynek",
        k: "biuro",
        c: "#44403c",
        o: ["4,8", 92],
      },
      {
        n: "Notariusz Kowalska i Wspólnicy",
        k: "biuro",
        c: "#0f766e",
        o: ["4,9", 41],
      },
    ],
  },
  {
    slug: "studia-detailingu",
    dla: "studia detailingu",
    krotko: "Detailing",
    tytul: "Strona internetowa dla studia detailingu od 1 050 zł netto",
    opis: "Strona studia detailingu: pakiety z cenami, korekta lakieru, powłoki ceramiczne i PPF, zdjęcia efektów i rezerwacja terminu. 1 050 zł netto, 2 dni.",
    wstep:
      "Klient detailingu porównuje zdjęcia efektów i ceny pakietów. Studio, które pokazuje jedno i drugie od razu, dostaje rezerwację, a reszta pytania „ile za ceramikę do golfa”.",
    musi: [
      [
        "Pakiety z ceną",
        "Mycie, korekta jedno- i wieloetapowa, ceramika, PPF. Ceny od, zależnie od wielkości auta.",
      ],
      [
        "Efekty",
        "Zdjęcia przed i po w dobrym świetle, z marką auta i zakresem prac.",
      ],
      [
        "Wolne terminy",
        "Korekta z ceramiką zajmuje kilka dni. Klient widzi, kiedy może zostawić auto.",
      ],
      [
        "Formularz z autem",
        "Marka, model, rok, stan lakieru, zdjęcia. Wycena bez oglądania auta na miejscu.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie mogą być ceny zależne od wielkości auta?",
        a: "Tak. Klient wybiera klasę auta i pakiet, a cena zmienia się od razu. Stawki ustawiasz Ty.",
      },
      {
        q: "Czy klient może zarezerwować termin online?",
        a: "Tak, jako dodatek z kalendarzem. Na start wystarcza formularz z autem i proponowaną datą, który dostajesz mailem.",
      },
    ],
    przyklady: [
      {
        n: "Detailing Studio Lustro",
        k: "detailing",
        c: "#0f172a",
        o: ["5,0", 118],
      },
      { n: "Car Spa Połysk", k: "detailing", c: "#1d4ed8", o: ["4,9", 76] },
      {
        n: "Ceramika i Folia PPF Garage",
        k: "detailing",
        c: "#b91c1c",
        o: ["4,9", 54],
      },
      {
        n: "Myjnia Ręczna i Detailing Kropla",
        k: "detailing",
        c: "#0e7490",
        o: ["4,8", 203],
      },
    ],
  },
  {
    slug: "hydraulika",
    dla: "hydraulika",
    krotko: "Hydraulik",
    tytul: "Strona internetowa dla hydraulika od 1 050 zł netto w 2 dni",
    opis: "Strona hydraulika: awarie z dojazdem, instalacje wod-kan, biały montaż, cennik usług i obszar działania. Telefon do kliknięcia. 1 050 zł netto, 2 dni.",
    wstep:
      "Do hydraulika dzwoni się, gdy coś cieknie. Klient wpisuje „hydraulik” i nazwę miasta, otwiera pierwsze wyniki na telefonie i dzwoni tam, gdzie od razu widzi numer i dojazd dziś.",
    musi: [
      [
        "Telefon na górze",
        "Duży przycisk „Zadzwoń”, widoczny bez przewijania. Przy awarii nikt nie szuka formularza.",
      ],
      [
        "Obszar i czas dojazdu",
        "Dzielnice i miejscowości, w których pracujesz, i ile trwa dojazd.",
      ],
      [
        "Cennik usług",
        "Wymiana baterii, udrożnienie odpływu, podłączenie pralki. Ceny od uspokajają klienta.",
      ],
      [
        "Większe zlecenia",
        "Wymiana instalacji, łazienka, ogrzewanie podłogowe. Formularz ze zdjęciami do wyceny.",
      ],
    ],
    faq: [
      {
        q: "Czy hydraulikowi potrzebna jest strona, skoro klienci dzwonią z polecenia?",
        a: "Polecenia dają stałych klientów. Strona daje nowych: ludzi, którzy przy awarii szukają hydraulika w Google i dzwonią do pierwszego, który ma numer i ceny.",
      },
      {
        q: "Czy strona może pokazywać, że dziś mam wolny termin?",
        a: "Tak, jako dodatek: przełącznik „przyjmuję dziś zlecenia” zmieniasz z telefonu, a strona pokazuje go klientom.",
      },
    ],
    przyklady: [
      { n: "Hydraulik Kowalczyk", k: "budowa", c: "#1d4ed8", o: ["4,9", 167] },
      {
        n: "Usługi Hydrauliczne Kran",
        k: "budowa",
        c: "#0e7490",
        o: ["4,8", 94],
      },
      {
        n: "Instalacje Wod-Kan Nowicki",
        k: "budowa",
        c: "#c2410c",
        o: ["4,7", 58],
      },
      {
        n: "Hydraulik 24h Pogotowie",
        k: "budowa",
        c: "#b91c1c",
        o: ["4,8", 231],
      },
    ],
  },
  {
    slug: "elektryka",
    dla: "elektryka",
    krotko: "Elektryk",
    tytul: "Strona internetowa dla elektryka od 1 050 zł netto w 2 dni",
    opis: "Strona elektryka: instalacje, rozdzielnice, pomiary z protokołem, uprawnienia SEP, cennik i wycena ze zdjęć. Telefon do kliknięcia. 1 050 zł netto, 2 dni.",
    wstep:
      "Elektryka szuka się w dwóch sytuacjach: awaria albo remont. W obu klient chce zobaczyć uprawnienia, obszar działania i numer do kliknięcia.",
    musi: [
      [
        "Uprawnienia",
        "Świadectwo kwalifikacyjne SEP (E i D), ubezpieczenie OC. Klient remontujący mieszkanie o to pyta.",
      ],
      [
        "Usługi z ceną od",
        "Wymiana gniazdek, rozdzielnicy, instalacji w mieszkaniu, pomiary elektryczne z protokołem.",
      ],
      [
        "Obszar działania",
        "Miasta i dzielnice, w których pracujesz, i dopłata za dojazd poza nie.",
      ],
      [
        "Wycena ze zdjęć",
        "Klient wysyła zdjęcie rozdzielnicy albo rzut mieszkania. Wyceniasz bez dojazdu.",
      ],
    ],
    faq: [
      {
        q: "Co powinno być na stronie elektryka?",
        a: "Uprawnienia SEP, zakres usług z cenami od, obszar działania, zdjęcia realizacji i telefon widoczny od razu na telefonie.",
      },
      {
        q: "Czy na stronie mogę osobno pokazać fotowoltaikę albo ładowarki do aut?",
        a: "Tak. Każda usługa może mieć osobną sekcję albo podstronę, bo klienci szukają ich innymi frazami niż zwykłego elektryka.",
      },
    ],
    przyklady: [
      { n: "Elektryk Wiśniewski", k: "budowa", c: "#ca8a04", o: ["4,9", 112] },
      {
        n: "Usługi Elektryczne Iskra",
        k: "budowa",
        c: "#1d4ed8",
        o: ["4,8", 76],
      },
      { n: "Elektro-Instal Mazur", k: "budowa", c: "#c2410c", o: ["4,7", 49] },
      {
        n: "Elektryk i Fotowoltaika Słońce",
        k: "budowa",
        c: "#15803d",
        o: ["4,9", 64],
      },
    ],
  },
  {
    slug: "hotelu",
    dla: "hotelu",
    krotko: "Hotel",
    tytul: "Strona internetowa dla hotelu od 1 050 zł netto w 2 dni",
    opis: "Strona hotelu: pokoje ze zdjęciami i ceną, zapytanie o termin bez prowizji Bookingu, konferencje, dojazd. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Gość znajduje hotel na Bookingu, a potem szuka go w Google, żeby sprawdzić, czy bezpośrednio będzie taniej. Strona ma mu to pokazać i przyjąć zapytanie, zanim wróci do portalu.",
    musi: [
      [
        "Pokoje z ceną od",
        "Zdjęcia każdego typu pokoju, metraż, łóżka i cena za noc. Bez tego gość wraca do portalu.",
      ],
      [
        "Rezerwacja bezpośrednia",
        "Formularz z datami i liczbą osób albo link do Twojego systemu rezerwacji. Bez 15–18% prowizji.",
      ],
      [
        "Konferencje i wydarzenia",
        "Sale, catering i pakiety dla firm. To zapytania warte więcej niż kilka nocy.",
      ],
      [
        "Dojazd i parking",
        "Mapa, odległość od centrum, lotniska i dworca, parking i ładowarka dla aut.",
      ],
    ],
    faq: [
      {
        q: "Czy strona zastąpi Booking?",
        a: "Nie musi. Strona przejmuje gości, którzy i tak szukają hotelu po nazwie, a stali goście rezerwują bezpośrednio, bez prowizji.",
      },
      {
        q: "Czy podepniecie mój system rezerwacji?",
        a: "Tak. Dodajemy przycisk albo okno systemu, którego już używasz. Jeśli go nie masz, wystarczy formularz zapytania o termin.",
      },
    ],
    przyklady: [
      { n: "Hotel Pod Lipami", k: "inne", c: "#0f766e", o: ["4,7", 412] },
      { n: "Hotel Panorama", k: "inne", c: "#1e3a8a", o: ["4,6", 389] },
      { n: "Hotel Stary Młyn", k: "inne", c: "#92400e", o: ["4,8", 256] },
      { n: "Hotel Nad Jeziorem", k: "inne", c: "#0369a1", o: ["4,7", 198] },
    ],
  },
  {
    slug: "pensjonatu",
    dla: "pensjonatu",
    krotko: "Pensjonat",
    tytul: "Strona internetowa dla pensjonatu od 1 050 zł netto w 2 dni",
    opis: "Strona pensjonatu i domków: pokoje, cennik sezonowy, wolne terminy, okolica i zapytanie o pobyt bez prowizji portali. 1 050 zł netto, w 2 dni.",
    wstep:
      "Mały pensjonat żyje z gości, którzy wracają i polecają go dalej. Strona daje im miejsce, gdzie sprawdzą termin i zarezerwują bez portalu.",
    musi: [
      [
        "Cennik sezonowy",
        "Ceny za noc w sezonie i poza nim, ferie, długie weekendy, minimalna liczba nocy.",
      ],
      [
        "Pokoje i domki",
        "Zdjęcia, liczba miejsc, kuchnia, łazienka, widok. Gość wybiera konkretny pokój.",
      ],
      [
        "Okolica",
        "Szlaki, wyciągi, jezioro, atrakcje dla dzieci i odległości. To powód przyjazdu.",
      ],
      [
        "Zapytanie o termin",
        "Daty, liczba osób, zwierzę. Odpowiadasz mailem albo telefonem, bez prowizji.",
      ],
    ],
    faq: [
      {
        q: "Czy strona ma sens, skoro goście przychodzą z Bookingu?",
        a: "Ma. Gość z portalu po pobycie wraca do Ciebie przez stronę, a każda taka rezerwacja to kilkanaście procent więcej w kieszeni.",
      },
      {
        q: "Czy mogę mieć stronę po polsku i po angielsku?",
        a: "Tak, druga wersja językowa to osobna podstrona w ramach 5 podstron albo wycena dodatkowa przy większej stronie.",
      },
    ],
    przyklady: [
      {
        n: "Pensjonat Pod Gubałówką",
        k: "inne",
        c: "#166534",
        o: ["4,9", 287],
      },
      { n: "Domki nad Jeziorem", k: "inne", c: "#0369a1", o: ["4,8", 143] },
      { n: "Willa Leśny Zakątek", k: "inne", c: "#3f6212", o: ["4,9", 96] },
      { n: "Agroturystyka Pod Lasem", k: "inne", c: "#a16207", o: ["4,8", 74] },
    ],
  },
  {
    slug: "kwiaciarni",
    dla: "kwiaciarni",
    krotko: "Kwiaciarnia",
    tytul: "Strona internetowa dla kwiaciarni od 1 050 zł netto w 2 dni",
    opis: "Strona kwiaciarni: bukiety z ceną, zamówienie z dostawą tego samego dnia, florystyka ślubna i wieńce. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Kwiaty kupuje się na ostatnią chwilę: urodziny, rocznica, przeprosiny. Klient szuka „kwiaciarnia z dostawą” i zamawia tam, gdzie od razu widzi bukiet, cenę i godzinę dostawy.",
    musi: [
      [
        "Bukiety z ceną",
        "Kilka gotowych kompozycji w trzech rozmiarach. Klient wybiera szybciej, gdy widzi cenę.",
      ],
      [
        "Dostawa i godziny",
        "Obszar dostawy, cena dojazdu i do której godziny zamówienie dojedzie dziś.",
      ],
      [
        "Śluby i wieńce",
        "Osobne sekcje z galerią. Te zamówienia planuje się wcześniej i są warte najwięcej.",
      ],
      [
        "Zamówienie z bilecikiem",
        "Formularz: bukiet, adres, godzina, treść bilecika. Płatność przelewem albo przy odbiorze.",
      ],
    ],
    faq: [
      {
        q: "Czy to jest sklep internetowy?",
        a: "Nie. To strona z bukietami i formularzem zamówienia, za 1 050 zł. Sklep z koszykiem i płatnościami online robimy od 9 900 zł.",
      },
      {
        q: "Jak zmienię bukiety na Walentynki albo Dzień Matki?",
        a: "Wysyłasz nam zdjęcia i ceny, podmieniamy w ramach opieki albo jednorazowej poprawki.",
      },
    ],
    przyklady: [
      { n: "Kwiaciarnia Róża", k: "ogrod", c: "#be185d", o: ["4,9", 318] },
      {
        n: "Pracownia Florystyczna Bukiet",
        k: "ogrod",
        c: "#9d174d",
        o: ["4,8", 142],
      },
      { n: "Kwiaty u Ani", k: "ogrod", c: "#c2410c", o: ["4,9", 207] },
      { n: "Kwiaciarnia Storczyk", k: "ogrod", c: "#7c3aed", o: ["4,7", 88] },
    ],
  },
  {
    slug: "architekta",
    dla: "architekta",
    krotko: "Architekt",
    tytul: "Strona internetowa dla architekta od 1 050 zł netto w 2 dni",
    opis: "Strona architekta i projektanta wnętrz: portfolio realizacji, etapy współpracy, cena za m² i zapytanie o projekt. 1 050 zł netto, w 2 dni.",
    wstep:
      "Architekta wybiera się po realizacjach i po tym, czy rozumie budżet klienta. Strona ma pokazać kilka projektów z opisem, sposób pracy i rząd wielkości ceny, zanim klient zadzwoni.",
    musi: [
      [
        "Portfolio z opisem",
        "Kilka realizacji: metraż, budżet, czas, zdjęcia przed i po albo wizualizacje.",
      ],
      [
        "Etapy współpracy",
        "Inwentaryzacja, koncepcja, projekt wykonawczy, nadzór. Klient wie, za co płaci.",
      ],
      [
        "Cena za m²",
        "Widełki za projekt domu i wnętrz. Odsiewa zapytania spoza budżetu.",
      ],
      [
        "Zapytanie o projekt",
        "Metraż, lokalizacja, termin i budżet. Rozmowę zaczynasz z konkretami.",
      ],
    ],
    faq: [
      {
        q: "Czy portfolio na Instagramie nie wystarczy?",
        a: "Instagram pokazuje zdjęcia, ale nie mówi, ile kosztuje projekt i jak wygląda współpraca. Strona odpowiada na to i jest w Google pod frazą z miastem.",
      },
      {
        q: "Ile realizacji pokazać?",
        a: "Od 4 do 8, najlepiej z różnymi budżetami. Lepiej mniej i z opisem niż galeria bez kontekstu.",
      },
    ],
    przyklady: [
      {
        n: "Pracownia Architektoniczna Forma",
        k: "budowa",
        c: "#334155",
        o: ["5,0", 41],
      },
      { n: "Studio Wnętrz Linia", k: "budowa", c: "#78716c", o: ["4,9", 67] },
      { n: "Architekt Nowicka", k: "budowa", c: "#0f766e", o: ["5,0", 29] },
      {
        n: "Architekci Dom i Wnętrze",
        k: "budowa",
        c: "#92400e",
        o: ["4,8", 53],
      },
    ],
  },
  {
    slug: "lekarza",
    dla: "lekarza",
    krotko: "Lekarz",
    tytul: "Strona internetowa dla lekarza od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu lekarskiego: lekarze, specjalizacje, cennik wizyt prywatnych, godziny przyjęć i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Pacjent szuka lekarza z nazwą specjalizacji i miasta. Wybiera gabinet, w którym od razu widzi, kto przyjmuje, ile kosztuje wizyta i jak się zapisać.",
    musi: [
      [
        "Lekarze i specjalizacje",
        "Zdjęcie, specjalizacja, doświadczenie i czym się zajmuje. Pacjent wybiera osobę, nie gabinet.",
      ],
      [
        "Cennik wizyt",
        "Konsultacja, wizyta kontrolna, USG, zabiegi. Cena podana z góry.",
      ],
      [
        "Zapis online",
        "Link do Znanego Lekarza albo systemu gabinetu, telefon i godziny rejestracji.",
      ],
      [
        "Dojazd i dostępność",
        "Adres, parking, winda, wejście bez schodów i godziny przyjęć.",
      ],
    ],
    faq: [
      {
        q: "Czy strona jest potrzebna, jeśli mam profil na Znanym Lekarzu?",
        a: "Tak. Strona jest Twoja, pokazuje cały gabinet i cennik, a zapis może dalej iść przez Znanego Lekarza, bez płacenia za wyróżnienie.",
      },
      {
        q: "Co z RODO i danymi pacjentów?",
        a: "Formularz zbiera tylko kontakt i termin. Dane medyczne zostają w systemie gabinetu, a polityka prywatności jest na stronie.",
      },
    ],
    przyklady: [
      {
        n: "Gabinet Pediatryczny Zdrowy Maluch",
        k: "zdrowie",
        c: "#0284c7",
        o: ["4,9", 276],
      },
      {
        n: "Przychodnia Lekarska Medica",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,7", 341],
      },
      {
        n: "Gabinet Kardiologiczny dr Lis",
        k: "zdrowie",
        c: "#b91c1c",
        o: ["4,9", 118],
      },
      {
        n: "Dermatolog dr Zielińska",
        k: "zdrowie",
        c: "#7c3aed",
        o: ["4,8", 164],
      },
    ],
  },
  {
    slug: "przedszkola",
    dla: "przedszkola",
    krotko: "Przedszkole",
    tytul: "Strona internetowa dla przedszkola od 1 050 zł netto w 2 dni",
    opis: "Strona przedszkola i żłobka: grupy, plan dnia, zajęcia, jadłospis, czesne i zapisy na nowy rok. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Rodzic wybiera przedszkole raz na kilka lat i porównuje kilka miejsc w okolicy. Strona ma mu pokazać ludzi, plan dnia, czesne i termin zapisów.",
    musi: [
      [
        "Kadra",
        "Zdjęcia i kwalifikacje wychowawców. Rodzic chce wiedzieć, kto będzie z dzieckiem.",
      ],
      [
        "Plan dnia i zajęcia",
        "Godziny, posiłki, drzemka, angielski, rytmika, wyjścia. Bez tego rodzic dzwoni z pytaniami.",
      ],
      [
        "Czesne i co obejmuje",
        "Opłata miesięczna, wyżywienie, zajęcia dodatkowe, dofinansowanie z gminy.",
      ],
      [
        "Zapisy i dzień otwarty",
        "Formularz zapisu albo zgłoszenie na dzień otwarty z wyborem terminu.",
      ],
    ],
    faq: [
      {
        q: "Czy rodzice znajdą przedszkole w Google?",
        a: "Tak, jeśli strona ma nazwę dzielnicy i frazy jak „przedszkole prywatne” albo „żłobek”. To główne źródło zapisów poza poleceniami.",
      },
      {
        q: "Czy mogę wrzucać jadłospis i galerię co tydzień?",
        a: "W wersji za 1 050 zł zmiany robimy my. Jeśli chcesz dodawać je sama, wybierz stronę z panelem edycji od 3 900 zł.",
      },
    ],
    przyklady: [
      { n: "Przedszkole Słoneczko", k: "inne", c: "#ea580c", o: ["4,9", 87] },
      {
        n: "Niepubliczne Przedszkole Kubuś",
        k: "inne",
        c: "#16a34a",
        o: ["4,8", 64],
      },
      { n: "Żłobek Mali Odkrywcy", k: "inne", c: "#0284c7", o: ["5,0", 39] },
      {
        n: "Przedszkole Bajkowy Domek",
        k: "inne",
        c: "#db2777",
        o: ["4,9", 52],
      },
    ],
  },
  {
    slug: "dietetyka",
    dla: "dietetyka",
    krotko: "Dietetyk",
    tytul: "Strona internetowa dla dietetyka od 1 050 zł netto w 2 dni",
    opis: "Strona dietetyka: pakiety konsultacji z ceną, efekty pacjentów, wizyty online i zapis na pierwszą konsultację. 1 050 zł netto, gotowa w 2 dni.",
    wstep:
      "Do dietetyka idzie się z konkretnym celem: schudnąć, ustawić dietę przy insulinooporności, przygotować się do zawodów. Strona ma pokazać, że prowadzisz takie przypadki, ile to kosztuje i jak się zapisać.",
    musi: [
      [
        "Pakiety z ceną",
        "Pierwsza konsultacja, pakiet miesięczny, jadłospis. Pacjent porównuje ceny, zanim napisze.",
      ],
      [
        "Z czym pracujesz",
        "Insulinooporność, Hashimoto, sport, dzieci, ciąża. Pacjent szuka specjalisty od swojego problemu.",
      ],
      [
        "Wizyty online",
        "Jak wygląda konsultacja przez wideo i jak dostaje się jadłospis. Poszerza zasięg poza miasto.",
      ],
      [
        "Zapis na konsultację",
        "Kalendarz albo formularz z celem i terminem. Bez czekania na odpowiedź na Instagramie.",
      ],
    ],
    faq: [
      {
        q: "Czy mogę pokazać metamorfozy pacjentów?",
        a: "Tak, za ich pisemną zgodą. Lepiej działają liczby i krótkie opisy niż zdjęcia przed i po.",
      },
      {
        q: "Czy strona może sprzedawać jadłospisy do pobrania?",
        a: "Tak, przyciskiem płatności przy każdym jadłospisie. Pełny sklep z kontami klientów wyceniamy osobno.",
      },
    ],
    przyklady: [
      {
        n: "Dietetyk Anna Kowalczyk",
        k: "zdrowie",
        c: "#16a34a",
        o: ["5,0", 134],
      },
      {
        n: "Poradnia Dietetyczna Zdrowa Miska",
        k: "zdrowie",
        c: "#65a30d",
        o: ["4,9", 88],
      },
      {
        n: "Dietetyk Sportowy Fit Plan",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,9", 61],
      },
      {
        n: "Gabinet Dietetyki Kliniczne",
        k: "zdrowie",
        c: "#0284c7",
        o: ["4,8", 47],
      },
    ],
  },
  {
    slug: "logopedy",
    dla: "logopedy",
    krotko: "Logopeda",
    tytul: "Strona internetowa dla logopedy od 1 050 zł netto w 2 dni",
    opis: "Strona logopedy: terapia dzieci i dorosłych, diagnoza, cennik zajęć, zapis na pierwszą wizytę i zajęcia online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Rodzic szuka logopedy, gdy przedszkole albo pediatra zwróci uwagę na mowę dziecka. Chce wiedzieć, od jakiego wieku przyjmujesz, ile trwa diagnoza i kiedy jest wolny termin.",
    musi: [
      [
        "Z czym przychodzą",
        "Seplenienie, opóźniony rozwój mowy, jąkanie, terapia dorosłych po udarze. Rodzic rozpoznaje swój problem.",
      ],
      [
        "Diagnoza i terapia",
        "Jak wygląda pierwsza wizyta, ile trwa terapia, co rodzic robi w domu.",
      ],
      [
        "Cennik",
        "Diagnoza, zajęcia 30 i 45 minut, zajęcia online. Podane z góry.",
      ],
      [
        "Zapis",
        "Formularz z wiekiem dziecka i problemem albo telefon. Odpowiadasz między zajęciami.",
      ],
    ],
    faq: [
      {
        q: "Czy rodzice szukają logopedy w Google?",
        a: "Tak, wpisują „logopeda” z nazwą dzielnicy albo miasta. Strona z tymi słowami i wizytówką Google trafia do takich wyników.",
      },
      {
        q: "Czy na stronie mogą być ćwiczenia do pobrania?",
        a: "Tak, jako pliki PDF. To powód, żeby rodzice wracali na stronę i polecali ją innym.",
      },
    ],
    przyklady: [
      {
        n: "Gabinet Logopedyczny Mówię",
        k: "zdrowie",
        c: "#7c3aed",
        o: ["5,0", 76],
      },
      { n: "Logopeda Kasia Nowak", k: "zdrowie", c: "#db2777", o: ["5,0", 42] },
      {
        n: "Centrum Logopedyczne Gaduła",
        k: "zdrowie",
        c: "#ea580c",
        o: ["4,9", 91],
      },
      {
        n: "Neurologopeda Wiśniewska",
        k: "zdrowie",
        c: "#0284c7",
        o: ["4,9", 38],
      },
    ],
  },
  {
    slug: "szkoly-jazdy",
    dla: "szkoły jazdy",
    krotko: "Szkoła jazdy",
    tytul: "Strona internetowa dla szkoły jazdy od 1 050 zł netto w 2 dni",
    opis: "Strona szkoły jazdy: kurs prawa jazdy kat. B z ceną, terminy kursów, zdawalność, jazdy doszkalające i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kursant wybiera szkołę jazdy po cenie, terminie najbliższego kursu i opiniach. Najczęściej szuka z telefonu, więc te trzy rzeczy muszą być widoczne bez przewijania.",
    musi: [
      [
        "Cena kursu",
        "Kategoria B, raty, jazdy doszkalające. Cena z teorią i bez, żeby nie było pytań.",
      ],
      [
        "Najbliższe kursy",
        "Daty startu teorii i godziny. Kursant zapisuje się tam, gdzie zaczyna najwcześniej.",
      ],
      [
        "Instruktorzy i auta",
        "Zdjęcia aut egzaminacyjnych i instruktorów. Kursant chce wiedzieć, czym będzie jeździł.",
      ],
      [
        "Zapis online",
        "Formularz z kategorią i terminem albo zapis na konkretny kurs.",
      ],
    ],
    faq: [
      {
        q: "Czy strona pomoże konkurować z dużymi ośrodkami?",
        a: "Tak, jeśli pokazuje to, czego duże ośrodki nie mówią: najbliższy termin, imiona instruktorów i cenę bez gwiazdek.",
      },
      {
        q: "Czy mogę zmieniać terminy kursów co miesiąc?",
        a: "Wysyłasz nam daty, wpisujemy je w ramach opieki. Samodzielną edycję daje strona z panelem od 3 900 zł.",
      },
    ],
    przyklady: [
      { n: "Szkoła Jazdy Start", k: "inne", c: "#dc2626", o: ["4,9", 412] },
      { n: "OSK Zielone Światło", k: "inne", c: "#16a34a", o: ["4,8", 238] },
      {
        n: "Szkoła Jazdy Kierownica",
        k: "inne",
        c: "#2563eb",
        o: ["4,9", 176],
      },
      { n: "Nauka Jazdy u Marka", k: "inne", c: "#ea580c", o: ["5,0", 94] },
    ],
  },
  {
    slug: "sali-weselnej",
    dla: "sali weselnej",
    krotko: "Sala weselna",
    tytul: "Strona internetowa dla sali weselnej od 1 050 zł netto w 2 dni",
    opis: "Strona sali weselnej: sala i ogród na zdjęciach, menu z ceną za osobę, wolne terminy, noclegi i umówienie oglądania. 1 050 zł netto, w 2 dni.",
    wstep:
      "Para wybiera salę rok wcześniej i porównuje kilka miejsc. Zanim przyjedzie obejrzeć, chce znać wolne soboty, cenę za osobę i liczbę miejsc.",
    musi: [
      [
        "Sala na zdjęciach",
        "Sala nakryta na wesele, ogród, parkiet, plener do zdjęć. Para ocenia klimat.",
      ],
      [
        "Menu i cena za osobę",
        "Pakiety menu z ceną. Bez tego para dzwoni tylko po to, żeby zapytać o cenę.",
      ],
      [
        "Wolne terminy",
        "Wolne soboty w najbliższym sezonie. Najczęstsze pytanie od par.",
      ],
      [
        "Umówienie oglądania",
        "Formularz z datą wesela i liczbą gości. Przyjeżdżają tylko pary z pasującym terminem.",
      ],
    ],
    faq: [
      {
        q: "Czy pokazywać ceny menu na stronie?",
        a: "Tak, przynajmniej od ile. Pary porównują sale po cenie za osobę i odrzucają te, które jej nie podają.",
      },
      {
        q: "Czy strona obsłuży też komunie i imprezy firmowe?",
        a: "Tak, każde wydarzenie może mieć osobną sekcję z menu, bo pary i firmy szukają innymi słowami.",
      },
    ],
    przyklady: [
      {
        n: "Sala Bankietowa Pod Dębem",
        k: "gastro",
        c: "#92400e",
        o: ["4,9", 321],
      },
      {
        n: "Dworek Weselny Lipowy",
        k: "gastro",
        c: "#3f6212",
        o: ["4,8", 287],
      },
      {
        n: "Sala Weselna Kryształowa",
        k: "gastro",
        c: "#7c3aed",
        o: ["4,7", 198],
      },
      {
        n: "Folwark Wesela i Przyjęcia",
        k: "gastro",
        c: "#b45309",
        o: ["4,9", 164],
      },
    ],
  },
  {
    slug: "pomocy-drogowej",
    dla: "pomocy drogowej",
    krotko: "Pomoc drogowa",
    tytul: "Strona internetowa dla pomocy drogowej od 1 050 zł netto w 2 dni",
    opis: "Strona pomocy drogowej i lawety: telefon 24h na górze ekranu, obszar dojazdu, cennik holowania i wysyłka lokalizacji. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient pomocy drogowej stoi na poboczu z telefonem w ręku. Strona ma mu dać numer w pierwszej sekundzie, a potem potwierdzić obszar i cenę holowania.",
    musi: [
      [
        "Telefon na całym ekranie",
        "Duży przycisk „Zadzwoń” przyklejony do dołu ekranu telefonu. Żadnego szukania numeru.",
      ],
      [
        "Obszar i czas dojazdu",
        "Miasto, trasy i autostrady, które obsługujesz, i ile trwa dojazd.",
      ],
      [
        "Cennik holowania",
        "Cena za dojazd i kilometr, auta do 3,5 t i dostawcze. Klient wie, ile zapłaci.",
      ],
      [
        "Wysyłka lokalizacji",
        "Przycisk, który wysyła współrzędne SMS-em albo WhatsAppem. Kierowca nie musi tłumaczyć, gdzie stoi.",
      ],
    ],
    faq: [
      {
        q: "Czy strona ma sens, skoro klienci dzwonią z Google Maps?",
        a: "Ma. Część osób szuka „laweta” z nazwą drogi albo miasta i wybiera wynik z ceną. Strona wzmacnia też wizytówkę Google.",
      },
      {
        q: "Czy mogę mieć osobne strony dla kilku miast?",
        a: "Tak, w ramach 5 podstron każde miasto może mieć swoją. To częsty sposób na wyniki w kilku lokalizacjach.",
      },
    ],
    przyklady: [
      {
        n: "Pomoc Drogowa 24h Holmax",
        k: "auto",
        c: "#ea580c",
        o: ["4,9", 318],
      },
      { n: "Laweta Kowalski", k: "auto", c: "#dc2626", o: ["4,8", 204] },
      { n: "Autoholowanie Express", k: "auto", c: "#ca8a04", o: ["4,9", 167] },
      { n: "Pomoc Drogowa A2", k: "auto", c: "#1d4ed8", o: ["4,7", 112] },
    ],
  },
  {
    slug: "dekarza",
    dla: "dekarza",
    krotko: "Dekarz",
    tytul: "Strona internetowa dla dekarza od 1 050 zł netto w 2 dni",
    opis: "Strona dekarza: pokrycia dachowe, naprawy po wichurze, rynny, realizacje ze zdjęciami i wycena dachu ze zdjęć. 1 050 zł netto, w 2 dni.",
    wstep:
      "Dekarza szuka się po wichurze, przy przecieku albo przy budowie domu. Klient chce zobaczyć dachy, które zrobiłeś, i szybko dostać wycenę.",
    musi: [
      [
        "Realizacje",
        "Zdjęcia dachów z rodzajem pokrycia, metrażem i czasem pracy. Najlepszy dowód jakości.",
      ],
      [
        "Zakres usług",
        "Nowe pokrycia, wymiana dachu, naprawy po wichurze, rynny, okna dachowe, obróbki.",
      ],
      [
        "Wycena ze zdjęć",
        "Klient wysyła zdjęcia i wymiary. Wyceniasz wstępnie bez jechania na każdy dach.",
      ],
      [
        "Terminy",
        "Najbliższy wolny termin i obszar, w którym pracujesz. Ludzie pytają o to najpierw.",
      ],
    ],
    faq: [
      {
        q: "Czy wystarczy profil na Facebooku?",
        a: "Profil pokazuje zdjęcia, ale w Google wygrywa strona z frazą „dekarz” i nazwą miasta. Klient po wichurze szuka tam, nie na Facebooku.",
      },
      {
        q: "Czy dodacie zdjęcia z moich realizacji?",
        a: "Tak. Przesyłasz zdjęcia z telefonu, wybieramy najlepsze i opisujemy je rodzajem pokrycia i miejscowością.",
      },
    ],
    przyklady: [
      { n: "Dekarstwo Nowak", k: "budowa", c: "#7f1d1d", o: ["4,9", 143] },
      {
        n: "Usługi Dekarskie Dach-Bud",
        k: "budowa",
        c: "#334155",
        o: ["4,8", 96],
      },
      { n: "Dekarz Mazur", k: "budowa", c: "#b45309", o: ["4,9", 71] },
      {
        n: "Pokrycia Dachowe Kowalczyk",
        k: "budowa",
        c: "#1e3a8a",
        o: ["4,7", 58],
      },
    ],
  },
  {
    slug: "firmy-remontowej",
    dla: "firmy remontowej",
    krotko: "Firma remontowa",
    tytul: "Strona internetowa dla firmy remontowej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy remontowej: remonty mieszkań i łazienek, ceny za m², zdjęcia przed i po, termin rozpoczęcia i wycena online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient remontujący mieszkanie boi się dwóch rzeczy: ekipy, która nie przyjdzie, i ceny, która urośnie. Strona ma pokazać skończone remonty, ceny za m² i termin rozpoczęcia.",
    musi: [
      [
        "Przed i po",
        "Zdjęcia mieszkań i łazienek z opisem zakresu i czasu. Klient widzi, co dostanie.",
      ],
      [
        "Ceny za m²",
        "Malowanie, gładzie, płytki, łazienka pod klucz. Widełki oszczędzają Ci jazdy na wyceny bez szans.",
      ],
      [
        "Jak pracujecie",
        "Umowa, harmonogram, zakup materiałów, sprzątanie po pracy. To odpowiedź na strach przed ekipą.",
      ],
      [
        "Termin i wycena",
        "Najbliższy wolny termin i formularz z metrażem i zdjęciami.",
      ],
    ],
    faq: [
      {
        q: "Czym różni się strona firmy remontowej od budowlanej?",
        a: "Klient remontu szuka łazienek, płytek i mieszkań, a nie domów od podstaw. Strona mówi jego językiem i pokazuje takie realizacje.",
      },
      {
        q: "Czy podacie ceny za m², skoro każdy remont jest inny?",
        a: "Podajemy widełki „od do”. Klient wie, czego się spodziewać, a dokładną cenę dajesz po oględzinach.",
      },
    ],
    przyklady: [
      { n: "Remonty Kowalski", k: "budowa", c: "#b45309", o: ["4,9", 187] },
      {
        n: "Ekipa Remontowa Fachowcy",
        k: "budowa",
        c: "#0f766e",
        o: ["4,8", 132],
      },
      {
        n: "Remonty Łazienek Mazur",
        k: "budowa",
        c: "#0369a1",
        o: ["4,9", 98],
      },
      {
        n: "Wykończenia Mieszkań Dom",
        k: "budowa",
        c: "#57534e",
        o: ["4,8", 76],
      },
    ],
  },
  {
    slug: "stolarza",
    dla: "stolarza",
    krotko: "Stolarz",
    tytul: "Strona internetowa dla stolarza od 1 050 zł netto w 2 dni",
    opis: "Strona stolarza i producenta mebli na wymiar: kuchnie, szafy, realizacje, ceny od, czas realizacji i projekt po pomiarze. 1 050 zł netto, w 2 dni.",
    wstep:
      "Meble na wymiar kupuje się raz na lata i po obejrzeniu wielu realizacji. Strona ma pokazać Twoje kuchnie i szafy, cenę od i ile czeka się na montaż.",
    musi: [
      [
        "Galeria realizacji",
        "Kuchnie, szafy, garderoby, schody. Każda z materiałem i miastem.",
      ],
      [
        "Ceny od",
        "Kuchnia za metr bieżący, szafa wnękowa, garderoba. Klient wie, czy to jego budżet.",
      ],
      [
        "Jak to wygląda",
        "Pomiar, projekt, akceptacja, produkcja, montaż. Ile trwa każdy etap.",
      ],
      [
        "Zapytanie z wymiarami",
        "Formularz ze szkicem lub zdjęciem pomieszczenia i wymiarami.",
      ],
    ],
    faq: [
      {
        q: "Czy strona pomoże dostać klientów spoza polecenia?",
        a: "Tak. Ludzie szukają „meble na wymiar” z nazwą miasta i wybierają wykonawcę po zdjęciach. Strona z galerią i miastem trafia do tych wyników.",
      },
      {
        q: "Czy mogę dodawać nowe realizacje?",
        a: "Przesyłasz zdjęcia, dodajemy je w ramach opieki. Samodzielne dodawanie daje strona z panelem od 3 900 zł.",
      },
    ],
    przyklady: [
      { n: "Stolarstwo Kowalczyk", k: "budowa", c: "#92400e", o: ["5,0", 86] },
      { n: "Meble na Wymiar Dąb", k: "budowa", c: "#78350f", o: ["4,9", 132] },
      {
        n: "Pracownia Stolarska Wióry",
        k: "budowa",
        c: "#a16207",
        o: ["4,9", 54],
      },
      { n: "Meble Kuchenne Nowak", k: "budowa", c: "#57534e", o: ["4,8", 119] },
    ],
  },
  {
    slug: "firmy-transportowej",
    dla: "firmy transportowej",
    krotko: "Firma transportowa",
    tytul:
      "Strona internetowa dla firmy transportowej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy transportowej: flota, kierunki, transport krajowy i międzynarodowy, certyfikaty, zapytanie o fracht i praca dla kierowców. 1 050 zł netto.",
    wstep:
      "Firmę transportową sprawdzają dwie grupy: spedytorzy i nadawcy przed zleceniem oraz kierowcy przed pracą. Strona ma obu dać to, czego szukają, w minutę.",
    musi: [
      [
        "Flota i kierunki",
        "Liczba i typy aut, naczepy, chłodnie, kraje i trasy, które obsługujesz.",
      ],
      [
        "Dokumenty",
        "Licencja, OCP przewoźnika, certyfikaty. Spedytor sprawdza je przed pierwszym zleceniem.",
      ],
      [
        "Zapytanie o fracht",
        "Formularz: skąd, dokąd, waga, palety, termin. Wyceniasz bez telefonu.",
      ],
      [
        "Praca dla kierowców",
        "Warunki, system pracy, auta. Strona to też Twoje ogłoszenie rekrutacyjne.",
      ],
    ],
    faq: [
      {
        q: "Czy strona jest potrzebna, skoro zlecenia przychodzą z giełd?",
        a: "Giełda daje zlecenia jednorazowe. Strona buduje stałych klientów, którzy wolą zlecać bezpośrednio, i pomaga rekrutować kierowców.",
      },
      {
        q: "Czy strona może być po polsku, angielsku i niemiecku?",
        a: "Tak, wersje językowe liczymy jako kolejne podstrony albo wyceniamy osobno przy większej stronie.",
      },
    ],
    przyklady: [
      {
        n: "Trans-Pol Transport Krajowy",
        k: "inne",
        c: "#1d4ed8",
        o: ["4,7", 64],
      },
      { n: "Logistyka Nowak", k: "inne", c: "#0f766e", o: ["4,8", 41] },
      {
        n: "Spedycja i Transport Mazur",
        k: "inne",
        c: "#b91c1c",
        o: ["4,6", 37],
      },
      {
        n: "Firma Transportowa Kowalczyk",
        k: "inne",
        c: "#334155",
        o: ["4,8", 52],
      },
    ],
  },
  {
    slug: "groomera",
    dla: "groomera",
    krotko: "Groomer",
    tytul: "Strona internetowa dla groomera od 1 050 zł netto w 2 dni",
    opis: "Strona groomera i psiego fryzjera: cennik strzyżenia wg rasy, zdjęcia pupili po wizycie, wolne terminy i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Właściciel psa szuka groomera, który zna jego rasę i ma wolny termin. Zdjęcia psów po strzyżeniu i cennik według rasy robią więcej niż najlepszy opis.",
    musi: [
      [
        "Cennik według rasy",
        "Małe, średnie, duże psy, kąpiel, strzyżenie, trymowanie. Właściciel widzi cenę dla swojego psa.",
      ],
      [
        "Zdjęcia pupili",
        "Psy po wizycie, najlepiej z rasą. Właściciele uwielbiają je oglądać i udostępniać.",
      ],
      [
        "Jak wygląda wizyta",
        "Ile trwa, czy można zostać, jak postępujecie z lękliwym psem.",
      ],
      [
        "Zapis",
        "Formularz z rasą, wagą i usługą albo kalendarz z wolnymi terminami.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro mam Instagram?",
        a: "Instagram pokazuje psy, ale strona daje cennik, zapis i wynik w Google na „groomer” z nazwą miasta.",
      },
      {
        q: "Czy mogę mieć zapisy przez Booksy na stronie?",
        a: "Tak, podpinamy przycisk albo okno Booksy, którego już używasz.",
      },
    ],
    przyklady: [
      { n: "Groomer Puszek", k: "uroda", c: "#db2777", o: ["5,0", 187] },
      { n: "Psi Fryzjer Kudłacz", k: "uroda", c: "#7c3aed", o: ["4,9", 143] },
      {
        n: "Salon Groomerski Merdaj",
        k: "uroda",
        c: "#0891b2",
        o: ["5,0", 96],
      },
      { n: "Groomer Pod Łapą", k: "uroda", c: "#ea580c", o: ["4,9", 71] },
    ],
  },
  {
    slug: "doradcy-kredytowego",
    dla: "doradcy kredytowego",
    krotko: "Doradca kredytowy",
    tytul:
      "Strona internetowa dla doradcy kredytowego od 1 050 zł netto w 2 dni",
    opis: "Strona doradcy kredytowego: kredyty hipoteczne i gotówkowe, kalkulator raty, opinie klientów i umówienie rozmowy. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient szuka doradcy, gdy bank odmówił albo gdy nie chce sam porównywać ofert. Strona ma pokazać, z jakimi przypadkami sobie radzisz, ile to kosztuje klienta i jak szybko oddzwonisz.",
    musi: [
      [
        "Rodzaje kredytów",
        "Hipoteczny, gotówkowy, konsolidacyjny, firmowy. Każdy z krótkim opisem, dla kogo jest.",
      ],
      [
        "Kalkulator raty",
        "Kwota, okres, rata. Klient sprawdza swoje liczby i zostawia numer, żeby poznać prawdziwą ofertę.",
      ],
      [
        "Opinie i przypadki",
        "Kredyt po odmowie w banku, dochód z zagranicy, działalność od roku. Konkretne historie budują zaufanie.",
      ],
      [
        "Szybki kontakt",
        "Formularz z kwotą i celem kredytu, przycisk „Zadzwoń” i informacja, kiedy oddzwonisz.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro pracuję z poleceń?",
        a: "Polecony klient i tak sprawdza Cię w Google. Strona z opiniami i jasną ofertą zamienia to sprawdzenie w telefon.",
      },
      {
        q: "Czy na stronie może być kalkulator kredytu?",
        a: "Tak. Kalkulator raty to jeden z elementów, które robimy w cenie strony. Zrobiliśmy go już dla pośrednika kredytowego FINREAL.",
      },
    ],
    przyklady: [
      {
        n: "Doradca Kredytowy Nowak",
        k: "biuro",
        c: "#1d4ed8",
        o: ["4,9", 143],
      },
      {
        n: "Kredyty Hipoteczne Lewandowski",
        k: "biuro",
        c: "#0f766e",
        o: ["4,8", 96],
      },
      {
        n: "Ekspert Kredytowy Mazur",
        k: "biuro",
        c: "#7c3aed",
        o: ["5,0", 71],
      },
      {
        n: "Doradztwo Kredytowe Zając",
        k: "biuro",
        c: "#b45309",
        o: ["4,9", 58],
      },
    ],
  },
  {
    slug: "firmy-fotowoltaicznej",
    dla: "firmy fotowoltaicznej",
    krotko: "Fotowoltaika",
    tytul:
      "Strona internetowa dla firmy fotowoltaicznej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy fotowoltaicznej: kalkulator oszczędności, realizacje z mocą instalacji, dotacje i darmowy audyt dachu. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient fotowoltaiki liczy: ile zapłaci, ile zaoszczędzi i po ilu latach instalacja się zwróci. Strona ma mu to policzyć i pokazać, że montujesz porządnie.",
    musi: [
      [
        "Kalkulator oszczędności",
        "Rachunek za prąd, moc instalacji, zwrot w latach. Klient wpisuje swoje liczby i zostawia kontakt.",
      ],
      [
        "Realizacje z liczbami",
        "Zdjęcia dachów z mocą w kWp, liczbą paneli i miejscowością. Klient widzi domy podobne do swojego.",
      ],
      [
        "Dotacje i finansowanie",
        "Aktualne programy, raty, leasing dla firm. Jedno miejsce zamiast szukania po urzędach.",
      ],
      [
        "Pompy ciepła i magazyny",
        "Kolejne usługi na osobnych podstronach, każda z własnym zapytaniem.",
      ],
    ],
    faq: [
      {
        q: "Czy strona pomoże wyróżnić się na tle dużych firm?",
        a: "Tak. Lokalne realizacje, prawdziwe zdjęcia ekipy i szybka odpowiedź robią więcej niż ogólne hasła dużych sieci.",
      },
      {
        q: "Czy kalkulator oszczędności jest w cenie?",
        a: "Prosty kalkulator zwrotu robimy w cenie strony. Rozbudowany, z danymi z rachunków, wyceniamy osobno.",
      },
    ],
    przyklady: [
      {
        n: "Fotowoltaika Słoneczny Dach",
        k: "budowa",
        c: "#ca8a04",
        o: ["4,9", 187],
      },
      {
        n: "Instalacje Fotowoltaiczne Nowak",
        k: "budowa",
        c: "#15803d",
        o: ["4,8", 124],
      },
      { n: "SolarTech Energia", k: "budowa", c: "#0369a1", o: ["4,9", 93] },
      {
        n: "Fotowoltaika i Pompy Ciepła Mazur",
        k: "budowa",
        c: "#c2410c",
        o: ["4,7", 68],
      },
    ],
  },
  {
    slug: "firmy-klimatyzacyjnej",
    dla: "firmy klimatyzacyjnej",
    krotko: "Klimatyzacja",
    tytul:
      "Strona internetowa dla firmy klimatyzacyjnej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy klimatyzacyjnej: montaż i serwis klimatyzacji, cennik z urządzeniem, wolne terminy montażu i wycena online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klimatyzację kupuje się w upale, w pośpiechu. Wygrywa firma, która od razu pokazuje cenę montażu z urządzeniem i najbliższy wolny termin.",
    musi: [
      [
        "Cennik z urządzeniem",
        "Klimatyzator do pokoju 25 m² z montażem za konkretną kwotę. Klient nie musi dzwonić po cenę.",
      ],
      [
        "Wolne terminy montażu",
        "Najbliższe daty. Latem to najważniejsza informacja na stronie.",
      ],
      [
        "Serwis i przeglądy",
        "Coroczny przegląd, odgrzybianie, naprawy. Usługa, która wraca co roku.",
      ],
      [
        "Wycena ze zdjęć",
        "Formularz z metrażem i zdjęciem ściany. Wyceniasz bez wizji lokalnej.",
      ],
    ],
    faq: [
      {
        q: "Czy warto mieć stronę, skoro latem i tak mam pełen grafik?",
        a: "Strona zbiera klientów na serwis i montaże poza sezonem, kiedy grafik jest pusty.",
      },
      {
        q: "Czy mogę pokazać marki urządzeń, które montuję?",
        a: "Tak, z modelami, mocą i ceną z montażem. Klient porównuje i wybiera bez dzwonienia.",
      },
    ],
    przyklady: [
      {
        n: "Klimatyzacja Chłodny Dom",
        k: "budowa",
        c: "#0284c7",
        o: ["4,9", 156],
      },
      {
        n: "KlimaTech Klimatyzacje",
        k: "budowa",
        c: "#0f766e",
        o: ["4,8", 112],
      },
      {
        n: "Klimatyzacja i Rekuperacja Wiśniewski",
        k: "budowa",
        c: "#1d4ed8",
        o: ["4,9", 87],
      },
      { n: "Klimatyzacje Polar", k: "budowa", c: "#4338ca", o: ["4,7", 64] },
    ],
  },
  {
    slug: "firmy-brukarskiej",
    dla: "firmy brukarskiej",
    krotko: "Brukarstwo",
    tytul: "Strona internetowa dla firmy brukarskiej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy brukarskiej: podjazdy, tarasy i chodniki, cena za m², realizacje przed i po oraz wycena ze zdjęć. 1 050 zł netto, w 2 dni.",
    wstep:
      "Brukarza wybiera się po zdjęciach. Klient chce zobaczyć podjazd podobny do swojego, poznać cenę za metr i wolny termin na wiosnę.",
    musi: [
      [
        "Realizacje przed i po",
        "Zdjęcia podjazdów, tarasów i chodników z metrażem i rodzajem kostki.",
      ],
      [
        "Cena za m²",
        "Widełki z podbudową i bez. Klient wie, czy mieści się w budżecie.",
      ],
      [
        "Wolne terminy",
        "Sezon jest krótki. Najbliższy wolny termin to mocny powód, żeby zadzwonić teraz.",
      ],
      [
        "Wycena ze zdjęć",
        "Formularz z metrażem i zdjęciem terenu. Oszczędzasz dojazd na oględziny.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro zlecenia mam z polecenia?",
        a: "Polecony klient też sprawdza Cię w internecie. Galeria realizacji przekonuje go szybciej niż rozmowa.",
      },
      {
        q: "Czy mogę dodawać nowe realizacje?",
        a: "Zmiany po starcie robimy my. Wysyłasz zdjęcia, a my dodajemy je do galerii.",
      },
    ],
    przyklady: [
      { n: "Brukarstwo Nowak", k: "budowa", c: "#57534e", o: ["4,9", 98] },
      { n: "Kostka Brukowa Mazur", k: "budowa", c: "#b45309", o: ["4,8", 76] },
      { n: "Bruk-Dom Wiśniewski", k: "budowa", c: "#334155", o: ["4,9", 61] },
      {
        n: "Usługi Brukarskie Zając",
        k: "budowa",
        c: "#15803d",
        o: ["4,7", 44],
      },
    ],
  },
  {
    slug: "geodety",
    dla: "geodety",
    krotko: "Geodeta",
    tytul: "Strona internetowa dla geodety od 1 050 zł netto w 2 dni",
    opis: "Strona geodety: mapy do celów projektowych, tyczenie budynków, podziały działek, cennik i termin wykonania. 1 050 zł netto, w 2 dni.",
    wstep:
      "Do geodety trafia się, bo wymaga tego urząd albo projektant. Klient chce wiedzieć, ile to kosztuje, jak długo potrwa i czy obsługujesz jego gminę.",
    musi: [
      [
        "Usługi po ludzku",
        "Mapa do celów projektowych, tyczenie, inwentaryzacja, podział działki. Każda z wyjaśnieniem, kiedy jest potrzebna.",
      ],
      [
        "Cennik i terminy",
        "Orientacyjne ceny i czas wykonania. Inwestor planuje budowę pod Twój termin.",
      ],
      [
        "Obszar działania",
        "Powiaty i gminy, które obsługujesz, z dojazdem w cenie.",
      ],
      [
        "Zlecenie online",
        "Formularz z numerem działki i rodzajem usługi. Wyceniasz bez telefonu.",
      ],
    ],
    faq: [
      {
        q: "Czy geodeta potrzebuje strony?",
        a: "Tak. Inwestorzy szukają geodety w Google z nazwą miasta. Strona z cennikiem i terminem zdobywa te zlecenia.",
      },
      {
        q: "Czy na stronie może być mapa obsługiwanego terenu?",
        a: "Tak, z listą gmin i powiatów. Klient od razu widzi, czy do niego dojedziesz.",
      },
    ],
    przyklady: [
      { n: "Geodeta Mazur", k: "biuro", c: "#0f766e", o: ["4,9", 67] },
      {
        n: "Usługi Geodezyjne Kowalski",
        k: "biuro",
        c: "#1d4ed8",
        o: ["4,8", 52],
      },
      { n: "Biuro Geodezyjne Nowak", k: "biuro", c: "#b45309", o: ["5,0", 38] },
      { n: "Geodezja Wiśniewski", k: "biuro", c: "#334155", o: ["4,9", 29] },
    ],
  },
  {
    slug: "domu-pogrzebowego",
    dla: "domu pogrzebowego",
    krotko: "Dom pogrzebowy",
    tytul: "Strona internetowa dla domu pogrzebowego od 1 050 zł netto w 2 dni",
    opis: "Strona domu pogrzebowego: telefon całodobowy, co zrobić krok po kroku, cennik usług, zasiłek pogrzebowy i nekrologi. 1 050 zł netto, w 2 dni.",
    wstep:
      "Rodzina szuka zakładu pogrzebowego w najtrudniejszym momencie. Strona ma dać spokój: numer całodobowy, jasne kroki i ceny bez niedomówień.",
    musi: [
      [
        "Telefon całodobowy",
        "Duży, widoczny numer na każdym ekranie. Rodzina dzwoni o każdej porze.",
      ],
      [
        "Co zrobić krok po kroku",
        "Akt zgonu, zasiłek z ZUS, cmentarz, ceremonia. Prosta lista zdejmuje z rodziny ciężar.",
      ],
      [
        "Cennik usług",
        "Pakiety z ceną, w tym rozliczenie z zasiłku pogrzebowego. Bez niespodzianek.",
      ],
      [
        "Nekrologi",
        "Informacje o uroczystościach z datą i miejscem, które rodzina może udostępnić bliskim.",
      ],
    ],
    faq: [
      {
        q: "Czy strona może być stonowana i taktowna?",
        a: "Tak. Spokojne kolory, bez nachalnych haseł. Projektujemy ją z myślą o rodzinie w żałobie.",
      },
      {
        q: "Czy na stronie mogą być nekrologi?",
        a: "Tak, jako lista uroczystości z datą, godziną i miejscem. Dodajemy je na Twoją prośbę.",
      },
    ],
    przyklady: [
      { n: "Dom Pogrzebowy Spokój", k: "inne", c: "#334155", o: ["4,9", 112] },
      {
        n: "Zakład Pogrzebowy Kowalski",
        k: "inne",
        c: "#44403c",
        o: ["4,8", 87],
      },
      { n: "Usługi Pogrzebowe Anioł", k: "inne", c: "#475569", o: ["5,0", 64] },
      { n: "Dom Pogrzebowy Memoria", k: "inne", c: "#3f3f46", o: ["4,9", 53] },
    ],
  },
  {
    slug: "szkoly-tanca",
    dla: "szkoły tańca",
    krotko: "Szkoła tańca",
    tytul: "Strona internetowa dla szkoły tańca od 1 050 zł netto w 2 dni",
    opis: "Strona szkoły tańca: grafik zajęć, kursy dla par i dzieci, pierwszy taniec, cennik karnetów i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Do szkoły tańca zapisuje się para przed weselem, rodzic z dzieckiem albo ktoś, kto chce zacząć od zera. Każdy szuka swojej grupy, dnia i ceny.",
    musi: [
      [
        "Grafik zajęć",
        "Dni, godziny i poziomy. Klient od razu widzi, która grupa mu pasuje.",
      ],
      [
        "Pierwszy taniec",
        "Osobna podstrona dla par młodych: pakiety lekcji, choreografia, termin przed weselem.",
      ],
      [
        "Cennik karnetów",
        "Karnet miesięczny, wejście jednorazowe, lekcje indywidualne.",
      ],
      ["Zapis online", "Formularz z wyborem grupy albo darmowa lekcja próbna."],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro mam profil na Facebooku?",
        a: "Facebook pokazuje zdjęcia z zajęć, a strona zbiera zapisy i trafia do ludzi, którzy wpisują w Google „szkoła tańca” z nazwą miasta.",
      },
      {
        q: "Czy mogę zmieniać grafik zajęć?",
        a: "Zmiany po starcie robimy my. Wysyłasz nowy grafik, a my aktualizujemy stronę.",
      },
    ],
    przyklady: [
      { n: "Szkoła Tańca Rytm", k: "inne", c: "#be185d", o: ["4,9", 176] },
      { n: "Studio Tańca Pasja", k: "inne", c: "#7c3aed", o: ["4,9", 132] },
      { n: "Dance Studio Flow", k: "inne", c: "#0f766e", o: ["5,0", 89] },
      {
        n: "Szkoła Tańca Towarzyskiego Walc",
        k: "inne",
        c: "#b45309",
        o: ["4,8", 71],
      },
    ],
  },
  {
    slug: "silowni",
    dla: "siłowni",
    krotko: "Siłownia",
    tytul: "Strona internetowa dla siłowni od 1 050 zł netto w 2 dni",
    opis: "Strona siłowni i klubu fitness: cennik karnetów, grafik zajęć grupowych, trenerzy, godziny otwarcia i wejście próbne. 1 050 zł netto, w 2 dni.",
    wstep:
      "Ktoś, kto szuka siłowni, porównuje trzy rzeczy: cenę karnetu, godziny otwarcia i odległość. Strona ma odpowiedzieć na nie od razu i zaprosić na wejście próbne.",
    musi: [
      [
        "Cennik karnetów",
        "Open, poranny, studencki, Multisport i Medicover. Klient widzi swoją cenę.",
      ],
      ["Grafik zajęć", "Zajęcia grupowe z godzinami i instruktorami."],
      ["Trenerzy", "Zdjęcia, specjalizacje i cena treningu personalnego."],
      [
        "Wejście próbne",
        "Formularz albo kod na pierwszy darmowy trening. Najprostszy sposób, żeby ktoś przyszedł.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się małej siłowni?",
        a: "Tak. Lokalna siłownia wygrywa bliskością i atmosferą, a strona z cennikiem i zdjęciami pokazuje to osobom z okolicy.",
      },
      {
        q: "Czy mogę mieć zapisy na zajęcia przez stronę?",
        a: "Tak, przez formularz albo podpięty system zapisów, którego już używasz.",
      },
    ],
    przyklady: [
      { n: "Siłownia Atlas", k: "inne", c: "#b91c1c", o: ["4,8", 214] },
      { n: "Fitness Klub Energia", k: "inne", c: "#ea580c", o: ["4,7", 167] },
      { n: "Power Gym Nowak", k: "inne", c: "#1f2937", o: ["4,9", 121] },
      {
        n: "Siłownia i Fitness Forma",
        k: "inne",
        c: "#0f766e",
        o: ["4,8", 98],
      },
    ],
  },
  {
    slug: "optyka",
    dla: "optyka",
    krotko: "Optyk",
    tytul: "Strona internetowa dla optyka od 1 050 zł netto w 2 dni",
    opis: "Strona optyka: badanie wzroku z zapisem online, oprawki i soczewki, cennik okularów, godziny otwarcia i dojazd. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient optyka szuka terminu badania wzroku i okularów w rozsądnej cenie, blisko domu. Strona ma pokazać wolny termin, cenę i to, że doradzicie przy wyborze oprawek.",
    musi: [
      [
        "Zapis na badanie wzroku",
        "Wolne terminy i zapis online. Najczęstszy powód wizyty u optyka.",
      ],
      [
        "Oprawki i soczewki",
        "Marki, przedziały cen, soczewki progresywne i kontaktowe.",
      ],
      [
        "Cennik okularów",
        "Pakiety z oprawką i szkłami. Klient wie, ile zapłaci, zanim przyjdzie.",
      ],
      ["Godziny i dojazd", "Mapa, parking, godziny otwarcia w soboty."],
    ],
    faq: [
      {
        q: "Czy optyk potrzebuje strony, skoro klienci przychodzą z ulicy?",
        a: "Coraz więcej osób szuka optyka w Google przed wizytą. Strona z zapisem na badanie zamienia to szukanie w wizytę.",
      },
      {
        q: "Czy mogę pokazać promocje na okulary?",
        a: "Tak, na stronie głównej albo osobnej podstronie. Zmieniamy je na Twoją prośbę.",
      },
    ],
    przyklady: [
      { n: "Optyk Nowak", k: "zdrowie", c: "#0369a1", o: ["4,9", 143] },
      {
        n: "Okulary i Soczewki Kowalski",
        k: "zdrowie",
        c: "#7c3aed",
        o: ["4,8", 98],
      },
      { n: "Optyk Okularnik", k: "zdrowie", c: "#0f766e", o: ["4,9", 76] },
      { n: "Optyka Wzroku Mazur", k: "zdrowie", c: "#b45309", o: ["4,8", 54] },
    ],
  },
  {
    slug: "gabinetu-masazu",
    dla: "gabinetu masażu",
    krotko: "Gabinet masażu",
    tytul: "Strona internetowa dla gabinetu masażu od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu masażu: rodzaje masażu z ceną i czasem, wolne terminy, vouchery na prezent i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Na masaż umawia się ktoś zmęczony bólem pleców albo ktoś, kto szuka prezentu. Jeden chce wolny termin, drugi voucher. Strona ma obsłużyć obu.",
    musi: [
      [
        "Rodzaje masażu",
        "Klasyczny, relaksacyjny, sportowy, tajski. Każdy z ceną, czasem i opisem, dla kogo jest.",
      ],
      [
        "Wolne terminy",
        "Zapis online albo przycisk Booksy. Klient umawia się wieczorem, gdy gabinet jest zamknięty.",
      ],
      [
        "Vouchery na prezent",
        "Bon do kupienia i wydrukowania. Świetny dodatkowy przychód przed świętami.",
      ],
      [
        "Opinie",
        "Oceny z Google na stronie. Na masaż idzie się do kogoś, komu się ufa.",
      ],
    ],
    faq: [
      {
        q: "Czy mogę sprzedawać vouchery przez stronę?",
        a: "Tak, z płatnością online i bonem PDF do wydruku. Wyceniamy to jako dodatek do strony.",
      },
      {
        q: "Czy strona przyda się, skoro mam Booksy?",
        a: "Booksy daje kalendarz, a strona daje widoczność w Google, opis usług i vouchery. Przycisk Booksy podpinamy na stronie.",
      },
    ],
    przyklady: [
      {
        n: "Gabinet Masażu Relaks",
        k: "zdrowie",
        c: "#0f766e",
        o: ["5,0", 187],
      },
      { n: "Masaż Tajski Lotos", k: "zdrowie", c: "#b45309", o: ["4,9", 143] },
      { n: "Studio Masażu Dotyk", k: "zdrowie", c: "#7c3aed", o: ["4,9", 96] },
      {
        n: "Masaże Klasyczne Nowak",
        k: "zdrowie",
        c: "#0369a1",
        o: ["4,8", 61],
      },
    ],
  },
  {
    slug: "barbera",
    dla: "barbera",
    krotko: "Barber",
    tytul: "Strona internetowa dla barbera od 1 050 zł netto w 2 dni",
    opis: "Strona barbera: cennik strzyżenia i brody, wolne terminy, zapis online przez Booksy, zdjęcia fryzur i opinie z Google. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient barbera chce trzech rzeczy: zobaczyć Twoje cięcia, poznać cenę i zapisać się na wieczór bez dzwonienia. Strona ma to dać w minutę.",
    musi: [
      [
        "Cennik usług",
        "Strzyżenie, broda, combo, golenie brzytwą. Cena i czas przy każdej usłudze.",
      ],
      [
        "Zapis online",
        "Przycisk Booksy albo formularz. Klient umawia się o 23, gdy salon jest zamknięty.",
      ],
      [
        "Galeria cięć",
        "Fade, crop, broda. Zdjęcia robią w tej branży więcej niż opisy.",
      ],
      [
        "Barberzy",
        "Zdjęcie i specjalizacja każdego barbera. Klient wybiera, do kogo idzie.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro mam Instagram i Booksy?",
        a: "Instagram pokazuje cięcia, Booksy daje kalendarz, a strona zbiera ludzi, którzy wpisują w Google „barber” z nazwą miasta. Podpinamy oba.",
      },
      {
        q: "Czy mogę mieć stronę po angielsku?",
        a: "Tak. Wersję angielską dla klientów z zagranicy dodajemy jako dodatek.",
      },
    ],
    przyklady: [
      { n: "Barber Shop Brzytwa", k: "uroda", c: "#1f2937", o: ["4,9", 312] },
      { n: "Barbershop Kowalski", k: "uroda", c: "#b45309", o: ["4,9", 187] },
      {
        n: "Old School Barber Mazur",
        k: "uroda",
        c: "#7f1d1d",
        o: ["5,0", 143],
      },
      { n: "Barber Nowak", k: "uroda", c: "#0f766e", o: ["4,8", 96] },
    ],
  },
  {
    slug: "salonu-paznokci",
    dla: "salonu paznokci",
    krotko: "Salon paznokci",
    tytul: "Strona internetowa dla salonu paznokci od 1 050 zł netto w 2 dni",
    opis: "Strona salonu paznokci: cennik manicure i pedicure, galeria stylizacji, wolne terminy i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klientka wybiera stylistkę po zdjęciach paznokci, a potem szuka wolnego terminu i ceny. Strona ma pokazać prace i pozwolić zapisać się od razu.",
    musi: [
      [
        "Galeria stylizacji",
        "Hybryda, żel, french, zdobienia. Zdjęcia z ceną i czasem wykonania.",
      ],
      [
        "Cennik",
        "Manicure, pedicure, uzupełnienie, zdjęcie hybrydy. Bez pisania z pytaniem o cenę.",
      ],
      [
        "Wolne terminy",
        "Zapis online albo przycisk Booksy, także wieczorem i w weekend.",
      ],
      [
        "Opinie",
        "Oceny z Google na stronie. Nowa klientka szuka potwierdzenia, że warto.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro klientki piszą na Instagramie?",
        a: "Strona zbiera klientki z Google, które jeszcze Cię nie obserwują. Odpowiada na pytanie o cenę i termin, więc mniej czasu tracisz na wiadomości.",
      },
      {
        q: "Czy mogę sprzedawać vouchery?",
        a: "Tak, voucher na manicure jako prezent dodajemy jako dodatek do strony.",
      },
    ],
    przyklady: [
      { n: "Salon Paznokci Perła", k: "uroda", c: "#be185d", o: ["4,9", 214] },
      { n: "Nails Studio Perfect", k: "uroda", c: "#7c3aed", o: ["5,0", 156] },
      { n: "Manicure Studio Ola", k: "uroda", c: "#db2777", o: ["4,9", 98] },
      {
        n: "Stylizacja Paznokci Kowalska",
        k: "uroda",
        c: "#b45309",
        o: ["4,8", 71],
      },
    ],
  },
  {
    slug: "gabinetu-medycyny-estetycznej",
    dla: "gabinetu medycyny estetycznej",
    krotko: "Medycyna estetyczna",
    tytul:
      "Strona internetowa dla gabinetu medycyny estetycznej od 1 050 zł w 2 dni",
    opis: "Strona gabinetu medycyny estetycznej: zabiegi z opisem i ceną, lekarz z prawem wykonywania zawodu, konsultacja online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Pacjentka medycyny estetycznej długo porównuje gabinety. Szuka lekarza, któremu zaufa, jasnych cen i odpowiedzi na pytanie, jak wygląda zabieg i powrót do formy.",
    musi: [
      [
        "Zabiegi z ceną",
        "Kwas hialuronowy, toksyna botulinowa, mezoterapia, laser. Każdy z opisem, czasem i ceną od.",
      ],
      [
        "Lekarz i kwalifikacje",
        "Kto wykonuje zabiegi, numer prawa wykonywania zawodu, szkolenia. To buduje zaufanie bardziej niż zdjęcia.",
      ],
      [
        "Przygotowanie i przeciwwskazania",
        "Co zrobić przed zabiegiem i po nim. Mniej pytań w wiadomościach.",
      ],
      [
        "Konsultacja online",
        "Formularz z wyborem zabiegu i terminu. Pacjentka umawia się bez telefonu.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie mogą być zdjęcia przed i po?",
        a: "Prawo ogranicza reklamę zabiegów wykonywanych przez lekarzy. Stronę piszemy informacyjnie: opis zabiegu, cena, kwalifikacje, bez obietnic efektu.",
      },
      {
        q: "Czy strona przyda się, skoro mam Booksy?",
        a: "Booksy daje kalendarz, a strona daje widoczność w Google i miejsce na opis zabiegów. Przycisk Booksy podpinamy na stronie.",
      },
    ],
    przyklady: [
      {
        n: "Medycyna Estetyczna Nowak",
        k: "zdrowie",
        c: "#be185d",
        o: ["4,9", 176],
      },
      {
        n: "Klinika Estetyczna Aura",
        k: "zdrowie",
        c: "#7c3aed",
        o: ["5,0", 132],
      },
      {
        n: "Gabinet Medycyny Estetycznej Lux",
        k: "zdrowie",
        c: "#0f766e",
        o: ["4,9", 94],
      },
      {
        n: "Dr Mazur Medycyna Estetyczna",
        k: "zdrowie",
        c: "#b45309",
        o: ["4,8", 67],
      },
    ],
  },
  {
    slug: "firmy-cateringowej",
    dla: "firmy cateringowej",
    krotko: "Catering",
    tytul:
      "Strona internetowa dla firmy cateringowej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy cateringowej: menu na przyjęcia i firmowe eventy, cena za osobę, kalkulator zamówienia i szybka wycena. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kto zamawia catering, ma termin i liczbę gości. Chce zobaczyć menu, cenę za osobę i dostać wycenę jeszcze dziś. Strona ma to umożliwić bez wymiany pięciu maili.",
    musi: [
      [
        "Menu z ceną za osobę",
        "Zestawy na komunię, chrzest, stypę i event firmowy. Klient od razu liczy budżet.",
      ],
      [
        "Zamówienie z liczbą gości",
        "Formularz z datą, liczbą osób i rodzajem przyjęcia. Wyceniasz bez telefonu.",
      ],
      [
        "Zdjęcia potraw",
        "Prawdziwe zdjęcia stołów z Twoich realizacji. Catering sprzedaje się oczami.",
      ],
      [
        "Obszar dowozu",
        "Miasta i gminy, do których dowozicie, z kosztem dojazdu.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być kalkulator zamówienia?",
        a: "Tak. Klient wybiera zestaw i liczbę osób, a strona pokazuje cenę. Prosty kalkulator robimy w cenie strony.",
      },
      {
        q: "Czy mogę zmieniać menu sezonowo?",
        a: "Zmiany po starcie robimy my. Wysyłasz nowe menu, a my aktualizujemy stronę.",
      },
    ],
    przyklady: [
      {
        n: "Catering Smaczne Chwile",
        k: "gastro",
        c: "#b45309",
        o: ["4,9", 143],
      },
      { n: "Catering Kowalscy", k: "gastro", c: "#15803d", o: ["4,8", 98] },
      {
        n: "Catering Imprezowy Mazur",
        k: "gastro",
        c: "#be123c",
        o: ["4,9", 76],
      },
      { n: "Smaki Catering", k: "gastro", c: "#0f766e", o: ["4,8", 54] },
    ],
  },
  {
    slug: "agroturystyki",
    dla: "agroturystyki",
    krotko: "Agroturystyka",
    tytul: "Strona internetowa dla agroturystyki od 1 050 zł netto w 2 dni",
    opis: "Strona agroturystyki: pokoje i domki ze zdjęciami, cena za noc, atrakcje okolicy i rezerwacja bez prowizji portali. 1 050 zł netto, w 2 dni.",
    wstep:
      "Goście znajdują agroturystykę na portalu, a potem szukają jej w Google, żeby zarezerwować taniej i bezpośrednio. Strona zatrzymuje tę rezerwację u Ciebie, bez prowizji.",
    musi: [
      [
        "Pokoje i domki",
        "Zdjęcia, liczba miejsc, wyposażenie i cena za noc. Gość widzi, co dostaje.",
      ],
      [
        "Rezerwacja bezpośrednia",
        "Formularz z datami i liczbą osób. Bez 15–18% prowizji portalu.",
      ],
      [
        "Okolica i atrakcje",
        "Jezioro, szlaki, zwierzęta w gospodarstwie, domowe jedzenie. To, po co się do Was jedzie.",
      ],
      ["Dojazd", "Mapa i opis drogi. Na wsi nawigacja potrafi zawieść."],
    ],
    faq: [
      {
        q: "Czy strona zastąpi Booking?",
        a: "Nie musi. Portal daje nowych gości, strona daje rezerwacje bezpośrednie od tych, którzy już Was znaleźli albo wracają.",
      },
      {
        q: "Czy na stronie mogą być wolne terminy?",
        a: "Tak. Podpinamy kalendarz, którego już używasz, albo prosty formularz zapytania o termin.",
      },
    ],
    przyklady: [
      {
        n: "Agroturystyka Pod Lipami",
        k: "inne",
        c: "#15803d",
        o: ["4,9", 187],
      },
      {
        n: "Agroturystyka U Kowalskich",
        k: "inne",
        c: "#b45309",
        o: ["4,9", 132],
      },
      { n: "Siedlisko Nad Stawem", k: "inne", c: "#0369a1", o: ["5,0", 87] },
      {
        n: "Gospodarstwo Agroturystyczne Mazur",
        k: "inne",
        c: "#4d7c0f",
        o: ["4,8", 64],
      },
    ],
  },
  {
    slug: "wypozyczalni-samochodow",
    dla: "wypożyczalni samochodów",
    krotko: "Wypożyczalnia aut",
    tytul: "Strona internetowa dla wypożyczalni samochodów od 1 050 zł w 2 dni",
    opis: "Strona wypożyczalni samochodów: flota z ceną za dobę, warunki najmu, kaucja, podstawienie auta i rezerwacja online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient wypożyczalni porównuje cenę za dobę, kaucję i warunki. Wybiera firmę, która podaje je od razu i pozwala zarezerwować auto w kilka minut.",
    musi: [
      [
        "Flota z cenami",
        "Każde auto ze zdjęciem, skrzynią, liczbą miejsc i ceną za dobę, tydzień i miesiąc.",
      ],
      [
        "Warunki najmu",
        "Kaucja, limit kilometrów, ubezpieczenie, wiek kierowcy. Bez gwiazdek i niespodzianek.",
      ],
      [
        "Rezerwacja online",
        "Daty, auto, miejsce odbioru. Klient rezerwuje wieczorem, Ty potwierdzasz rano.",
      ],
      [
        "Podstawienie auta",
        "Lotnisko, dworzec, adres klienta, z ceną dojazdu.",
      ],
    ],
    faq: [
      {
        q: "Czy strona może mieć kalendarz dostępności aut?",
        a: "Tak. Prosty formularz robimy w cenie strony, a system rezerwacji z kalendarzem floty wyceniamy osobno.",
      },
      {
        q: "Czy mogę wynajmować auta zastępcze z OC sprawcy?",
        a: "Tak, to osobna podstrona z opisem, jak to działa. Dobrze zbiera zapytania z Google.",
      },
    ],
    przyklady: [
      {
        n: "Wypożyczalnia Samochodów Nowak",
        k: "auto",
        c: "#1d4ed8",
        o: ["4,9", 176],
      },
      { n: "Rent a Car Mazur", k: "auto", c: "#b91c1c", o: ["4,8", 121] },
      { n: "Wynajem Aut Kowalski", k: "auto", c: "#0f766e", o: ["4,9", 87] },
      { n: "AutoRent Wiśniewski", k: "auto", c: "#334155", o: ["4,7", 64] },
    ],
  },
  {
    slug: "myjni-samochodowej",
    dla: "myjni samochodowej",
    krotko: "Myjnia",
    tytul:
      "Strona internetowa dla myjni samochodowej od 1 050 zł netto w 2 dni",
    opis: "Strona myjni samochodowej: cennik mycia ręcznego i pakietów, czyszczenie wnętrza, wolne godziny i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Na myjnię ręczną nikt nie chce czekać w kolejce. Klient szuka ceny pakietu i wolnej godziny. Strona ma podać jedno i drugie, i pozwolić się zapisać.",
    musi: [
      [
        "Cennik pakietów",
        "Mycie zewnętrzne, wnętrze, pakiet pełny, osobno dla auta osobowego, SUV-a i busa.",
      ],
      [
        "Zapis na godzinę",
        "Wolne godziny i zapis online. Klient przyjeżdża na swoją godzinę, a nie czeka w kolejce.",
      ],
      [
        "Czyszczenie wnętrza",
        "Pranie tapicerki, ozonowanie, skóra. Usługi z wyższą marżą na osobnej podstronie.",
      ],
      ["Dojazd i godziny", "Mapa, godziny otwarcia, informacja o kolejce."],
    ],
    faq: [
      {
        q: "Czy myjnia potrzebuje strony?",
        a: "Tak. Ludzie szukają „myjnia ręczna” z nazwą miasta albo dzielnicy. Strona z cennikiem i zapisem łapie te wyszukiwania.",
      },
      {
        q: "Czy mogę sprzedawać karnety na mycie?",
        a: "Tak, karnet albo voucher z płatnością online dodajemy jako dodatek do strony.",
      },
    ],
    przyklady: [
      {
        n: "Myjnia Ręczna Bąbel",
        k: "detailing",
        c: "#0284c7",
        o: ["4,8", 187],
      },
      {
        n: "Myjnia Samochodowa Lśnienie",
        k: "detailing",
        c: "#1d4ed8",
        o: ["4,9", 132],
      },
      { n: "Car Wash Nowak", k: "detailing", c: "#0f766e", o: ["4,7", 96] },
      {
        n: "Myjnia Parowa Kowalski",
        k: "detailing",
        c: "#334155",
        o: ["4,9", 58],
      },
    ],
  },
  {
    slug: "korepetytora",
    dla: "korepetytora",
    krotko: "Korepetycje",
    tytul: "Strona internetowa dla korepetytora od 1 050 zł netto w 2 dni",
    opis: "Strona korepetytora: przedmioty i poziomy, cena za lekcję, wyniki uczniów, wolne godziny i zapis na lekcję próbną. 1 050 zł netto, w 2 dni.",
    wstep:
      "Korepetytora szuka zwykle rodzic przed egzaminem ósmoklasisty albo maturą. Chce wiedzieć, czego uczysz, ile to kosztuje, jakie masz wyniki i czy masz wolny termin.",
    musi: [
      [
        "Przedmioty i poziomy",
        "Matematyka, fizyka, angielski. Szkoła podstawowa, liceum, matura rozszerzona.",
      ],
      [
        "Cena za lekcję",
        "Cena za 60 i 90 minut, online i stacjonarnie, pakiety lekcji.",
      ],
      [
        "Wyniki uczniów",
        "Średnie wyniki z matury, przyjęcia do wybranych liceów. Rodzica przekonują liczby.",
      ],
      [
        "Lekcja próbna",
        "Formularz z klasą, przedmiotem i celem. Pierwszy krok bez zobowiązań.",
      ],
    ],
    faq: [
      {
        q: "Czy korepetytor potrzebuje strony, skoro mam ogłoszenia?",
        a: "Ogłoszenie znika w tłumie innych. Strona z wynikami uczniów i opiniami pozwala brać wyższą stawkę.",
      },
      {
        q: "Czy na stronie mogą być wolne godziny?",
        a: "Tak. Pokazujemy wolne godziny w tygodniu, które aktualizujemy na Twoją prośbę, albo podpinamy kalendarz.",
      },
    ],
    przyklady: [
      {
        n: "Korepetycje Matematyka Nowak",
        k: "inne",
        c: "#1d4ed8",
        o: ["5,0", 87],
      },
      {
        n: "Korepetycje z Fizyki Kowalski",
        k: "inne",
        c: "#7c3aed",
        o: ["4,9", 64],
      },
      { n: "Matura Plus Mazur", k: "inne", c: "#0f766e", o: ["4,9", 53] },
      {
        n: "Korepetycje Językowe Wiśniewska",
        k: "inne",
        c: "#b45309",
        o: ["5,0", 41],
      },
    ],
  },
  {
    slug: "szkoly-muzycznej",
    dla: "szkoły muzycznej",
    krotko: "Szkoła muzyczna",
    tytul: "Strona internetowa dla szkoły muzycznej od 1 050 zł netto w 2 dni",
    opis: "Strona szkoły muzycznej: lekcje gry na pianinie, gitarze i perkusji, śpiew, cennik, nauczyciele i zapis na lekcję próbną. 1 050 zł netto, w 2 dni.",
    wstep:
      "Do prywatnej szkoły muzycznej zapisuje rodzic z dzieckiem albo dorosły, który zawsze chciał grać. Obaj szukają instrumentu, ceny i dnia, który pasuje.",
    musi: [
      [
        "Instrumenty",
        "Pianino, gitara, perkusja, skrzypce, śpiew. Każdy z opisem lekcji i wiekiem ucznia.",
      ],
      [
        "Cennik i pakiety",
        "Lekcja 30 i 45 minut, karnet miesięczny, lekcje w parze.",
      ],
      [
        "Nauczyciele",
        "Zdjęcie, wykształcenie, instrument. Rodzic chce wiedzieć, kto uczy dziecko.",
      ],
      ["Lekcja próbna", "Formularz z instrumentem, wiekiem i dniem tygodnia."],
    ],
    faq: [
      {
        q: "Czy na stronie mogą być nagrania uczniów?",
        a: "Tak, z YouTube albo z koncertów, za zgodą rodziców. Nic nie przekonuje lepiej niż dziecko grające po roku nauki.",
      },
      {
        q: "Czy mogę zmieniać grafik i nauczycieli?",
        a: "Zmiany po starcie robimy my. Wysyłasz nowe dane, a my aktualizujemy stronę.",
      },
    ],
    przyklady: [
      { n: "Szkoła Muzyczna Forte", k: "inne", c: "#7c3aed", o: ["4,9", 132] },
      { n: "Ognisko Muzyczne Nuta", k: "inne", c: "#b45309", o: ["4,9", 87] },
      { n: "Akademia Muzyki Allegro", k: "inne", c: "#be185d", o: ["5,0", 64] },
      { n: "Lekcje Gitary Kowalski", k: "inne", c: "#0f766e", o: ["4,9", 41] },
    ],
  },
  {
    slug: "pizzerii",
    dla: "pizzerii",
    krotko: "Pizzeria",
    tytul: "Strona internetowa dla pizzerii od 1 050 zł netto w 2 dni",
    opis: "Strona pizzerii: menu z cenami, zamówienia z dowozem bez prowizji portali, czas dostawy, godziny otwarcia i strefy dowozu. 1 050 zł netto, w 2 dni.",
    wstep:
      "Pizzeria płaci portalom do zamówień nawet 30% od każdej pizzy. Stały klient chętnie zamówi bezpośrednio, jeśli znajdzie Twoją stronę z menu i telefonem szybciej niż aplikację.",
    musi: [
      [
        "Menu z cenami",
        "Pizze z rozmiarami i cenami, dodatki, zestawy. Czytelne na telefonie.",
      ],
      [
        "Zamówienie bezpośrednie",
        "Duży przycisk „Zadzwoń” albo formularz zamówienia. Bez prowizji od każdej pizzy.",
      ],
      [
        "Strefy i czas dowozu",
        "Ulice i osiedla, minimalne zamówienie, koszt dowozu, czas dostawy.",
      ],
      [
        "Godziny i lunch",
        "Godziny otwarcia, zestawy lunchowe, oferta na imprezy.",
      ],
    ],
    faq: [
      {
        q: "Czy strona zastąpi Pyszne.pl?",
        a: "Nie musi. Portal daje nowych klientów, a strona przejmuje stałych, od których nie płacisz prowizji.",
      },
      {
        q: "Czy mogę przyjmować zamówienia z płatnością online?",
        a: "Tak. Prosty formularz robimy w cenie strony, zamówienia z płatnością online wyceniamy osobno.",
      },
    ],
    przyklady: [
      { n: "Pizzeria Da Mario", k: "gastro", c: "#b91c1c", o: ["4,8", 312] },
      {
        n: "Pizzeria Napoli Kowalski",
        k: "gastro",
        c: "#15803d",
        o: ["4,7", 187],
      },
      { n: "Pizza Forno", k: "gastro", c: "#c2410c", o: ["4,9", 143] },
      { n: "Pizzeria Bella Nowak", k: "gastro", c: "#be123c", o: ["4,8", 96] },
    ],
  },
  {
    slug: "slusarza",
    dla: "ślusarza",
    krotko: "Ślusarz",
    tytul: "Strona internetowa dla ślusarza od 1 050 zł netto w 2 dni",
    opis: "Strona ślusarza: awaryjne otwieranie drzwi 24h, wymiana zamków, cennik z dojazdem i duży przycisk telefonu. 1 050 zł netto, w 2 dni.",
    wstep:
      "Do ślusarza dzwoni się z klatki schodowej, z telefonem w ręku i zatrzaśniętymi drzwiami. Wygrywa ten, kogo numer widać od razu i kto podaje cenę z dojazdem.",
    musi: [
      [
        "Telefon na pierwszym ekranie",
        "Duży przycisk „Zadzwoń”, widoczny na każdym ekranie telefonu.",
      ],
      [
        "Cennik z dojazdem",
        "Otwarcie drzwi, wymiana wkładki, montaż zamka. Cena w dzień i w nocy.",
      ],
      [
        "Czas dojazdu",
        "Dzielnice i miejscowości, do których dojeżdżasz, z czasem dojazdu.",
      ],
      [
        "Zamki i zabezpieczenia",
        "Wkładki, zamki dodatkowe, drzwi antywłamaniowe. Usługi poza awariami.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro klienci szukają ślusarza w nocy w telefonie?",
        a: "Właśnie dlatego. Strona na telefon z numerem na pierwszym ekranie i ceną z dojazdem wygrywa z firmami, które ceny nie podają.",
      },
      {
        q: "Czy mogę mieć stronę dla kilku miast?",
        a: "Tak. Każde miasto może mieć swoją podstronę z czasem dojazdu. Wyceniamy je jako dodatkowe podstrony.",
      },
    ],
    przyklady: [
      { n: "Ślusarz 24h Kowalski", k: "budowa", c: "#b45309", o: ["4,9", 187] },
      {
        n: "Pogotowie Zamkowe Nowak",
        k: "budowa",
        c: "#b91c1c",
        o: ["4,8", 143],
      },
      {
        n: "Usługi Ślusarskie Mazur",
        k: "budowa",
        c: "#334155",
        o: ["4,9", 96],
      },
      { n: "Ślusarz Wiśniewski", k: "budowa", c: "#0f766e", o: ["4,8", 64] },
    ],
  },
  {
    slug: "firmy-okiennej",
    dla: "firmy okiennej",
    krotko: "Okna i drzwi",
    tytul: "Strona internetowa dla firmy okiennej od 1 050 zł netto w 2 dni",
    opis: "Strona firmy okiennej: okna PCV i drewniane, drzwi, rolety, cena z montażem, realizacje i darmowy pomiar. 1 050 zł netto, w 2 dni.",
    wstep:
      "Okna kupuje się raz na 20 lat i długo porównuje. Klient chce wiedzieć, jakie profile montujesz, ile to kosztuje z montażem i kiedy przyjedziesz na pomiar.",
    musi: [
      [
        "Produkty z parametrami",
        "Okna PCV, drewniane, aluminiowe, drzwi, rolety. Współczynnik Uw, profile, kolory.",
      ],
      [
        "Cena z montażem",
        "Orientacyjna cena okna standardowego z montażem i obróbką. Klient wie, czy mieści się w budżecie.",
      ],
      [
        "Realizacje",
        "Zdjęcia domów i mieszkań po wymianie okien, z miejscowością.",
      ],
      [
        "Darmowy pomiar",
        "Formularz z liczbą okien i adresem. Umawiasz pomiar bez telefonu.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być konfigurator okien?",
        a: "Prosty kalkulator ceny okna z wymiarami robimy w cenie strony. Pełny konfigurator z profilami wyceniamy osobno.",
      },
      {
        q: "Czy strona pomoże konkurować z dużymi sieciami?",
        a: "Tak. Lokalne realizacje, szybki pomiar i bezpośredni kontakt z montażystą to argumenty, których duże sieci nie mają.",
      },
    ],
    przyklady: [
      { n: "Okna i Drzwi Nowak", k: "budowa", c: "#1d4ed8", o: ["4,8", 176] },
      { n: "Okna PCV Mazur", k: "budowa", c: "#0f766e", o: ["4,9", 121] },
      { n: "Okna Kowalski Montaż", k: "budowa", c: "#334155", o: ["4,8", 87] },
      {
        n: "Okna i Rolety Wiśniewski",
        k: "budowa",
        c: "#b45309",
        o: ["4,9", 64],
      },
    ],
  },
  {
    slug: "serwisu-komputerowego",
    dla: "serwisu komputerowego",
    krotko: "Serwis komputerowy",
    tytul: "Strona internetowa dla serwisu komputerowego od 1 050 zł w 2 dni",
    opis: "Strona serwisu komputerowego: naprawa laptopów i telefonów, cennik usług, odzyskiwanie danych, status naprawy i zgłoszenie online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient serwisu ma zepsuty laptop albo telefon i chce wiedzieć trzy rzeczy: ile to kosztuje, jak długo potrwa i czy odzyska dane. Strona ma odpowiedzieć, zanim zadzwoni.",
    musi: [
      [
        "Cennik usług",
        "Czyszczenie, wymiana matrycy, baterii, dysku, instalacja systemu. Cena od i czas naprawy.",
      ],
      [
        "Zgłoszenie naprawy",
        "Formularz z modelem i opisem usterki. Wyceniasz przed przyjęciem sprzętu.",
      ],
      [
        "Odzyskiwanie danych",
        "Osobna podstrona. Usługa, której ludzie szukają w panice i za którą płacą najwięcej.",
      ],
      [
        "Obsługa firm",
        "Abonament IT dla małych biur, sieć, drukarki, kopie zapasowe.",
      ],
    ],
    faq: [
      {
        q: "Czy klient może sprawdzić status naprawy na stronie?",
        a: "Tak, jako dodatek: klient wpisuje numer zlecenia i widzi status. Prosty formularz zgłoszenia jest w cenie strony.",
      },
      {
        q: "Czy strona przyda się, skoro mam warsztat przy ulicy?",
        a: "Tak. Ludzie szukają „naprawa laptopa” z nazwą miasta. Strona z cennikiem łapie te wyszukiwania.",
      },
    ],
    przyklady: [
      {
        n: "Serwis Komputerowy Bajt",
        k: "inne",
        c: "#1d4ed8",
        o: ["4,9", 214],
      },
      { n: "Naprawa Laptopów Nowak", k: "inne", c: "#0f766e", o: ["4,8", 132] },
      {
        n: "Serwis Laptopów i Telefonów Kowalski",
        k: "inne",
        c: "#334155",
        o: ["4,9", 98],
      },
      {
        n: "Pogotowie Komputerowe Mazur",
        k: "inne",
        c: "#b91c1c",
        o: ["4,8", 71],
      },
    ],
  },
  {
    slug: "komisu-samochodowego",
    dla: "komisu samochodowego",
    krotko: "Komis samochodowy",
    tytul: "Strona internetowa dla komisu samochodowego od 1 050 zł w 2 dni",
    opis: "Strona komisu samochodowego: auta na sprzedaż ze zdjęciami i ceną, raty i leasing, skup aut i jazda próbna. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kupujący auto używane najpierw ogląda ogłoszenie na portalu, a potem sprawdza komis w Google. Strona z historią aut, opiniami i jasnymi warunkami przekonuje go, żeby przyjechał.",
    musi: [
      [
        "Auta na sprzedaż",
        "Zdjęcia, rocznik, przebieg, cena. Lista z linkami do ogłoszeń, które już masz.",
      ],
      [
        "Raty i leasing",
        "Kalkulator raty i formularz wniosku. Klient wie, czy go stać, zanim przyjedzie.",
      ],
      [
        "Skup aut",
        "Formularz z marką, rocznikiem i zdjęciami. Wyceniasz auto bez oględzin.",
      ],
      [
        "Gwarancja i historia",
        "Raport z historii pojazdu, gwarancja, możliwość sprawdzenia auta w stacji kontroli.",
      ],
    ],
    faq: [
      {
        q: "Czy strona może pokazywać auta z Otomoto?",
        a: "Tak. Podpinamy listę ogłoszeń, żeby nie wpisywać aut dwa razy. Wyceniamy to jako dodatek.",
      },
      {
        q: "Czy na stronie może być kalkulator raty?",
        a: "Tak. Prosty kalkulator raty robimy w cenie strony. Zrobiliśmy już podobny dla pośrednika kredytowego.",
      },
    ],
    przyklady: [
      { n: "Auto Komis Nowak", k: "auto", c: "#1d4ed8", o: ["4,7", 176] },
      {
        n: "Komis Samochodowy Mazur",
        k: "auto",
        c: "#b91c1c",
        o: ["4,8", 121],
      },
      {
        n: "Skup Aut Kowalski",
        k: "auto",
        c: "#0f766e",
        o: ["4,8", 87],
      },
      { n: "Auta Używane Wiśniewski", k: "auto", c: "#334155", o: ["4,7", 64] },
    ],
  },
  {
    slug: "biura-tlumaczen",
    dla: "biura tłumaczeń",
    krotko: "Biuro tłumaczeń",
    tytul: "Strona internetowa dla biura tłumaczeń od 1 050 zł netto w 2 dni",
    opis: "Strona biura tłumaczeń: tłumaczenia przysięgłe i zwykłe, cennik za stronę, wycena z pliku online i termin realizacji. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient biura tłumaczeń ma dokument i termin w urzędzie. Chce wysłać skan, dostać cenę i wiedzieć, kiedy odbierze tłumaczenie. Strona ma to umożliwić w minutę.",
    musi: [
      [
        "Wycena z pliku",
        "Formularz z załącznikiem, językiem i terminem. Wyceniasz bez telefonu.",
      ],
      [
        "Cennik za stronę",
        "Tłumaczenie przysięgłe i zwykłe, tryb ekspresowy. Ceny za stronę rozliczeniową.",
      ],
      [
        "Języki i dokumenty",
        "Akty stanu cywilnego, dokumenty samochodowe, świadectwa, umowy.",
      ],
      [
        "Odbiór i wysyłka",
        "Odbiór osobisty, kurier, wersja elektroniczna z podpisem kwalifikowanym.",
      ],
    ],
    faq: [
      {
        q: "Czy klient może przesłać dokumenty przez stronę?",
        a: "Tak. Formularz z załącznikiem jest w cenie strony. Pliki trafiają na Twoją skrzynkę.",
      },
      {
        q: "Czy strona może być w kilku językach?",
        a: "Tak. Wersje językowe dodajemy jako dodatek, co dla biura tłumaczeń ma szczególny sens.",
      },
    ],
    przyklady: [
      {
        n: "Biuro Tłumaczeń Lingua",
        k: "biuro",
        c: "#1d4ed8",
        o: ["4,9", 187],
      },
      {
        n: "Tłumacz Przysięgły Nowak",
        k: "biuro",
        c: "#0f766e",
        o: ["5,0", 96],
      },
      { n: "Tłumaczenia Mazur", k: "biuro", c: "#7c3aed", o: ["4,9", 71] },
      {
        n: "Biuro Tłumaczeń Przysięgłych Kowalska",
        k: "biuro",
        c: "#b45309",
        o: ["4,8", 54],
      },
    ],
  },
  {
    slug: "jubilera",
    dla: "jubilera",
    krotko: "Jubiler",
    tytul: "Strona internetowa dla jubilera od 1 050 zł netto w 2 dni",
    opis: "Strona jubilera: obrączki i pierścionki zaręczynowe, biżuteria na zamówienie, naprawa i grawer, cennik i umówienie wizyty. 1 050 zł netto, w 2 dni.",
    wstep:
      "Para szukająca obrączek ogląda zdjęcia przez kilka tygodni, zanim przyjdzie do pracowni. Strona ma pokazać Twoje prace, przedział cen i zaprosić na spokojną wizytę.",
    musi: [
      [
        "Obrączki i pierścionki",
        "Zdjęcia modeli, próba złota, cena od za parę.",
      ],
      [
        "Biżuteria na zamówienie",
        "Jak wygląda projekt: rozmowa, rysunek, wykonanie, termin.",
      ],
      [
        "Naprawa i grawer",
        "Zmiana rozmiaru, lutowanie, czyszczenie, grawer. Cennik usług.",
      ],
      [
        "Umówienie wizyty",
        "Formularz z terminem. Para przychodzi na wizytę, a nie na przypadkowe oglądanie.",
      ],
    ],
    faq: [
      {
        q: "Czy mogę sprzedawać biżuterię przez stronę?",
        a: "Tak, ale sklep z płatnościami to osobna wycena. Strona za 1 050 zł pokazuje kolekcję i zbiera zapytania.",
      },
      {
        q: "Czy strona przyda się pracowni złotniczej bez sklepu przy ulicy?",
        a: "Tak. Pracownia bez witryny żyje z poleceń i Google. Strona z pracami zamienia to szukanie w wizyty.",
      },
    ],
    przyklady: [
      { n: "Jubiler Nowak", k: "inne", c: "#b45309", o: ["4,9", 143] },
      {
        n: "Pracownia Złotnicza Mazur",
        k: "inne",
        c: "#a16207",
        o: ["5,0", 96],
      },
      { n: "Biżuteria Kowalski", k: "inne", c: "#7c3aed", o: ["4,9", 71] },
      {
        n: "Jubiler i Zegarmistrz Wiśniewski",
        k: "inne",
        c: "#334155",
        o: ["4,8", 54],
      },
    ],
  },
  {
    slug: "stylistki-rzes",
    dla: "stylistki rzęs",
    krotko: "Stylistka rzęs",
    tytul: "Strona internetowa dla stylistki rzęs od 1 050 zł netto w 2 dni",
    opis: "Strona stylistki rzęs: przedłużanie i lifting rzęs, laminacja brwi, cennik z czasem zabiegu, galeria i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klientka wybiera stylistkę rzęs po zdjęciach efektów, a potem szuka ceny i wolnego terminu. Strona ma pokazać prace i pozwolić zapisać się wieczorem, bez pisania na Instagramie.",
    musi: [
      [
        "Galeria efektów",
        "1:1, objętościowe, mega volume, lifting. Zdjęcia z nazwą metody.",
      ],
      [
        "Cennik z czasem",
        "Założenie, uzupełnienie po 2 i 3 tygodniach, lifting, laminacja brwi.",
      ],
      ["Zapis online", "Przycisk Booksy albo formularz z wyborem zabiegu."],
      [
        "Jak dbać o rzęsy",
        "Krótka instrukcja po zabiegu. Mniej pytań w wiadomościach.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro klientki piszą na Instagramie?",
        a: "Strona zbiera klientki z Google, które szukają stylistki w okolicy. Cena i terminy na stronie oszczędzają Ci odpisywania na te same pytania.",
      },
      {
        q: "Czy mogę mieć stronę, jeśli pracuję w wynajętym gabinecie?",
        a: "Tak. Podajemy adres gabinetu, mapę i godziny, w których przyjmujesz.",
      },
    ],
    przyklady: [
      { n: "Lash Studio Ola", k: "uroda", c: "#be185d", o: ["5,0", 176] },
      { n: "Rzęsy i Brwi Kowalska", k: "uroda", c: "#7c3aed", o: ["4,9", 132] },
      { n: "Stylizacja Rzęs Mazur", k: "uroda", c: "#db2777", o: ["4,9", 87] },
      {
        n: "Studio Rzęs i Brwi Nowak",
        k: "uroda",
        c: "#b45309",
        o: ["5,0", 64],
      },
    ],
  },
  {
    slug: "podologa",
    dla: "podologa",
    krotko: "Podolog",
    tytul: "Strona internetowa dla podologa od 1 050 zł netto w 2 dni",
    opis: "Strona gabinetu podologicznego: wrastające paznokcie, pękające pięty, grzybica, cennik zabiegów i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Do podologa trafia się z bólem: wrastający paznokieć, odcisk, pękające pięty. Pacjent chce wiedzieć, czy mu pomożesz, ile to kosztuje i kiedy jest wolny termin.",
    musi: [
      [
        "Problemy i zabiegi",
        "Wrastające paznokcie, klamry, odciski, pękające pięty, stopa cukrzycowa. Każdy z opisem.",
      ],
      ["Cennik", "Konsultacja, zabieg, założenie klamry. Ceny od."],
      ["Wolne terminy", "Zapis online. Ból nie czeka do poniedziałku."],
      [
        "Pierwsza wizyta",
        "Jak się przygotować i jak wygląda wizyta. Pacjent przychodzi spokojniejszy.",
      ],
    ],
    faq: [
      {
        q: "Czy podolog potrzebuje strony?",
        a: "Tak. Pacjenci wpisują w Google problem, na przykład „wrastający paznokieć” z nazwą miasta. Strona z opisem zabiegów łapie te wyszukiwania.",
      },
      {
        q: "Czy mogę pokazać zdjęcia przed i po?",
        a: "Tak, za zgodą pacjentów i bez danych, które pozwalają ich rozpoznać.",
      },
    ],
    przyklady: [
      {
        n: "Gabinet Podologiczny Nowak",
        k: "zdrowie",
        c: "#0f766e",
        o: ["5,0", 143],
      },
      { n: "Podolog Mazur", k: "zdrowie", c: "#0369a1", o: ["4,9", 96] },
      {
        n: "Zdrowe Stopy Kowalska",
        k: "zdrowie",
        c: "#15803d",
        o: ["4,9", 71],
      },
      { n: "Podologia Wiśniewska", k: "zdrowie", c: "#7c3aed", o: ["5,0", 54] },
    ],
  },
  {
    slug: "studia-jogi",
    dla: "studia jogi",
    krotko: "Studio jogi",
    tytul: "Strona internetowa dla studia jogi od 1 050 zł netto w 2 dni",
    opis: "Strona studia jogi: grafik zajęć, karnety, joga dla początkujących, pilates, nauczyciele i pierwsze zajęcia. 1 050 zł netto, w 2 dni.",
    wstep:
      "Ktoś, kto chce zacząć jogę, boi się, że nie da rady. Szuka zajęć dla początkujących blisko domu, w godzinach po pracy. Strona ma go uspokoić i zaprosić na pierwsze zajęcia.",
    musi: [
      [
        "Grafik zajęć",
        "Dni, godziny, poziom i styl: hatha, vinyasa, joga dla kręgosłupa, pilates.",
      ],
      [
        "Dla początkujących",
        "Co zabrać, jak wyglądają pierwsze zajęcia, czy trzeba być rozciągniętym.",
      ],
      ["Karnety", "Wejście jednorazowe, karnet 4 i 8 wejść, open, Multisport."],
      [
        "Nauczyciele",
        "Zdjęcia, styl i doświadczenie każdej osoby prowadzącej.",
      ],
    ],
    faq: [
      {
        q: "Czy mogę mieć zapisy na zajęcia przez stronę?",
        a: "Tak. Podpinamy system zapisów, którego już używasz, albo prosty formularz.",
      },
      {
        q: "Czy strona przyda się, skoro mam Facebooka?",
        a: "Facebook trafia do tych, którzy już Cię znają. Strona trafia do ludzi, którzy wpisują w Google „joga” z nazwą dzielnicy.",
      },
    ],
    przyklady: [
      { n: "Studio Jogi Lotos", k: "inne", c: "#0f766e", o: ["5,0", 143] },
      { n: "Joga z Anią", k: "inne", c: "#7c3aed", o: ["4,9", 87] },
      { n: "Yoga Space Kowalska", k: "inne", c: "#b45309", o: ["5,0", 71] },
      { n: "Pilates i Joga Mazur", k: "inne", c: "#be185d", o: ["4,9", 54] },
    ],
  },
  {
    slug: "firmy-dezynsekcyjnej",
    dla: "firmy dezynsekcyjnej",
    krotko: "Dezynsekcja",
    tytul: "Strona internetowa dla firmy dezynsekcyjnej od 1 050 zł w 2 dni",
    opis: "Strona firmy DDD: dezynsekcja, deratyzacja, pluskwy i karaluchy, cennik, szybki termin i umowy dla firm. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kto ma pluskwy albo myszy, szuka pomocy natychmiast i dyskretnie. Strona ma podać szybki termin, cenę i zapewnić, że auto firmy nie będzie oklejone logo.",
    musi: [
      [
        "Szkodniki",
        "Pluskwy, karaluchy, mrówki, gryzonie, osy. Każdy z opisem zabiegu i liczbą wizyt.",
      ],
      [
        "Cennik",
        "Mieszkanie, dom, lokal. Cena za zabieg i gwarancja skuteczności.",
      ],
      [
        "Szybki termin",
        "Najbliższy wolny termin i przycisk „Zadzwoń”. W tej branży liczy się każdy dzień.",
      ],
      [
        "Umowy dla firm",
        "Deratyzacja w restauracjach i magazynach, dokumentacja pod sanepid.",
      ],
    ],
    faq: [
      {
        q: "Czy strona przyda się, skoro mam umowy z firmami?",
        a: "Tak. Umowy dają stały przychód, a strona zbiera klientów indywidualnych, którzy płacą od razu i polecają dalej.",
      },
      {
        q: "Czy na stronie mogą być ceny?",
        a: "Tak, jako ceny od. Klient wie, czego się spodziewać, a dokładną cenę podajesz po rozmowie.",
      },
    ],
    przyklady: [
      { n: "Dezynsekcja Nowak", k: "inne", c: "#15803d", o: ["4,9", 132] },
      {
        n: "Deratyzacja i Dezynsekcja Kowalski",
        k: "inne",
        c: "#334155",
        o: ["4,8", 96],
      },
      {
        n: "Usuwanie Szkodników Wiśniewski",
        k: "inne",
        c: "#b45309",
        o: ["4,9", 71],
      },
      {
        n: "Pogromca Szkodników Mazur",
        k: "inne",
        c: "#b91c1c",
        o: ["4,8", 54],
      },
    ],
  },
  {
    slug: "wedding-plannera",
    dla: "wedding plannera",
    krotko: "Wedding planner",
    tytul: "Strona internetowa dla wedding plannera od 1 050 zł netto w 2 dni",
    opis: "Strona wedding plannera: pakiety organizacji ślubu z ceną, realizacje wesel, opinie par i formularz z datą ślubu. 1 050 zł netto, w 2 dni.",
    wstep:
      "Para szuka wedding plannera rok przed ślubem i porównuje kilka osób. Wybiera tę, której wesela jej się podobają i która jasno mówi, co robi i ile to kosztuje.",
    musi: [
      [
        "Pakiety z ceną",
        "Koordynacja w dniu ślubu, organizacja częściowa i pełna. Co zawiera każdy pakiet.",
      ],
      [
        "Realizacje",
        "Zdjęcia wesel z miejscem i stylem: rustykalne, glamour, w plenerze.",
      ],
      [
        "Opinie par",
        "Krótkie historie z imionami i datą ślubu. Para czyta je przed rozmową.",
      ],
      [
        "Formularz z datą",
        "Data, liczba gości, region. Od razu wiesz, czy termin jest wolny.",
      ],
    ],
    faq: [
      {
        q: "Czy wedding planner potrzebuje strony, skoro ma Instagram?",
        a: "Instagram pokazuje zdjęcia, ale para szuka w Google „wedding planner” z nazwą miasta. Strona z pakietami i opiniami zamienia to szukanie w rozmowę.",
      },
      {
        q: "Czy mogę pokazać ceny, skoro każde wesele jest inne?",
        a: "Tak, jako ceny od dla każdego pakietu. Para wie, czy mieści się w budżecie, a szczegóły ustalacie na spotkaniu.",
      },
    ],
    przyklady: [
      {
        n: "Wedding Planner Anna Nowak",
        k: "inne",
        c: "#be185d",
        o: ["5,0", 87],
      },
      { n: "Śluby z Klasą Kowalska", k: "inne", c: "#a16207", o: ["5,0", 64] },
      { n: "Wedding Story Mazur", k: "inne", c: "#7c3aed", o: ["4,9", 54] },
      {
        n: "Konsultantka Ślubna Wiśniewska",
        k: "inne",
        c: "#0f766e",
        o: ["5,0", 41],
      },
    ],
  },
  {
    slug: "dj",
    dla: "DJ",
    krotko: "DJ",
    tytul: "Strona internetowa dla DJ od 1 050 zł netto w 2 dni",
    opis: "Strona DJ i wodzireja: oprawa muzyczna wesel i imprez, nagrania z sal, pakiety z ceną i sprawdzenie wolnej daty. 1 050 zł netto, w 2 dni.",
    wstep:
      "Para wybiera DJ-a po tym, jak brzmi i jak prowadzi zabawę. Chce zobaczyć nagranie z wesela, poznać cenę i od razu sprawdzić, czy sobota w czerwcu jest wolna.",
    musi: [
      [
        "Nagrania z imprez",
        "Krótkie filmy z sal: pierwszy taniec, oczepiny, parkiet o północy.",
      ],
      [
        "Pakiety z ceną",
        "Wesele, osiemnastka, impreza firmowa. Co w cenie: nagłośnienie, światło, ciężki dym.",
      ],
      [
        "Sprawdzenie daty",
        "Formularz z datą i miejscem. Wolne terminy w sezonie znikają najszybciej.",
      ],
      ["Opinie i sale", "Sale, w których grałeś, i opinie par z datą wesela."],
    ],
    faq: [
      {
        q: "Czy DJ potrzebuje strony, skoro ma profil na portalu ślubnym?",
        a: "Na portalu stoisz obok konkurencji. Własna strona z nagraniami i ceną to miejsce, do którego kierujesz pary z polecenia i z Google.",
      },
      {
        q: "Czy mogę mieć na stronie playlistę do wyboru?",
        a: "Tak. Para zaznacza utwory, które chce usłyszeć, i wysyła listę razem z zapytaniem. Wyceniamy to jako dodatek.",
      },
    ],
    przyklady: [
      { n: "DJ Marek Nowak", k: "inne", c: "#7c3aed", o: ["5,0", 143] },
      { n: "Wodzirej i DJ Kowalski", k: "inne", c: "#b91c1c", o: ["4,9", 96] },
      { n: "Oprawa Muzyczna Mazur", k: "inne", c: "#1d4ed8", o: ["5,0", 71] },
      { n: "DJ Tomasz Party", k: "inne", c: "#be185d", o: ["4,9", 54] },
    ],
  },
  {
    slug: "biura-podrozy",
    dla: "biura podróży",
    krotko: "Biuro podróży",
    tytul: "Strona internetowa dla biura podróży od 1 050 zł netto w 2 dni",
    opis: "Strona biura podróży: wycieczki z terminami i ceną, wyjazdy dla grup i szkół, zapytanie o ofertę i licencja organizatora. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient porównuje biuro podróży z dużymi portalami. Wygrywasz tym, czego one nie mają: własnymi wycieczkami, opieką pilota, wyjazdami dla grup i rozmową z człowiekiem.",
    musi: [
      [
        "Wycieczki z terminami",
        "Kierunek, termin, cena za osobę i co w cenie. Lista, którą sam aktualizujesz.",
      ],
      [
        "Wyjazdy dla grup",
        "Szkoły, firmy, parafie, kluby seniora. Formularz z liczbą osób i terminem.",
      ],
      [
        "Bezpieczeństwo",
        "Wpis do rejestru organizatorów turystyki, gwarancja, ubezpieczenie.",
      ],
      [
        "Zapytanie o ofertę",
        "Klient opisuje wymarzony wyjazd, a Ty odpisujesz z propozycją.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być wyszukiwarka wycieczek?",
        a: "Prostą listę wycieczek z filtrami robimy w cenie strony. Integrację z systemem rezerwacyjnym wyceniamy osobno.",
      },
      {
        q: "Czy biuro podróży wygra w Google z dużymi portalami?",
        a: "Na ogólne frazy trudno. Na wyjazdy dla grup, szkoły i Twoje miasto tak, bo tam duże portale nie mają oferty.",
      },
    ],
    przyklady: [
      {
        n: "Biuro Podróży Słoneczne",
        k: "biuro",
        c: "#0369a1",
        o: ["4,8", 176],
      },
      { n: "Travel Nowak", k: "biuro", c: "#0f766e", o: ["4,9", 96] },
      {
        n: "Wycieczki Szkolne Mazur",
        k: "biuro",
        c: "#b45309",
        o: ["4,9", 71],
      },
      {
        n: "Biuro Turystyczne Kowalski",
        k: "biuro",
        c: "#1d4ed8",
        o: ["4,8", 54],
      },
    ],
  },
  {
    slug: "firmy-ochroniarskiej",
    dla: "firmy ochroniarskiej",
    krotko: "Ochrona",
    tytul: "Strona internetowa dla firmy ochroniarskiej od 1 050 zł w 2 dni",
    opis: "Strona agencji ochrony: ochrona fizyczna, monitoring i alarmy, ochrona imprez, koncesja MSWiA i zapytanie o wycenę. 1 050 zł netto, w 2 dni.",
    wstep:
      "Firmę ochroniarską wybiera zarządca, właściciel sklepu albo organizator imprezy. Sprawdza koncesję, doświadczenie i czas reakcji. Strona ma to pokazać, zanim zadzwoni do konkurencji.",
    musi: [
      [
        "Usługi",
        "Ochrona fizyczna, monitoring, systemy alarmowe, ochrona imprez, konwój.",
      ],
      [
        "Koncesja i ubezpieczenie",
        "Numer koncesji MSWiA, polisa OC, licencje pracowników.",
      ],
      ["Czas reakcji", "Obszar działania i czas dojazdu grupy interwencyjnej."],
      [
        "Zapytanie o wycenę",
        "Obiekt, godziny, liczba posterunków. Wyceniasz bez wizyty.",
      ],
    ],
    faq: [
      {
        q: "Czy firma ochroniarska potrzebuje strony, skoro klientów zdobywa w przetargach?",
        a: "Tak. Zamawiający sprawdza firmę w Google przed podpisaniem umowy. Strona z koncesją i referencjami buduje zaufanie, a do tego zbiera mniejsze zlecenia.",
      },
      {
        q: "Czy mogę pokazać klientów?",
        a: "Tak, za ich zgodą: logotypy, referencje albo rodzaje obiektów bez nazw.",
      },
    ],
    przyklady: [
      { n: "Agencja Ochrony Tarcza", k: "inne", c: "#334155", o: ["4,8", 87] },
      {
        n: "Ochrona Kowalski Security",
        k: "inne",
        c: "#1d4ed8",
        o: ["4,7", 64],
      },
      {
        n: "Monitoring i Ochrona Mazur",
        k: "inne",
        c: "#b91c1c",
        o: ["4,8", 54],
      },
      { n: "Grupa Ochrony Nowak", k: "inne", c: "#0f766e", o: ["4,8", 41] },
    ],
  },
  {
    slug: "osteopaty",
    dla: "osteopaty",
    krotko: "Osteopata",
    tytul: "Strona internetowa dla osteopaty od 1 050 zł netto w 2 dni",
    opis: "Strona osteopaty: z czym przyjść, jak wygląda wizyta, osteopatia niemowląt, cennik i zapis online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Wielu pacjentów nie wie, czym osteopata różni się od fizjoterapeuty. Strona ma wyjaśnić to prosto, pokazać, z czym przyjść, i dać wolny termin.",
    musi: [
      [
        "Z czym przyjść",
        "Ból kręgosłupa, głowy, stawu, napięcia po ciąży, kolki niemowląt.",
      ],
      [
        "Jak wygląda wizyta",
        "Wywiad, badanie, terapia. Ile trwa i ile wizyt zwykle trzeba.",
      ],
      ["Cennik", "Pierwsza wizyta, kolejna, osteopatia dziecięca."],
      [
        "Zapis online",
        "Wolne terminy w kalendarzu. Pacjent zapisuje się wieczorem.",
      ],
    ],
    faq: [
      {
        q: "Czy strona pomoże wytłumaczyć, czym jest osteopatia?",
        a: "Tak. Krótki opis z przykładami dolegliwości działa lepiej niż definicja. Pacjent rozpoznaje swój problem i się zapisuje.",
      },
      {
        q: "Czy mogę mieć stronę, jeśli przyjmuję w dwóch gabinetach?",
        a: "Tak. Każdy gabinet dostaje adres, mapę i swoje godziny.",
      },
    ],
    przyklady: [
      { n: "Osteopata Kowalski", k: "zdrowie", c: "#0f766e", o: ["5,0", 132] },
      {
        n: "Gabinet Osteopatii Nowak",
        k: "zdrowie",
        c: "#0369a1",
        o: ["4,9", 87],
      },
      { n: "Osteopatia Mazur", k: "zdrowie", c: "#15803d", o: ["5,0", 64] },
      {
        n: "Terapia Manualna Wiśniewska",
        k: "zdrowie",
        c: "#7c3aed",
        o: ["4,9", 54],
      },
    ],
  },
  {
    slug: "serwisu-agd",
    dla: "serwisu AGD",
    krotko: "Serwis AGD",
    tytul: "Strona internetowa dla serwisu AGD od 1 050 zł netto w 2 dni",
    opis: "Strona serwisu AGD: naprawa pralek, lodówek i zmywarek u klienta, cennik z dojazdem, marki i zgłoszenie usterki online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kiedy pralka przestaje wirować, klient szuka serwisu w telefonie i dzwoni do pierwszego, który poda cenę dojazdu i termin. Strona ma być tym pierwszym.",
    musi: [
      ["Cennik z dojazdem", "Dojazd i diagnoza, typowe naprawy z ceną od."],
      [
        "Sprzęt i marki",
        "Pralki, lodówki, zmywarki, piekarniki, płyty. Marki, które naprawiasz.",
      ],
      [
        "Zgłoszenie usterki",
        "Formularz z modelem, objawem i zdjęciem tabliczki znamionowej.",
      ],
      [
        "Obszar dojazdu",
        "Miasta i dzielnice, w które dojeżdżasz, i najbliższy termin.",
      ],
    ],
    faq: [
      {
        q: "Czy klient może zgłosić usterkę przez stronę?",
        a: "Tak. Formularz z modelem i opisem jest w cenie. Zgłoszenie trafia od razu na Twój telefon.",
      },
      {
        q: "Czy strona przyda się, skoro mam umowę z producentem?",
        a: "Tak. Klienci po gwarancji szukają serwisu w Google. Strona z cennikiem łapie te zlecenia.",
      },
    ],
    przyklady: [
      { n: "Serwis AGD Nowak", k: "inne", c: "#1d4ed8", o: ["4,8", 187] },
      {
        n: "Naprawa Pralek Kowalski",
        k: "inne",
        c: "#0f766e",
        o: ["4,9", 121],
      },
      { n: "Serwis AGD i RTV Mazur", k: "inne", c: "#334155", o: ["4,8", 87] },
      {
        n: "Naprawa Lodówek Wiśniewski",
        k: "inne",
        c: "#0369a1",
        o: ["4,8", 64],
      },
    ],
  },
  {
    slug: "kamerzysty",
    dla: "kamerzysty",
    krotko: "Kamerzysta",
    tytul: "Strona internetowa dla kamerzysty od 1 050 zł netto w 2 dni",
    opis: "Strona kamerzysty: filmy ślubne i reklamowe, showreel, pakiety z ceną, dron i sprawdzenie wolnej daty. 1 050 zł netto, w 2 dni.",
    wstep:
      "Kamerzystę wybiera się po filmach. Para albo firma chce zobaczyć showreel, poznać pakiety i sprawdzić, czy termin jest wolny. Strona ma to zrobić bez czekania na odpowiedź.",
    musi: [
      [
        "Showreel",
        "Najlepsze ujęcia na pierwszym ekranie. Film, który odtwarza się od razu.",
      ],
      [
        "Pakiety z ceną",
        "Film ślubny, teledysk, reklama, wydarzenie firmowe. Co w cenie i czas montażu.",
      ],
      ["Dron i sprzęt", "Ujęcia z drona z uprawnieniami, kamery, dźwięk."],
      [
        "Wolna data",
        "Formularz z datą i miejscem. Sezon ślubny rezerwuje się rok wcześniej.",
      ],
    ],
    faq: [
      {
        q: "Czy strona nie spowolni się przez filmy?",
        a: "Nie. Filmy ładujemy z YouTube albo Vimeo dopiero po kliknięciu, a na początku pokazujemy lekki podgląd.",
      },
      {
        q: "Czy mogę mieć osobne strony dla ślubów i dla firm?",
        a: "Tak. To dwie różne grupy klientów i dobrze, żeby każda trafiała na swoją podstronę.",
      },
    ],
    przyklady: [
      { n: "Kamerzysta Nowak", k: "inne", c: "#334155", o: ["5,0", 96] },
      { n: "Filmowanie Ślubów Mazur", k: "inne", c: "#be185d", o: ["5,0", 71] },
      { n: "Video Studio Kowalski", k: "inne", c: "#1d4ed8", o: ["4,9", 64] },
      {
        n: "Wideofilmowanie Wiśniewski",
        k: "inne",
        c: "#b45309",
        o: ["4,9", 54],
      },
    ],
  },
  {
    slug: "zlobka",
    dla: "żłobka",
    krotko: "Żłobek",
    tytul: "Strona internetowa dla żłobka od 1 050 zł netto w 2 dni",
    opis: "Strona żłobka: plan dnia, opiekunki, czesne z dofinansowaniem, jadłospis, zdjęcia sal i zapisy na wolne miejsca. 1 050 zł netto, w 2 dni.",
    wstep:
      "Rodzice szukają żłobka kilka miesięcy przed powrotem do pracy. Chcą zobaczyć sale, poznać opiekunki, policzyć czesne po dofinansowaniu i zapisać dziecko na wolne miejsce.",
    musi: [
      [
        "Czesne i dofinansowanie",
        "Opłata miesięczna, wyżywienie i ile zostaje po dofinansowaniu.",
      ],
      ["Plan dnia", "Godziny posiłków, drzemki, zabawy i spaceru."],
      [
        "Opiekunki",
        "Zdjęcia, kwalifikacje i doświadczenie. Rodzic wie, komu zostawia dziecko.",
      ],
      [
        "Zapisy",
        "Formularz z datą urodzenia i datą rozpoczęcia. Lista wolnych miejsc.",
      ],
    ],
    faq: [
      {
        q: "Czy na stronie może być jadłospis?",
        a: "Tak. Jadłospis na tydzień dodajesz sam, bez programisty.",
      },
      {
        q: "Czy strona żłobka musi spełniać jakieś wymogi?",
        a: "Żłobek niepubliczny podaje na stronie dane z rejestru i regulamin. Przygotujemy dla nich miejsce.",
      },
    ],
    przyklady: [
      { n: "Żłobek Pod Chmurką", k: "inne", c: "#0369a1", o: ["5,0", 64] },
      { n: "Klub Malucha Słonko", k: "inne", c: "#b45309", o: ["4,9", 54] },
      { n: "Żłobek Kowalska", k: "inne", c: "#15803d", o: ["5,0", 41] },
      {
        n: "Niepubliczny Żłobek Misie",
        k: "inne",
        c: "#be185d",
        o: ["4,9", 36],
      },
    ],
  },
  {
    slug: "hotelu-dla-psow",
    dla: "hotelu dla psów",
    krotko: "Hotel dla psów",
    tytul: "Strona internetowa dla hotelu dla psów od 1 050 zł netto w 2 dni",
    opis: "Strona hotelu dla psów: kojce i wybieg, cennik za dobę, zdjęcia pobytów, wymagane szczepienia i rezerwacja terminu. 1 050 zł netto, w 2 dni.",
    wstep:
      "Właściciel psa przed urlopem szuka miejsca, w którym pies będzie bezpieczny. Chce zobaczyć warunki, poznać cenę za dobę i zarezerwować termin, zanim zabraknie miejsc.",
    musi: [
      [
        "Warunki",
        "Kojce, wybieg, ogrzewanie, opieka całodobowa. Zdjęcia zamiast obietnic.",
      ],
      [
        "Cennik za dobę",
        "Mały, średni, duży pies, karma, spacery, zniżka dla drugiego psa.",
      ],
      [
        "Wymagania",
        "Szczepienia, odrobaczenie, co zabrać. Mniej pytań przez telefon.",
      ],
      [
        "Rezerwacja",
        "Daty przyjazdu i wyjazdu, rasa i wiek psa. Terminy wakacyjne znikają szybko.",
      ],
    ],
    faq: [
      {
        q: "Czy właściciel może dostać zdjęcia psa w czasie pobytu?",
        a: "Tak. Na stronie opisujemy, jak wysyłasz zdjęcia i filmy. To jeden z głównych powodów, dla których wybiera się konkretny hotel.",
      },
      {
        q: "Czy strona przyda się, skoro wakacje mam zajęte?",
        a: "Tak. Strona zbiera rezerwacje na ferie, święta i weekendy, a także stałych klientów na cały rok.",
      },
    ],
    przyklady: [
      { n: "Hotel dla Psów Azor", k: "inne", c: "#15803d", o: ["5,0", 96] },
      { n: "Psi Hotel Łapa", k: "inne", c: "#b45309", o: ["4,9", 71] },
      {
        n: "Pensjonat dla Zwierząt Kowalska",
        k: "inne",
        c: "#0f766e",
        o: ["5,0", 54],
      },
      {
        n: "Psiakowo Opieka nad Psami",
        k: "inne",
        c: "#7c3aed",
        o: ["4,9", 41],
      },
    ],
  },
  {
    slug: "escape-roomu",
    dla: "escape roomu",
    krotko: "Escape room",
    tytul: "Strona internetowa dla escape roomu od 1 050 zł netto w 2 dni",
    opis: "Strona escape roomu: pokoje z poziomem trudności, cennik za grupę, rezerwacja terminu online, urodziny i integracje firmowe. 1 050 zł netto, w 2 dni.",
    wstep:
      "Grupa znajomych wybiera escape room wieczorem w telefonie. Porównuje fabuły, poziom trudności i cenę, a potem rezerwuje termin bez dzwonienia. Strona ma przejść tę drogę w minutę.",
    musi: [
      [
        "Pokoje",
        "Fabuła, poziom trudności, liczba graczy, czas gry. Zdjęcie bez zdradzania zagadek.",
      ],
      ["Cennik za grupę", "Cena dla 2, 4 i 6 osób, weekend i dni robocze."],
      ["Rezerwacja online", "Kalendarz wolnych godzin przy każdym pokoju."],
      ["Urodziny i firmy", "Pakiety z tortem, integracje firmowe, faktura."],
    ],
    faq: [
      {
        q: "Czy mogę podpiąć system rezerwacji, którego już używam?",
        a: "Tak. Osadzamy kalendarz z Twojego systemu, żeby rezerwacje nie dublowały się.",
      },
      {
        q: "Czy strona pomoże zdobyć grupy firmowe?",
        a: "Tak. Osobna podstrona z ofertą dla firm łapie wyszukiwania „integracja firmowa” z nazwą miasta.",
      },
    ],
    przyklady: [
      { n: "Escape Room Zagadka", k: "inne", c: "#7c3aed", o: ["4,9", 213] },
      { n: "Escape Room Klucz", k: "inne", c: "#b45309", o: ["4,8", 143] },
      { n: "Pokój Zagadek Labirynt", k: "inne", c: "#b91c1c", o: ["4,9", 96] },
      { n: "Escape Room Tajemnica", k: "inne", c: "#334155", o: ["4,8", 71] },
    ],
  },
  {
    slug: "pralni",
    dla: "pralni",
    krotko: "Pralnia",
    tytul: "Strona internetowa dla pralni od 1 050 zł netto w 2 dni",
    opis: "Strona pralni: cennik prania koszul, garniturów i kołder, czas realizacji, odbiór i dowóz, godziny otwarcia. 1 050 zł netto, w 2 dni.",
    wstep:
      "Klient z garniturem przed weselem albo kołdrą po zimie szuka pralni blisko domu. Chce wiedzieć, ile zapłaci, kiedy odbierze i czy ktoś przyjedzie po rzeczy.",
    musi: [
      [
        "Cennik za sztukę",
        "Koszula, garnitur, płaszcz, kołdra, zasłony. Cena przy każdej pozycji.",
      ],
      [
        "Czas realizacji",
        "Standard i ekspres. Klient wie, czy zdąży przed uroczystością.",
      ],
      [
        "Odbiór i dowóz",
        "Obszar, dni i opłata. Formularz zamówienia odbioru spod drzwi.",
      ],
      ["Godziny i mapa", "Adres, parking i godziny otwarcia, także w soboty."],
    ],
    faq: [
      {
        q: "Czy pralnia potrzebuje strony, skoro ludzie przychodzą z ulicy?",
        a: "Z ulicy przychodzą sąsiedzi. Ci, którzy szukają w Google „pralnia chemiczna” z dzielnicą, wybierają tę z cennikiem i godzinami na stronie.",
      },
      {
        q: "Czy mogę przyjmować zamówienia odbioru przez stronę?",
        a: "Tak. Klient wpisuje adres, termin i listę rzeczy, a zgłoszenie trafia do Ciebie na maila albo SMS-em.",
      },
    ],
    przyklady: [
      {
        n: "Pralnia Chemiczna Perfekt",
        k: "inne",
        c: "#0369a1",
        o: ["4,8", 142],
      },
      { n: "Pralnia Śnieżka", k: "inne", c: "#0f766e", o: ["4,9", 87] },
      { n: "Pralnia Ekspres Nowak", k: "inne", c: "#4338ca", o: ["4,7", 66] },
      { n: "Pralnia Biała Koszula", k: "inne", c: "#334155", o: ["4,8", 52] },
    ],
  },
  {
    slug: "krawcowej",
    dla: "krawcowej",
    krotko: "Krawcowa",
    tytul: "Strona internetowa dla krawcowej od 1 050 zł netto w 2 dni",
    opis: "Strona krawcowej: cennik poprawek, skracanie, szycie na miarę, przeróbki sukien ślubnych i zapis na przymiarkę. 1 050 zł netto, w 2 dni.",
    wstep:
      "Ktoś kupił spodnie za długie albo sukienkę na wesele, która nie leży. Szuka krawcowej blisko, z cennikiem poprawek i wolnym terminem przymiarki.",
    musi: [
      [
        "Cennik poprawek",
        "Skracanie spodni, wymiana zamka, zwężanie. Cena przy każdej usłudze.",
      ],
      [
        "Szycie na miarę",
        "Sukienki, garnitury, stroje na okazje. Zdjęcia uszytych rzeczy.",
      ],
      [
        "Suknie ślubne",
        "Poprawki sukni z terminami przymiarek. Panna młoda planuje to z wyprzedzeniem.",
      ],
      [
        "Zapis na przymiarkę",
        "Wolne godziny w kalendarzu albo formularz z opisem poprawki.",
      ],
    ],
    faq: [
      {
        q: "Czy krawcowa potrzebuje strony?",
        a: "Ludzie szukają w Google „krawcowa” z dzielnicą i dzwonią do pierwszej, która ma cennik i godziny. Strona sprawia, że to Ty jesteś tą pierwszą.",
      },
      {
        q: "Jak pokazać ceny, skoro każda poprawka jest inna?",
        a: "Podajesz ceny od dla typowych poprawek. Klient wie, czego się spodziewać, a dokładną cenę ustalacie przy przymiarce.",
      },
    ],
    przyklady: [
      {
        n: "Pracownia Krawiecka Igiełka",
        k: "inne",
        c: "#be185d",
        o: ["4,9", 118],
      },
      { n: "Krawcowa Anna Wójcik", k: "inne", c: "#7c3aed", o: ["5,0", 74] },
      { n: "Krawiectwo Na Miarę", k: "inne", c: "#0f766e", o: ["4,8", 61] },
      {
        n: "Poprawki Krawieckie Nitka",
        k: "inne",
        c: "#a16207",
        o: ["4,9", 45],
      },
    ],
  },
  {
    slug: "stadniny",
    dla: "stadniny koni",
    krotko: "Stadnina koni",
    tytul: "Strona internetowa dla stadniny koni od 1 050 zł netto w 2 dni",
    opis: "Strona stadniny: jazdy konne dla dzieci i dorosłych z ceną, obozy, pensjonat dla koni, rezerwacja jazdy online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Rodzic szuka jazd konnych dla dziecka, ktoś inny miejsca na rajd w weekend albo boksu dla swojego konia. Każdy chce zobaczyć konie, instruktorów i cennik.",
    musi: [
      [
        "Cennik jazd",
        "Lonża, jazda w grupie, lekcja indywidualna, teren. Cena za 30 i 60 minut.",
      ],
      [
        "Obozy i półkolonie",
        "Terminy, wiek, program i cena. Rodzice zapisują dzieci z wyprzedzeniem.",
      ],
      [
        "Pensjonat dla koni",
        "Boksy, padoki, pasza, opieka. Cena za miesiąc i wolne miejsca.",
      ],
      [
        "Rezerwacja jazdy",
        "Wolne godziny w kalendarzu. Mniej telefonów w czasie zajęć.",
      ],
    ],
    faq: [
      {
        q: "Czy stadnina potrzebuje strony, skoro ma Facebooka?",
        a: "Facebook jest dla stałych klientów. Nowi szukają w Google „jazda konna” z miejscowością i wybierają stadninę, która ma cennik i zdjęcia na stronie.",
      },
      {
        q: "Czy mogę zbierać zapisy na obozy przez stronę?",
        a: "Tak. Formularz z danymi dziecka, terminem i zgodą rodzica trafia do Ciebie na maila.",
      },
    ],
    przyklady: [
      {
        n: "Stadnina Koni Pod Lasem",
        k: "inne",
        c: "#15803d",
        o: ["4,9", 156],
      },
      {
        n: "Ośrodek Jeździecki Podkowa",
        k: "inne",
        c: "#a16207",
        o: ["4,8", 98],
      },
      { n: "Stajnia Karino", k: "inne", c: "#7c2d12", o: ["5,0", 63] },
      { n: "Klub Jeździecki Mustang", k: "inne", c: "#334155", o: ["4,8", 57] },
    ],
  },
  {
    slug: "zespolu-muzycznego",
    dla: "zespołu muzycznego",
    krotko: "Zespół muzyczny",
    tytul:
      "Strona internetowa dla zespołu muzycznego od 1 050 zł netto w 2 dni",
    opis: "Strona zespołu muzycznego: nagrania z wesel, repertuar, skład, cena za wesele i sprawdzenie wolnej daty. 1 050 zł netto, w 2 dni.",
    wstep:
      "Para słucha kilku zespołów, zanim wybierze jeden na wesele. Chce usłyszeć, jak gracie na żywo, zobaczyć repertuar i od razu wiedzieć, czy data jest wolna.",
    musi: [
      [
        "Nagrania na żywo",
        "Filmy z wesel i imprez na pierwszym ekranie. Para chce Was usłyszeć.",
      ],
      [
        "Repertuar",
        "Lista utworów według stylu: polskie, zagraniczne, disco, biesiadne.",
      ],
      ["Skład i sprzęt", "Kto gra, na czym, czy macie światło i nagłośnienie."],
      [
        "Wolne daty",
        "Formularz z datą i salą. Odpisujesz, czy gracie i za ile.",
      ],
    ],
    faq: [
      {
        q: "Czy zespół potrzebuje strony, skoro ma YouTube?",
        a: "YouTube pokazuje nagrania, ale para szuka „zespół na wesele” z regionem. Strona z nagraniami, repertuarem i formularzem daty zamienia słuchanie w rezerwację.",
      },
      {
        q: "Czy podawać cenę za wesele?",
        a: "Tak, jako cenę od. Para wie, czy mieści się w budżecie, i nie pisze do Was na próżno.",
      },
    ],
    przyklady: [
      {
        n: "Zespół Muzyczny Fantazja",
        k: "inne",
        c: "#7c3aed",
        o: ["5,0", 112],
      },
      { n: "Zespół Muzyczny Impuls", k: "inne", c: "#b91c1c", o: ["4,9", 84] },
      { n: "Kapela Echo", k: "inne", c: "#0369a1", o: ["5,0", 59] },
      { n: "Zespół Muzyczny Rytm", k: "inne", c: "#a16207", o: ["4,8", 47] },
    ],
  },
  {
    slug: "piekarni",
    dla: "piekarni",
    krotko: "Piekarnia",
    tytul: "Strona internetowa dla piekarni od 1 050 zł netto w 2 dni",
    opis: "Strona piekarni: pieczywo i wypieki ze zdjęciami, sklepy z godzinami, zamówienia na święta i dostawy dla firm. 1 050 zł netto, w 2 dni.",
    wstep:
      "Ludzie szukają piekarni z prawdziwym chlebem na zakwasie, sklepu otwartego w niedzielę albo miejsca, gdzie zamówią pieczywo na komunię. Strona odpowiada na to w kilka sekund.",
    musi: [
      [
        "Pieczywo ze zdjęciami",
        "Chleby, bułki, drożdżówki. Skład i dni, w które pieczecie dany chleb.",
      ],
      [
        "Sklepy i godziny",
        "Adresy wszystkich punktów z mapą i godzinami, także w niedzielę.",
      ],
      [
        "Zamówienia na okazje",
        "Święta, komunie, imprezy. Formularz z datą odbioru i listą wypieków.",
      ],
      [
        "Dostawy dla firm",
        "Sklepy, restauracje, hotele. Warunki stałych dostaw i kontakt.",
      ],
    ],
    faq: [
      {
        q: "Czy piekarnia potrzebuje strony, skoro ma stałych klientów?",
        a: "Stali klienci przyjdą i tak. Strona przynosi nowych, zamówienia na święta i odbiorców hurtowych, którzy szukają piekarni w Google.",
      },
      {
        q: "Czy mogę przyjmować zamówienia na święta przez stronę?",
        a: "Tak. Klient wybiera wypieki i dzień odbioru, a zamówienie trafia do Ciebie na maila. Mniej telefonów w najgorętszym tygodniu.",
      },
    ],
    przyklady: [
      {
        n: "Piekarnia Na Zakwasie",
        k: "gastro",
        c: "#a16207",
        o: ["4,9", 213],
      },
      {
        n: "Piekarnia Rodzinna Kłos",
        k: "gastro",
        c: "#7c2d12",
        o: ["4,8", 134],
      },
      { n: "Piekarnia Złoty Kłos", k: "gastro", c: "#b45309", o: ["4,7", 96] },
      {
        n: "Piekarnia Rzemieślnicza Mąka",
        k: "gastro",
        c: "#334155",
        o: ["4,9", 71],
      },
    ],
  },
  {
    slug: "sklepu-zoologicznego",
    dla: "sklepu zoologicznego",
    krotko: "Sklep zoologiczny",
    tytul:
      "Strona internetowa dla sklepu zoologicznego od 1 050 zł netto w 2 dni",
    opis: "Strona sklepu zoologicznego: karmy i marki, które masz na stanie, akwarystyka, zamówienie z odbiorem i dowóz karmy. 1 050 zł netto, w 2 dni.",
    wstep:
      "Właściciel psa szuka konkretnej karmy blisko domu, akwarysta sklepu z żywymi rybami, ktoś inny dowozu worka karmy pod drzwi. Wybiera sklep, który pokazuje, co ma.",
    musi: [
      [
        "Marki na stanie",
        "Karmy dla psów, kotów, gryzoni i ptaków. Lista marek, które sprowadzasz.",
      ],
      [
        "Akwarystyka i zwierzęta",
        "Ryby, rośliny, terraria. Co jest teraz w sklepie.",
      ],
      [
        "Zamówienie z odbiorem",
        "Klient zamawia karmę, Ty odkładasz worek. Odbiór tego samego dnia.",
      ],
      [
        "Dowóz karmy",
        "Obszar, minimalne zamówienie i dni dowozu. Stali klienci to lubią.",
      ],
    ],
    faq: [
      {
        q: "Czy sklep zoologiczny potrzebuje strony, skoro są duże sklepy online?",
        a: "Ludzie szukają karmy „na już” blisko domu. Strona z markami, godzinami i odbiorem tego samego dnia daje Ci przewagę nad wysyłką na jutro.",
      },
      {
        q: "Czy strona może zastąpić sklep internetowy?",
        a: "Na start tak. Formularz zamówienia z odbiorem i dowozem wystarcza, a sklep z płatnościami dodamy, gdy zamówień będzie dużo.",
      },
    ],
    przyklady: [
      {
        n: "Sklep Zoologiczny Azorek",
        k: "inne",
        c: "#15803d",
        o: ["4,8", 176],
      },
      { n: "Zoo Sklep Mruczek", k: "inne", c: "#a16207", o: ["4,9", 92] },
      { n: "Sklep Zoologiczny Arka", k: "inne", c: "#0369a1", o: ["4,7", 81] },
      {
        n: "Akwarystyka i Zoologia Neon",
        k: "inne",
        c: "#0f766e",
        o: ["4,9", 58],
      },
    ],
  },
  {
    slug: "wulkanizacji",
    dla: "wulkanizacji",
    krotko: "Wulkanizacja",
    tytul: "Strona internetowa dla wulkanizacji od 1 050 zł netto w 2 dni",
    opis: "Strona wulkanizacji: cennik wymiany opon za komplet, przechowalnia, naprawa, zapis na godzinę bez kolejki w sezonie. 1 050 zł netto, w 2 dni.",
    wstep:
      "W sezonie każdy kierowca szuka wulkanizacji naraz. Wybiera tę, gdzie widzi cenę za komplet i może zapisać się na godzinę, zamiast stać w kolejce.",
    musi: [
      [
        "Cennik za komplet",
        "Osobowe, SUV, dostawcze. Wymiana, wyważanie, felgi aluminiowe.",
      ],
      [
        "Zapis na godzinę",
        "Wolne terminy w kalendarzu. W październiku telefon dzwoni bez przerwy.",
      ],
      [
        "Przechowalnia opon",
        "Cena za sezon i zasady. Klient wraca do Ciebie co pół roku.",
      ],
      [
        "Naprawa i sprzedaż",
        "Łatanie, prostowanie felg, nowe opony na zamówienie.",
      ],
    ],
    faq: [
      {
        q: "Czy wulkanizacja potrzebuje strony?",
        a: "Kierowcy szukają „wulkanizacja” z dzielnicą tuż przed sezonem. Strona z ceną za komplet i zapisem na godzinę zabiera ich, zanim zadzwonią do konkurencji.",
      },
      {
        q: "Czy zapis online nie zrobi bałaganu w kolejce?",
        a: "Nie. Ustawiasz, ile stanowisk i godzin oddajesz na zapisy, a resztę obsługujesz na bieżąco.",
      },
    ],
    przyklady: [
      {
        n: "Wulkanizacja Opon Kowalski",
        k: "auto",
        c: "#334155",
        o: ["4,8", 231],
      },
      { n: "Wulkanizacja Felga", k: "auto", c: "#b91c1c", o: ["4,7", 143] },
      {
        n: "Wulkanizacja i Opony Kółko",
        k: "auto",
        c: "#0369a1",
        o: ["4,9", 96],
      },
      {
        n: "Wulkanizacja 24h Szybki Serwis",
        k: "auto",
        c: "#a16207",
        o: ["4,6", 78],
      },
    ],
  },
  {
    slug: "tapicera",
    dla: "tapicera",
    krotko: "Tapicer",
    tytul: "Strona internetowa dla tapicera od 1 050 zł netto w 2 dni",
    opis: "Strona tapicera: renowacje mebli przed i po, tapicerka samochodowa, cennik od, wzorniki tkanin i wycena ze zdjęcia. 1 050 zł netto, w 2 dni.",
    wstep:
      "Ktoś ma fotel po babci, kanapę z rozdartym obiciem albo fotele w aucie do odnowienia. Chce zobaczyć Twoje realizacje i wiedzieć, ile to mniej więcej kosztuje.",
    musi: [
      [
        "Przed i po",
        "Zdjęcia odnowionych mebli. To one przekonują najbardziej.",
      ],
      [
        "Cennik od",
        "Krzesło, fotel, narożnik, tapicerka samochodowa. Cena od za usługę.",
      ],
      [
        "Tkaniny",
        "Rodzaje i kolory tkanin, z którymi pracujesz. Klient wybiera wcześniej.",
      ],
      [
        "Wycena ze zdjęcia",
        "Klient wysyła zdjęcie mebla, Ty odpisujesz z ceną i terminem.",
      ],
    ],
    faq: [
      {
        q: "Czy tapicer potrzebuje strony?",
        a: "Ludzie szukają „tapicer” z miastem i wybierają tego, którego realizacje widzą. Strona ze zdjęciami przed i po robi to lepiej niż ogłoszenie.",
      },
      {
        q: "Czy wycena ze zdjęcia ma sens?",
        a: "Tak. Ze zdjęcia podajesz widełki ceny, a klient przyjeżdża już zdecydowany. Mniej oglądania mebli na darmo.",
      },
    ],
    przyklady: [
      { n: "Tapicerstwo Kowalski", k: "inne", c: "#7c2d12", o: ["4,9", 104] },
      { n: "Renowacja Mebli Fotel", k: "budowa", c: "#a16207", o: ["5,0", 67] },
      { n: "Tapicer Meblowy Nowak", k: "budowa", c: "#334155", o: ["4,8", 53] },
      {
        n: "Tapicerka Samochodowa Skóra",
        k: "auto",
        c: "#b91c1c",
        o: ["4,9", 41],
      },
    ],
  },
  {
    slug: "serwisu-rowerowego",
    dla: "serwisu rowerowego",
    krotko: "Serwis rowerowy",
    tytul:
      "Strona internetowa dla serwisu rowerowego od 1 050 zł netto w 2 dni",
    opis: "Strona serwisu rowerowego: cennik przeglądów i napraw, zapis na termin, rowery elektryczne, sprzedaż i wypożyczalnia. 1 050 zł netto, w 2 dni.",
    wstep:
      "Wiosną każdy rowerzysta chce przeglądu na już. Szuka serwisu blisko, z ceną przeglądu i terminem w tym tygodniu, a nie za trzy.",
    musi: [
      [
        "Cennik przeglądów",
        "Przegląd podstawowy i pełny, centrowanie koła, hamulce, napęd.",
      ],
      [
        "Zapis na termin",
        "Wolne dni w kalendarzu. Klient wie, kiedy przywieźć rower.",
      ],
      [
        "Rowery elektryczne",
        "Czy serwisujecie silniki i baterie. Coraz więcej osób o to pyta.",
      ],
      [
        "Sprzedaż i wypożyczalnia",
        "Rowery, części i akcesoria. Wynajem na dzień i weekend.",
      ],
    ],
    faq: [
      {
        q: "Czy serwis rowerowy potrzebuje strony?",
        a: "W sezonie ludzie szukają „serwis rowerowy” z dzielnicą i dzwonią do pierwszego z cennikiem. Strona z zapisem na termin zbiera ich, zanim zaczną dzwonić.",
      },
      {
        q: "Czy mogę pokazać, jak długo czeka się na naprawę?",
        a: "Tak. Na stronie podajesz najbliższy wolny termin i zmieniasz go w kilka sekund.",
      },
    ],
    przyklady: [
      {
        n: "Serwis Rowerowy Szprycha",
        k: "auto",
        c: "#15803d",
        o: ["4,9", 167],
      },
      { n: "Rowery i Serwis Pedał", k: "auto", c: "#0369a1", o: ["4,8", 109] },
      {
        n: "Serwis Rowerowy Kołowrotek",
        k: "auto",
        c: "#b91c1c",
        o: ["4,9", 72],
      },
      { n: "Bike Serwis Nowak", k: "auto", c: "#334155", o: ["4,7", 58] },
    ],
  },
  {
    slug: "szkoly-plywania",
    dla: "szkoły pływania",
    krotko: "Szkoła pływania",
    tytul: "Strona internetowa dla szkoły pływania od 1 050 zł netto w 2 dni",
    opis: "Strona szkoły pływania: grupy według wieku i poziomu, baseny i godziny, cennik za semestr i zapis dziecka online. 1 050 zł netto, w 2 dni.",
    wstep:
      "Rodzic szuka nauki pływania dla dziecka na basenie blisko domu, w godzinach po szkole. Chce wiedzieć, ile kosztuje semestr i czy jest wolne miejsce w grupie.",
    musi: [
      [
        "Grupy i poziomy",
        "Maluchy, dzieci, dorośli. Wiek, poziom i liczba osób w grupie.",
      ],
      [
        "Baseny i godziny",
        "Na których basenach prowadzisz zajęcia i w jakie dni.",
      ],
      [
        "Cennik",
        "Za semestr, za pakiet i lekcje indywidualne. Bez dzwonienia.",
      ],
      [
        "Zapis dziecka",
        "Formularz z wiekiem, poziomem i basenem. Wolne miejsca w grupach.",
      ],
    ],
    faq: [
      {
        q: "Czy szkoła pływania potrzebuje strony, skoro zapisy idą przez Facebooka?",
        a: "Rodzice szukają w Google „nauka pływania dla dzieci” z miastem. Strona z grupami, cennikiem i zapisem przyjmuje zgłoszenia bez wiadomości w nocy.",
      },
      {
        q: "Czy zapis online sprawdzi się przy kilku basenach?",
        a: "Tak. Rodzic wybiera basen i godzinę, a zgłoszenie trafia do Ciebie z kompletem danych.",
      },
    ],
    przyklady: [
      {
        n: "Szkoła Pływania Delfinek",
        k: "inne",
        c: "#0369a1",
        o: ["4,9", 188],
      },
      { n: "Szkoła Pływania Fala", k: "inne", c: "#0f766e", o: ["4,8", 121] },
      { n: "Akademia Pływania Rekin", k: "inne", c: "#4338ca", o: ["5,0", 84] },
      { n: "Nauka Pływania Żabka", k: "inne", c: "#15803d", o: ["4,9", 62] },
    ],
  },
{slug:"coacha",dla:"coacha",krotko:"Coach",tytul:"Strona internetowa dla coacha od 1 050 zł netto w 2 dni",opis:"Strona coacha: z czym pracujesz, jak wygląda proces, pakiety sesji z ceną, opinie klientów i zapis na bezpłatną rozmowę. 1 050 zł netto, w 2 dni.",wstep:"Ktoś, kto szuka coacha, długo się waha. Czyta, z czym pracujesz, kim są Twoi klienci i ile to kosztuje. Zapisuje się dopiero, gdy poczuje, że rozumiesz jego sytuację.",musi:[["Z czym pracujesz","Kariera, zmiana pracy, przywództwo, równowaga. Konkretne sytuacje klientów."],["Jak wygląda proces","Pierwsza rozmowa, liczba sesji, czas trwania, online czy na miejscu."],["Pakiety z ceną","Pojedyncza sesja i pakiet. Klient wie, na co się decyduje."],["Bezpłatna rozmowa","Kalendarz z wolnymi terminami na 20 minut rozmowy. Najprostszy pierwszy krok."]],faq:[{q:"Czy coach potrzebuje strony, skoro działa na LinkedIn?",a:"LinkedIn buduje zasięg, ale przed decyzją ludzie sprawdzają, co dokładnie oferujesz i za ile. Strona z procesem, opiniami i kalendarzem zamienia ciekawość w rozmowę."},{q:"Czy podawać ceny sesji?",a:"Tak. Klient, który zna cenę przed rozmową, przychodzi zdecydowany, a Ty nie tracisz czasu na rozmowy bez szans."}],przyklady:[{n:"Coaching Kariery Anna Lis",k:"inne",c:"#7c3aed",o:["5,0",64]},{n:"Coach Biznesu Marek Wolski",k:"inne",c:"#0f766e",o:["5,0",47]},{n:"Life Coach Kamila Nowak",k:"inne",c:"#be185d",o:["4,9",38]},{n:"Coaching Zespołów Kierunek",k:"inne",c:"#334155",o:["5,0",29]}]},
{slug:"glazurnika",dla:"glazurnika",krotko:"Glazurnik",tytul:"Strona internetowa dla glazurnika od 1 050 zł netto w 2 dni",opis:"Strona glazurnika: łazienki i kuchnie przed i po, cena za metr, wielki format, wolne terminy i wycena ze zdjęć. 1 050 zł netto, w 2 dni.",wstep:"Ktoś remontuje łazienkę i szuka glazurnika, który położy płytki równo i zdąży przed przeprowadzką. Patrzy na zdjęcia realizacji, cenę za metr i najbliższy wolny termin.",musi:[["Realizacje","Zdjęcia łazienek, kuchni i schodów. Najlepiej przed i po."],["Cena za metr","Płytki standard, wielki format, mozaika, hydroizolacja. Cena od za m²."],["Wolne terminy","Najbliższy wolny tydzień. Klient planuje remont według Ciebie."],["Wycena ze zdjęć","Klient wysyła wymiary i zdjęcia, Ty odpisujesz z wyceną."]],faq:[{q:"Czy glazurnik potrzebuje strony, skoro ma polecenia?",a:"Polecenia dają klientów, ale ci z Google szukają „glazurnik” z miastem i wybierają tego, którego łazienki widzą. Strona pracuje, gdy Ty kładziesz płytki."},{q:"Czy podawać cenę za metr?",a:"Tak, jako cenę od. Klient od razu wie, czy mieści się w budżecie, a dokładną wycenę robisz po oględzinach."}],przyklady:[{n:"Glazurnik Kowalski Płytki",k:"budowa",c:"#334155",o:["4,9",87]},{n:"Usługi Glazurnicze Nowak",k:"budowa",c:"#0369a1",o:["4,8",63]},{n:"Glazurnictwo Precyzja",k:"budowa",c:"#a16207",o:["5,0",41]},{n:"Glazura i Terakota Mazur",k:"budowa",c:"#7c2d12",o:["4,9",35]}]},
{slug:"studia-nagran",dla:"studia nagrań",krotko:"Studio nagrań",tytul:"Strona internetowa dla studia nagrań od 1 050 zł netto w 2 dni",opis:"Strona studia nagrań: próbki brzmienia, sprzęt i pomieszczenia, cennik za godzinę, miks i mastering, rezerwacja sesji. 1 050 zł netto, w 2 dni.",wstep:"Zespół, wokalistka albo podcaster wybiera studio uszami. Chce posłuchać, co nagraliście, zobaczyć sprzęt i od razu zarezerwować sesję w wolnym terminie.",musi:[["Próbki brzmienia","Nagrania przed i po miksie. Odtwarzacz na pierwszym ekranie."],["Sprzęt i pomieszczenia","Mikrofony, preampy, reżyserka, kabina. Zdjęcia i lista."],["Cennik","Godzina nagrań, dzień studyjny, miks i mastering za utwór."],["Rezerwacja sesji","Wolne dni w kalendarzu. Muzycy planują sesję z wyprzedzeniem."]],faq:[{q:"Czy studio nagrań potrzebuje strony, skoro ma Instagram?",a:"Instagram pokazuje klimat, ale muzycy szukają „studio nagrań” z miastem i porównują brzmienie, sprzęt i ceny. Strona z próbkami i cennikiem wygrywa to porównanie."},{q:"Czy mogę przyjmować pliki do miksu przez stronę?",a:"Tak. Formularz z linkiem do plików i opisem utworu trafia do Ciebie na maila."}],przyklady:[{n:"Studio Nagrań Ściana Dźwięku",k:"inne",c:"#334155",o:["5,0",72]},{n:"Studio Nagraniowe Echo",k:"inne",c:"#7c3aed",o:["4,9",58]},{n:"Nagrania i Mastering Basement",k:"inne",c:"#b91c1c",o:["5,0",41]},{n:"Studio Nagrań Analog",k:"inne",c:"#a16207",o:["4,9",33]}]},
{slug:"szewca",dla:"szewca",krotko:"Szewc",tytul:"Strona internetowa dla szewca od 1 050 zł netto w 2 dni",opis:"Strona szewca: cennik napraw butów, fleki, zelówki, zamki, renowacja skóry, czas naprawy i godziny otwarcia. 1 050 zł netto, w 2 dni.",wstep:"Ktoś ma ulubione buty z odklejoną podeszwą albo torebkę z zepsutym zamkiem. Szuka szewca blisko, który powie, ile to kosztuje i kiedy odbierze.",musi:[["Cennik napraw","Fleki, zelówki, klejenie, zamki, rozciąganie. Cena przy każdej usłudze."],["Czas naprawy","Od ręki, na jutro, do tygodnia. Klient wie, kiedy wróci."],["Torebki i skóra","Naprawa torebek, pasków, kurtek skórzanych. Renowacja i farbowanie."],["Godziny i mapa","Adres zakładu, godziny i dojazd. Ludzie przychodzą w drodze z pracy."]],faq:[{q:"Czy szewc potrzebuje strony?",a:"Szewców jest coraz mniej i ludzie szukają ich w Google z dzielnicą. Strona z cennikiem i godzinami sprawia, że przychodzą do Ciebie, a nie do zakładu dalej."},{q:"Czy warto pokazywać zdjęcia napraw?",a:"Tak. Zdjęcia butów przed i po przekonują, że warto naprawić, a nie kupić nowe."}],przyklady:[{n:"Szewc Usługi Szewskie Kowalski",k:"inne",c:"#7c2d12",o:["4,9",96]},{n:"Zakład Szewski But",k:"inne",c:"#a16207",o:["4,8",71]},{n:"Szewc i Kaletnik Nowak",k:"inne",c:"#334155",o:["4,9",52]},{n:"Naprawa Obuwia Fleczek",k:"inne",c:"#0f766e",o:["4,7",44]}]},
{slug:"lakiernika",dla:"lakiernika samochodowego",krotko:"Lakiernik",tytul:"Strona internetowa dla lakiernika samochodowego od 1 050 zł netto w 2 dni",opis:"Strona lakiernika: naprawy blacharsko-lakiernicze przed i po, cena za element, szkody z OC i AC, wycena ze zdjęć. 1 050 zł netto, w 2 dni.",wstep:"Kierowca po stłuczce szuka lakiernika, który dobrze dobierze kolor i rozliczy szkodę z ubezpieczycielem. Patrzy na zdjęcia napraw i chce szybko dostać wycenę.",musi:[["Przed i po","Zdjęcia aut po naprawie. Najlepszy dowód, że kolor jest dobrany."],["Cena za element","Zderzak, błotnik, drzwi, maska. Cena od za element."],["Szkody z OC i AC","Jak rozliczasz szkody, czy dajesz auto zastępcze."],["Wycena ze zdjęć","Kierowca wysyła zdjęcia uszkodzeń, Ty odpisujesz z ceną i terminem."]],faq:[{q:"Czy lakiernik potrzebuje strony, skoro ma klientów z ubezpieczeń?",a:"Klienci ze szkód z OC wybierają warsztat sami. Szukają „lakiernik” z miastem i wybierają tego, którego naprawy widzą i który rozlicza szkodę za nich."},{q:"Czy wycena ze zdjęć ma sens?",a:"Tak. Kierowca dostaje widełki od razu i przyjeżdża już zdecydowany."}],przyklady:[{n:"Lakiernik Blacharz Kowalski",k:"auto",c:"#b91c1c",o:["4,8",134]},{n:"Blacharstwo Lakiernictwo Nowak",k:"auto",c:"#334155",o:["4,9",89]},{n:"Lakiernia Kolor",k:"auto",c:"#0369a1",o:["4,8",67]},{n:"Lakiernictwo Pojazdowe Mazur",k:"auto",c:"#a16207",o:["4,9",51]}]},
{slug:"kominiarza",dla:"kominiarza",krotko:"Kominiarz",tytul:"Strona internetowa dla kominiarza od 1 050 zł netto w 2 dni",opis:"Strona kominiarza: przegląd przewodów kominowych z protokołem, czyszczenie, odbiór do gazu, cennik i zapis na termin. 1 050 zł netto, w 2 dni.",wstep:"Zarządca, właściciel domu albo ktoś przed odbiorem kotła szuka kominiarza z uprawnieniami. Chce wiedzieć, ile kosztuje przegląd, czy dostanie protokół i kiedy przyjdziesz.",musi:[["Usługi i protokoły","Przegląd roczny, czyszczenie, odbiór do gazu, opinie kominiarskie."],["Cennik","Przegląd domu, mieszkania, wspólnoty. Cena za przewód."],["Uprawnienia","Mistrz kominiarski, numer uprawnień. Klient wie, że protokół jest ważny."],["Zapis na termin","Formularz z adresem i liczbą przewodów. Zapisy na cały sezon."]],faq:[{q:"Czy kominiarz potrzebuje strony?",a:"Przegląd jest obowiązkowy, więc ludzie szukają kominiarza co roku. Kto ma stronę z cennikiem i zapisem, dostaje te zlecenia bez telefonów."},{q:"Czy mogę obsługiwać wspólnoty przez stronę?",a:"Tak. Osobna sekcja dla zarządców z ceną za lokal i formularzem do zamówienia przeglądu całego budynku."}],przyklady:[{n:"Usługi Kominiarskie Kowalski",k:"budowa",c:"#334155",o:["4,9",76]},{n:"Mistrz Kominiarski Nowak",k:"budowa",c:"#7c2d12",o:["5,0",54]},{n:"Kominiarz Przeglądy Ciąg",k:"budowa",c:"#a16207",o:["4,8",41]},{n:"Zakład Kominiarski Mazur",k:"budowa",c:"#0f766e",o:["4,9",37]}]},
{slug:"salonu-sukien-slubnych",dla:"salonu sukien ślubnych",krotko:"Salon sukien ślubnych",tytul:"Strona internetowa dla salonu sukien ślubnych od 1 050 zł netto w 2 dni",opis:"Strona salonu sukien ślubnych: kolekcje i projektanci, ceny od, zapis na przymiarkę, poprawki krawieckie. 1 050 zł netto, w 2 dni.",wstep:"Panna młoda ogląda dziesiątki sukni, zanim umówi przymiarkę. Wybiera salon, w którym widzi kolekcje, zna widełki cen i może od razu zarezerwować wizytę z mamą lub przyjaciółką.",musi:[["Kolekcje","Suknie według stylu: syrenka, księżniczka, boho, minimalistyczne. Projektanci."],["Ceny od","Przedział cen dla kolekcji. Panna młoda wie, czy wybrać się na przymiarkę."],["Zapis na przymiarkę","Wolne terminy i liczba osób towarzyszących. Wizyta zarezerwowana tylko dla niej."],["Poprawki i odbiór","Ile trwa szycie i poprawki. Kiedy zamówić suknię przed ślubem."]],faq:[{q:"Czy salon sukien potrzebuje strony, skoro ma Instagram?",a:"Instagram inspiruje, ale panna młoda szuka „salon sukien ślubnych” z miastem i umawia się tam, gdzie zobaczy kolekcje i ceny. Strona z zapisem online przyjmuje wizyty także wieczorem."},{q:"Czy podawać ceny sukni?",a:"Tak, jako przedział dla kolekcji. Przychodzą klientki, które mieszczą się w budżecie, a przymiarki kończą się zakupem częściej."}],przyklady:[{n:"Salon Sukien Ślubnych Biel",k:"uroda",c:"#be185d",o:["5,0",143]},{n:"Salon Ślubny Atelier Róża",k:"uroda",c:"#a16207",o:["4,9",98]},{n:"Suknie Ślubne Muślin",k:"uroda",c:"#7c3aed",o:["5,0",76]},{n:"Salon Sukien Panna Młoda",k:"uroda",c:"#0f766e",o:["4,9",61]}]},
{slug:"behawiorysty",dla:"behawiorysty",krotko:"Behawiorysta",tytul:"Strona internetowa dla behawiorysty od 1 050 zł netto w 2 dni",opis:"Strona behawiorysty: z jakimi problemami pracujesz, konsultacja domowa i online, cennik, kurs szczeniaka i zapis. 1 050 zł netto, w 2 dni.",wstep:"Opiekun psa, który ciągnie na smyczy, szczeka na innych albo niszczy dom, szuka pomocy w panice. Chce przeczytać, że ktoś zna ten problem, i umówić się jak najszybciej.",musi:[["Problemy, z którymi pracujesz","Lęk separacyjny, agresja, ciągnięcie na smyczy, szczekanie. Opisane prostym językiem."],["Jak wygląda konsultacja","W domu klienta albo online. Ile trwa, co dostaje opiekun po spotkaniu."],["Cennik","Konsultacja, pakiet spotkań, kurs szczeniaka. Cena przy każdej usłudze."],["Zapis","Formularz z opisem problemu i wiekiem psa. Wolne terminy."]],faq:[{q:"Czy behawiorysta potrzebuje strony?",a:"Opiekunowie szukają w Google opisu swojego problemu, na przykład „pies szczeka, gdy zostaje sam”. Strona z takimi opisami przyprowadza ich prosto do Ciebie."},{q:"Czy prowadzić konsultacje online przez stronę?",a:"Tak. Klient wybiera termin, płaci i dostaje link do rozmowy. Pracujesz z całą Polską, nie tylko z okolicą."}],przyklady:[{n:"Behawiorysta Psów Anna Kot",k:"inne",c:"#15803d",o:["5,0",84]},{n:"Szkolenie Psów i Behawiorystyka Łapa",k:"inne",c:"#a16207",o:["4,9",67]},{n:"Behawiorysta Marek Nowak",k:"inne",c:"#0369a1",o:["5,0",43]},{n:"Psia Szkoła Merdu",k:"inne",c:"#7c3aed",o:["4,9",39]}]},
{slug:"makijazystki",dla:"makijażystki",krotko:"Makijażystka",tytul:"Strona internetowa dla makijażystki od 1 050 zł netto w 2 dni",opis:"Strona makijażystki: portfolio makijaży ślubnych i wieczorowych, cennik, dojazd do klientki, próbny makijaż i wolne daty. 1 050 zł netto, w 2 dni.",wstep:"Panna młoda albo kobieta przed ważnym wyjściem szuka makijażystki po zdjęciach. Wybiera tę, której styl jej pasuje, zna cenę i widzi, że data jest wolna.",musi:[["Portfolio","Makijaż ślubny, wieczorowy, sesyjny. Zdjęcia w dziennym świetle."],["Cennik","Makijaż, próbny makijaż, dojazd, makijaż dla świadkowej i mamy."],["Dojazd do klientki","Obszar dojazdu i godziny. Makijaż w domu przed ślubem."],["Wolne daty","Formularz z datą i liczbą osób. Sezon ślubny rezerwuje się wcześnie."]],faq:[{q:"Czy makijażystka potrzebuje strony, skoro ma Instagram?",a:"Instagram pokazuje prace, ale panna młoda szuka „makijaż ślubny” z miastem i porównuje ceny. Strona z cennikiem i formularzem daty zamienia polubienie w rezerwację."},{q:"Czy brać zaliczkę przez stronę?",a:"Można. Klientka rezerwuje datę i płaci zaliczkę online, a Ty nie trzymasz terminu na słowo."}],przyklady:[{n:"Makijaż Ślubny Ola Wiśniewska",k:"uroda",c:"#be185d",o:["5,0",112]},{n:"Make Up Artist Kamila Lis",k:"uroda",c:"#7c3aed",o:["5,0",78]},{n:"Makijaż Okolicznościowy Glow",k:"uroda",c:"#a16207",o:["4,9",54]},{n:"Wizaż Natalia Mazur",k:"uroda",c:"#0f766e",o:["5,0",47]}]},
{slug:"animatora-dla-dzieci",dla:"animatora dla dzieci",krotko:"Animator dla dzieci",tytul:"Strona internetowa dla animatora dla dzieci od 1 050 zł netto w 2 dni",opis:"Strona animatora: pakiety urodzin z ceną, zabawy według wieku, imprezy w przedszkolu i na weselach, wolne terminy. 1 050 zł netto, w 2 dni.",wstep:"Rodzic planuje urodziny dziecka dwa tygodnie wcześniej i szuka animatora w weekend. Chce zobaczyć, co robisz z dziećmi, ile to kosztuje i czy sobota jest wolna.",musi:[["Pakiety z ceną","Urodziny 1, 2 i 3 godziny. Co zawiera pakiet, dla ilu dzieci."],["Zabawy według wieku","Bańki, chusta, malowanie twarzy, pokaz naukowy. Dla przedszkolaków i starszych."],["Wesela i przedszkola","Kącik dla dzieci na weselu, pikniki, imprezy firmowe."],["Wolne terminy","Formularz z datą, wiekiem dzieci i miejscem. Weekendy schodzą szybko."]],faq:[{q:"Czy animator potrzebuje strony, skoro ma Facebooka?",a:"Rodzice szukają w Google „animator na urodziny” z miastem i dzwonią do tego, kto ma pakiety z ceną i zdjęcia z imprez. Strona zbiera rezerwacje w tygodniu, gdy prowadzisz zabawy."},{q:"Czy mogę przyjmować rezerwacje wesel przez stronę?",a:"Tak. Osobna sekcja dla par z ceną za godzinę opieki nad dziećmi i formularzem daty."}],przyklady:[{n:"Animacje dla Dzieci Hopsasa",k:"inne",c:"#be185d",o:["5,0",134]},{n:"Animator Urodzin Balonik",k:"inne",c:"#a16207",o:["4,9",89]},{n:"Wesołe Animacje Tęcza",k:"inne",c:"#7c3aed",o:["5,0",66]},{n:"Animatorzy Bajkowe Przyjęcia",k:"inne",c:"#0369a1",o:["4,9",52]}]},
{slug:"firmy-szkoleniowej",dla:"firmy szkoleniowej",krotko:"Firma szkoleniowa",tytul:"Strona internetowa dla firmy szkoleniowej od 1 050 zł netto w 2 dni",opis:"Strona firmy szkoleniowej: katalog szkoleń z terminami i ceną, szkolenia zamknięte dla firm, trenerzy, opinie i zapis online. 1 050 zł netto, w 2 dni.",wstep:"Dział HR albo właściciel firmy szuka szkolenia na konkretny temat i termin. Porównuje program, trenera i cenę za osobę, a potem wysyła zapytanie tam, gdzie najszybciej dostanie ofertę.",musi:[["Katalog szkoleń","Tematy, program, czas trwania i najbliższe terminy otwarte."],["Szkolenia zamknięte","Szkolenie dla zespołu u klienta albo online. Formularz z liczbą osób."],["Trenerzy","Doświadczenie, branże, z którymi pracują. Klient wie, kto poprowadzi."],["Cena i zapis","Cena za osobę, faktura, dofinansowanie. Zapis bez telefonu."]],faq:[{q:"Czy firma szkoleniowa potrzebuje strony, skoro sprzedaje przez platformy?",a:"Platformy biorą prowizję i pokazują konkurencję obok. Strona z katalogiem i zapisem przyjmuje zgłoszenia bezpośrednio, a HR wraca do Ciebie przy kolejnym szkoleniu."},{q:"Czy mogę zbierać zgłoszenia na szkolenia zamknięte?",a:"Tak. Formularz z tematem, liczbą osób i terminem trafia do Ciebie, a Ty odsyłasz ofertę."}],przyklady:[{n:"Centrum Szkoleń Kompetencja",k:"inne",c:"#0369a1",o:["4,9",87]},{n:"Akademia Rozwoju Kadr",k:"inne",c:"#7c3aed",o:["4,8",64]},{n:"Szkolenia Sprzedażowe Impet",k:"inne",c:"#b91c1c",o:["5,0",41]},{n:"Trening Menedżerski Lider",k:"inne",c:"#0f766e",o:["4,9",36]}]},
{slug:"pracowni-ceramiki",dla:"pracowni ceramiki",krotko:"Pracownia ceramiki",tytul:"Strona internetowa dla pracowni ceramiki od 1 050 zł netto w 2 dni",opis:"Strona pracowni ceramiki: warsztaty na kole i lepienie, terminy z wolnymi miejscami, vouchery, imprezy firmowe i sklep z ceramiką. 1 050 zł netto, w 2 dni.",wstep:"Ktoś szuka pomysłu na prezent, randkę albo wieczór z koleżankami. Trafia na warsztaty ceramiki i chce od razu zobaczyć wolne terminy, cenę i kupić voucher.",musi:[["Warsztaty i terminy","Koło garncarskie, lepienie, kursy. Wolne miejsca przy każdym terminie."],["Vouchery","Voucher na warsztaty do kupienia online. Najczęstszy prezent."],["Imprezy i firmy","Wieczór panieński, urodziny, integracja. Cena za grupę."],["Sklep","Kubki, misy, talerze z pracowni. Zdjęcia i zamówienie."]],faq:[{q:"Czy pracownia ceramiki potrzebuje strony, skoro ma Instagram?",a:"Instagram pokazuje prace, ale ludzie szukają w Google „warsztaty ceramiczne” z miastem i rezerwują tam, gdzie widzą terminy i cenę. Strona sprzedaje miejsca i vouchery bez wiadomości prywatnych."},{q:"Czy mogę sprzedawać vouchery przez stronę?",a:"Tak. Klient płaci online i dostaje voucher do wydruku na maila, nawet w nocy przed urodzinami."}],przyklady:[{n:"Pracownia Ceramiki Glina",k:"inne",c:"#a16207",o:["5,0",112]},{n:"Warsztaty Ceramiczne Koło",k:"inne",c:"#7c2d12",o:["4,9",78]},{n:"Studio Ceramiki Szkliwo",k:"inne",c:"#0f766e",o:["5,0",54]},{n:"Pracownia Garncarska Wypał",k:"inne",c:"#334155",o:["4,9",39]}]},
{slug:"sali-zabaw",dla:"sali zabaw",krotko:"Sala zabaw",tytul:"Strona internetowa dla sali zabaw od 1 050 zł netto w 2 dni",opis:"Strona sali zabaw: cennik wejść, pakiety urodzinowe z rezerwacją, godziny otwarcia, atrakcje i kawiarnia dla rodziców. 1 050 zł netto, w 2 dni.",wstep:"Rodzic szuka miejsca na urodziny dziecka albo na deszczową sobotę. Chce zobaczyć atrakcje, cenę wejścia i pakiety urodzinowe, a termin zarezerwować bez dzwonienia.",musi:[["Cennik wejść","Za godzinę, bez limitu, karnety. Dzieci według wieku."],["Urodziny","Pakiety z ceną za dziecko, poczęstunek, animator. Rezerwacja sali."],["Atrakcje","Zjeżdżalnie, trampoliny, basen z kulkami, strefa maluchów. Zdjęcia."],["Godziny i dojazd","Godziny otwarcia, parking, kawiarnia dla rodziców."]],faq:[{q:"Czy sala zabaw potrzebuje strony, skoro ma Facebooka?",a:"Rodzice szukają w Google „sala zabaw urodziny” z miastem i rezerwują tam, gdzie widzą pakiety z ceną i wolne terminy. Strona sprzedaje urodziny bez dzwonienia."},{q:"Czy rezerwacja urodzin online się sprawdza?",a:"Tak. Rodzic wybiera termin i pakiet wieczorem, a Ty rano masz gotową listę rezerwacji."}],przyklady:[{n:"Sala Zabaw Hopla",k:"inne",c:"#be185d",o:["4,8",214]},{n:"Bawialnia Fikołek",k:"inne",c:"#a16207",o:["4,7",156]},{n:"Kraina Zabaw Bąbelek",k:"inne",c:"#7c3aed",o:["4,8",98]},{n:"Plac Zabaw Małpi Gaj",k:"inne",c:"#15803d",o:["4,7",87]}]},
{slug:"wypozyczalni-kamperow",dla:"wypożyczalni kamperów",krotko:"Wypożyczalnia kamperów",tytul:"Strona internetowa dla wypożyczalni kamperów od 1 050 zł netto w 2 dni",opis:"Strona wypożyczalni kamperów: flota ze zdjęciami, cena za dobę w sezonie, kalendarz dostępności, kaucja i rezerwacja online. 1 050 zł netto, w 2 dni.",wstep:"Rodzina planuje wakacje kamperem pół roku wcześniej. Porównuje kampery, liczbę miejsc do spania i cenę za dobę, a potem rezerwuje tam, gdzie widzi wolny termin.",musi:[["Flota","Każdy kamper ze zdjęciami, liczbą miejsc, wyposażeniem i kategorią prawa jazdy."],["Cena za dobę","Sezon i poza sezonem, minimalny wynajem, kaucja, kilometry."],["Dostępność","Kalendarz wolnych terminów dla każdego kampera."],["Rezerwacja","Formularz z datami i zaliczką online. Sezon rezerwuje się zimą."]],faq:[{q:"Czy wypożyczalnia kamperów potrzebuje własnej strony?",a:"Portale biorą prowizję od każdej rezerwacji. Strona z kalendarzem i zaliczką online daje rezerwacje bezpośrednio i pełną kwotę dla Ciebie."},{q:"Czy mogę brać zaliczkę online?",a:"Tak. Klient płaci zaliczkę przy rezerwacji, a termin jest zablokowany od razu."}],przyklady:[{n:"Kampery Na Szlak",k:"inne",c:"#15803d",o:["4,9",76]},{n:"Wypożyczalnia Kamperów Wolność",k:"inne",c:"#0369a1",o:["5,0",58]},{n:"Kamper Rent Mazury",k:"inne",c:"#a16207",o:["4,8",43]},{n:"Camper Trip",k:"inne",c:"#334155",o:["4,9",31]}]},
{slug:"hostelu",dla:"hostelu",krotko:"Hostel",tytul:"Strona internetowa dla hostelu od 1 050 zł netto w 2 dni",opis:"Strona hostelu: pokoje i łóżka ze zdjęciami i ceną, rezerwacja bezpośrednio bez prowizji, lokalizacja, zasady i grupy. 1 050 zł netto, w 2 dni.",wstep:"Gość znajduje hostel na portalu rezerwacyjnym, a potem szuka go w Google, żeby sprawdzić, czy bezpośrednio nie będzie taniej. Jeśli strona ma ceny i rezerwację, rezerwuje u Ciebie bez prowizji.",musi:[["Pokoje i łóżka","Wieloosobowe, prywatne, z łazienką. Zdjęcia i cena za noc."],["Rezerwacja bezpośrednia","Bez prowizji portali. Lepsza cena albo śniadanie gratis dla rezerwujących u Ciebie."],["Lokalizacja","Mapa, dojazd z dworca i lotniska, co jest blisko."],["Grupy","Wycieczki szkolne, drużyny, grupy firmowe. Formularz z liczbą osób."]],faq:[{q:"Czy hostel potrzebuje strony, skoro jest na portalach?",a:"Portale biorą 15 do 18 procent prowizji. Strona z rezerwacją bezpośrednią odzyskuje część gości, a każdy z nich to cała kwota dla Ciebie."},{q:"Czy strona może przyjmować rezerwacje grup?",a:"Tak. Osobny formularz dla grup z datami i liczbą osób trafia do Ciebie, a Ty odsyłasz ofertę."}],przyklady:[{n:"Hostel Stare Miasto",k:"inne",c:"#7c2d12",o:["4,7",412]},{n:"Hostel Plecak",k:"inne",c:"#0f766e",o:["4,8",287]},{n:"Hostel Dworcowa 5",k:"inne",c:"#334155",o:["4,6",198]},{n:"Hostel Kamienica",k:"inne",c:"#a16207",o:["4,8",143]}]},
{slug:"studia-pilates",dla:"studia pilates",krotko:"Studio pilates",tytul:"Strona internetowa dla studia pilates od 1 050 zł netto w 2 dni",opis:"Strona studia pilates: grafik zajęć na reformerach i macie, karnety z ceną, zajęcia dla początkujących, instruktorzy i zapis online. 1 050 zł netto, w 2 dni.",wstep:"Ktoś chce zacząć pilates, ale boi się, że nie da rady. Szuka studia blisko, z zajęciami dla początkujących, jasnym cennikiem i zapisem na pierwsze zajęcia bez dzwonienia.",musi:[["Grafik","Reformer, mata, zajęcia dla początkujących. Wolne miejsca przy każdych zajęciach."],["Karnety","Wejście jednorazowe, karnet 4 i 8 wejść, zajęcia indywidualne."],["Pierwsze zajęcia","Jak wygląda pierwsza wizyta, co zabrać. Zajęcia próbne."],["Instruktorzy","Kim są, jakie mają certyfikaty, które zajęcia prowadzą."]],faq:[{q:"Czy studio pilates potrzebuje strony, skoro ma aplikację do zapisów?",a:"Aplikacja obsługuje stałych klientów. Nowi szukają w Google „pilates reformer” z miastem i wybierają studio, które pokazuje grafik, ceny i zajęcia dla początkujących."},{q:"Czy mogę podpiąć swój system zapisów?",a:"Tak. Grafik z Twojej aplikacji osadzamy na stronie albo dajemy przycisk zapisu prosto do niej."}],przyklady:[{n:"Studio Pilates Reformer Balans",k:"inne",c:"#be185d",o:["5,0",134]},{n:"Pilates Studio Core",k:"inne",c:"#0f766e",o:["4,9",96]},{n:"Pilates i Stretching Linia",k:"inne",c:"#7c3aed",o:["5,0",67]},{n:"Studio Pilates Oddech",k:"inne",c:"#a16207",o:["4,9",52]}]},
{slug:"fotobudki",dla:"fotobudki",krotko:"Fotobudka",tytul:"Strona internetowa dla fotobudki od 1 050 zł netto w 2 dni",opis:"Strona fotobudki: pakiety na wesela i eventy z ceną, wydruki i gadżety, przykładowe zdjęcia gości, wolne daty i rezerwacja. 1 050 zł netto, w 2 dni.",wstep:"Para młoda albo organizator eventu szuka fotobudki kilka miesięcy przed imprezą. Porównuje pakiety, wydruki i cenę, a rezerwuje tam, gdzie od razu widzi, czy data jest wolna.",musi:[["Pakiety z ceną","Liczba godzin, wydruki bez limitu, gadżety, tło. Cena przy pakiecie."],["Przykładowe zdjęcia","Paski i zdjęcia gości z wesel i eventów. Szablony wydruków."],["Rodzaje budek","Klasyczna, lustro, 360, ścianka. Co pasuje do jakiej imprezy."],["Wolne daty","Formularz z datą i miejscem. Soboty w sezonie znikają szybko."]],faq:[{q:"Czy fotobudka potrzebuje strony, skoro jest na Facebooku?",a:"Pary szukają w Google „fotobudka na wesele” z miastem i porównują pakiety. Strona z ceną i formularzem daty zbiera rezerwacje, zanim zapytają konkurencję."},{q:"Czy brać zaliczkę przez stronę?",a:"Można. Para rezerwuje datę i płaci zaliczkę online, a sobota jest Twoja."}],przyklady:[{n:"Fotobudka Uśmiech",k:"inne",c:"#be185d",o:["5,0",143]},{n:"Fotolustro Selfie Box",k:"inne",c:"#7c3aed",o:["4,9",98]},{n:"Fotobudka 360 Obrót",k:"inne",c:"#0369a1",o:["5,0",64]},{n:"Fotobudka Pstryk",k:"inne",c:"#a16207",o:["4,9",52]}]},
{slug:"firmy-eventowej",dla:"firmy eventowej",krotko:"Firma eventowa",tytul:"Strona internetowa dla firmy eventowej od 1 050 zł netto w 2 dni",opis:"Strona firmy eventowej: realizacje imprez firmowych, integracje, konferencje i pikniki, budżety od, zapytanie z liczbą gości. 1 050 zł netto, w 2 dni.",wstep:"Asystentka zarządu albo HR dostaje zadanie: zorganizować integrację na 80 osób za trzy miesiące. Szuka firmy, która pokazuje podobne realizacje i powie, ile to kosztuje.",musi:[["Realizacje","Zdjęcia i krótki opis imprez: dla kogo, ile osób, co się działo."],["Rodzaje imprez","Integracje, gale, konferencje, pikniki rodzinne, wyjazdy."],["Budżety od","Cena od za osobę dla typowych imprez. Klient wie, czy się mieści."],["Zapytanie","Formularz z datą, liczbą gości i budżetem. Oferta w 48 h."]],faq:[{q:"Czy firma eventowa potrzebuje strony, skoro działa z polecenia?",a:"Polecenia dają stałych klientów, ale nowi szukają w Google „organizacja imprez firmowych” z miastem. Strona z realizacjami i formularzem zamienia te wyszukiwania w zapytania ofertowe."},{q:"Czy podawać ceny eventów?",a:"Tak, jako budżet od za osobę. Przychodzą zapytania z realnym budżetem, a Ty nie piszesz ofert na próżno."}],przyklady:[{n:"Agencja Eventowa Moment",k:"inne",c:"#7c3aed",o:["4,9",64]},{n:"Eventy Firmowe Scena",k:"inne",c:"#b91c1c",o:["5,0",47]},{n:"Organizacja Imprez Integra",k:"inne",c:"#0f766e",o:["4,9",38]},{n:"Event Studio Konfetti",k:"inne",c:"#a16207",o:["4,8",29]}]},
{slug:"klubu-sportowego",dla:"klubu sportowego",krotko:"Klub sportowy",tytul:"Strona internetowa dla klubu sportowego od 1 050 zł netto w 2 dni",opis:"Strona klubu sportowego: grupy według rocznika, treningi i miejsca, składki, trenerzy, aktualności i zapis dziecka online. 1 050 zł netto, w 2 dni.",wstep:"Rodzic szuka zajęć sportowych dla dziecka blisko domu. Chce wiedzieć, w jakiej grupie będzie, kiedy są treningi, ile kosztuje składka i jak zapisać się na trening próbny.",musi:[["Grupy i roczniki","Grupy według wieku i poziomu, godziny treningów, boiska i hale."],["Składki","Miesięczna składka, wpisowe, stroje. Bez niespodzianek."],["Trening próbny","Zapis dziecka na pierwszy trening przez formularz."],["Aktualności i wyniki","Mecze, turnieje, obozy. Rodzice i sponsorzy widzą, że klub żyje."]],faq:[{q:"Czy klub sportowy potrzebuje strony, skoro ma Facebooka?",a:"Rodzice nowych zawodników szukają w Google zajęć z miastem i dzielnicą. Strona z grupami, składkami i zapisem na trening próbny przyprowadza ich na boisko."},{q:"Czy strona pomaga w szukaniu sponsorów?",a:"Tak. Sponsor widzi, ilu zawodników trenuje, jakie są wyniki i gdzie pojawi się jego logo."}],przyklady:[{n:"Klub Sportowy Orzeł",k:"inne",c:"#b91c1c",o:["4,9",87]},{n:"Akademia Piłkarska Junior",k:"inne",c:"#15803d",o:["4,8",134]},{n:"Uczniowski Klub Siatkarski Atak",k:"inne",c:"#0369a1",o:["4,9",52]},{n:"Klub Karate Tora",k:"inne",c:"#334155",o:["5,0",47]}]},
{slug:"sklepu-meblowego",dla:"sklepu meblowego",krotko:"Sklep meblowy",tytul:"Strona internetowa dla sklepu meblowego od 1 050 zł netto w 2 dni",opis:"Strona sklepu meblowego: kolekcje z cenami, meble na stanie i na zamówienie, salon z godzinami, transport i wniesienie. 1 050 zł netto, w 2 dni.",wstep:"Ktoś urządza mieszkanie i szuka sofy albo stołu, które zobaczy na żywo, zanim kupi. Sprawdza w Google ceny i salon blisko domu, a potem przyjeżdża tam, gdzie wie, co zastanie.",musi:[["Kolekcje z cenami","Sofy, stoły, sypialnie, szafy. Zdjęcia i cena od."],["Na stanie i na zamówienie","Co można odebrać od ręki, a co zamówić w innym kolorze."],["Salon","Adres, godziny, parking. Klient przyjeżdża zobaczyć meble na żywo."],["Transport","Dostawa, wniesienie, montaż. Cena i terminy."]],faq:[{q:"Czy sklep meblowy potrzebuje sklepu internetowego?",a:"Na start nie. Strona z kolekcjami, cenami od i godzinami salonu przyprowadza klientów, którzy chcą zobaczyć meble przed zakupem. Sklep online można dodać później."},{q:"Czy pokazywać ceny mebli?",a:"Tak, jako cenę od. Klient przyjeżdża z budżetem, który pasuje do Twojej oferty."}],przyklady:[{n:"Salon Meblowy Dąb",k:"inne",c:"#7c2d12",o:["4,8",187]},{n:"Meble Komfort",k:"inne",c:"#a16207",o:["4,7",143]},{n:"Sklep Meblowy Sofa i Stół",k:"inne",c:"#0f766e",o:["4,8",96]},{n:"Meble Skandynawskie Nord",k:"inne",c:"#334155",o:["4,9",64]}]},
{slug:"fundacji",dla:"fundacji",krotko:"Fundacja",tytul:"Strona internetowa dla fundacji od 1 050 zł netto w 2 dni",opis:"Strona fundacji: cele i projekty, wpłaty online, 1,5% podatku z KRS, sprawozdania, wolontariat i kontakt dla mediów. 1 050 zł netto, w 2 dni.",wstep:"Darczyńca, który trafia na fundację, chce w kilka sekund zrozumieć, komu pomaga, na co idą pieniądze i jak wpłacić. Strona, która to pokazuje, zbiera wpłaty i 1,5% podatku przez cały rok.",musi:[["Cel i projekty","Komu pomagacie i co już się udało. Zdjęcia, liczby, historie podopiecznych."],["Wpłata online","Przelew, BLIK i karta w jednym kroku. Numer KRS do 1,5% widoczny na górze."],["Przejrzystość","Sprawozdania, statut i zarząd. Darczyńca i grantodawca sprawdzają to przed wpłatą."],["Wolontariat i partnerzy","Formularz dla wolontariuszy, logo firm, które wspierają, kontakt dla mediów."]],faq:[{q:"Czy fundacja może przyjmować wpłaty przez stronę?",a:"Tak. Podpinamy bramkę płatności z BLIK i kartą, a przy każdej zbiórce pokazujemy, ile już zebraliście."},{q:"Czy strona pomoże w zbieraniu 1,5% podatku?",a:"Numer KRS i krótka instrukcja, jak go wpisać w PIT, są na każdej podstronie. Od stycznia do kwietnia dodajemy osobną sekcję z kampanią."}],przyklady:[{n:"Fundacja Dobre Serce",k:"inne",c:"#be123c",o:["5,0",48]},{n:"Fundacja Pomocy Dzieciom Iskierka",k:"inne",c:"#ea580c",o:["4,9",37]},{n:"Fundacja Na Ratunek Zwierzętom",k:"inne",c:"#15803d",o:["4,9",112]},{n:"Fundacja Rozwoju Lokalnego",k:"inne",c:"#1d4ed8",o:["5,0",19]}]},
{slug:"stowarzyszenia",dla:"stowarzyszenia",krotko:"Stowarzyszenie",tytul:"Strona internetowa dla stowarzyszenia od 1 050 zł netto w 2 dni",opis:"Strona stowarzyszenia: działalność i wydarzenia, deklaracja członkowska, składki online, zarząd, statut i aktualności. 1 050 zł netto, w 2 dni.",wstep:"Nowa osoba chce wiedzieć, czym zajmuje się stowarzyszenie, kiedy jest najbliższe spotkanie i jak się zapisać. Członkowie szukają statutu, składek i zdjęć z ostatniego wydarzenia.",musi:[["Działalność i wydarzenia","Co robicie, kalendarz spotkań i relacje ze zdjęciami."],["Deklaracja członkowska","Zapis przez formularz zamiast papierowej deklaracji. Zgłoszenie trafia do zarządu."],["Składki online","Płatność składki BLIK-iem albo kartą, z przypomnieniem raz w roku."],["Dokumenty","Statut, skład zarządu, sprawozdania i dane z KRS. Ważne przy grantach."]],faq:[{q:"Czy członkowie mogą zapisać się przez stronę?",a:"Tak. Formularz zastępuje papierową deklarację, a zarząd dostaje zgłoszenie mailem z kompletem danych."},{q:"Kto będzie dodawał aktualności?",a:"Możesz przesyłać nam teksty i zdjęcia w ramach opieki, a gdy chcesz robić to samodzielnie, jest wersja z panelem."}],przyklady:[{n:"Stowarzyszenie Przyjaciół Mazur",k:"inne",c:"#0369a1",o:["5,0",23]},{n:"Stowarzyszenie Aktywni Razem",k:"inne",c:"#16a34a",o:["4,9",31]},{n:"Stowarzyszenie Miłośników Kolei",k:"inne",c:"#7c2d12",o:["4,8",44]},{n:"Stowarzyszenie Seniorów Pogodna Jesień",k:"inne",c:"#a16207",o:["5,0",17]}]},
{slug:"parafii",dla:"parafii",krotko:"Parafia",tytul:"Strona internetowa dla parafii od 1 050 zł netto w 2 dni",opis:"Strona parafii: porządek mszy, ogłoszenia duszpasterskie, intencje, kancelaria, sakramenty, wspólnoty i ofiara online. 1 050 zł netto, w 2 dni.",wstep:"Parafianin sprawdza godziny mszy w święta, ogłoszenia z niedzieli i godziny kancelarii. Osoba spoza parafii szuka, co przygotować do chrztu albo ślubu. Strona odpowiada na te pytania bez telefonu.",musi:[["Porządek mszy","Niedziele, dni powszednie i święta. Zmiany świąteczne widoczne na górze."],["Ogłoszenia i intencje","Ogłoszenia z niedzieli i intencje mszalne na cały tydzień."],["Kancelaria i sakramenty","Godziny kancelarii, dokumenty do chrztu, ślubu i pogrzebu w jednym miejscu."],["Wspólnoty i ofiara","Grupy parafialne, kontakt do duszpasterzy i ofiara na remont przez przelew."]],faq:[{q:"Kto będzie wstawiał ogłoszenia co tydzień?",a:"Ksiądz albo sekretarz wkleja tekst w prostym panelu. Można też wysłać nam ogłoszenia mailem w ramach opieki."},{q:"Czy strona może przyjmować ofiary na remont kościoła?",a:"Tak. Dodajemy numer konta z tytułem przelewu i płatność BLIK z paskiem zebranej kwoty."}],przyklady:[{n:"Parafia św. Józefa",k:"inne",c:"#1e3a8a",o:["4,9",64]},{n:"Parafia Matki Bożej Częstochowskiej",k:"inne",c:"#0e7490",o:["4,9",52]},{n:"Parafia Świętej Trójcy",k:"inne",c:"#7c2d12",o:["4,8",88]},{n:"Parafia św. Stanisława",k:"inne",c:"#4338ca",o:["5,0",29]}]},
{slug:"artysty",dla:"artysty",krotko:"Artysta",tytul:"Strona internetowa dla artysty od 1 050 zł netto w 2 dni",opis:"Strona artysty: portfolio prac w dużych zdjęciach, sprzedaż obrazów i grafik, zamówienia, wystawy, biografia i kontakt dla galerii. 1 050 zł netto, w 2 dni.",wstep:"Kolekcjoner, galeria albo osoba, która szuka obrazu do salonu, chce zobaczyć prace w dobrej jakości, ceny i dostępność. Strona z portfolio sprzedaje bez prowizji platformy.",musi:[["Portfolio","Prace w dużych zdjęciach, w seriach, z wymiarem, techniką i rokiem."],["Sprzedaż i zamówienia","Cena lub „zapytaj o cenę” przy każdej pracy, prace na zamówienie i druki."],["Wystawy i biografia","Wystawy, nagrody, publikacje. Galeria i kurator szukają tego najpierw."],["Kontakt i newsletter","Formularz z tytułem pracy i zapis na wiadomości o nowych seriach."]],faq:[{q:"Czy mogę sprzedawać obrazy przez stronę?",a:"Tak. Przy każdej pracy jest cena i przycisk zapytania albo płatność online. Sprzedane prace oznaczamy, ale zostają w portfolio."},{q:"Czy zdjęcia prac będą szybko się ładować?",a:"Tak. Zdjęcia przygotowujemy w kilku rozmiarach, więc telefon pobiera mały plik, a powiększenie pokazuje szczegóły faktury."}],przyklady:[{n:"Atelier Anna Wiśniewska",k:"inne",c:"#9d174d",o:["5,0",27]},{n:"Pracownia Rzeźby Kamień",k:"inne",c:"#57534e",o:["4,9",18]},{n:"Galeria Sztuki Błękit",k:"inne",c:"#1d4ed8",o:["5,0",34]},{n:"Grafika Artystyczna Linoryt",k:"inne",c:"#b45309",o:["4,9",22]}]},
{slug:"firmy-produkcyjnej",dla:"firmy produkcyjnej",krotko:"Firma produkcyjna",tytul:"Strona internetowa dla firmy produkcyjnej od 1 050 zł netto w 2 dni",opis:"Strona firmy produkcyjnej: oferta i możliwości produkcji, park maszynowy, certyfikaty, realizacje, zapytanie ofertowe z rysunkiem. 1 050 zł netto, w 2 dni.",wstep:"Kupiec albo inżynier szuka dostawcy, który zrobi daną partię w terminie. Sprawdza możliwości, maszyny, certyfikaty i chce wysłać rysunek do wyceny bez dzwonienia.",musi:[["Możliwości produkcji","Co produkujecie, z jakich materiałów, w jakich seriach i tolerancjach."],["Park maszynowy","Maszyny, technologie i zdolności produkcyjne. Kupiec ocenia, czy dacie radę."],["Certyfikaty i realizacje","ISO, atesty, branże klientów i zdjęcia gotowych wyrobów."],["Zapytanie ofertowe","Formularz z ilością, terminem i załącznikiem z rysunkiem lub plikiem STEP."]],faq:[{q:"Czy klient może wysłać rysunek techniczny przez stronę?",a:"Tak. Formularz przyjmuje PDF, DWG i STEP, a zapytanie z załącznikiem trafia do działu handlowego."},{q:"Czy zrobicie wersję angielską dla klientów z zagranicy?",a:"Tak. Wersja angielska lub niemiecka to dodatkowe podstrony w tym samym projekcie, wyceniane osobno."}],przyklady:[{n:"Zakład Produkcyjny Metal-Tech",k:"inne",c:"#334155",o:["4,8",26]},{n:"Wytwórnia Opakowań Kartex",k:"inne",c:"#a16207",o:["4,9",19]},{n:"Produkcja Konstrukcji Stalowych Kowalski",k:"inne",c:"#1e40af",o:["4,8",33]},{n:"Fabryka Tworzyw Polimer",k:"inne",c:"#0f766e",o:["4,7",21]}]},
{slug:"malarza",dla:"malarza",krotko:"Malarz",tytul:"Strona internetowa dla malarza od 1 050 zł netto w 2 dni",opis:"Strona malarza pokojowego: malowanie mieszkań i elewacji, cennik za m², zdjęcia przed i po, wolne terminy i wycena po zdjęciu. 1 050 zł netto, w 2 dni.",wstep:"Ktoś kupił mieszkanie albo chce odświeżyć ściany przed świętami. Szuka malarza w okolicy, sprawdza cenę za metr, zdjęcia prac i termin. Pisze do tego, kto odpowie najszybciej.",musi:[["Usługi i cennik","Malowanie, gładzie, tapetowanie, elewacje. Cena za m² od, żeby klient znał widełki."],["Przed i po","Zdjęcia mieszkań przed malowaniem i po. Najlepszy dowód jakości."],["Wolne terminy","Najbliższy wolny tydzień. Klient z terminem na wczoraj od razu wie, czy zdążysz."],["Wycena po zdjęciu","Formularz z metrażem i zdjęciem pomieszczenia. Wyceniasz bez dojazdu."]],faq:[{q:"Czy klient może przesłać zdjęcia mieszkania do wyceny?",a:"Tak. Formularz przyjmuje zdjęcia i metraż, więc wstępną cenę podajesz bez oględzin."},{q:"Czy strona pomoże mi być wyżej w Google w moim mieście?",a:"Tak. Podstrony usług mają nazwę miasta i dzielnic, a strona łączy się z wizytówką Google z opiniami."}],przyklady:[{n:"Malarz Pokojowy Nowak",k:"budowa",c:"#0369a1",o:["4,9",58]},{n:"Usługi Malarskie Kolor",k:"budowa",c:"#ea580c",o:["4,8",41]},{n:"Malarz Mieszkań Kowalczyk",k:"budowa",c:"#15803d",o:["5,0",36]},{n:"Malarstwo i Gładzie Biały Dom",k:"budowa",c:"#57534e",o:["4,9",27]}]},
{slug:"apteki",dla:"apteki",krotko:"Apteka",tytul:"Strona internetowa dla apteki od 1 050 zł netto w 2 dni",opis:"Strona apteki: godziny i dyżury, rezerwacja leku, e-recepta, usługi farmaceutyczne, szczepienia i promocje miesiąca. 1 050 zł netto, w 2 dni.",wstep:"Pacjent chce wiedzieć, czy apteka jest otwarta, czy ma dyżur w nocy i czy lek jest na miejscu. Rezerwacja leku na stronie oszczędza mu kursu do trzech aptek.",musi:[["Godziny i dyżury","Godziny otwarcia, dyżury nocne i świąteczne, mapa i parking."],["Rezerwacja leku","Pacjent wpisuje lek albo kod e-recepty, a apteka potwierdza, kiedy odebrać."],["Usługi farmaceutyczne","Szczepienia, pomiar ciśnienia, przegląd lekowy. Z zapisem na termin."],["Promocje i porady","Gazetka miesiąca i krótkie porady sezonowe zgodnie z prawem farmaceutycznym."]],faq:[{q:"Czy apteka może pokazywać promocje na stronie?",a:"Prawo farmaceutyczne ogranicza reklamę aptek. Strona pokazuje informacje o asortymencie, godzinach i usługach, bez treści zachęcających do zakupu leków."},{q:"Jak działa rezerwacja leku przez stronę?",a:"Pacjent podaje nazwę leku albo kod e-recepty i telefon. Zgłoszenie trafia do apteki, a pacjent dostaje SMS, gdy lek czeka."}],przyklady:[{n:"Apteka Pod Lipami",k:"inne",c:"#15803d",o:["4,8",74]},{n:"Apteka Rodzinna Ziołowa",k:"inne",c:"#16a34a",o:["4,9",91]},{n:"Apteka Na Rogu",k:"inne",c:"#0e7490",o:["4,7",63]},{n:"Apteka Słoneczna",k:"inne",c:"#ca8a04",o:["4,8",48]}]},
{slug:"warsztatu-motocyklowego",dla:"warsztatu motocyklowego",krotko:"Warsztat motocyklowy",tytul:"Strona internetowa dla warsztatu motocyklowego od 1 050 zł netto",opis:"Strona warsztatu motocyklowego: serwis przed sezonem, naprawy, opony, przechowywanie zimowe, marki i zapis na termin. 1 050 zł netto, w 2 dni.",wstep:"Wiosną każdy motocyklista chce serwisu na już, a zimą szuka miejsca na przechowanie. Strona z cennikiem przeglądu i zapisem na termin łapie te zlecenia, zanim zadzwonią do konkurencji.",musi:[["Serwis i naprawy","Przegląd przed sezonem, zawieszenie, elektryka, diagnostyka. Ceny od."],["Marki i modele","Z jakimi markami pracujesz: sport, turystyki, chopper, skutery."],["Przechowywanie zimowe","Cena za sezon, ładowanie akumulatora, odbiór motocykla z domu."],["Zapis na termin","Formularz z modelem i opisem usterki. Wiosną kolejka ustawia się sama."]],faq:[{q:"Czy klient może zarezerwować przegląd przed sezonem?",a:"Tak. Formularz zbiera model, przebieg i preferowany termin, a od lutego pokazujemy wolne tygodnie."},{q:"Czy strona pomoże sprzedać przechowywanie zimowe?",a:"Tak. Od września na stronie jest sekcja przechowywania z ceną za sezon i zapisem, więc zimą warsztat ma zajęte miejsca."}],przyklady:[{n:"Moto Serwis Kowalski",k:"auto",c:"#dc2626",o:["4,9",84]},{n:"Warsztat Motocyklowy Dwa Kółka",k:"auto",c:"#ea580c",o:["4,8",57]},{n:"Motocykle Serwis Szybki Tor",k:"auto",c:"#1d4ed8",o:["5,0",39]},{n:"Garaż Motocyklowy Nowak",k:"auto",c:"#171717",o:["4,9",46]}]},
{slug:"przychodni",dla:"przychodni",krotko:"Przychodnia",tytul:"Strona internetowa dla przychodni od 1 050 zł netto w 2 dni",opis:"Strona przychodni: lekarze i specjalizacje, grafik przyjęć, rejestracja online, NFZ i prywatnie, cennik badań i deklaracja POZ. 1 050 zł netto, w 2 dni.",wstep:"Pacjent chce szybko sprawdzić, który lekarz przyjmuje w tym tygodniu, czy wizyta jest na NFZ i jak się zapisać bez wiszenia na telefonie. Rejestracja online odciąża recepcję.",musi:[["Lekarze i grafik","Specjalizacje, dni i godziny przyjęć, zdjęcia lekarzy."],["Rejestracja online","Zapis na wizytę albo prośba o kontakt z rejestracji. Mniej telefonów rano."],["NFZ i prywatnie","Co jest na NFZ, co płatne, cennik badań i deklaracja wyboru POZ do pobrania."],["Dostępność","Strona zgodna z WCAG, czytelna dla seniorów, z dużą czcionką i kontrastem."]],faq:[{q:"Czy strona połączy się z naszym systemem rejestracji?",a:"Jeśli system ma rejestrację online (np. Medfile, mMedica, Znany Lekarz), podpinamy ją na stronie. Bez systemu działa formularz z prośbą o termin."},{q:"Czy strona będzie dostępna dla osób starszych i niewidomych?",a:"Tak. Robimy ją zgodnie z WCAG: duża czcionka, kontrast, obsługa z klawiatury i czytnika ekranu."}],przyklady:[{n:"Przychodnia Rodzinna Zdrowie",k:"zdrowie",c:"#0284c7",o:["4,7",132]},{n:"Centrum Medyczne Pod Lasem",k:"zdrowie",c:"#16a34a",o:["4,8",87]},{n:"Przychodnia Pod Kasztanami",k:"zdrowie",c:"#ca8a04",o:["4,6",154]},{n:"Poradnia Medyczna Specjalista",k:"zdrowie",c:"#4f46e5",o:["4,8",69]}]},
{slug:"pracowni-protetycznej",dla:"pracowni protetycznej",krotko:"Pracownia protetyczna",tytul:"Strona internetowa dla pracowni protetycznej od 1 050 zł netto",opis:"Strona pracowni protetycznej: prace dla gabinetów, korony i mosty, protezy, CAD/CAM, terminy wykonania, odbiór i zlecenie online. 1 050 zł netto, w 2 dni.",wstep:"Dentysta szuka pracowni, która zrobi koronę w terminie i odbierze wycisk z gabinetu. Sprawdza zakres prac, technologię, czas wykonania i to, jak przesłać skan.",musi:[["Zakres prac","Korony, mosty, licówki, protezy, szyny. Materiały i przykłady prac."],["Technologia","CAD/CAM, frezarka, druk 3D. Przyjmowanie skanów wewnątrzustnych."],["Terminy i odbiór","Czas wykonania każdej pracy i kurier do gabinetu w Twoim rejonie."],["Zlecenie online","Formularz dla gabinetu z kolorem, rodzajem pracy i plikiem skanu."]],faq:[{q:"Czy gabinet może wysłać zlecenie i skan przez stronę?",a:"Tak. Formularz przyjmuje pliki STL i zdjęcia, a zlecenie trafia do pracowni z danymi gabinetu."},{q:"Czy na stronie mogą być ceny dla gabinetów?",a:"Tak. Cennik może być publiczny albo na podstronie dla gabinetów, które dostają dostęp po kontakcie."}],przyklady:[{n:"Pracownia Protetyczna Nowak",k:"inne",c:"#0e7490",o:["5,0",21]},{n:"Laboratorium Protetyczne Biel",k:"inne",c:"#2563eb",o:["4,9",16]},{n:"Technika Dentystyczna Precyzja",k:"zdrowie",c:"#0369a1",o:["5,0",12]},{n:"Protetyka Zębowa Kowalczyk",k:"inne",c:"#7c3aed",o:["4,9",24]}]},
{slug:"domu-opieki",dla:"domu opieki",krotko:"Dom opieki",tytul:"Strona internetowa dla domu opieki od 1 050 zł netto w 2 dni",opis:"Strona domu opieki dla seniorów: pokoje i zdjęcia, opieka i rehabilitacja, cennik pobytu, wolne miejsca, odwiedziny i kontakt dla rodziny. 1 050 zł netto.",wstep:"Rodzina szuka domu opieki dla mamy albo taty zwykle w pośpiechu i z poczuciem winy. Chce zobaczyć pokoje, personel, cenę i wolne miejsca, zanim przyjedzie. Strona, która to pokazuje uczciwie, buduje zaufanie przed pierwszą rozmową.",musi:[["Pokoje i otoczenie","Prawdziwe zdjęcia pokoi, łazienek, jadalni i ogrodu. Rodzina chce zobaczyć, gdzie zamieszka bliski."],["Opieka i personel","Pielęgniarki całą dobę, lekarz, rehabilitacja, zajęcia. Kto się opiekuje i jak."],["Cennik i wolne miejsca","Cena za miesiąc pobytu, co jest w cenie i ile miejsc jest teraz wolnych."],["Kontakt dla rodziny","Godziny odwiedzin, umówienie wizyty w ośrodku i formularz z pytaniem o stan zdrowia."]],faq:[{q:"Czy na stronie powinien być cennik pobytu?",a:"Tak. Rodziny porównują ceny przed telefonem. Cena od i lista tego, co w niej jest, odsiewa rozmowy bez szans i przyciąga te, które kończą się umową."},{q:"Czy możemy pokazywać zdjęcia mieszkańców?",a:"Tylko za pisemną zgodą. Zwykle pokazujemy pokoje, zajęcia od tyłu lub z daleka i personel, a w opiniach inicjały rodzin."}],przyklady:[{n:"Dom Opieki Złota Jesień",k:"inne",c:"#a16207",o:["4,8",34]},{n:"Dom Seniora Pod Sosnami",k:"inne",c:"#15803d",o:["4,9",27]},{n:"Rezydencja Seniora Słoneczna",k:"inne",c:"#ca8a04",o:["4,8",41]},{n:"Dom Spokojnej Starości Malwa",k:"inne",c:"#9d174d",o:["4,7",22]}]},
{slug:"drukarni",dla:"drukarni",krotko:"Drukarnia",tytul:"Strona internetowa dla drukarni od 1 050 zł netto w 2 dni",opis:"Strona drukarni: oferta druku, kalkulator ceny nakładu, przesyłanie plików, terminy realizacji, wysyłka i zamówienie online. 1 050 zł netto, w 2 dni.",wstep:"Klient potrzebuje ulotek, wizytówek albo banera na jutro. Szuka drukarni, która od razu poda cenę za nakład, przyjmie plik przez stronę i powie, kiedy odbiór. Pierwsza, która to pokaże, dostaje zlecenie.",musi:[["Oferta z cenami","Ulotki, wizytówki, plakaty, banery, katalogi. Cena za nakład od, bez dzwonienia."],["Przesłanie pliku","Formularz z plikiem PDF, nakładem, papierem i terminem. Zlecenie gotowe do druku."],["Terminy i wysyłka","Druk ekspresowy w 24 h, odbiór osobisty albo kurier w całej Polsce."],["Wymagania do plików","Spady, CMYK, rozdzielczość. Mniej poprawek i telefonów od klientów."]],faq:[{q:"Czy klient może sam policzyć cenę druku?",a:"Tak. Dla najczęstszych produktów dodajemy prosty kalkulator: format, papier, nakład. Nietypowe zlecenia idą przez formularz."},{q:"Czy strona przyjmie duże pliki do druku?",a:"Tak. Formularz przyjmuje pliki do kilkudziesięciu MB, a większe przez link do dysku. Zlecenie z plikiem trafia na maila drukarni."}],przyklady:[{n:"Drukarnia Cyfrowa Kolor",k:"inne",c:"#db2777",o:["4,8",96]},{n:"Drukarnia Offsetowa Grafix",k:"inne",c:"#0369a1",o:["4,7",58]},{n:"Poligrafia Nowak",k:"inne",c:"#4338ca",o:["4,9",37]},{n:"Druk Ekspres",k:"inne",c:"#ea580c",o:["4,8",124]}]},
{slug:"wypozyczalni-kajakow",dla:"wypożyczalni kajaków",krotko:"Spływy kajakowe",tytul:"Strona internetowa dla wypożyczalni kajaków od 1 050 zł netto",opis:"Strona wypożyczalni kajaków: trasy spływów z mapą i czasem, cennik, transport, wolne kajaki w kalendarzu i rezerwacja online. 1 050 zł netto, w 2 dni.",wstep:"Na spływ ludzie umawiają się w piątek na sobotę. Szukają trasy na kilka godzin, ceny za kajak i informacji, czy dowieziecie ich na start. Strona z trasami i rezerwacją przejmuje te telefony.",musi:[["Trasy spływów","Odcinki z długością, czasem płynięcia i poziomem trudności. Zdjęcia z trasy."],["Cennik i transport","Cena za kajak, dowóz na start, parking, kamizelki i worki wodoszczelne."],["Wolne kajaki","Kalendarz na weekendy. Grupy widzą, czy jest 10 kajaków na sobotę."],["Rezerwacja i grupy","Rezerwacja z zaliczką, oferta dla szkół, firm i wieczorów kawalerskich."]],faq:[{q:"Czy klienci mogą rezerwować kajaki przez stronę?",a:"Tak. Wybierają trasę, datę i liczbę kajaków, a zaliczkę płacą BLIK-iem. Ty dostajesz listę na każdy dzień."},{q:"Co ze stroną poza sezonem?",a:"Zimą strona sprzedaje vouchery na prezent i zbiera rezerwacje grup na maj i czerwiec, kiedy terminy znikają najszybciej."}],przyklady:[{n:"Spływy Kajakowe Wda",k:"inne",c:"#0e7490",o:["4,9",214]},{n:"Kajaki Krutynia",k:"inne",c:"#15803d",o:["4,8",389]},{n:"Wypożyczalnia Kajaków Bóbr",k:"inne",c:"#a16207",o:["4,9",152]},{n:"Kajakiem po Drwęcy",k:"inne",c:"#0284c7",o:["4,8",98]}]},
{slug:"zegarmistrza",dla:"zegarmistrza",krotko:"Zegarmistrz",tytul:"Strona internetowa dla zegarmistrza od 1 050 zł netto w 2 dni",opis:"Strona zegarmistrza: naprawa i serwis zegarków, wymiana baterii, renowacja zegarów, cennik, czas naprawy i wycena po zdjęciu. 1 050 zł netto, w 2 dni.",wstep:"Zegarek po dziadku stanął albo trzeba wymienić baterię i pasek. Klient szuka zegarmistrza, który zna się na mechanizmach, poda cenę i termin. Strona ze zdjęciami pracy i cennikiem wygrywa z pustą wizytówką.",musi:[["Usługi i cennik","Bateria, pasek, czyszczenie mechanizmu, szkło, wodoszczelność. Ceny od."],["Zegary i zabytki","Renowacja zegarów ściennych, kominkowych i kieszonkowych. Zdjęcia przed i po."],["Marki","Z jakimi mechanizmami pracujesz: kwarcowe, automatyczne, szwajcarskie."],["Wycena po zdjęciu","Formularz ze zdjęciem zegarka i opisem usterki. Klient wie, czy warto przyjść."]],faq:[{q:"Czy klient może wysłać zegarek do naprawy pocztą?",a:"Tak. Na stronie opisujemy, jak zapakować i wysłać zegarek, a formularz zbiera dane do odesłania i opis usterki."},{q:"Czy warto pokazywać ceny napraw?",a:"Tak, w widełkach. Cena wymiany baterii czy czyszczenia mechanizmu od razu przyciąga ludzi, którzy wcześniej bali się zapytać."}],przyklady:[{n:"Zegarmistrz Kowalski",k:"inne",c:"#78350f",o:["4,9",87]},{n:"Pracownia Zegarmistrzowska Czas",k:"inne",c:"#1e3a8a",o:["5,0",43]},{n:"Naprawa Zegarków Tik-Tak",k:"inne",c:"#334155",o:["4,8",66]},{n:"Zegary i Zegarki Nowak",k:"inne",c:"#a16207",o:["4,9",29]}]},
{slug:"toru-kartingowego",dla:"toru kartingowego",krotko:"Tor kartingowy",tytul:"Strona internetowa dla toru kartingowego od 1 050 zł netto w 2 dni",opis:"Strona toru kartingowego: cennik przejazdów, rezerwacja toru, urodziny, imprezy firmowe, grand prix, wyniki czasów i vouchery. 1 050 zł netto, w 2 dni.",wstep:"Ktoś planuje urodziny, wieczór kawalerski albo integrację firmy i szuka atrakcji na sobotę. Chce znać cenę za przejazd, wolne godziny i pakiety dla grup. Rezerwacja na stronie zamienia ciekawość w opłacony termin.",musi:[["Cennik przejazdów","Cena za 10 minut, karnety, gokarty dla dzieci i dorosłych."],["Rezerwacja toru","Wolne godziny i rezerwacja z zaliczką. Grupy rezerwują cały tor."],["Imprezy i firmy","Urodziny, kawalerskie, grand prix dla firm z pomiarem czasu i podium."],["Vouchery i wyniki","Voucher na prezent online i tabela najlepszych czasów miesiąca."]],faq:[{q:"Czy grupy mogą rezerwować tor przez stronę?",a:"Tak. Formularz zbiera liczbę osób, datę i rodzaj imprezy, a wolne godziny widać w kalendarzu."},{q:"Czy można sprzedawać vouchery przez stronę?",a:"Tak. Klient płaci online i dostaje voucher PDF na maila. Przed świętami to często największe źródło sprzedaży."}],przyklady:[{n:"Tor Kartingowy Speed",k:"inne",c:"#dc2626",o:["4,8",412]},{n:"Gokarty Turbo",k:"inne",c:"#ea580c",o:["4,7",286]},{n:"Kartodrom Na Zakręcie",k:"inne",c:"#171717",o:["4,8",193]},{n:"Karting Arena Bolid",k:"inne",c:"#1d4ed8",o:["4,9",337]}]},
{slug:"strzelnicy",dla:"strzelnicy",krotko:"Strzelnica",tytul:"Strona internetowa dla strzelnicy od 1 050 zł netto w 2 dni",opis:"Strona strzelnicy: pakiety strzeleckie, cennik, rezerwacja stanowiska, kursy na patent i pozwolenie, imprezy firmowe i vouchery. 1 050 zł netto, w 2 dni.",wstep:"Klient chce postrzelać pierwszy raz, kupić voucher dla męża albo zrobić patent strzelecki. Szuka pakietów z ceną, informacji o bezpieczeństwie i wolnych terminów. Strona odpowiada na to bez telefonu.",musi:[["Pakiety strzeleckie","Pakiety z rodzajem broni, liczbą strzałów i ceną. Dla początkujących i zaawansowanych."],["Rezerwacja stanowiska","Wolne godziny i rezerwacja online. Instruktor przy każdym stanowisku."],["Kursy i patent","Kurs na patent strzelecki i przygotowanie do pozwolenia na broń z terminami."],["Vouchery i firmy","Voucher na prezent online i pakiety dla grup, wieczorów kawalerskich i integracji."]],faq:[{q:"Czy na stronie można sprzedawać vouchery na strzelanie?",a:"Tak. Klient wybiera pakiet, płaci online i dostaje voucher na maila. To najczęstszy prezent dla mężczyzn przed świętami."},{q:"Jak pokazać zasady bezpieczeństwa?",a:"Krótka sekcja: kto może strzelać, wiek, dokument, instruktor przy stanowisku. Uspokaja osoby, które strzelają pierwszy raz."}],przyklady:[{n:"Strzelnica Sportowa Cel",k:"inne",c:"#365314",o:["4,9",318]},{n:"Klub Strzelecki Dziesiątka",k:"inne",c:"#1e3a8a",o:["4,8",142]},{n:"Strzelnica Myśliwska Ostoja",k:"inne",c:"#78350f",o:["4,8",97]},{n:"Centrum Strzeleckie Kaliber",k:"inne",c:"#171717",o:["4,9",256]}]},
{slug:"food-trucka",dla:"food trucka",krotko:"Food truck",tytul:"Strona internetowa dla food trucka od 1 050 zł netto w 2 dni",opis:"Strona food trucka: menu z cenami, gdzie stoimy dziś i w weekend, wynajem na wesela, eventy i firmy, zdjęcia dań i zapytanie. 1 050 zł netto, w 2 dni.",wstep:"Fani szukają, gdzie dziś stoi truck. Organizator wesela albo pikniku firmowego szuka cateringu na kółkach z ceną za porcję. Strona z grafikiem i formularzem wynajmu obsługuje obie grupy.",musi:[["Menu z cenami","Dania ze zdjęciami, ceny, opcje wege i bez glutenu."],["Gdzie stoimy","Grafik na tydzień: miejsce, godziny, festiwale. Aktualizowany w minutę."],["Wynajem na imprezy","Wesela, pikniki firmowe, urodziny. Cena za porcję i minimalna liczba gości."],["Zapytanie o termin","Formularz z datą, miejscem i liczbą gości. Odpowiadasz z gotową wyceną."]],faq:[{q:"Jak szybko zmienić miejsce postoju na stronie?",a:"Grafik edytujesz w prostym panelu z telefonu albo podpinamy go pod Instagram, więc wpis na stronie zmienia się sam."},{q:"Czy strona pomoże zdobyć zlecenia na wesela i eventy?",a:"Tak. Osobna podstrona wynajmu z ceną za porcję i zdjęciami z imprez łapie organizatorów, którzy szukają cateringu na lato."}],przyklady:[{n:"Burger Truck Bros",k:"gastro",c:"#ea580c",o:["4,8",276]},{n:"Food Truck Pierogarnia Babci",k:"gastro",c:"#b91c1c",o:["4,9",143]},{n:"Kebab na Kółkach",k:"gastro",c:"#ca8a04",o:["4,7",188]},{n:"Pizza Truck Napoli",k:"gastro",c:"#15803d",o:["4,8",121]}]},
{slug:"pasieki",dla:"pasieki",krotko:"Pasieka",tytul:"Strona internetowa dla pasieki od 1 050 zł netto w 2 dni",opis:"Strona pasieki: rodzaje miodu z cenami, zamówienie z wysyłką, odbiór w pasiece, produkty pszczele, zestawy na prezent i historia pasieki. 1 050 zł netto.",wstep:"Ludzie szukają prawdziwego miodu od pszczelarza, nie z marketu. Chcą wiedzieć, skąd jest, ile kosztuje słoik i czy wyślesz go kurierem. Strona z zamówieniem sprzedaje miód przez cały rok, nie tylko na jarmarku.",musi:[["Miody z cenami","Lipowy, gryczany, wielokwiatowy, spadziowy. Słoiki, gramatura, cena."],["Zamówienie i wysyłka","Zamówienie online, kurier albo odbiór w pasiece. Płatność BLIK."],["Pasieka i pszczelarz","Zdjęcia uli, okolica, historia. Klient kupuje miód od człowieka."],["Prezenty i firmy","Zestawy świąteczne, miód z logo dla firm, pyłek, propolis, świece."]],faq:[{q:"Czy mogę sprzedawać miód przez stronę?",a:"Tak. Przy każdym miodzie jest cena i przycisk zamówienia. Zamówienia trafiają na maila, a płatność jest online albo przy odbiorze."},{q:"Czy strona pomoże sprzedać zestawy świąteczne firmom?",a:"Tak. Od listopada dodajemy sekcję z zestawami dla firm, z logo na słoiku i formularzem na większe zamówienie."}],przyklady:[{n:"Pasieka Miodowa Łąka",k:"inne",c:"#ca8a04",o:["5,0",64]},{n:"Miody Kowalski",k:"inne",c:"#a16207",o:["4,9",38]},{n:"Pasieka Pod Lipą",k:"inne",c:"#d97706",o:["5,0",47]},{n:"Miód z Mazur Kowalczyk",k:"inne",c:"#78350f",o:["4,9",29]}]},
{slug:"detektywa",dla:"detektywa",krotko:"Detektyw",tytul:"Strona internetowa dla detektywa od 1 050 zł netto w 2 dni",opis:"Strona detektywa: usługi dla osób i firm, licencja, zasady poufności, sposób wyceny, bezpieczny kontakt i dyskretny formularz. 1 050 zł netto, w 2 dni.",wstep:"Do detektywa ludzie piszą w trudnej chwili: zdrada, alimenty, nieuczciwy pracownik, zaginiona osoba. Szukają kogoś z licencją, kto zachowa dyskrecję. Strona musi budzić zaufanie i dać spokojny sposób kontaktu.",musi:[["Usługi","Sprawy rodzinne, alimenty, ustalanie miejsca pobytu, sprawy dla firm i pracodawców."],["Licencja i doświadczenie","Numer licencji, lata pracy, przeszłość zawodowa. Podstawa zaufania."],["Poufność","Jak chronisz dane klienta, tajemnica zawodowa, bezpieczny kontakt."],["Dyskretny formularz","Krótki formularz bez zbędnych pól i z preferowaną porą kontaktu."]],faq:[{q:"Jak zadbać o dyskrecję klientów na stronie?",a:"Formularz jest szyfrowany, nie zbiera zbędnych danych, a klient wybiera porę i sposób kontaktu. Nie pokazujemy opinii z nazwiskami."},{q:"Czy na stronie podawać ceny usług detektywistycznych?",a:"Zwykle sposób wyceny: stawka za dzień obserwacji lub za zlecenie od. Klient wie, czego się spodziewać, zanim napisze."}],przyklady:[{n:"Biuro Detektywistyczne Lupa",k:"biuro",c:"#1e293b",o:["4,9",58]},{n:"Detektyw Kowalski",k:"inne",c:"#334155",o:["5,0",31]},{n:"Agencja Detektywistyczna Sokół",k:"inne",c:"#0f172a",o:["4,8",44]},{n:"Detektyw Prywatny Nowak",k:"inne",c:"#1e3a8a",o:["4,9",26]}]},
{slug:"firmy-ogrodzeniowej",dla:"firmy ogrodzeniowej",krotko:"Ogrodzenia",tytul:"Strona internetowa dla firmy ogrodzeniowej od 1 050 zł netto",opis:"Strona firmy ogrodzeniowej: ogrodzenia panelowe, bramy i furtki, cena za metr, realizacje ze zdjęciami, montaż i wycena po wymiarach. 1 050 zł netto.",wstep:"Kto kończy dom, chce ogrodzenie przed zimą albo przed wiosną. Porównuje rodzaje płotów, cenę za metr i zdjęcia realizacji. Wycena po wymiarach działki na stronie zamienia te porównania w zlecenia.",musi:[["Rodzaje ogrodzeń","Panelowe, z siatki, z klinkieru, nowoczesne z profili. Zdjęcia i cena za metr."],["Bramy i automatyka","Bramy przesuwne i skrzydłowe, furtki, napędy. Cena kompletu od."],["Realizacje","Galeria wykonanych ogrodzeń z lokalizacją. Klient widzi efekt na podobnym domu."],["Wycena po wymiarach","Formularz z długością, rodzajem i bramą. Wycena bez dojazdu."]],faq:[{q:"Czy klient może sam policzyć cenę ogrodzenia?",a:"Tak. Prosty kalkulator mnoży metry przez cenę wybranego systemu i dolicza bramę oraz montaż. Dokładną cenę podajesz po zapytaniu."},{q:"Czy strona pomoże mi zdobywać klientów z okolicy?",a:"Tak. Podstrony usług mają nazwy miast i gmin, a realizacje pokazują lokalizację. Wizytówka Google z opiniami jest połączona ze stroną."}],przyklady:[{n:"Ogrodzenia Kowalski",k:"ogrod",c:"#334155",o:["4,8",112]},{n:"Ogrodzenia Panelowe Plot-Max",k:"ogrod",c:"#15803d",o:["4,7",86]},{n:"Bramy i Ogrodzenia Stal",k:"ogrod",c:"#1e293b",o:["4,9",64]},{n:"Płoty i Bramy Nowak",k:"ogrod",c:"#57534e",o:["4,8",51]}]},
];
