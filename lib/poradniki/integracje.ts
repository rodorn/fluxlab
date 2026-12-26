import type { Poradnik } from "./typy";

export const poradnikiIntegracje: Poradnik[] = [
  {
    slug: "webhook-co-to-jest",
    tytul: "Webhook: co to jest? Przykład, test curl i HMAC",
    akcent: "Webhook",
    opis: "Webhook to adres, na który aplikacja sama wysyła dane w chwili zdarzenia. Różnica webhook a API, konfiguracja w 5 krokach, test curl i podpis HMAC.",
    lead: "Webhook to adres URL, na który aplikacja sama wysyła dane w chwili zdarzenia. Przykład: sklep po nowym zamówieniu przesyła jego numer do Twojej automatyzacji. Niżej konfiguracja, test i zabezpieczenie.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Webhook a API: kto do kogo dzwoni",
        p: [
          "W zwykłym API (interfejsie programistycznym aplikacji) to Ty wysyłasz zapytanie i pytasz: czy są nowe zamówienia? Przy webhooku odwracasz kierunek: aplikacja nadawcy sama wysyła żądanie HTTP POST na Twój adres, gdy zamówienie powstanie. Nazywa się to też wywołaniem zwrotnym (callback) albo push.",
          "Reakcja następuje po sekundach i nie zużywasz limitu zapytań na puste odpytywania.",
        ],
        tabela: {
          naglowki: ["Cecha", "Odpytywanie (polling)", "Webhook"],
          wiersze: [
            ["Kto inicjuje", "Twoja automatyzacja", "Aplikacja źródłowa"],
            ["Opóźnienie", "Do interwału harmonogramu", "Zwykle sekundy"],
            ["Puste przebiegi", "Tak, większość odpytań nic nie zwraca", "Nie, tylko realne zdarzenia"],
            ["Gdy Twój odbiornik leży", "Dane nadrobisz przy kolejnym odpytaniu", "Zależy od ponowień nadawcy, bywa utrata"],
          ],
        },
      },
      {
        h: "Jak wygląda żądanie webhooka",
        p: [
          "Webhook to zwykłe żądanie HTTP POST z nagłówkami i treścią w formacie JSON. Poniżej typowy przykład zdarzenia o nowym zamówieniu. Nazwy pól różnią się między aplikacjami, ale schemat jest wszędzie podobny: identyfikator zdarzenia, typ, czas i dane właściwe.",
        ],
        lista: [
          `POST /webhook/zamowienia HTTP/1.1`,
          `Content-Type: application/json`,
          `X-Signature: sha256=9f2c...e41`,
          `{"id":"evt_1042","typ":"zamowienie.utworzone","czas":"2026-12-05T09:14:22Z","dane":{"numer":"ZAM/2026/118","kwota":249.00,"waluta":"PLN","email":"anna@example.com"}}`,
        ],
        uwaga: "Pole id zdarzenia zapisz od razu w pamięci: będzie potrzebne do wykrywania duplikatów, gdy nadawca wyśle to samo zdarzenie drugi raz.",
      },
      {
        h: "Konfiguracja w pięciu krokach",
        p: [
          "Kolejność jest taka sama w Zapierze, Make i n8n: najpierw odbiornik, potem nadawca. Pamiętaj, że narzędzia podają dwa adresy, testowy i produkcyjny. W n8n testowy zawiera fragment /webhook-test/, produkcyjny /webhook/ i działa tylko przy aktywnym przepływie.",
        ],
        kroki: [
          "W narzędziu utwórz wyzwalacz typu Webhook (Webhooks by Zapier: Catch Hook, Make: Custom webhook, n8n: węzeł Webhook z metodą POST) i skopiuj wygenerowany adres.",
          "W aplikacji nadawcy znajdź ustawienia webhooków (zwykle Integracje lub Programista), wklej adres i wybierz zdarzenia, które mają być wysyłane.",
          "Wywołaj zdarzenie testowe: dodaj testowe zamówienie albo użyj przycisku Wyślij test u nadawcy.",
          "Sprawdź w narzędziu, że dane doszły, i dopasuj do nich dalsze kroki. Narzędzie zapamiętuje strukturę pierwszego odebranego żądania.",
          "Przełącz na adres produkcyjny, włącz przepływ i wyślij jedno prawdziwe zdarzenie. Dopiero wtedy uznaj konfigurację za gotową.",
        ],
      },
      {
        h: "Test z terminala bez aplikacji nadawcy",
        p: [
          "Gdy nadawca nie ma przycisku testowego albo chcesz odtworzyć błąd, wyślij żądanie ręcznie. Polecenie curl jest dostępne w systemach Linux i macOS oraz w nowszych Windows.",
        ],
        lista: [
          `curl -X POST "https://twoj-adres/webhook/zamowienia" \\`,
          `  -H "Content-Type: application/json" \\`,
          `  -d '{"id":"evt_test_1","typ":"zamowienie.utworzone","dane":{"kwota":10}}'`,
        ],
        uwaga: "Jeśli curl zwraca 404, przy n8n zwykle użyłeś adresu produkcyjnego przy nieaktywnym przepływie albo testowego po wygaśnięciu nasłuchu.",
      },
      {
        h: "Zabezpieczenie: adres jest publiczny",
        p: [
          "Każdy, kto pozna adres, może wysłać na niego dowolne dane. Adresy w narzędziach no-code zawierają długi losowy ciąg, co chroni przed zgadywaniem, ale nie przed wyciekiem z logu albo zrzutu ekranu. Zastosuj co najmniej jedną z poniższych warstw.",
        ],
        lista: [
          "Tajny token: nadawca dodaje nagłówek, na przykład X-Webhook-Token, a pierwszy krok filtruje żądania bez właściwej wartości.",
          "Podpis HMAC: nadawca liczy skrót SHA-256 z treści i wspólnego sekretu, a Ty liczysz go po swojej stronie i porównujesz. Zmiana jednego znaku w treści zmienia podpis. Tak działają webhooki Stripe czy GitHub.",
          "Weryfikacja pola: w pierwszym kroku sprawdź, czy typ zdarzenia i format identyfikatora są takie, jakich oczekujesz, i odrzuć resztę.",
          "Ograniczenie źródeł: jeśli nadawca publikuje zakres adresów IP, dopuść tylko je, na przykład na poziomie serwera pośredniczącego.",
        ],
      },
      {
        h: "Ponowienia i duplikaty: przykład z liczbami",
        p: [
          "Nadawcy zakładają, że odbiorca odpowie kodem 2xx w kilka sekund. Gdy odpowiedź nie przyjdzie, wysyłają to samo zdarzenie ponownie. Typowy harmonogram to kilka prób w odstępach rosnących od minut do godzin, ale konkretne reguły sprawdź w dokumentacji nadawcy.",
          "Przykład: sklep wysyła 200 zdarzeń dziennie, a Twój przepływ wykonuje się 8 sekund i bywa wolniejszy niż limit nadawcy równy 5 sekund. Jeśli 10 procent odpowiedzi przekroczy limit, dostaniesz około 20 ponowień dziennie, czyli 20 potencjalnych duplikatów faktur lub maili. Rozwiązanie to odpowiedź 200 od razu po odebraniu (w n8n tryb odpowiedzi Immediately, w Make moduł Webhook response) oraz sprawdzanie identyfikatora zdarzenia przed zapisem.",
        ],
        uwaga: "Szczegóły wykrywania powtórzeń znajdziesz w poradniku o duplikatach w automatyzacjach.",
      },
    ],
    faq: [
      { q: "Czym webhook różni się od API?", a: "W API Ty wysyłasz zapytanie, gdy chcesz pobrać lub zmienić dane. W webhooku aplikacja sama wysyła dane do Ciebie, gdy coś się wydarzy. W praktyce używa się obu: webhook zgłasza zdarzenie, a API pozwala dociągnąć szczegóły." },
      { q: "Czy webhook jest bezpieczny?", a: "Sam adres jest publiczny, więc bezpieczeństwo zależy od dodatkowych warstw: tajnego tokenu, podpisu HMAC i walidacji pól. Przy podpisie i sprawdzaniu typu zdarzenia ryzyko podszycia jest niewielkie. Nie wpisuj sekretów w sam adres, bo trafiają do logów." },
      { q: "Co zrobić, gdy webhook nie dociera?", a: "Sprawdź, czy przepływ jest aktywny i czy nadawca ma wpisany adres produkcyjny, a nie testowy. Wiele aplikacji pokazuje historię prób z kodami odpowiedzi, a kod 404 lub 5xx wskazuje, po której stronie jest problem. Potem wyślij żądanie ręcznie przez curl." },
      { q: "Czy do webhooków potrzebna jest wiedza programistyczna?", a: "Nie. Zapier, Make i n8n generują gotowy adres i pokazują odebrane dane. Programowanie jest potrzebne dopiero przy weryfikacji podpisu HMAC, choć n8n i Make potrafią ją wykonać w kilku węzłach." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/duplikaty-w-automatyzacjach", tytul: "Duplikaty w automatyzacjach" },
      { href: "/strefa-wiedzy/api-rest-dla-no-code", tytul: "API REST dla osób z no-code" },
      { href: "/strefa-wiedzy/n8n-docker-instalacja", tytul: "n8n w Dockerze" },
      { href: "/n8n", tytul: "Automatyzacje w n8n" },
      { href: "/audyt-crm", tytul: "Darmowy audyt CRM" },
    ],
    cta: { tytul: "Potrzebujesz integracji opartej na webhookach?", opis: "Zaprojektujemy odbiornik z podpisem, ponowieniami i alertami, żeby żadne zdarzenie nie zginęło.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "n8n-docker-instalacja",
    tytul: "n8n na własnym serwerze: instalacja w Dockerze krok po kroku",
    akcent: "instalacja w Dockerze",
    opis: "Postaw n8n na serwerze VPS w Dockerze: polecenie docker run, plik compose z PostgreSQL, HTTPS, klucz szyfrujący i kopie zapasowe. Gotowe konfiguracje.",
    lead: "n8n uruchomisz na własnym serwerze jednym poleceniem, ale produkcyjna instalacja wymaga jeszcze bazy PostgreSQL, adresu HTTPS, klucza szyfrującego i kopii zapasowych. Poniżej kolejne kroki z gotowymi konfiguracjami i listą rzeczy, które najczęściej psują wdrożenie.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co będzie potrzebne",
        p: [
          "n8n to narzędzie do automatyzacji w modelu źródłowo otwartym (z licencją Sustainable Use), które możesz uruchomić samodzielnie. Docker pakuje aplikację z jej zależnościami w kontener, więc instalacja wygląda tak samo na każdym serwerze.",
          "Dla kilkudziesięciu prostych przepływów wystarcza niewielki serwer wirtualny (VPS) z 2 rdzeniami i 2 GB RAM, ale pamięć rośnie z liczbą równoległych wykonań i rozmiarem przetwarzanych plików. Traktuj to jako punkt wyjścia, nie gwarancję.",
        ],
        tabela: {
          naglowki: ["Element", "Minimum", "Uwaga"],
          wiersze: [
            ["System", "Linux z Docker Engine i wtyczką Compose", "Ubuntu LTS lub Debian"],
            ["Pamięć", "2 GB RAM", "Przy plikach i AI więcej"],
            ["Domena", "Rekord A wskazujący na serwer", "Np. n8n.twojadomena.pl"],
            ["Porty", "80 i 443 otwarte", "5678 niedostępny z zewnątrz"],
          ],
        },
      },
      {
        h: "Szybki test jednym poleceniem",
        p: [
          "Zanim zrobisz instalację docelową, sprawdź, czy wszystko działa. Poniższe polecenia tworzą wolumen na dane i uruchamiają n8n na porcie 5678. Dane z wolumenu przetrwają usunięcie kontenera.",
        ],
        lista: [
          `docker volume create n8n_data`,
          `docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n`,
        ],
        uwaga: "Domyślnie n8n zapisuje dane w SQLite. To dobre na test, ale przy większym obciążeniu przejdź na PostgreSQL.",
      },
      {
        h: "Instalacja docelowa: plik docker-compose.yml",
        p: [
          "Compose opisuje cały zestaw w jednym pliku: bazę i n8n. Zapisz poniższą treść w katalogu, na przykład /opt/n8n/docker-compose.yml, a hasła i klucz zmień na własne, losowe wartości.",
        ],
        lista: [
          `services:`,
          `  db:`,
          `    image: postgres:16`,
          `    restart: unless-stopped`,
          `    environment:`,
          `      POSTGRES_USER: n8n`,
          `      POSTGRES_PASSWORD: ZMIEN_HASLO_BAZY`,
          `      POSTGRES_DB: n8n`,
          `    volumes:`,
          `      - db_data:/var/lib/postgresql/data`,
          `  n8n:`,
          `    image: docker.n8n.io/n8nio/n8n`,
          `    restart: unless-stopped`,
          `    ports:`,
          `      - "127.0.0.1:5678:5678"`,
          `    environment:`,
          `      DB_TYPE: postgresdb`,
          `      DB_POSTGRESDB_HOST: db`,
          `      DB_POSTGRESDB_DATABASE: n8n`,
          `      DB_POSTGRESDB_USER: n8n`,
          `      DB_POSTGRESDB_PASSWORD: ZMIEN_HASLO_BAZY`,
          `      N8N_ENCRYPTION_KEY: ZMIEN_NA_DLUGI_LOSOWY_CIAG`,
          `      N8N_HOST: n8n.twojadomena.pl`,
          `      N8N_PROTOCOL: https`,
          `      WEBHOOK_URL: https://n8n.twojadomena.pl/`,
          `      GENERIC_TIMEZONE: Europe/Warsaw`,
          `      TZ: Europe/Warsaw`,
          `    volumes:`,
          `      - n8n_data:/home/node/.n8n`,
          `    depends_on:`,
          `      - db`,
          `volumes:`,
          `  db_data:`,
          `  n8n_data:`,
        ],
      },
      {
        h: "Klucz szyfrujący i adres webhooków",
        p: [
          "N8N_ENCRYPTION_KEY szyfruje zapisane w bazie dane logowania do innych usług. Jeśli go nie ustawisz, n8n wygeneruje własny i zapisze w wolumenie. Wtedy odtworzenie z samej kopii bazy da przepływy, których nie odszyfrujesz. Zapisz klucz w menedżerze haseł, osobno od kopii zapasowych bazy.",
          "WEBHOOK_URL musi wskazywać publiczny adres. Bez niego n8n pokaże w węzłach Webhook adres z localhost, a zewnętrzne aplikacje nie dotrą do Twojej instalacji. To najczęstsza przyczyna pytania, czemu webhook działa w teście, a nie u nadawcy.",
        ],
      },
      {
        h: "HTTPS przez serwer pośredniczący",
        p: [
          "Port 5678 nasłuchuje tylko lokalnie (127.0.0.1), a publiczny ruch przyjmuje serwer pośredniczący z certyfikatem Let's Encrypt. Przykład dla Caddy, który wystawia certyfikat sam:",
        ],
        lista: [
          `n8n.twojadomena.pl {`,
          `    reverse_proxy 127.0.0.1:5678`,
          `}`,
        ],
        uwaga: "Przy nowszych wersjach n8n za serwerem pośredniczącym ustaw też N8N_PROXY_HOPS=1, aby poprawnie rozpoznawał adres klienta. Szczegóły sprawdź w dokumentacji wersji, którą instalujesz.",
      },
      {
        h: "Uruchomienie, aktualizacje i kopie zapasowe",
        kroki: [
          "Uruchom zestaw: cd /opt/n8n && docker compose up -d. Po minucie otwórz adres w przeglądarce i utwórz konto właściciela.",
          "Sprawdź logi: docker compose logs -f n8n. Szukaj komunikatu o nasłuchu na porcie 5678 i braku błędów połączenia z bazą.",
          "Kopia bazy raz dziennie: docker compose exec -T db pg_dump -U n8n n8n | gzip > /backup/n8n-$(date +%F).sql.gz. Przechowuj ją poza serwerem.",
          "Aktualizacja: docker compose pull && docker compose up -d. Przed nią zrób kopię i przeczytaj notatki wydania, bo duże wersje bywają niekompatybilne wstecz.",
          "Test odtworzenia: raz na kwartał przywróć kopię na osobnej maszynie i uruchom jeden przepływ. Kopia, której nie sprawdzono, to tylko przypuszczenie.",
        ],
        p: [
          "Przykład kosztów samodzielnego hostingu: VPS za około 30 do 60 zł miesięcznie (orientacyjnie, zależy od dostawcy) plus Twój czas na aktualizacje i kopie. Jeśli taniej wychodzi Ci abonament chmurowy, a nikt nie chce pilnować serwera, samodzielny hosting nie ma sensu.",
        ],
      },
    ],
    faq: [
      { q: "Czy n8n w Dockerze jest darmowy?", a: "Sam program możesz uruchomić samodzielnie bez opłaty licencyjnej na własny użytek i w firmie, zgodnie z licencją Sustainable Use, która ogranicza głównie odsprzedaż n8n jako usługi. Płacisz za serwer, domenę i swój czas. Warunki przeczytaj w aktualnej licencji." },
      { q: "SQLite czy PostgreSQL?", a: "SQLite wystarcza do testów i kilku lekkich przepływów. Przy większej liczbie wykonań, równoległej pracy i potrzebie solidnych kopii zapasowych wybierz PostgreSQL. Zmiana bazy po fakcie wymaga migracji, więc lepiej zacząć od razu od PostgreSQL." },
      { q: "Co się stanie, gdy zgubię N8N_ENCRYPTION_KEY?", a: "Dane logowania zapisane w n8n staną się nieodczytalne i trzeba będzie je wprowadzić od nowa. Same przepływy zostaną. Dlatego klucz zapisz w menedżerze haseł jeszcze przed pierwszym uruchomieniem." },
      { q: "Jak często aktualizować n8n?", a: "Co kilka tygodni lub gdy wychodzi poprawka bezpieczeństwa, zawsze po kopii bazy. Nie używaj tagu latest bez kontroli: przypięcie konkretnej wersji w pliku compose daje przewidywalne wdrożenia." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/webhook-co-to-jest", tytul: "Webhook: co to jest" },
      { href: "/strefa-wiedzy/monitoring-automatyzacji", tytul: "Monitoring automatyzacji" },
      { href: "/strefa-wiedzy/n8n-zapier-czy-wlasny-serwer", tytul: "n8n, Zapier czy własny serwer" },
      { href: "/wdrozenie-n8n-cena", tytul: "Wdrożenie n8n: cena" },
    ],
    oferta: {
      tytul: "Wdrożenie n8n od 790 zł netto",
      tekst: "Jeden gotowy przepływ od 790 zł. Serwer z kopiami zapasowymi, trzy przepływy i miesiąc opieki: 2 400 zł.",
      href: "/wdrozenie-n8n-cena",
      przycisk: "Wdrożenie n8n: cena i zakres",
    },
    cta: { tytul: "Wolisz, żeby n8n postawił ktoś inny?", opis: "Wdrażamy n8n na Twoim serwerze z kopiami, monitoringiem i pierwszymi przepływami.", href: "/wdrozenie-n8n-cena", przycisk: "Zobacz wdrożenie n8n" },
  },
  {
    slug: "make-pierwszy-scenariusz",
    tytul: "Make: pierwszy scenariusz krok po kroku dla początkujących",
    akcent: "pierwszy scenariusz",
    opis: "Zbuduj w Make pierwszy działający scenariusz: formularz, zapis w arkuszu i mail do klienta. Moduły, mapowanie pól, filtr, test i liczenie operacji.",
    lead: "Scenariusz w Make to łańcuch modułów: wyzwalacz, który odbiera dane, i kolejne kroki, które coś z nimi robią. Poniżej budujesz prosty, realny przypadek: zgłoszenie z formularza trafia do arkusza Google i do skrzynki klienta jako potwierdzenie.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Pojęcia, które trzeba znać przed startem",
        p: [
          "Make (dawniej Integromat) to narzędzie wizualne: moduły ustawiasz jako kółka na płótnie i łączysz strzałkami. Kilka słów pojawia się w każdym szkoleniu, więc zrozum je na początku.",
        ],
        tabela: {
          naglowki: ["Pojęcie", "Znaczenie", "Przykład"],
          wiersze: [
            ["Scenariusz", "Cały przepływ od wyzwalacza do ostatniego kroku", "Obsługa zgłoszenia z formularza"],
            ["Moduł", "Pojedyncza czynność w jednej aplikacji", "Google Sheets: Add a Row"],
            ["Wyzwalacz (trigger)", "Pierwszy moduł, który uruchamia scenariusz", "Custom webhook"],
            ["Bundle", "Jedna porcja danych przechodząca przez moduły", "Jedno zgłoszenie z formularza"],
            ["Operacja", "Jedno wykonanie modułu, jednostka rozliczeń", "Zapis jednego wiersza to 1 operacja"],
          ],
        },
      },
      {
        h: "Założenia ćwiczenia",
        p: [
          "Formularz na stronie wysyła na adres webhooka JSON z polami imie, email i wiadomosc. Scenariusz ma zrobić trzy rzeczy: zapisać zgłoszenie w arkuszu, odrzucić wpisy bez adresu e-mail i wysłać potwierdzenie. Potrzebujesz konta w Make, konta Google i arkusza z nagłówkami w pierwszym wierszu: data, imie, email, wiadomosc.",
        ],
        lista: [
          "Moduł 1: Webhooks, Custom webhook, odbiera zgłoszenie.",
          "Filtr: przepuszcza tylko zgłoszenia, w których pole email istnieje i zawiera znak @.",
          "Moduł 2: Google Sheets, Add a Row, zapisuje dane.",
          "Moduł 3: Gmail lub inny moduł pocztowy, Send an Email, wysyła potwierdzenie.",
        ],
      },
      {
        h: "Budowa scenariusza krok po kroku",
        p: [
          "Całość zajmuje około pół godziny przy pierwszym podejściu. Po każdym module uruchamiaj test, żeby błąd wychodził od razu, a nie na końcu.",
        ],
        kroki: [
          "W zakładce Scenarios wybierz Create a new scenario i kliknij duży plus. Dodaj aplikację Webhooks i moduł Custom webhook.",
          "Kliknij Add, nadaj webhookowi nazwę i skopiuj adres. Moduł zacznie nasłuchiwać i pokaże komunikat o oczekiwaniu na dane.",
          "Wyślij przykładowe zgłoszenie, na przykład poleceniem: curl -X POST ADRES -H \"Content-Type: application/json\" -d '{\"imie\":\"Anna\",\"email\":\"anna@example.com\",\"wiadomosc\":\"Proszę o wycenę\"}'. Make rozpozna strukturę i zapisze pola.",
          "Dodaj moduł Google Sheets, Add a Row. Po autoryzacji konta wybierz arkusz i zakładkę. W polach kolumn wstaw mapowane wartości z modułu 1 (imie, email, wiadomosc), a w kolumnie data funkcję now.",
          "Dodaj moduł wysyłki poczty. W polu Do wstaw email z webhooka, w temacie stały tekst, a w treści imię z webhooka. Mapowanie to wybór pola z listy po lewej, bez pisania kodu.",
          "Kliknij ikonę klucza na linii między modułami 1 i 2, dodaj filtr: pole email, operator Contains, wartość @. Dzięki temu puste zgłoszenia nie zużywają operacji w kolejnych modułach.",
          "Kliknij Run once, wyślij zgłoszenie testowe i obejrzyj dymki z liczbą operacji nad modułami. Sprawdź wiersz w arkuszu i skrzynkę. Gdy wszystko działa, włącz przełącznik harmonogramu (ON).",
        ],
      },
      {
        h: "Operacje: policz, ile to kosztuje",
        p: [
          "Make rozlicza zużycie według wykonań modułów, a w nowszych planach nazywa je kredytami; zasada liczenia jest podobna, a szczegóły i cennik sprawdź w aktualnym planie. Założenie rachunku: 3 moduły w scenariuszu (webhook, zapis, mail), 120 zgłoszeń miesięcznie, z czego 20 odrzuca filtr.",
        ],
        tabela: {
          naglowki: ["Grupa", "Zgłoszeń", "Moduły wykonane", "Operacji"],
          wiersze: [
            ["Poprawne", "100", "3", "300"],
            ["Odrzucone filtrem", "20", "1", "20"],
            ["Razem", "120", "", "320"],
          ],
          podpis: "Rachunek przy założeniu, że każdy moduł zużywa jedną operację na wykonanie.",
        },
        uwaga: "Filtr oszczędza operacje tylko dla modułów po nim. Webhook, który już odebrał dane, zawsze zużył swoją operację.",
      },
      {
        h: "Najczęstsze błędy początkujących",
        p: [
          "Poniższe problemy powtarzają się w niemal każdym pierwszym scenariuszu. Wszystkie da się zdiagnozować, patrząc na dymki z danymi nad modułami po uruchomieniu Run once.",
        ],
        lista: [
          "Pole puste w mapowaniu: test wykonano przed pierwszym odebraniem danych, więc Make nie zna struktury. Wyślij próbkę jeszcze raz.",
          "Scenariusz nie uruchamia się sam: przełącznik harmonogramu jest wyłączony albo wyzwalacz sprawdza dane co 15 minut zgodnie z planem. Webhooki reagują natychmiast.",
          "Błąd autoryzacji Google: połączenie wygasło lub konto nie ma uprawnień do arkusza. Odnów połączenie w ustawieniach modułu.",
          "Zmieniona kolejność lub dopisana kolumna w arkuszu: odśwież moduł, żeby Make pobrał nowe nagłówki.",
          "Brak obsługi błędu: pojedyncza awaria zatrzymuje scenariusz. Dodaj w module obsługę błędu (Add error handler) i powiadomienie.",
        ],
      },
      {
        h: "Co zrobić po pierwszym scenariuszu",
        p: [
          "Rozbuduj ćwiczenie o moduł Router, który rozdziela zgłoszenia na ścieżki, na przykład zapytania o wycenę do handlowca, a pozostałe do wsparcia. Dodaj powiadomienie na komunikator o błędach. Dopiero potem podłączaj dane klientów lub płatności, bo błąd w takim scenariuszu kosztuje realnie.",
          "Gdy liczba operacji zaczyna rosnąć, porównaj koszt z alternatywami w poradniku o kosztach automatyzacji. Przy większych wolumenach i danych wrażliwych rozważ n8n na własnym serwerze.",
        ],
      },
    ],
    faq: [
      { q: "Czy Make jest darmowy?", a: "Make ma darmowy plan z ograniczoną liczbą operacji miesięcznie i dłuższym interwałem harmonogramu. Do nauki i prostych scenariuszy wystarcza. Aktualne limity sprawdź w cenniku, bo zmieniają się częściej niż zasady działania narzędzia." },
      { q: "Czym Make różni się od Zapiera?", a: "Make jest wizualny i pozwala na rozgałęzienia, pętle oraz przetwarzanie tablic na płótnie, a Zapier prowadzi liniowo krok po kroku. Make zwykle bywa tańszy przy złożonych przepływach, ale ma wyższy próg wejścia. Porównanie znajdziesz w osobnym poradniku." },
      { q: "Co się dzieje, gdy moduł zwróci błąd?", a: "Domyślnie scenariusz zatrzymuje się, a dane trafiają do niedokończonych wykonań, które możesz ponowić po poprawce. Dla ważnych przepływów dodaj obsługę błędu: ponowienie, ścieżkę zapasową i alert." },
      { q: "Ile modułów może mieć scenariusz?", a: "Technicznie bardzo dużo, ale praktycznie warto trzymać scenariusze krótkie, po kilkanaście modułów. Długie przepływy dziel na kilka powiązanych webhookami, bo łatwiej je testować i naprawiać." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/zapier-vs-make", tytul: "Zapier czy Make" },
      { href: "/strefa-wiedzy/make-vs-n8n", tytul: "Make czy n8n" },
      { href: "/strefa-wiedzy/webhook-co-to-jest", tytul: "Webhook: co to jest" },
      { href: "/strefa-wiedzy/koszt-automatyzacji-zadania-operacje", tytul: "Koszt automatyzacji" },
    ],
    cta: { tytul: "Chcesz, żeby scenariusze pracowały bez Twojej obsługi?", opis: "Projektujemy i wdrażamy automatyzacje w Make, n8n i Zapierze razem z alertami o błędach.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "klucz-api-czy-oauth",
    tytul: "Klucz API czy OAuth 2.0: jak bezpiecznie łączyć aplikacje",
    akcent: "Klucz API czy OAuth 2.0",
    opis: "Klucz API, token Bearer czy OAuth 2.0? Różnice, zakresy uprawnień, przechowywanie sekretów i kiedy co wybrać przy integracjach i automatyzacjach.",
    lead: "Klucz API to jeden sekret, który daje dostęp do konta, a OAuth 2.0 daje aplikacji ograniczone uprawnienia w imieniu użytkownika, bez ujawniania hasła. Wybór wpływa na to, co się stanie, gdy sekret wycieknie. Poniżej porównanie i zasady przechowywania.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dwa sposoby udowodnienia, kim jesteś",
        p: [
          "Każde API musi wiedzieć, kto wysyła zapytanie i co mu wolno. Najprostszy mechanizm to klucz API: długi ciąg znaków wygenerowany w panelu usługi, który wklejasz do narzędzia. Kto go ma, ma dostęp, zwykle taki sam jak właściciel konta.",
          "OAuth 2.0 to protokół, w którym użytkownik zatwierdza dostęp na stronie usługi (okno Zezwól aplikacji X na odczyt kontaktów), a aplikacja dostaje token z określonym zakresem i czasem ważności. Hasło nigdy do aplikacji nie trafia.",
        ],
        tabela: {
          naglowki: ["Cecha", "Klucz API", "OAuth 2.0"],
          wiersze: [
            ["Konfiguracja", "Skopiuj i wklej", "Rejestracja aplikacji, zgoda w przeglądarce"],
            ["Zakres uprawnień", "Często całe konto", "Dokładnie wskazane zakresy (scopes)"],
            ["Ważność", "Bezterminowo do odwołania", "Token krótkotrwały i odnawiany"],
            ["Cofnięcie dostępu", "Usunięcie klucza", "Odebranie zgody lub unieważnienie tokenu"],
            ["Typowe użycie", "Skrypt, integracja serwerowa", "Aplikacje działające za użytkownika"],
          ],
        },
      },
      {
        h: "Jak wygląda uwierzytelnienie w nagłówku",
        p: [
          "W obu przypadkach sekret zwykle wędruje w nagłówku Authorization. Różni się nazwa schematu i pochodzenie wartości. Niektóre API przyjmują klucz w osobnym nagłówku, na przykład X-API-Key, a bywa, że w adresie, co jest najgorszym wariantem, bo adresy trafiają do logów serwerów i historii.",
        ],
        lista: [
          `Authorization: Bearer eyJhbGciOi...   (token dostępowy OAuth lub token statyczny)`,
          `X-API-Key: twoj_tajny_klucz           (klucz API w dedykowanym nagłówku)`,
          `Authorization: Basic YWRtaW46aGFzbG8=  (login i hasło zakodowane Base64, nie szyfrowane)`,
        ],
        uwaga: "Base64 to kodowanie, nie zabezpieczenie: każdy odczyta zawartość w sekundę. Basic wymaga HTTPS.",
      },
      {
        h: "Jak działa OAuth 2.0 w automatyzacji",
        p: [
          "Gdy w Zapierze, Make lub n8n klikasz Połącz z kontem Google, uruchamia się przepływ kodu autoryzacyjnego (authorization code). Narzędzie przekierowuje Cię do usługi, Ty zatwierdzasz zakres, a usługa przekazuje kod wymieniany na token dostępowy i token odświeżający.",
        ],
        kroki: [
          "Narzędzie otwiera stronę zgody usługi z wymienionymi zakresami, na przykład tylko odczyt arkuszy.",
          "Zatwierdzasz zgodę, a usługa odsyła kod jednorazowy na adres zwrotny narzędzia.",
          "Narzędzie wymienia kod na token dostępowy (żyje zwykle od minut do godziny) i token odświeżający (żyje dłużej).",
          "Gdy token dostępowy wygaśnie, narzędzie samo pobiera nowy z użyciem tokenu odświeżającego. Ty tego nie widzisz.",
          "Gdy zgoda zostanie odebrana albo zmieni się hasło lub polityka, odświeżanie przestaje działać, a automatyzacja zgłasza błąd 401 i wymaga ponownego połączenia.",
        ],
      },
      {
        h: "Przykład: co wycieknie w obu wariantach",
        p: [
          "Założenie: sklep ma integrację z systemem magazynowym. Wariant A: klucz API z pełnym dostępem do konta. Wariant B: token OAuth z zakresem tylko do odczytu stanów i zapisu rezerwacji.",
          "Gdy ktoś przechwyci klucz w wariancie A, może odczytać dane klientów, zmienić ceny i usunąć produkty, dopóki nie odwołasz klucza. W wariancie B atakujący ogranicza się do zakresu tokenu, a po jego wygaśnięciu traci dostęp bez Twojej reakcji. Ten rachunek jest powodem, dla którego warto wybierać najwęższy dostępny zakres, nawet gdy OAuth wymaga więcej konfiguracji.",
        ],
        uwaga: "Jeśli usługa oferuje klucze z ograniczonymi uprawnieniami (restricted keys), użyj ich zamiast klucza głównego.",
      },
      {
        h: "Zasady przechowywania sekretów",
        p: [
          "Większość wycieków nie wynika z włamania, tylko z pomyłki: klucz w arkuszu, w zrzucie ekranu albo w repozytorium. Poniższe zasady zmniejszają to ryzyko niewielkim kosztem.",
        ],
        lista: [
          "Nigdy nie wpisuj kluczy do formułek, nazw węzłów, komentarzy ani arkuszy współdzielonych. Używaj magazynu danych logowania w narzędziu (Credentials w n8n, Connections w Make).",
          "Osobny klucz na każdą integrację i środowisko. Wyciek jednego nie zmusza do zmiany wszystkich, a w panelu widać, który klucz robi nietypowy ruch.",
          "Dodaj do nazwy klucza datę i właściciela, na przykład make-sklep-2026-12-pawel, a w kalendarzu zaplanuj rotację co 6 do 12 miesięcy.",
          "Gdy klucz trafił do repozytorium, czatu lub zrzutu ekranu, uznaj go za ujawniony i wymień od razu. Usunięcie wiadomości nie wystarcza.",
          "Nie przesyłaj kluczy mailem. Użyj menedżera haseł z udostępnianiem.",
        ],
      },
      {
        h: "Kiedy co wybrać",
        p: [
          "Wybieraj OAuth, gdy aplikacja działa w imieniu konkretnych użytkowników (kalendarze, skrzynki, dyski) albo gdy usługa tego wymaga. Klucz API wybieraj dla integracji serwerowych między Twoimi systemami, jeśli ma ograniczony zakres i można go szybko odwołać. Wiele usług oferuje trzeci wariant, OAuth client credentials, czyli token dla aplikacji bez udziału użytkownika. To dobry kompromis dla integracji maszyna z maszyną.",
          "Gdy pojawia się błąd 401 lub 403 po tygodniach poprawnej pracy, zajrzyj do poradnika o błędach integracji. Najczęściej wygasł token albo zmieniono zakres uprawnień.",
        ],
      },
    ],
    faq: [
      { q: "Czy klucz API jest mniej bezpieczny niż OAuth?", a: "Nie z natury, ale zwykle daje szersze uprawnienia i żyje dłużej, więc skutki wycieku są większe. Klucz z wąskimi uprawnieniami, przechowywany poprawnie i regularnie wymieniany, bywa wystarczający dla integracji serwerowej. OAuth jest lepszy tam, gdzie działasz w imieniu użytkowników." },
      { q: "Co to jest token odświeżający?", a: "To drugi, dłużej żyjący token, który służy wyłącznie do pobrania nowego tokenu dostępowego. Dzięki niemu aplikacja nie prosi Cię o zgodę przy każdym wygaśnięciu. Jeśli się zdezaktualizuje, automatyzacja przestaje działać i trzeba połączyć konto ponownie." },
      { q: "Co to są zakresy (scopes) w OAuth?", a: "To lista uprawnień, o które prosi aplikacja, na przykład odczyt arkuszy bez prawa do ich zmiany. Użytkownik widzi je na ekranie zgody. Prosząc tylko o niezbędne zakresy, ograniczasz skutki ewentualnego wycieku." },
      { q: "Co zrobić, gdy klucz API wyciekł?", a: "Odwołaj go w panelu usługi, wygeneruj nowy i zaktualizuj dane logowania w narzędziach. Następnie sprawdź w logach usługi, czy nie było nietypowych zapytań w okresie, gdy klucz był ujawniony." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/bledy-api-401-403-429", tytul: "Błędy 401, 403, 429 w integracjach" },
      { href: "/strefa-wiedzy/api-rest-dla-no-code", tytul: "API REST dla osób z no-code" },
      { href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto", tytul: "Integracje API w firmie" },
      { href: "/automatyzacja-procesow-biznesowych", tytul: "Automatyzacja procesów biznesowych" },
    ],
    cta: { tytul: "Masz integracje z kluczami w arkuszach i mailach?", opis: "Przejrzymy sposób łączenia aplikacji i uporządkujemy dostępy, zakresy oraz rotację kluczy.", href: "#formularz", przycisk: "Zapytaj o wycenę" },
  },
  {
    slug: "limity-api-rate-limit",
    tytul: "Limity API (rate limit) i ponawianie zapytań w automatyzacjach",
    akcent: "Limity API",
    opis: "Co oznacza błąd 429, jak czytać nagłówki limitów i jak ponawiać zapytania z rosnącym odstępem. Rachunek dla 1000 rekordów oraz ustawienia w n8n i Make.",
    lead: "Limit API (rate limit) to maksymalna liczba zapytań, jaką usługa przyjmie w określonym czasie. Po jego przekroczeniu zwraca błąd 429 i prosi o odczekanie. Automatyzacja, która tego nie obsługuje, gubi dane przy pierwszym większym imporcie.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Jak usługi ograniczają ruch",
        p: [
          "Limity chronią serwer przed przeciążeniem i nadużyciami. Wartości są różne dla każdej usługi i planu, więc zawsze szukaj ich w dokumentacji (sekcja Rate limits). Poniżej typowe rodzaje ograniczeń, z którymi spotkasz się w integracjach.",
        ],
        tabela: {
          naglowki: ["Rodzaj limitu", "Jak działa", "Skutek w automatyzacji"],
          wiersze: [
            ["Na minutę lub sekundę", "Okno czasowe, np. 100 zapytań na minutę", "Błąd 429 przy imporcie i pętlach"],
            ["Dzienny lub miesięczny", "Pula zapytań na dobę lub okres rozliczeniowy", "Zatrzymanie do odnowienia puli"],
            ["Współbieżność", "Maks. liczba zapytań naraz", "Błędy, gdy kilka przepływów działa równocześnie"],
            ["Na endpoint", "Osobne limity dla zapisu i odczytu", "Zapis blokuje się wcześniej niż odczyt"],
          ],
        },
        uwaga: "Limity działają zwykle na klucz lub konto, więc kilka Twoich przepływów dzieli jedną pulę.",
      },
      {
        h: "Jak rozpoznać, że trafiłeś na limit",
        p: [
          "Odpowiedź ma kod 429 (Too Many Requests). Dobrze zaprojektowane API dodaje nagłówek Retry-After z liczbą sekund do odczekania albo datą. Często pojawiają się też nagłówki informujące o stanie puli. Ich nazwy nie są ujednolicone, więc sprawdź dokumentację konkretnej usługi.",
        ],
        lista: [
          `HTTP/1.1 429 Too Many Requests`,
          `Retry-After: 30`,
          `X-RateLimit-Limit: 100`,
          `X-RateLimit-Remaining: 0`,
          `X-RateLimit-Reset: 1796462460`,
        ],
        uwaga: "Część usług zamiast 429 zwraca 403 lub 503 z komunikatem w treści. Gdy błąd znika po minucie przerwy, to prawie na pewno limit.",
      },
      {
        h: "Przykład: import 1000 rekordów",
        p: [
          "Założenia: chcesz wysłać do CRM 1000 kontaktów, limit usługi wynosi 100 zapytań na minutę, a każdy kontakt to osobne zapytanie. Bez kontroli przepływ wyśle wszystkie w kilkanaście sekund i około 900 zapytań dostanie 429.",
        ],
        tabela: {
          naglowki: ["Wariant", "Zapytań", "Minimalny czas", "Uwagi"],
          wiersze: [
            ["Bez ograniczania", "1000 (ok. 900 odrzuconych)", "kilkanaście sekund", "Utrata danych lub chaos ponowień"],
            ["Odstęp 0,7 s", "1000", "około 12 minut", "Bezpiecznie poniżej 100 na minutę"],
            ["Endpoint zbiorczy po 50", "20", "poniżej minuty", "Najlepszy, jeśli API go oferuje"],
          ],
          podpis: "Rachunek: 1000 zapytań przy 100 na minutę daje co najmniej 10 minut, a odstęp 0,7 s zostawia zapas około 15 procent.",
        },
      },
      {
        h: "Ponawianie z rosnącym odstępem",
        p: [
          "Gdy dostaniesz 429 lub 5xx, ponów zapytanie po odczekaniu, ale nie od razu i nie w stałym rytmie. Zalecany wzorzec to exponential backoff: odstęp rośnie dwukrotnie przy każdej próbie, a do tego dodaje się losowe odchylenie (jitter), by wiele przepływów nie ponawiało w tej samej sekundzie. Jeśli odpowiedź zawiera Retry-After, ta wartość ma pierwszeństwo.",
        ],
        tabela: {
          naglowki: ["Próba", "Odczekanie bazowe", "Z jitterem (przykład)"],
          wiersze: [
            ["1", "1 s", "0,8 do 1,2 s"],
            ["2", "2 s", "1,6 do 2,4 s"],
            ["3", "4 s", "3,2 do 4,8 s"],
            ["4", "8 s", "6,4 do 9,6 s"],
            ["5", "16 s", "Po tej próbie zgłoś błąd"],
          ],
        },
        uwaga: "Ponawiaj tylko 429, 5xx i błędy sieci. Zapytania z kodem 400, 401, 403 i 404 nie naprawią się same i ponawianie jedynie zużyje limit.",
      },
      {
        h: "Ustawienia w narzędziach no-code",
        p: [
          "Każde z trzech narzędzi ma mechanizmy do ograniczania tempa. Nazwy opcji różnią się wersją, więc szukaj odpowiedników w swoim interfejsie.",
        ],
        lista: [
          "n8n: węzeł HTTP Request ma w opcjach Batching (liczba elementów w paczce i odstęp w milisekundach) oraz ustawienia Retry On Fail z liczbą prób i czasem oczekiwania. Do pętli użyj Loop Over Items z węzłem Wait.",
          "Make: moduł Sleep wstawiony w pętli, a w obsłudze błędu dyrektywa Break z automatycznym ponowieniem po zadanym czasie. Dla wielu rekordów użyj modułu zbiorczego (Bulk), jeśli aplikacja go ma.",
          "Zapier: krok Delay by Zapier między akcjami i ponawianie kroków, które platforma wykonuje automatycznie przy niektórych błędach. Przy imporcie lepiej podzielić dane na mniejsze serie.",
        ],
      },
      {
        h: "Jak zmniejszyć liczbę zapytań",
        kroki: [
          "Zamień odpytywanie na webhooki, gdy usługa je oferuje. Puste zapytania zjadają limit.",
          "Pobieraj tylko zmiany od ostatniego uruchomienia (parametr updated_since lub kursor) zamiast całej listy.",
          "Używaj endpointów zbiorczych (bulk) i paginacji z największym dozwolonym rozmiarem strony.",
          "Cache'uj dane, które rzadko się zmieniają, na przykład słownik kategorii, i odświeżaj je raz na dobę.",
          "Rozłóż harmonogramy: nie uruchamiaj wszystkich przepływów o pełnej godzinie.",
        ],
        p: [
          "Po tych zmianach policz zużycie w skali doby i porównaj z limitem. Zapas rzędu 30 procent wystarczy na wzrost ruchu i sporadyczne ponowienia.",
        ],
      },
    ],
    faq: [
      { q: "Co oznacza błąd 429?", a: "To odpowiedź usługi, że wysłano zbyt wiele zapytań w krótkim czasie. Poczekaj tyle, ile wskazuje nagłówek Retry-After, i ponów. Jeśli nagłówka brak, zastosuj rosnący odstęp od 1 do 16 sekund." },
      { q: "Czy mogę wykupić wyższy limit?", a: "Wiele usług ma wyższe progi w droższych planach lub na zapytanie do wsparcia dla zweryfikowanych klientów. Najpierw zmniejsz liczbę zapytań, bo to zwykle tańsze od zmiany planu. Warunki sprawdź w dokumentacji usługi." },
      { q: "Ile razy ponawiać zapytanie?", a: "Zwykle od 3 do 5 prób z rosnącym odstępem wystarcza na chwilowe przeciążenie. Po ostatniej nieudanej próbie zapisz rekord do kolejki błędów i wyślij alert, zamiast ponawiać w nieskończoność." },
      { q: "Czy ponawianie może stworzyć duplikaty?", a: "Tak, jeśli pierwsze zapytanie jednak się powiodło, a Ty nie dostałeś odpowiedzi. Dlatego zapytania zapisujące dane zabezpiecz kluczem idempotentności lub sprawdzaniem istnienia rekordu." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/bledy-api-401-403-429", tytul: "Błędy 401, 403, 429 w integracjach" },
      { href: "/strefa-wiedzy/duplikaty-w-automatyzacjach", tytul: "Duplikaty w automatyzacjach" },
      { href: "/strefa-wiedzy/monitoring-automatyzacji", tytul: "Monitoring automatyzacji" },
      { href: "/n8n", tytul: "Automatyzacje w n8n" },
    ],
    cta: { tytul: "Import lub synchronizacja ciągle się wywraca?", opis: "Zbudujemy integrację z kolejką, kontrolą tempa i ponawianiem, która przetrwa duże wolumeny.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "duplikaty-w-automatyzacjach",
    tytul: "Duplikaty w automatyzacjach: idempotentność i deduplikacja",
    akcent: "idempotentność",
    opis: "Skąd biorą się duplikaty w automatyzacjach i jak im zapobiegać: klucz idempotentności, upsert, unikalne pola. Przykłady w n8n, Make i Zapierze.",
    lead: "Duplikat w automatyzacji to ten sam kontakt, ta sama faktura lub ten sam mail zapisany dwa razy. Powstaje, gdy źródło wysyła zdarzenie ponownie albo przepływ uruchomi się dwukrotnie. Rozwiązaniem jest idempotentność: wykonanie operacji drugi raz nie zmienia wyniku.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Skąd biorą się duplikaty",
        p: [
          "Duplikaty rzadko wynikają z błędu programisty. Najczęściej są zwykłą cechą rozproszonych systemów: nadawca woli wysłać zdarzenie dwa razy niż wcale. Ta zasada nazywa się dostarczeniem co najmniej raz (at-least-once) i obowiązuje w większości webhooków oraz kolejek.",
        ],
        tabela: {
          naglowki: ["Przyczyna", "Mechanizm", "Rozpoznanie"],
          wiersze: [
            ["Ponowienie webhooka", "Odbiorca nie odpowiedział w limicie czasu, więc nadawca wysyła ponownie", "Te same id zdarzenia, odstęp sekund lub minut"],
            ["Nakładające się odpytywania", "Poprzednie uruchomienie jeszcze trwa, a kolejne pobiera te same rekordy", "Rekordy z tym samym id w dwóch uruchomieniach"],
            ["Ręczne ponowienie", "Przepływ zatrzymał się w połowie i uruchomiono go od początku", "Połowa rekordów dwukrotnie"],
            ["Podwójne kliknięcie", "Klient dwa razy wysyła formularz", "Zgłoszenia z odstępem poniżej kilku sekund"],
            ["Dwa źródła tych samych danych", "Ten sam lead z formularza i z reklamy", "Ten sam e-mail, różne identyfikatory"],
          ],
        },
      },
      {
        h: "Idempotentność w praktyce",
        p: [
          "Operacja jest idempotentna, gdy wielokrotne wykonanie daje taki sam skutek jak jednokrotne. Zapis typu ustaw status zamówienia na opłacone jest idempotentny. Zapis typu dodaj fakturę nie jest, dopóki nie sprawdzisz, czy faktura już istnieje.",
          "Niektóre API pozwalają przekazać klucz idempotentności w nagłówku. Serwer zapamiętuje klucz przez określony czas i na powtórzone żądanie z tym samym kluczem zwraca wynik pierwszego, bez ponownego wykonania. Tak działają na przykład interfejsy płatnicze.",
        ],
        lista: [
          `POST /v1/faktury HTTP/1.1`,
          `Authorization: Bearer TWOJ_TOKEN`,
          `Idempotency-Key: zam-2026-118-faktura`,
          `Content-Type: application/json`,
          `{"zamowienie":"ZAM/2026/118","kwota":249.00}`,
        ],
        uwaga: "Klucz buduj z danych zdarzenia (numer zamówienia plus rodzaj operacji), a nie z losowego ciągu. Losowy klucz przy ponowieniu będzie inny i niczego nie zabezpieczy.",
      },
      {
        h: "Cztery strategie, od najlepszej",
        p: [
          "Wybierz pierwszą, którą pozwala Twój system docelowy. Im niżej na liście, tym więcej pracy po stronie automatyzacji i tym większe ryzyko luki.",
        ],
        kroki: [
          "Unikalne ograniczenie w bazie lub aplikacji docelowej: pole e-mail lub numer zamówienia oznaczone jako unikalne. Drugi zapis kończy się błędem 409 lub odrzuceniem, które możesz zignorować.",
          "Upsert (update or insert): jedno polecenie, które aktualizuje rekord, jeśli istnieje, a w przeciwnym razie tworzy. Wiele CRM ma operację Create or Update po adresie e-mail.",
          "Klucz idempotentności w nagłówku, jeśli API go obsługuje.",
          "Sprawdzenie przed zapisem: najpierw wyszukaj rekord po kluczu naturalnym, potem utwórz, gdy nic nie znaleziono. To najsłabsza metoda, bo dwa równoległe uruchomienia mogą oba nie znaleźć rekordu i oba go utworzyć.",
        ],
      },
      {
        h: "Gdzie trzymać pamięć o przetworzonych zdarzeniach",
        p: [
          "Gdy system docelowy nie pomaga, automatyzacja musi pamiętać, co już przetworzyła. Wybór miejsca zależy od narzędzia i wolumenu.",
        ],
        lista: [
          "n8n: węzeł Remove Duplicates potrafi odfiltrować elementy już widziane w poprzednich uruchomieniach według wybranego pola. Dla większych wolumenów zapisuj identyfikatory w tabeli bazy danych i sprawdzaj je węzłem bazy.",
          "Make: magazyn danych (Data store) z kluczem równym identyfikatorowi zdarzenia. Moduł Get a record w filtrze odrzuca zdarzenia, które już tam są, a po przetworzeniu dodajesz rekord.",
          "Zapier: krok Storage by Zapier lub akcja Find or Create w aplikacji docelowej. Dla prostych przypadków wystarcza filtr, który kończy Zap, gdy znaleziono istniejący rekord.",
          "Własna baza: tabela z kolumną id jako kluczem głównym. Zapis do niej jako pierwszy krok działa też jak blokada przed wyścigiem równoległych uruchomień.",
        ],
        uwaga: "Ustaw czas życia wpisów, na przykład 30 dni, żeby pamięć zdarzeń nie rosła bez końca.",
      },
      {
        h: "Przykład: koszt jednego duplikatu",
        p: [
          "Założenia: sklep przyjmuje 200 zamówień dziennie, a webhook płatności jest ponawiany w 3 procentach przypadków, bo przepływ odpowiada wolno. To 6 ponowień dziennie, około 180 miesięcznie. Każde ponowienie bez zabezpieczenia wystawia drugą fakturę i wysyła drugi mail.",
          "Jeśli obsługa jednego błędnego dokumentu (korekta, wyjaśnienie, kontakt z klientem) zajmuje 15 minut, to przy stawce 150 zł za godzinę kosztuje około 37,50 zł. Razem miesięcznie wychodzi 180 razy 37,50, czyli 6750 zł. Zabezpieczenie kluczem zamówienia zajmuje godzinę lub dwie pracy i usuwa problem w całości. To przykład rachunku z założeniami, nie wynik dla Twojej firmy.",
        ],
      },
      {
        h: "Jak sprawdzić, czy masz problem",
        kroki: [
          "Wyeksportuj rekordy z ostatnich 30 dni z docelowego systemu i policz wystąpienia identyfikatora lub e-maila.",
          "Zestaw zdarzenia po stronie źródła z rekordami po stronie celu: różnica wskazuje, gdzie powstaje nadmiar.",
          "Obejrzyj historię wykonań i szukaj dwóch uruchomień z tym samym wejściem w odstępie krótszym niż minuta.",
          "Wprowadź zabezpieczenie, a po tygodniu powtórz zliczanie. Liczba duplikatów powinna spaść do zera.",
        ],
        p: [
          "Przy okazji sprawdź też drugą stronę problemu: zdarzenia zgubione. Idempotentne ponawianie jest bezpieczne właśnie dlatego, że pozwala ponawiać bez obaw.",
        ],
      },
    ],
    faq: [
      { q: "Co znaczy idempotentny?", a: "Operacja idempotentna daje ten sam wynik, niezależnie od tego, czy wykonasz ją raz, czy kilka razy. Ustawienie statusu na opłacone jest idempotentne, a dodanie nowej faktury nie jest. Cel w integracjach to zamiana drugiego rodzaju w pierwszy." },
      { q: "Czy filtr po e-mailu wystarczy jako deduplikacja?", a: "W prostych przypadkach tak, ale ten sam e-mail bywa zapisany inaczej (wielkie litery, spacje), a dwa równoległe uruchomienia mogą oba przejść sprawdzenie. Normalizuj wartość (małe litery, przycięcie spacji) i, jeśli to możliwe, wymuś unikalność po stronie bazy." },
      { q: "Jak długo przechowywać identyfikatory przetworzonych zdarzeń?", a: "Dłużej niż trwa okno ponowień nadawcy. Zwykle 7 do 30 dni wystarcza, a dla płatności i dokumentów księgowych dłużej, zgodnie z Twoimi procedurami. Starsze wpisy możesz kasować automatycznie." },
      { q: "Czy duplikaty mogą powstać przy ręcznym uruchomieniu przepływu?", a: "Tak, szczególnie gdy ponawiasz przepływ, który zatrzymał się w połowie. Bez deduplikacji pierwsze rekordy zostaną przetworzone drugi raz. Dlatego deduplikację traktuj jako część każdego przepływu zapisującego dane, a nie jako dodatek." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/webhook-co-to-jest", tytul: "Webhook: co to jest" },
      { href: "/strefa-wiedzy/limity-api-rate-limit", tytul: "Limity API i ponawianie" },
      { href: "/strefa-wiedzy/monitoring-automatyzacji", tytul: "Monitoring automatyzacji" },
      { href: "/automatyzacja-leadow-crm", tytul: "Automatyzacja leadów i CRM" },
    ],
    cta: { tytul: "Masz w CRM podwójne kontakty lub faktury?", opis: "Znajdziemy źródło duplikatów i wdrożymy deduplikację po stronie integracji, zanim zepsują raporty.", href: "/automatyzacja-leadow-crm", przycisk: "Zobacz automatyzację leadów" },
  },
  {
    slug: "bledy-api-401-403-429",
    tytul: "Błędy 401, 403, 404, 429 i 500 w integracjach: diagnoza",
    akcent: "Błędy 401, 403, 404, 429 i 500",
    opis: "Co znaczą kody 400, 401, 403, 404, 409, 422, 429 i 5xx w integracjach, jak je diagnozować krok po kroku i które błędy wolno ponawiać, a które nie.",
    lead: "Kod odpowiedzi HTTP mówi, po której stronie jest problem: 4xx to błąd zapytania lub uprawnień, 5xx to błąd serwera. Poniżej tabela najczęstszych kodów, kolejność diagnozy i zasady ponawiania, które oszczędzają godziny szukania.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co mówi kod odpowiedzi",
        p: [
          "Każda odpowiedź HTTP ma trzycyfrowy kod. Pierwsza cyfra wskazuje klasę: 2xx to sukces, 4xx to błąd po stronie wysyłającego, 5xx to błąd po stronie serwera. W narzędziach no-code kod widzisz w szczegółach nieudanego kroku, często w polu Status code.",
        ],
        tabela: {
          naglowki: ["Kod", "Nazwa", "Najczęstsza przyczyna", "Ponawiać?"],
          wiersze: [
            ["400", "Bad Request", "Błędny format JSON, brak wymaganego pola", "Nie, popraw dane"],
            ["401", "Unauthorized", "Brak, błędny lub wygasły klucz bądź token", "Nie, odnów dostęp"],
            ["403", "Forbidden", "Uwierzytelniony, ale bez uprawnień do zasobu", "Nie, zmień uprawnienia"],
            ["404", "Not Found", "Zły adres lub identyfikator, usunięty zasób", "Nie, sprawdź adres"],
            ["409", "Conflict", "Zasób już istnieje lub konflikt wersji", "Nie, to sygnał duplikatu"],
            ["422", "Unprocessable Entity", "Dane poprawne składniowo, ale niezgodne z regułami", "Nie, popraw wartości"],
            ["429", "Too Many Requests", "Przekroczony limit zapytań", "Tak, po odczekaniu"],
            ["500", "Internal Server Error", "Awaria po stronie usługi", "Tak, kilka razy"],
            ["502, 503, 504", "Bad Gateway, Unavailable, Timeout", "Przeciążenie, przerwa serwisowa", "Tak, z odstępem"],
          ],
        },
      },
      {
        h: "401 czy 403: różnica, która oszczędza czas",
        p: [
          "401 oznacza, że usługa nie wie, kim jesteś: klucz jest błędny, wygasł albo nie został wysłany. 403 oznacza, że wie, kim jesteś, ale to Ci nie wolno. Pierwszy przypadek naprawiasz odnowieniem dostępu, drugi zmianą ról lub zakresów.",
        ],
        lista: [
          "401 po tygodniach poprawnej pracy: najczęściej wygasł token OAuth, zmieniono hasło lub odwołano klucz. Połącz konto ponownie.",
          "401 od pierwszego uruchomienia: sprawdź literówkę w kluczu, brakujące słowo Bearer, ukryte spacje i to, czy używasz klucza testowego z adresem produkcyjnym.",
          "403 przy odczycie: konto integracyjne nie ma roli dającej dostęp, albo token nie zawiera potrzebnego zakresu.",
          "403 z komunikatem o adresie IP lub regionie: usługa ogranicza dostęp do listy adresów, a Twoje narzędzie wychodzi z innego.",
        ],
        uwaga: "Niektóre API zwracają 404 zamiast 403 dla zasobów, do których nie masz dostępu, żeby nie ujawniać ich istnienia.",
      },
      {
        h: "Diagnoza w pięciu krokach",
        kroki: [
          "Odczytaj kod i treść odpowiedzi. Treść zwykle zawiera pole message lub error z konkretną przyczyną, a narzędzia no-code potrafią ją ukryć w szczegółach kroku.",
          "Powtórz zapytanie poza narzędziem, aby odciąć wpływ konfiguracji automatyzacji. Przykład poniżej pokazuje też nagłówki odpowiedzi.",
          "Porównaj adres, metodę (GET, POST, PUT, PATCH, DELETE) i nagłówki z dokumentacją. Częsty błąd to POST zamiast PUT lub brak Content-Type: application/json.",
          "Sprawdź status usługi i ostatnie zmiany: stronę statusową dostawcy, wersję API w adresie, daty wygaśnięcia kluczy.",
          "Zmień jedną rzecz naraz i testuj. Kilka poprawek naraz uniemożliwia ustalenie, co pomogło.",
        ],
        p: [
          "Ręczne powtórzenie zapytania z podglądem nagłówków:",
        ],
        lista: [
          `curl -i -X POST "https://api.example.com/v1/kontakty" \\`,
          `  -H "Authorization: Bearer TWOJ_TOKEN" \\`,
          `  -H "Content-Type: application/json" \\`,
          `  -d '{"email":"anna@example.com","imie":"Anna"}'`,
        ],
      },
      {
        h: "Błędy 5xx i timeouty",
        p: [
          "Błędy serwera są zwykle chwilowe. Ponów zapytanie 3 do 5 razy z rosnącym odstępem, a jeśli dalej nie działa, zapisz rekord w kolejce błędów i wyślij alert. Najgroźniejsze są timeouty przy zapisie: zapytanie mogło się wykonać, mimo że nie dostałeś odpowiedzi. Zanim ponowisz, sprawdź, czy rekord już istnieje, albo użyj klucza idempotentności.",
          "Gdy błąd 500 pojawia się zawsze dla konkretnego rekordu, a dla innych nie, przyczyną są najczęściej dane: znak specjalny, bardzo długi tekst albo wartość w nieoczekiwanym formacie, na przykład data zamiast liczby.",
        ],
      },
      {
        h: "Przykład: raport błędów z tygodnia",
        p: [
          "Założenia: integracja sklepu z CRM wykonała w tygodniu 1400 zapytań, a 63 zakończyły się błędem. Dziennik pokazuje poniższy rozkład, a z niego wynikają różne działania.",
        ],
        tabela: {
          naglowki: ["Kod", "Liczba", "Wniosek", "Działanie"],
          wiersze: [
            ["401", "21", "Token wygasł we wtorek rano", "Odnowić połączenie, dodać alert o wygasaniu"],
            ["429", "28", "Pik przy imporcie w poniedziałek", "Ograniczyć tempo, dodać ponawianie"],
            ["422", "10", "Brak pola telefon w nowych zamówieniach", "Dodać walidację przed wysłaniem"],
            ["500", "4", "Chwilowa awaria usługi", "Ponowienia już ją obsłużyły"],
          ],
          podpis: "Przykład z założonymi liczbami. W realnym dzienniku sprawdź także godziny, bo skupienie błędów w czasie wskazuje przyczynę.",
        },
      },
    ],
    faq: [
      { q: "Jaka jest różnica między 401 a 403?", a: "401 oznacza brak lub nieważne uwierzytelnienie, więc usługa nie wie, kim jesteś. 403 oznacza, że usługa Cię zna, ale nie masz uprawnień do tego zasobu. Pierwszy błąd naprawisz nowym kluczem lub tokenem, drugi zmianą ról albo zakresów." },
      { q: "Dlaczego błąd 404 pojawia się dla istniejącego zasobu?", a: "Najczęściej przez literówkę w adresie, zły identyfikator, inną wersję API albo środowisko testowe zamiast produkcyjnego. Niektóre usługi zwracają 404 też wtedy, gdy zasób istnieje, ale nie masz do niego dostępu." },
      { q: "Które błędy wolno ponawiać automatycznie?", a: "Ponawiaj 429, 500, 502, 503, 504 i błędy sieciowe, z rosnącym odstępem i limitem prób. Błędów 400, 401, 403, 404 i 422 nie ponawiaj, bo wymagają zmiany danych lub uprawnień. Przy zapisie dodaj zabezpieczenie przed duplikatem." },
      { q: "Gdzie szukać szczegółów błędu w Make, n8n i Zapierze?", a: "W Make kliknij dymek nad nieudanym modułem lub otwórz historię wykonań. W n8n otwórz wykonanie i węzeł z czerwonym znacznikiem. W Zapierze użyj Zap history i rozwiń nieudany krok. Za każdym razem szukaj kodu i treści odpowiedzi." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/klucz-api-czy-oauth", tytul: "Klucz API czy OAuth 2.0" },
      { href: "/strefa-wiedzy/limity-api-rate-limit", tytul: "Limity API i ponawianie" },
      { href: "/strefa-wiedzy/monitoring-automatyzacji", tytul: "Monitoring automatyzacji" },
      { href: "/strefa-wiedzy/api-rest-dla-no-code", tytul: "API REST dla osób z no-code" },
    ],
    cta: { tytul: "Integracja psuje się co kilka dni?", opis: "Zdiagnozujemy błędy, dodamy obsługę wyjątków i alerty, żebyś dowiadywał się o awarii pierwszy.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "monitoring-automatyzacji",
    tytul: "Monitoring automatyzacji: logi, alerty i reakcja na awarię",
    akcent: "Monitoring automatyzacji",
    opis: "Jak wykryć awarię automatyzacji, zanim zauważą ją klienci: alert o błędzie, kontrola braku zdarzeń, dziennik i procedura reakcji. Konfiguracja w n8n i Make.",
    lead: "Automatyzacja, która psuje się po cichu, jest gorsza od braku automatyzacji, bo nikt nie wie, że leady nie trafiają do CRM. Potrzebujesz trzech rzeczy: alertu o błędzie, kontroli, czy zdarzenia w ogóle przychodzą, i dziennika, z którego odtworzysz, co się stało.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Dwa rodzaje awarii: głośna i cicha",
        p: [
          "Głośna awaria kończy się błędem w wykonaniu: odrzucony token, kod 500, brakujące pole. Narzędzie ją zapisuje i może o niej powiadomić. Cicha awaria nie daje żadnego błędu: webhook przestał docierać, formularz wysyła na stary adres, filtr odrzuca wszystko po zmianie pola. Przepływ jest zielony, a rezultatów nie ma.",
          "Monitoring musi pokrywać oba przypadki. Pierwszy wykrywasz alertem na błąd, drugi kontrolą oczekiwanej aktywności.",
        ],
        tabela: {
          naglowki: ["Typ awarii", "Objaw", "Jak wykryć"],
          wiersze: [
            ["Głośna", "Wykonanie zakończone błędem", "Alert z przepływu obsługi błędów"],
            ["Cicha", "Brak wykonań lub brak rezultatu", "Kontrola czasu od ostatniego zdarzenia"],
            ["Częściowa", "Część rekordów pomijana", "Porównanie liczb źródło kontra cel"],
            ["Opóźnienie", "Dane docierają po godzinach", "Pomiar czasu od zdarzenia do zapisu"],
          ],
        },
      },
      {
        h: "Alert o błędzie w n8n",
        p: [
          "n8n pozwala wskazać osobny przepływ, który uruchamia się, gdy inny zakończy się błędem. Wyzwalaczem jest węzeł Error Trigger, a przepływ wskazujesz w ustawieniach przepływu głównego w polu Error workflow.",
        ],
        kroki: [
          "Utwórz nowy przepływ i dodaj węzeł Error Trigger jako wyzwalacz.",
          "Dodaj węzeł wysyłki powiadomienia (e-mail, Slack, Telegram) z nazwą przepływu, nazwą węzła, który zawiódł, komunikatem błędu i linkiem do wykonania.",
          "Zapisz i włącz przepływ obsługi błędów.",
          "W każdym ważnym przepływie otwórz Settings i w polu Error workflow wybierz utworzony przepływ.",
          "Wymuś błąd testowy, na przykład złym kluczem, i sprawdź, czy alert przychodzi.",
        ],
        lista: [
          `Przepływ: {{ $json.workflow.name }}`,
          `Węzeł: {{ $json.execution.lastNodeExecuted }}`,
          `Błąd: {{ $json.execution.error.message }}`,
          `Wykonanie: {{ $json.execution.url }}`,
        ],
      },
      {
        h: "Obsługa błędów w Make i Zapierze",
        lista: [
          "Make: kliknij prawym przyciskiem moduł i wybierz Add error handler. Dyrektywy to Ignore (pomiń i idź dalej), Resume (podstaw wartość zastępczą), Commit i Rollback (dla transakcji) oraz Break (zapisz niedokończone wykonanie i ponów później). Do alertu dodaj po handlerze moduł wysyłki wiadomości.",
          "Make, powiadomienia: w ustawieniach konta włącz powiadomienia e-mail o błędach scenariuszy. Przy dużej liczbie scenariuszy to szybko zasypie skrzynkę, więc kieruj alerty do jednego kanału.",
          "Zapier: w Zap history widać każdy przebieg i błędy. Zapier wysyła e-maile o nieudanych krokach, a do własnego alertu możesz dodać ścieżkę, która przy błędzie wysyła wiadomość. Zapier ma też funkcję automatycznego ponawiania części błędów.",
        ],
        p: [
          "Niezależnie od narzędzia pamiętaj, że alert o błędzie sam może zawieść: gdy narzędzie leży albo skończyły się operacje, nie wyśle niczego. Dlatego potrzebna jest warstwa z następnej sekcji.",
        ],
      },
      {
        h: "Kontrola, że coś się dzieje (heartbeat)",
        p: [
          "Heartbeat to niezależne sprawdzenie, czy w ostatnim oknie czasu pojawiło się oczekiwane zdarzenie. Rób je poza głównym narzędziem: osobnym przepływem, skryptem na serwerze lub usługą monitorującą.",
          "Przykład dla firmy, która dostaje średnio 20 zgłoszeń dziennie w dni robocze, w godzinach 8 do 18, czyli około 2 na godzinę. Prawdopodobieństwo, że w oknie 3 godzin nie będzie żadnego zgłoszenia, przy równomiernym napływie jest bardzo małe, więc brak zgłoszeń przez 3 godziny w środku dnia to sygnał do sprawdzenia. To założona reguła, nie norma: dopasuj okno do własnych danych z ostatnich tygodni.",
        ],
        tabela: {
          naglowki: ["Kontrola", "Częstotliwość", "Alert, gdy"],
          wiersze: [
            ["Liczba nowych leadów w CRM", "Co godzinę w godz. 8 do 18", "0 przez 3 kolejne godziny"],
            ["Liczba zamówień w sklepie a w systemie księgowym", "Raz dziennie rano", "Różnica większa niż 0"],
            ["Wiek najstarszego rekordu w kolejce błędów", "Raz dziennie", "Powyżej 24 godzin"],
            ["Ważność tokenów i kluczy", "Raz w tygodniu", "Wygasa w ciągu 14 dni"],
          ],
        },
      },
      {
        h: "Dziennik zdarzeń, który się przyda",
        p: [
          "Historie wykonań w narzędziach no-code są przechowywane przez ograniczony czas, który zależy od planu, więc nie polegaj na nich przy rozliczaniu sporów. Dla ważnych przepływów zapisuj własny dziennik w arkuszu lub bazie. Wystarczy kilka kolumn:",
        ],
        lista: [
          "czas zdarzenia i czas przetworzenia (różnica to opóźnienie),",
          "identyfikator zdarzenia ze źródła (do deduplikacji i wyszukiwania),",
          "nazwa przepływu i wersja,",
          "wynik: sukces, błąd lub pominięte, wraz z kodem odpowiedzi,",
          "identyfikator rekordu utworzonego w systemie docelowym.",
        ],
        uwaga: "W dzienniku nie zapisuj pełnych danych osobowych ani sekretów. Identyfikator i wynik wystarczą do diagnozy.",
      },
      {
        h: "Procedura reakcji na awarię",
        p: [
          "Alert bez procedury kończy się tym, że każdy czeka na kogoś innego. Zapisz krótko, kto reaguje i w jakim czasie. Przykładowy plan dla małej firmy:",
        ],
        kroki: [
          "Alert trafia na jeden kanał, który ktoś realnie czyta, z nazwą przepływu i linkiem do wykonania.",
          "Osoba dyżurna w ciągu godziny roboczej sprawdza kod błędu i klasyfikuje: dostęp (401 lub 403), limit (429), dane (4xx), usługa (5xx).",
          "Jeśli dane klientów lub płatności są zagrożone, wyłączasz przepływ, żeby nie pogłębiać skutków.",
          "Po naprawie ponów zatrzymane rekordy z kolejki i potwierdź, że liczba rekordów w źródle i celu się zgadza.",
          "Zapisz przyczynę i działanie zapobiegawcze w dzienniku zmian przepływu.",
        ],
      },
    ],
    faq: [
      { q: "Jak szybko wykryć, że webhook przestał działać?", a: "Mierz czas od ostatniego odebranego zdarzenia i alarmuj, gdy przekroczy typową przerwę, na przykład 3 godziny w dzień roboczy dla źródła z kilkoma zdarzeniami na godzinę. Błąd w wykonaniu się nie pojawi, bo przepływ po prostu nie startuje." },
      { q: "Czy wystarczą powiadomienia e-mail z narzędzia?", a: "Dla prostych przepływów tak, ale e-maile giną w skrzynce i nie wykryją cichej awarii. Dla ważnych procesów skieruj alerty na komunikator, który ktoś czyta, i dodaj niezależną kontrolę heartbeat." },
      { q: "Jak długo przechowywać logi automatyzacji?", a: "Tyle, ile wymaga proces: dla zamówień i płatności zwykle tyle, ile trwa reklamacja i rozliczenie, czyli miesiące. Własny dziennik w bazie jest tani, a historie narzędzi bywają krótkie. Przy danych osobowych ogranicz zakres zapisywanych pól." },
      { q: "Co monitorować w pierwszej kolejności?", a: "Przepływy, w których błąd kosztuje pieniądze lub klienta: leady, zamówienia, faktury i płatności. Dla każdego ustaw alert o błędzie i kontrolę, że zdarzenia przychodzą. Reszta może poczekać." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/bledy-api-401-403-429", tytul: "Błędy 401, 403, 429 w integracjach" },
      { href: "/strefa-wiedzy/duplikaty-w-automatyzacjach", tytul: "Duplikaty w automatyzacjach" },
      { href: "/strefa-wiedzy/n8n-docker-instalacja", tytul: "n8n w Dockerze" },
      { href: "/n8n", tytul: "Automatyzacje w n8n" },
    ],
    cta: { tytul: "Chcesz wiedzieć o awarii przed klientem?", opis: "Dodamy do Twoich automatyzacji alerty, kontrolę zdarzeń i dziennik, a reakcję opiszemy w prostej procedurze.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "api-rest-dla-no-code",
    tytul: "API REST dla osób z no-code: metody, nagłówki i format JSON",
    akcent: "API REST",
    opis: "API REST bez programowania: metody GET, POST, PUT, PATCH i DELETE, nagłówki, JSON, paginacja i kody odpowiedzi. Przykład zapytania i użycie w HTTP Request.",
    lead: "API REST to sposób komunikacji aplikacji przez adresy i metody HTTP, a dane wędrują zwykle w formacie JSON. Zrozumienie czterech elementów, czyli adresu, metody, nagłówków i treści, pozwala łączyć w no-code każdą usługę, która nie ma gotowego modułu.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Cztery elementy każdego zapytania",
        p: [
          "REST (Representational State Transfer) to konwencja, w której zasoby, na przykład kontakty lub zamówienia, mają własne adresy, a operacje na nich opisują metody HTTP. Każde zapytanie składa się z tych samych części, więc po nauczeniu się ich dla jednej usługi obsłużysz kolejne.",
        ],
        tabela: {
          naglowki: ["Element", "Do czego służy", "Przykład"],
          wiersze: [
            ["Adres (URL)", "Wskazuje zasób", "https://api.example.com/v1/kontakty/42"],
            ["Metoda", "Mówi, co zrobić z zasobem", "GET, POST, PUT, PATCH, DELETE"],
            ["Nagłówki", "Informacje o zapytaniu: uwierzytelnienie, format", "Authorization, Content-Type"],
            ["Treść (body)", "Dane wysyłane do serwera", "{\"imie\":\"Anna\"}"],
          ],
        },
      },
      {
        h: "Metody HTTP i co robią",
        p: [
          "Metody odpowiadają operacjom na danych. Zwróć uwagę na ostatnią kolumnę: czy kilkukrotne wykonanie tej samej metody da ten sam efekt. To ma znaczenie przy ponawianiu błędnych zapytań.",
        ],
        tabela: {
          naglowki: ["Metoda", "Znaczenie", "Przykład", "Bezpieczne ponawianie"],
          wiersze: [
            ["GET", "Pobierz", "Lista kontaktów", "Tak"],
            ["POST", "Utwórz", "Nowy kontakt", "Nie, grozi duplikatem"],
            ["PUT", "Zastąp całość", "Nadpisz kontakt 42", "Tak"],
            ["PATCH", "Zmień część pól", "Zmień tylko telefon", "Zwykle tak"],
            ["DELETE", "Usuń", "Usuń kontakt 42", "Tak"],
          ],
        },
      },
      {
        h: "Nagłówki i format JSON",
        p: [
          "Nagłówki to dodatkowe informacje w zapytaniu. Dwa spotkasz niemal zawsze: Authorization, który zawiera klucz lub token, i Content-Type, który mówi serwerowi, w jakim formacie jest treść. JSON (JavaScript Object Notation) to tekstowy zapis danych w parach nazwa i wartość. Obiekty ujmujesz w klamry, listy w nawiasy kwadratowe, a teksty w podwójne cudzysłowy.",
        ],
        lista: [
          `Authorization: Bearer TWOJ_TOKEN`,
          `Content-Type: application/json`,
          `Accept: application/json`,
          `{"imie":"Anna","email":"anna@example.com","tagi":["lead","www"],"zgoda":true,"wartosc":1200.50,"firma":null}`,
        ],
        uwaga: "Najczęstszy błąd początkujących w JSON: pojedyncze cudzysłowy, przecinek po ostatnim elemencie i liczby w cudzysłowie, gdy API oczekuje liczb.",
      },
      {
        h: "Przykład: pobranie i utworzenie kontaktu",
        p: [
          "Założenie: usługa ma adres bazowy https://api.example.com/v1, a Ty masz token. Poniżej pobranie 20 kontaktów od ostatniej zmiany i dodanie nowego. Parametry po znaku zapytania w adresie filtrują i stronicują wynik.",
        ],
        lista: [
          `curl "https://api.example.com/v1/kontakty?limit=20&updated_since=2026-12-01" -H "Authorization: Bearer TWOJ_TOKEN"`,
          `curl -X POST "https://api.example.com/v1/kontakty" -H "Authorization: Bearer TWOJ_TOKEN" -H "Content-Type: application/json" -d '{"imie":"Anna","email":"anna@example.com"}'`,
          `Odpowiedź: HTTP 201 Created, {"id":43,"imie":"Anna","email":"anna@example.com"}`,
        ],
      },
      {
        h: "Jak użyć API w narzędziach no-code",
        p: [
          "Gdy aplikacja nie ma gotowego modułu albo moduł nie obsługuje potrzebnej operacji, użyj ogólnego węzła HTTP. Wszystkie parametry z poprzednich sekcji wpisujesz w jego pola.",
        ],
        lista: [
          "n8n: węzeł HTTP Request, pola Method, URL, Authentication (dane logowania w Credentials), Send Headers i Send Body z typem JSON.",
          "Make: moduł HTTP, Make a request, albo dla wybranych aplikacji Make an API Call, który sam używa połączenia z aplikacją.",
          "Zapier: Webhooks by Zapier z akcją Custom Request, gdzie wpisujesz metodę, adres, nagłówki i dane.",
        ],
        kroki: [
          "Znajdź w dokumentacji usługi sekcję Authentication i endpoint (adres) potrzebnej operacji.",
          "Przetestuj zapytanie w curl lub w narzędziu klienckim, zanim przeniesiesz je do przepływu.",
          "Przenieś metodę, adres, nagłówki i treść do węzła HTTP, a zmienne wartości zmapuj z poprzednich kroków.",
          "Obsłuż odpowiedź: sprawdź kod, odczytaj potrzebne pola JSON i zdecyduj, co robić przy błędzie.",
        ],
      },
      {
        h: "Paginacja i duże listy",
        p: [
          "API rzadko zwraca wszystkie rekordy naraz. Zwraca stronę, na przykład 100 pozycji, i wskazówkę, jak pobrać następną: numer strony, przesunięcie (offset) albo kursor. Jeśli w automatyzacji pobierzesz tylko pierwszą stronę, pominiesz resztę danych i nie dostaniesz żadnego błędu.",
          "Przykład: usługa ma 1250 kontaktów i zwraca po 100 na stronę. Pełny odczyt to 13 zapytań (12 pełnych stron i jedna z 50 rekordami). Przy limicie 100 zapytań na minutę jest to bez problemu, ale przy limicie 10 na minutę zajmie ponad minutę i trzeba dodać odstępy. Węzeł HTTP Request w n8n ma opcję Pagination, a w Make wystarczy pętla z iteratorem.",
        ],
        uwaga: "Zawsze porównaj liczbę pobranych rekordów z całkowitą liczbą podawaną przez API. Różnica oznacza utraconą stronę.",
      },
    ],
    faq: [
      { q: "Czym jest endpoint?", a: "To konkretny adres w API odpowiadający jednemu zasobowi lub operacji, na przykład /v1/kontakty. Ten sam endpoint może obsługiwać różne metody: GET pobiera listę, a POST tworzy nowy rekord." },
      { q: "Czy REST to to samo co API?", a: "Nie. API to ogólne pojęcie interfejsu programistycznego, a REST jest jednym ze stylów budowania takiego interfejsu, najpopularniejszym w usługach internetowych. Spotkasz też inne style, na przykład GraphQL lub SOAP." },
      { q: "Różnica między PUT a PATCH?", a: "PUT zastępuje cały zasób nową wersją, więc brakujące pola mogą zostać wyczyszczone. PATCH zmienia tylko podane pola. Jeśli chcesz zaktualizować jedno pole, a dokumentacja oferuje PATCH, użyj go, bo to bezpieczniejsze." },
      { q: "Skąd wiem, jakie pola i nagłówki wysłać?", a: "Z dokumentacji usługi, zwykle w sekcji API Reference z przykładami curl. Skopiuj przykład, podstaw własny token i sprawdź, czy działa poza narzędziem, a dopiero potem przenieś do przepływu." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/klucz-api-czy-oauth", tytul: "Klucz API czy OAuth 2.0" },
      { href: "/strefa-wiedzy/bledy-api-401-403-429", tytul: "Błędy 401, 403, 429 w integracjach" },
      { href: "/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto", tytul: "Integracje API w firmie" },
      { href: "/strefa-wiedzy/limity-api-rate-limit", tytul: "Limity API i ponawianie" },
    ],
    cta: { tytul: "Usługa nie ma gotowej integracji?", opis: "Połączymy ją przez API z CRM, sklepem lub arkuszami i zadbamy o limity, błędy oraz bezpieczeństwo kluczy.", href: "/automatyzacja-procesow-biznesowych", przycisk: "Zobacz automatyzację procesów" },
  },
  {
    slug: "koszt-automatyzacji-zadania-operacje",
    tytul: "Koszt automatyzacji: zadania, operacje i wykonania w praktyce",
    akcent: "Koszt automatyzacji",
    opis: "Zapier liczy zadania, Make operacje, n8n wykonania. Jak policzyć zużycie przy 500 leadach miesięcznie i jak obniżyć rachunek, nie psując przepływu.",
    lead: "Zapier liczy zadania, Make operacje, a n8n w chmurze wykonania całego przepływu, więc ten sam proces zużywa różne jednostki. Poniżej rachunek dla jednego przykładu i sposoby ograniczenia zużycia. Ceny i limity zmieniają się, dlatego sprawdź aktualne cenniki, a tu masz metodę liczenia.",
    klaster: "integracje",
    ilustracja: "polaczenia",
    opublikowano: "2026-12-05",
    sekcje: [
      {
        h: "Co jest jednostką rozliczeń",
        p: [
          "Narzędzia no-code rozliczają się za zużycie, ale każde liczy co innego. Różnice są zasadnicze: w jednym ważna jest liczba kroków, w innym liczba uruchomień. Przy złożonych przepływach z wieloma krokami zmienia to wyniki porównania kosztów.",
        ],
        tabela: {
          naglowki: ["Narzędzie", "Jednostka", "Co się liczy", "Co zwykle nie"],
          wiersze: [
            ["Zapier", "Zadanie (task)", "Każdy udany krok akcji", "Wyzwalacz, filtry, ścieżki, formatowanie"],
            ["Make", "Operacja (w nowszych planach kredyt)", "Każde wykonanie modułu, także wyzwalacza zwracającego dane", "Puste sprawdzenia bywają inaczej liczone według planu"],
            ["n8n w chmurze", "Wykonanie (execution)", "Jedno uruchomienie całego przepływu, bez względu na liczbę węzłów", "Liczba węzłów"],
            ["n8n na własnym serwerze", "Brak limitu z licencji", "Płacisz za serwer i utrzymanie", "Liczbę wykonań"],
          ],
          podpis: "Zasady liczenia sprawdź w aktualnej dokumentacji planu: dostawcy je modyfikują.",
        },
      },
      {
        h: "Przykład: 500 leadów miesięcznie",
        p: [
          "Założenia: przepływ obsługuje zgłoszenia z formularza. Kroki: wyzwalacz (formularz), filtr (czy e-mail poprawny), zapis w CRM, zapis w arkuszu, powiadomienie na komunikator, mail do klienta. Dziennie przychodzi średnio 17 zgłoszeń, miesięcznie 500, z czego 50 odrzuca filtr.",
        ],
        tabela: {
          naglowki: ["Narzędzie", "Rachunek", "Miesięczne zużycie"],
          wiersze: [
            ["Zapier", "450 poprawnych razy 4 akcje (CRM, arkusz, komunikator, mail); filtr i wyzwalacz nie liczą się", "1800 zadań"],
            ["Make", "450 razy 6 modułów plus 50 odrzuconych razy 2 (wyzwalacz i filtr zwykle dolicza się jako wykonanie)", "około 2800 operacji"],
            ["n8n w chmurze", "500 uruchomień przepływu", "500 wykonań"],
            ["n8n własny serwer", "500 uruchomień, bez limitu licencji", "koszt serwera"],
          ],
          podpis: "Rachunek orientacyjny: dokładne zasady (np. czy wyzwalacz lub filtr zużywa jednostkę) zależą od wersji planu.",
        },
        uwaga: "Dodanie jednego kroku do przepływu zwiększa zużycie w Zapierze o 450 zadań, w Make o 450 operacji, a w n8n nie zmienia go wcale.",
      },
      {
        h: "Jak zużycie rośnie wraz z przepływem",
        p: [
          "Zużycie rośnie liniowo z liczbą zdarzeń i z liczbą kroków, ale pętle zmieniają skalę. Jeśli zamówienie ma 5 pozycji i dla każdej wykonujesz zapis w magazynie, w Make zużyjesz 5 operacji na ten moduł zamiast jednej. W Zapierze pętla w kroku także zwielokrotnia zadania. W n8n pętla wewnątrz jednego wykonania nadal jest jednym wykonaniem.",
          "Przykład: 300 zamówień miesięcznie, średnio 5 pozycji, jeden zapis na pozycję. To 1500 zapisów, czyli 1500 operacji w Make tylko za ten moduł. Jeśli magazyn ma endpoint zbiorczy, jeden zapis na zamówienie zmniejsza zużycie do 300, czyli o 80 procent.",
        ],
      },
      {
        h: "Siedem sposobów na niższy rachunek",
        kroki: [
          "Filtruj jak najwcześniej. Zdarzenia, których nie potrzebujesz, odrzuć w pierwszym kroku, zanim zużyją kolejne.",
          "Zamień odpytywanie na webhooki. Wyzwalacz, który co 5 minut sprawdza, czy są nowe dane, zużywa jednostki także wtedy, gdy nic nie znalazł (zależnie od narzędzia).",
          "Używaj operacji zbiorczych: jeden zapis dziesięciu rekordów zamiast dziesięciu zapisów.",
          "Łącz pokrewne kroki. Jeden węzeł lub moduł, który aktualizuje kilka pól, kosztuje mniej niż trzy osobne.",
          "Wyłącz przepływy testowe i zapomniane scenariusze. Zostawione z harmonogramem zużywają pulę bez efektu.",
          "Ogranicz częstotliwość harmonogramu tam, gdzie opóźnienie nie szkodzi: raport dzienny nie wymaga sprawdzania co minutę.",
          "Przy stałym, dużym wolumenie porównaj abonament z własnym serwerem n8n, pamiętając o koszcie utrzymania.",
        ],
        p: [
          "Przed optymalizacją zmierz zużycie: panel każdego narzędzia pokazuje liczbę zadań lub operacji na przepływ. Zwykle 2 do 3 przepływów odpowiada za większość rachunku i tam szukaj oszczędności.",
        ],
      },
      {
        h: "Koszt pracy kontra koszt narzędzia",
        p: [
          "Opłata za narzędzie to zwykle mniejsza część kosztu automatyzacji. Większa to czas na zbudowanie, testy i utrzymanie. Przykład z założeniami: proces zajmuje 10 godzin miesięcznie ręcznej pracy przy stawce 80 zł za godzinę, czyli 800 zł. Jeśli narzędzie kosztuje 100 zł miesięcznie, a utrzymanie to dodatkowa godzina (80 zł), koszt automatyzacji wynosi 180 zł, a oszczędność 620 zł miesięcznie.",
          "Wdrożenie za 3000 zł zwraca się w takim przypadku w około 5 miesięcy (3000 podzielone przez 620 to nieco ponad 4,8). Ten rachunek nie uwzględnia mniejszej liczby pomyłek i szybszej obsługi, które często decydują o opłacalności.",
        ],
        uwaga: "Własny rachunek zrobisz w narzędziu do liczenia kosztu ręcznej pracy na fluxlab.pl. Podstaw swoje godziny i stawkę.",
      },
    ],
    faq: [
      { q: "Czym różni się zadanie od operacji?", a: "Zadanie w Zapierze to udane wykonanie kroku akcji, a operacja w Make to wykonanie pojedynczego modułu. W praktyce przepływ z kilkoma krokami zużywa w obu narzędziach kilka jednostek na jedno zdarzenie. Wyzwalacz i filtry bywają liczone inaczej, dlatego sprawdzaj plan." },
      { q: "Czy n8n jest tańszy od Zapiera i Make?", a: "Przy złożonych przepływach i dużej liczbie zdarzeń zwykle tak, bo liczy wykonania całego przepływu, a na własnym serwerze nie ma limitu z licencji. Dochodzi koszt serwera i Twojego czasu na utrzymanie. Przy kilku prostych przepływach różnica bywa nieistotna." },
      { q: "Co się dzieje po wyczerpaniu puli?", a: "Zależy od planu: przepływy mogą się zatrzymać do odnowienia, można dokupić pakiet albo narzędzie nalicza opłatę za nadwyżkę. Dlatego ustaw alert o zużyciu na poziomie około 80 procent puli." },
      { q: "Jak policzyć zużycie przed wdrożeniem?", a: "Pomnóż liczbę zdarzeń miesięcznie przez liczbę kroków, które się liczą, i dodaj zapas 20 do 30 procent na ponowienia oraz wzrost. Odejmij zdarzenia odrzucone filtrem w pierwszym kroku. Wynik porównaj z limitem planu." },
    ],
    powiazane: [
      { href: "/strefa-wiedzy/zapier-vs-make", tytul: "Zapier czy Make" },
      { href: "/strefa-wiedzy/n8n-vs-zapier", tytul: "n8n czy Zapier" },
      { href: "/strefa-wiedzy/n8n-zapier-czy-wlasny-serwer", tytul: "n8n, Zapier czy własny serwer" },
      { href: "/wdrozenie-n8n-cena", tytul: "Wdrożenie n8n: cena" },
      { href: "/narzedzia/koszt-recznej-pracy", tytul: "Koszt ręcznej pracy" },
    ],
    cta: { tytul: "Rachunki za narzędzia rosną szybciej niż firma?", opis: "Przeliczymy zużycie, zoptymalizujemy przepływy i wskażemy, kiedy opłaca się własny serwer n8n.", href: "/wdrozenie-n8n-cena", przycisk: "Zobacz ceny wdrożenia n8n" },
  },
];
