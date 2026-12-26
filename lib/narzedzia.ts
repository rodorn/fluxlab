/** Lista darmowych narzędzi. Jedno źródło dla strony z narzędziami i dla
 *  licznika na stronie głównej, bo liczba wpisana ręcznie rozjechała się
 *  z rzeczywistością już trzy razy. */
import { PRODUCTS } from "./products";
import { SEKCJE } from "./sekcje";

export type Narzedzie = {
  /** Wyróżnik na kafelku, na przykład Nowość. */
  badge?: string;
  /** Jedno zdanie o tym, co narzędzie sprawdza. */
  description: string;
  /** Adres strony narzędzia. */
  href: string;
  /** Klucz ikony z mapy IKONY. */
  ikona?: string;
  /** Obrazek na kafelku, jeśli narzędzie go ma. */
  image?: string;
  /** Pytanie, na które odpowiada narzędzie. Podtytuł kafla pod nazwą. */
  pytanie?: string;
  /** Nazwa widoczna na kafelku, ta sama co w `lib/sekcje.ts`. */
  title: string;
};

export const businessTools: Narzedzie[] = [
  {
    title: "Generator dokumentów",
    pytanie: "Jak szybko przygotować umowę lub pismo?",
    description:
      "Wypełnij pola, a obok powstaje gotowy wzór umowy, NDA lub pełnomocnictwa. Drukuj do PDF, kopiuj albo pobierz .doc. Dane zostają w przeglądarce. Za darmo.",
    href: "/narzedzia/generator-dokumentow",
    ikona: "pieczec",
    badge: "Nowość",
  },
  {
    title: "Mapa procesów",
    pytanie: "Co zautomatyzować w firmie najpierw?",
    description:
      "Dodaj procesy firmy, a narzędzie oceni opłacalność i łatwość wdrożenia, ułoży je na macierzy i poda kolejność oraz oszczędność w godzinach i złotych.",
    href: "/narzedzia/mapa-procesow",
    ikona: "mapa",
    badge: "Nowość",
  },
  {
    title: "Koszt ręcznej pracy",
    pytanie: "Ile kosztuje ręczna praca i kiedy zwróci się automatyzacja?",
    description:
      "Policz, ile rocznie kosztuje ręczna praca, ile da automatyzacja, jaki będzie ROI i po ilu miesiącach zwróci się wdrożenie. Wykres zysku i założenia do zmiany.",
    href: "/narzedzia/koszt-recznej-pracy",
    ikona: "zwrot",
    badge: "Nowość",
  },
  {
    title: "Generator promptu chatbota",
    pytanie: "Jak napisać prompt, który wie, kiedy oddać rozmowę człowiekowi?",
    description:
      "Wpisz dane firmy, a dostaniesz gotowy prompt systemowy dla czatu AI: rola, zasady, eskalacja, odmowy, RODO i przykłady. Z listą kontrolną braków.",
    href: "/narzedzia/generator-promptu-chatbota",
    ikona: "lista",
    badge: "Nowość",
  },
  {
    title: "Planer MVP",
    pytanie: "Co zbudować najpierw, ile to kosztuje i ile potrwa?",
    description:
      "Wpisz funkcje z wartością i dniami, oznacz Must, Should, Could, Won't, a planer wyliczy zakres MVP w budżecie, harmonogram, widełki kosztu i ryzyka.",
    href: "/narzedzia/planer-mvp",
    ikona: "kalkulator",
    badge: "Nowość",
  },
  {
    title: "Etat, B2B czy outsourcing",
    pytanie: "Ile naprawdę kosztuje programista na etacie, B2B i w outsourcingu?",
    description:
      "Porównaj roczny koszt programisty na etacie, B2B i outsourcingu: składki ZUS pracodawcy 2026, urlop, rekrutacja, sprzęt i wdrożenie. Założenia zmienisz.",
    href: "/narzedzia/etat-b2b-outsourcing",
    ikona: "kalkulator",
    badge: "Nowość",
  },
  {
    title: "Porównywarka ofert IT",
    pytanie: "Która oferta IT jest naprawdę najtańsza i czego w niej brakuje?",
    description:
      "Wpisz lub wklej 2 do 4 ofert na system, stronę lub aplikację. Policzymy koszt na 12 i 36 miesięcy, wskażemy luki i ukryte koszty oraz ułożymy ranking.",
    href: "/narzedzia/porownywarka-ofert-it",
    ikona: "lista",
    badge: "Nowość",
  },
  {
    title: "Koszt obsługi zamówienia",
    pytanie: "Ile kosztuje Cię jedno zamówienie w sklepie?",
    description:
      "Policz, ile kosztuje obsługa jednego zamówienia w sklepie online: praca, opakowanie, płatność, kurier i zwroty, a potem ile oszczędza automatyzacja kroków.",
    href: "/narzedzia/koszt-obslugi-zamowienia",
    ikona: "paczka",
    badge: "Nowość",
  },
  {
    title: "Narzędzia integratora",
    pytanie: "Co jest nie tak z tym cronem, tokenem, JSON-em lub podpisem webhooka?",
    description:
      "Wyjaśnij wyrażenie cron, odczytaj token JWT, sprawdź JSON i podpis HMAC SHA-256 webhooka. Wszystko w przeglądarce, bez wysyłania danych na serwer.",
    href: "/narzedzia/narzedzia-integratora",
    ikona: "klucz",
    badge: "Nowość",
  },
  {
    title: "Integracja z KSeF",
    pytanie: "Czy wszystko z KSeF obowiązuje cię już dziś?",
    description:
      "Wybierz grupę podatnika, a pokażemy, od kiedy wystawiasz faktury w KSeF i jaki wyjątek jeszcze cię chroni.",
    href: "/ksef-integracja",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Kursy NBP",
    pytanie: "Jaki kurs NBP do faktury w walucie?",
    description:
      "Kurs średni NBP z dnia poprzedzającego fakturę i wzór do arkusza, który dopisuje kursy sam.",
    href: "/kursy-nbp",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Raport e-Doręczeń",
    pytanie: "Czy firma musi mieć adres do e-Doręczeń?",
    description:
      "Wpisz NIP albo KRS, a dostaniesz raport: rodzaj firmy, termin obowiązku i stan adresu w odpisie KRS.",
    href: "/raport-edoreczen",
    ikona: "koperta",
    badge: "Nowość",
  },
  {
    title: "Kalendarz terminów",
    pytanie: "Kiedy masz PIT, VAT i ZUS?",
    description:
      "Odpowiedz na pięć pytań o firmę, a dostaniesz kalendarz z terminami i przypomnieniami, który odświeża się sam.",
    href: "/kalendarz-terminow",
    ikona: "lista",
    badge: "Nowość",
  },
  {
    title: "Lista KSeF na 2027",
    description:
      "Siedem pytań o to, co trzeba domknąć przed 1 stycznia 2027, z listą braków do wysłania księgowej.",
    href: "/ksef-2027",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Walidator KSeF",
    description:
      "Sprawdź plik XML ze schematem FA(3), zanim KSeF go odrzuci. Błędy opisane po polsku.",
    href: "/walidator-ksef",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Podgląd faktury KSeF",
    description:
      "Otwórz plik XML z KSeF jak zwykłą fakturę, zapisz PDF albo zestawienie do Excela.",
    href: "/podglad-faktury-ksef",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Sprawdzenie numeru KSeF",
    description:
      "Wklej numer KSeF albo tytuły przelewów, a sprawdzimy sumę kontrolną, NIP i datę faktury.",
    href: "/numer-ksef",
    ikona: "faktura",
    badge: "Nowość",
  },
  {
    title: "Integracja z e-Doręczeniami",
    pytanie: "Od kiedy musisz mieć adres do e-Doręczeń?",
    description:
      "Wybierz formę działalności, a policzymy, od kiedy musisz mieć adres do e-Doręczeń.",
    href: "/e-doreczenia-integracja",
    ikona: "pieczec",
    badge: "Nowość",
  },
  {
    title: "Darmowy audyt techniczny",
    description:
      "Szybkość, certyfikat, widoczność w Google i u asystentów AI oraz poczta, z ceną naprawy przy każdej pozycji.",
    href: "/audyt-strony",
    ikona: "lupa",
  },
  {
    title: "Darmowy audyt sklepu",
    description:
      "Platforma, cache, szybkość kategorii i produktu na telefonie, koszyk, płatności i regulamin, z ceną naprawy.",
    href: "/audyt-sklepu",
    ikona: "lupa",
    badge: "Nowość",
  },
  {
    title: "Czarne listy spamowe",
    pytanie: "Czy maile firmy nie lądują w spamie?",
    description:
      "Sprawdzenie domeny i serwerów poczty na 11 listach spamowych, a potem codzienny alert mailem. Za darmo.",
    href: "/czarne-listy",
    ikona: "lupa",
  },
  {
    title: "Kody QR z licznikiem skanów",
    pytanie: "Czy ktoś skanuje Twoje ulotki?",
    description:
      "Kod QR na ulotkę albo auto, który liczy skany. Obraz do druku i comiesięczny wynik przychodzą mailem.",
    href: "/kody-qr",
    ikona: "lupa",
  },
  {
    title: "Opisy produktów z CSV",
    pytanie: "Nie chce Ci się pisać opisów do sklepu?",
    description:
      "Wgraj plik z nazwami i cechami, a odeślemy go z opisem krótkim, długim i metatagami, za darmo do 25 produktów.",
    href: "/opisy-produktow-z-csv",
    ikona: "lista",
  },
  {
    title: "Naprawa ostrzeżenia o stronie",
    pytanie: "Czy przeglądarka straszy Twoją stroną?",
    description:
      "Wpisz adres, a sprawdzimy certyfikat i przekierowania, czyli czy przeglądarka nie straszy klientów ostrzeżeniem.",
    href: "/naprawa-https",
    ikona: "tarcza",
  },
  {
    title: "Pilnowanie certyfikatu i domeny",
    pytanie: "Kiedy wygasa certyfikat Twojej strony?",
    description:
      "Podaj domenę i e-mail. Sprawdzamy certyfikat HTTPS i ważność domeny raz na dobę i piszemy 30, 14 i 3 dni przed końcem.",
    href: "/pilnowanie-certyfikatu",
    ikona: "tarcza",
    badge: "Nowość",
  },
  {
    title: "Monitoring dostępności strony",
    pytanie: "Czy Twoja strona działa w tej chwili?",
    description:
      "Sprawdzamy adres tak jak odwiedzający i pokazujemy kod odpowiedzi oraz czas. Chcesz, żeby robiono to co 5 minut, włączasz monitoring za 19 zł.",
    href: "/monitoring-dostepnosci",
    ikona: "tarcza",
  },
  {
    title: "Dane firmy z NIP",
    pytanie: "Kim jest firma, która do Ciebie napisała?",
    description:
      "Wpisz NIP, a pokażemy nazwę, adres, KRS i branżę z rejestrów państwowych. W abonamencie dopisujemy je do każdego zgłoszenia.",
    href: "/dane-firmy-z-nip",
    ikona: "lupa",
  },
  {
    title: "Ankieta NPS",
    pytanie: "Czy klienci poleciliby Twoją firmę?",
    description:
      "Wybierz ocenę i zobacz mail z odpowiedzią klienta. W abonamencie dostajesz link do ankiety i wynik NPS w panelu.",
    href: "/ankieta-nps",
    ikona: "lupa",
  },
  {
    title: "Prośba o opinię Google",
    pytanie: "Jak zdobyć więcej opinii w Google?",
    description:
      "Zobacz mail z przyciskiem do Twojej wizytówki, który dostaje klient po zakończonej współpracy. W abonamencie wysyłasz go z panelu albo z Zapier i Make.",
    href: "/prosba-o-opinie-google",
    ikona: "lupa",
  },
  {
    title: "Widget opinii na stronę",
    pytanie:
      "Jak pokazać na stronie opinie z Google, Facebooka i Booksy naraz?",
    description:
      "Ustaw karuzelę, siatkę albo plakietkę, wybierz kolory i od razu zobacz efekt. Każda opinia prowadzi do oryginału, a średnia z Google odświeża się sama.",
    href: "/widget-opinii",
    ikona: "lupa",
  },
  {
    title: "Baner cookies z Consent Mode v2",
    pytanie: "Jak dodać baner zgód, który nie spowalnia strony?",
    description:
      "Wpisz nazwę firmy, wybierz kolory i od razu zobacz baner. Skrypt ma ok. 3 KB, blokuje analitykę i reklamy do czasu zgody i ustawia Consent Mode v2.",
    href: "/baner-cookies",
    ikona: "lupa",
  },
  {
    title: "Kalkulator wyceny na stronę",
    pytanie: "Jak pokazać klientowi cenę, zanim zadzwoni?",
    description:
      "Zaznacz usługi w przykładowym kalkulatorze i zobacz sumę. W abonamencie wpisujesz własne ceny, a zgłoszenia z wyceną trafiają do panelu.",
    href: "/kalkulator-wyceny",
    ikona: "lupa",
  },
  {
    title: "Czat AI na stronę",
    pytanie: "Jak odpowiadać klientom na pytania o firmę o każdej porze?",
    description:
      "Zadaj pytanie przykładowej firmie i zobacz, jak czat odpowiada wyłącznie na podstawie wklejonych informacji. W abonamencie wklejasz własne.",
    href: "/czat-ai-na-strone",
    ikona: "lupa",
  },
  {
    title: "Rezerwacje online na stronę",
    pytanie: "Jak pozwolić klientom umawiać się samemu?",
    description:
      "Wybierz termin w przykładowym kalendarzu, tak jak zrobi to Twój klient. W abonamencie ustawiasz własne godziny, a potwierdzenia idą mailem.",
    href: "/rezerwacje-online",
    ikona: "lupa",
  },
  {
    title: "Zamówienia publiczne BZP",
    pytanie: "Jak nie przegapić przetargu z mojej branży?",
    description:
      "Wpisz słowo kluczowe i zobacz prawdziwe ogłoszenia z BZP z ostatnich 2 dni. W abonamencie dostajesz takie zestawienie codziennie rano mailem.",
    href: "/zamowienia-publiczne-bzp",
    ikona: "lupa",
  },
  {
    title: "Formularz leadów z listą zgłoszeń",
    pytanie: "Gdzie lądują zgłoszenia ze strony?",
    description:
      "Zobacz formularz, który wkleisz na stronę, i mail, który dostaniesz po każdym zgłoszeniu. W abonamencie zgłoszenia zostają też na liście w panelu.",
    href: "/formularz-leadow",
    ikona: "lupa",
  },
  {
    title: "Ocena leada przez AI",
    pytanie: "Do którego zgłoszenia zadzwonić najpierw?",
    description:
      "Wklej treść zgłoszenia, a pokażemy ocenę gorący, ciepły albo zimny i podpowiedź na rozmowę. W abonamencie ocena jest przy każdym zgłoszeniu.",
    href: "/ocena-leada-ai",
    ikona: "lupa",
  },
  {
    title: "Odpowiedź na leada w minutę",
    pytanie: "Ile czeka klient na Twoją pierwszą odpowiedź?",
    description:
      "Wpisz ofertę i link do kalendarza, a pokażemy mail, który klient dostanie w minutę po zgłoszeniu. W abonamencie wysyłamy go automatycznie.",
    href: "/odpowiedz-na-leada",
    ikona: "lupa",
  },
  {
    title: "Strażnik formularza kontaktowego",
    pytanie: "Czy zgłoszenia z Twojego formularza naprawdę dochodzą?",
    description:
      "Sprawdzamy, czy obsłużymy Twój formularz. Po włączeniu wysyłamy raz na dobę zgłoszenie testowe i piszemy od razu, gdy przestanie przechodzić.",
    href: "/straznik-formularza",
    ikona: "tarcza",
    badge: "Nowość",
  },
  {
    title: "Rejestr cen w sklepie",
    description:
      "Sprawdzamy Twoje przeceny i pokazujemy te, przy których brakuje najniższej ceny z 30 dni.",
    href: "/rejestr-cen",
    ikona: "metka",
  },
  {
    title: "Kontrola wersji językowej",
    description:
      "Znajdujemy Twoją wersję obcojęzyczną i liczymy fragmenty, które zostały po polsku.",
    href: "/kontrola-jezykow",
    ikona: "jezyk",
  },
  {
    title: "Analiza lokalizacji pod punkt",
    description:
      "Podaj miejscowość i branżę, a policzymy konkurencję w promieniu 1, 3 i 5 km.",
    href: "/analiza-lokalizacji",
    ikona: "pinezka",
  },
  {
    title: "Widoczność w AI",
    pytanie: "Czy asystent AI widzi Twoją stronę?",
    description:
      "Sprawdzamy, czy ChatGPT, Claude i Perplexity mogą przeczytać Twoją stronę i zrozumieć, czym się zajmujesz.",
    href: "/widocznosc-w-ai",
    ikona: "lupa",
  },
  {
    title: "9 sygnałów, że czas na automatyzację",
    pytanie: "Czy automatyzacja się u Ciebie zwróci?",
    description:
      "Dziewięć zdań o ręcznej pracy w firmie. Zaznacz pasujące, a pokażemy, czy warto automatyzować i od którego procesu zacząć.",
    href: "/sygnaly-automatyzacji",
    ikona: "moneta",
    badge: "Nowość",
  },
  {
    title: "Tańsze automatyzacje",
    pytanie: "Ile naprawdę płacisz za Zapiera i Make?",
    description:
      "Liczymy, ile miesięcznie płacisz za Zapiera albo Make i ile kosztowałyby te same scenariusze na własnym serwerze.",
    href: "/tansze-automatyzacje",
    ikona: "moneta",
  },
  {
    title: "Audyt faktur kurierskich",
    description:
      "Przeliczamy pozycje z faktury kurierskiej i pokazujemy, gdzie dopłata za wagę albo paliwo jest za wysoka.",
    href: "/audyt-kurierski",
    ikona: "paczka",
  },
  {
    title: "Dłużnik znika z rejestru",
    pytanie: "Czy Twój dłużnik znika z rejestru?",
    description:
      "Sprawdzamy w Monitorze Sądowym, czy spółka Twojego dłużnika nie znika z KRS.",
    href: "/czujka-rejestrowa",
    ikona: "mlotek",
  },
  {
    title: "Klient nie wie, komu płaci",
    pytanie: "Czy klient ustali, komu płaci?",
    description:
      "Wyciągamy NIP i numer konta z Twojej strony i sprawdzamy, czy zgadzają się z wykazem podatników VAT.",
    href: "/dane-sprzedawcy",
    ikona: "pieczec",
  },
  {
    title: "Mapa strony dla Google",
    pytanie: "Czy Google ma listę Twoich podstron?",
    description:
      "Sprawdzamy, czy masz mapę strony, czy wskazuje ją robots.txt i czy adresy z niej działają.",
    href: "/mapa-strony",
    ikona: "mapa",
  },
  {
    title: "Strona pod dwoma adresami",
    pytanie: "Czy Google widzi Twoją stronę podwójnie?",
    description:
      "Sprawdzamy cztery wersje Twojego adresu, z www i bez, i czy jedna przekierowuje na drugą.",
    href: "/podwojny-adres",
    ikona: "rozwidlenie",
  },
  {
    title: "Właściciel domeny",
    pytanie: "Kto jest właścicielem Twojej domeny?",
    description:
      "Odczytujemy z rejestru, kto jest abonentem Twojej domeny i kiedy wygasa rejestracja.",
    href: "/wlasnosc-domeny",
    ikona: "klucz",
  },
  {
    title: "Sprawdzenie NIP",
    description:
      "Wpisz NIP, a sprawdzimy firmę w wykazie VAT, rachunki bankowe i datę rejestracji.",
    href: "/sprawdzenie-nip",
    ikona: "lupa",
  },
  {
    title: "Weryfikacja rachunków przed przelewem",
    pytanie: "Czy rachunki z paczki przelewów są na białej liście VAT?",
    description:
      "Wgraj CSV z banku, a pokażemy rachunki spoza białej listy albo należące do innej firmy niż kontrahent. Pierwsze pięć sprawdzisz za darmo.",
    href: "/weryfikacja-rachunkow",
    ikona: "tarcza",
  },
  {
    title: "Monitoring kontrahentów na białej liście VAT",
    pytanie: "Czy któryś kontrahent wypadł z białej listy VAT?",
    description:
      "Podajesz NIP-y, a my codziennie sprawdzamy status VAT i rachunki. Mail dostajesz tylko przy zmianie. Pierwsze trzy firmy sprawdzisz za darmo.",
    href: "/monitoring-kontrahentow",
    ikona: "tarcza",
  },
  {
    title: "Raport o kontrahencie w PDF",
    pytanie: "Kim jest firma, której zaraz zapłacisz?",
    description:
      "Wpisujesz NIP, a dostajesz PDF z wykazu VAT, KRS i Monitora Sądowego i Gospodarczego. Podstawowe dane sprawdzisz za darmo.",
    href: "/raport-kontrahenta",
    ikona: "lupa",
  },
  {
    title: "Sprawdzenie auta przed zakupem",
    pytanie: "Czy to auto jest tym, za które się podaje?",
    description:
      "Podajesz VIN, a dostajesz raport z poprawnością numeru, wycofaniami marki w UE i listą kontrolną oględzin. Strukturę VIN sprawdzisz za darmo.",
    href: "/sprawdzenie-auta",
    ikona: "lupa",
  },
  {
    title: "Adresy do e-Doręczeń z listy NIP",
    description:
      "Wklej do 50 numerów NIP, a dostaniesz plik z adresami do e-Doręczeń wpisanymi do KRS i listę firm bez adresu.",
    href: "/adresy-do-edoreczen",
    ikona: "lupa",
  },
  {
    title: "Kalkulator odsetek handlowych",
    description:
      "Odsetki za opóźnienie w transakcjach handlowych dla kilku faktur naraz ze zmianami stóp NBP, rekompensata 40/70/100 EUR po kursie NBP i gotowa nota odsetkowa z danymi firm z NIP.",
    href: "/narzedzia/kalkulator-odsetek-handlowych",
    ikona: "kalkulator",
  },
  {
    title: "Kalkulator ZUS 2026 i 2027",
    description:
      "Składki społeczne i zdrowotna dla dużego ZUS, preferencyjnego, Małego ZUS Plus i ulgi na start, miesięcznie i rocznie. Każda stawka z linkiem do aktu.",
    href: "/narzedzia/kalkulator-zus",
    ikona: "kalkulator",
  },
  {
    title: "Koszty prowadzenia JDG 2027",
    description:
      "Ile kosztuje firma przez pierwsze 5 lat: ulga na start, preferencyjny, Mały ZUS Plus i duży ZUS z zdrowotną, podatkiem i kwotą na rękę.",
    href: "/narzedzia/koszty-prowadzenia-jdg",
    ikona: "kalkulator",
  },
  {
    title: "Koszt założenia działalności 2027",
    description:
      "JDG albo spółka z o.o.: rejestracja, ZUS z ulgą na start, księgowa, KSeF, strona i domena. Ile na start, co miesiąc i za pierwszy rok.",
    href: "/narzedzia/koszt-zalozenia-dzialalnosci",
    ikona: "kalkulator",
  },
  {
    title: "Wyszukiwarka PKD 2025",
    description:
      "Wpisz, czym się zajmujesz, albo stary kod PKD 2007. Dostaniesz kody PKD 2025 z opisem i listę do wniosku CEIDG.",
    href: "/narzedzia/wyszukiwarka-pkd",
    ikona: "lupa",
  },
  {
    title: "Generator nazwy firmy",
    description:
      "Nazwy firmy dla Twojej branży z podglądem logo i sprawdzoną od razu domeną .pl. Do JDG i spółki z o.o.",
    href: "/narzedzia/generator-nazwy-firmy",
    ikona: "lista",
  },
  {
    title: "Generator polityki prywatności",
    description:
      "Wpisz adres strony: wykryjemy Analytics, Piksel, czat i płatności i ułożymy politykę RODO z cookies. Kopiuj albo pobierz plik.",
    href: "/narzedzia/generator-polityki-prywatnosci",
    ikona: "tarcza",
  },
  {
    title: "Generator regulaminu sklepu internetowego",
    description:
      "Regulamin sklepu według przepisów z 2026 r.: zwroty, niezgodność z umową, Omnibus, bez ODR. Sprawdzimy też Twój obecny regulamin.",
    href: "/narzedzia/generator-regulaminu-sklepu",
    ikona: "tarcza",
  },
  {
    title: "Czy sklep musi mieć kasę fiskalną",
    description:
      "Płatność online, pobranie czy odbiór osobisty: sprawdź, czy sklep potrzebuje kasy, policz limit 20 000 zł i datę, od której kasa będzie obowiązkowa.",
    href: "/narzedzia/czy-sklep-musi-miec-kase-fiskalna",
    ikona: "kalkulator",
  },
  {
    title: "Kalkulator marży sklepu internetowego",
    description:
      "Zysk na zamówieniu po VAT, prowizji, wysyłce, zwrotach i reklamie. Marża, narzut, cena minimalna, próg ROAS i porównanie własnego sklepu z Allegro.",
    href: "/narzedzia/kalkulator-marzy-sklepu-internetowego",
    ikona: "kalkulator",
  },
  {
    title: "Kalkulator progu darmowej dostawy",
    description:
      "Od jakiej kwoty dać darmową wysyłkę: zysk z dobierania do koszyka, utracone opłaty, potrzebne nowe zamówienia i wykres zysku dla każdego progu.",
    href: "/narzedzia/kalkulator-progu-darmowej-dostawy",
    ikona: "kalkulator",
  },
  {
    title: "Ile kosztuje sklep internetowy",
    description:
      "Koszt startu, abonamentu, utrzymania i Twojego czasu przez 3 lata: abonament, WooCommerce u freelancera, agencja i sklep w 7 dni.",
    href: "/ile-kosztuje-sklep-internetowy",
    ikona: "kalkulator",
  },
  {
    title: "Kalkulator PIT 2026 i 2027",
    description:
      "Podatek z działalności i z etatu: skala, liniowy, ryczałt, zaliczki, zeznanie roczne, wspólne rozliczenie i kwota na rękę.",
    href: "/narzedzia/kalkulator-pit",
    ikona: "kalkulator",
  },
  {
    title: "Porównanie form opodatkowania",
    description:
      "Skala, liniowy i ryczałt obok siebie dla 2026 i 2027: ZUS, zdrowotna, podatek i kwota na rękę dla Twoich liczb.",
    href: "/narzedzia/porownanie-form-opodatkowania",
    ikona: "kalkulator",
  },
  {
    title: "Audyt poczty firmowej",
    description:
      "Sprawdzamy SPF, DKIM i DMARC, czyli czy ktoś może wysyłać maile w Twoim imieniu i czemu Twoje wiadomości trafiają do spamu.",
    href: "/audyt-poczty",
    ikona: "koperta",
  },
  {
    title: "Widoczność w Google",
    pytanie: "Czy Twoja strona nie wypisała się z Google?",
    description:
      "Sprawdzamy trzy miejsca, w których zostaje blokada indeksowania po wersji roboczej strony.",
    href: "/widocznosc-w-google",
    ikona: "oko",
  },
  {
    title: "Panel zwrotów i reklamacji",
    pytanie: "Czego kupujący nie znajdzie o zwrotach?",
    description:
      "Sprawdzamy, czy kupujący znajdzie w sklepie termin zwrotu, formularz i koszt odesłania.",
    href: "/panel-zwrotow",
    ikona: "zwrot",
  },
  {
    title: "Koszt ręcznej obsługi leadów",
    description:
      "Ile miesięcznie kosztuje ręczne przepisywanie leadów, zadania w CRM i ręczne raporty.",
    href: "/koszt-recznej-obslugi-leadow",
    ikona: "kalkulator",
  },
  {
    title: "Audyt CRM",
    description:
      "10 pytań tak/nie. Wynik X/10 + obszar z największym potencjałem automatyzacji. Bez rejestracji, w 3 minuty.",
    href: "/audyt-crm",
    ikona: "lista",
  },
  {
    title: "Automatyzacja vs zatrudnienie",
    pytanie: "Zatrudnić czy zautomatyzować?",
    description:
      "Porównaj koszt miesięcznej ręcznej pracy z kosztem wdrożenia automatyzacji. Cztery liczby i jasna odpowiedź.",
    href: "/strefa-wiedzy/automatyzacja-vs-zatrudnienie#kalkulator",
    ikona: "kalkulator",
  },
];

