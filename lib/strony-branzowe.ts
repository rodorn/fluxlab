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
];