export const otherTools: Narzedzie[] = [
  {
    title: "Darmowe szablony",
    description:
      "Brief strony internetowej, checklista przed startem strony i checklista KSeF dla małej firmy do pobrania.",
    href: "/szablony",
    ikona: "lista",
  },
  {
    title: "Sprawdź auto przed zakupem",
    description:
      "Wklej link do ogłoszenia, a porównamy cenę z podobnymi ofertami i pokażemy typowe usterki modelu.",
    href: "/sprawdz-auto",
  },
  {
    title: "Ceny energii na jutro",
    description:
      "Ceny energii z PSE na jutro: najtańsze i najdroższe godziny oraz godziny z ceną ujemną.",
    href: "/ceny-energii-jutro",
  },
  {
    title: "Ceny mieszkań od deweloperów",
    description:
      "Mediana ceny ofertowej za metr kwadratowy w miastach, z jawnych danych deweloperów, z liczbą ofert i datą danych.",
    href: "/ceny-mieszkan-deweloperzy",
  },
  {
    title: "Dobór samochodu",
    description:
      "Znajdź idealny segment, nadwozie i moc dla siebie. Odpowiedz na kilka pytań, a algorytm dopasuje najlepsze propozycje.",
    href: "/dobor-samochodu",
    image: "/photos/car-chooser/type-sport.webp",
  },
  {
    title: "Kalkulator kosztów auta",
    description:
      "Oblicz pełny koszt posiadania samochodu: paliwo, ubezpieczenie, serwis, amortyzacja i więcej.",
    href: "/kalkulator-kosztow",
    image: "/photos/car-chooser/type-osobowy.webp",
  },
  {
    title: "Kalkulator podatkowy JDG",
    description:
      "Porównaj skalę podatkową, podatek liniowy i ryczałt ze składkami ZUS i ulgami, z jasną odpowiedzią, co się bardziej opłaca.",
    href: "/kalkulator-podatkowy",
    image: "/photos/tax-calculation/calculator.jpg",
  },
];

/** Ile narzędzi obiecujemy na stronie głównej. */
export const LICZBA_NARZEDZI = businessTools.length;

const GRUPY = SEKCJE.find((x) => x.slug === "narzedzia")!.grupy.filter(
  (g) => g.nazwa !== "Wszystkie narzędzia",
);

/** Grupy kafli na /narzedzia, w kolejności i z nazwami z `lib/sekcje.ts`. */
export const GRUPY_NARZEDZI: string[] = GRUPY.map((g) => g.nazwa);

/** Kalkulator wbudowany w artykuł nie ma własnej pozycji w sekcjach. */
const GRUPA_SPOZA_SEKCJI: Record<string, string> = {
  "/strefa-wiedzy/automatyzacja-vs-zatrudnienie": "Koszt automatyzacji",
};

/** Jedno zdanie pod nazwą grupy na liście narzędzi. */
export const GRUPA_INTRO_NARZEDZI: Record<string, string> = {
  "Strona i poczta":
    "Strona w oczach wyszukiwarki i asystenta AI, certyfikat, poczta firmowa i zasady sklepu.",
  "Firma i rejestry":
    "Publiczne rejestry i Twoje własne liczby: kontrahent, dłużnik, faktura od kuriera, konkurencja w okolicy.",
  "KSeF i e-Doręczenia":
    "Terminy i sprawdzenia przed obowiązkowymi systemami, z listą braków do przekazania księgowej.",
  "Koszt automatyzacji":
    "Ile kosztuje ręczna praca, co podnosi rachunek za automatyzacje i gdzie proces urywa się po drodze.",
  "Dla osób prywatnych":
    "Samochód, podatki i ceny energii: sprawdzenia dla osób prywatnych i jednoosobowych firm.",
};

function grupaNarzedzia(href: string): string | undefined {
  const h = href.split("#")[0];
  return (
    GRUPY.find((g) => g.strony.some((x) => x.href === h))?.nazwa ??
    GRUPA_SPOZA_SEKCJI[h]
  );
}

/** Kafle grupy w kolejności stron z `lib/sekcje.ts`. */
export function narzedziaGrupy(grupa: string): Narzedzie[] {
  const strony = GRUPY.find((g) => g.nazwa === grupa)?.strony ?? [];
  const pozycja = (href: string) => {
    const i = strony.findIndex((x) => x.href === href.split("#")[0]);
    return i === -1 ? strony.length : i;
  };
  // Pozycje działu „Dla osób prywatnych” z katalogu, które nie mają własnej
  // strony narzędzia (ImportRadar), wchodzą na listę jako kafle z katalogu.
  const zKatalogu: Narzedzie[] = PRODUCTS.filter(
    (p) =>
      p.category === "prywatne" &&
      ![...businessTools, ...otherTools].some((n) => n.href === p.href),
  ).map((p) => ({ title: p.name, description: p.tagline, href: p.href }));
  return [...businessTools, ...otherTools, ...zKatalogu]
    .filter((n) => grupaNarzedzia(n.href) === grupa)
    .sort((a, b) => pozycja(a.href) - pozycja(b.href));
}

/**
 * Produkty, które mają na swojej stronie darmowe sprawdzenie, ale nie dostają
 * własnego kafelka, bo uruchamiają dokładnie to samo narzędzie co pozycja
 * wskazana obok. Dwa kafelki z tym samym sprawdzeniem wyglądałyby jak dwa
 * różne narzędzia.
 */
export const NARZEDZIE_WSPOLNE: Record<string, string> = {
  "/sprawdz-kontrahenta": "/sprawdzenie-nip",
  "/wdrozenie-n8n-cena": "/tansze-automatyzacje",
  "/wlasny-crm": "/koszt-recznej-obslugi-leadow",
};
