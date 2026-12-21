/** Jedyne źródło drzewa nawigacji strony: sekcje, grupy i strony z nazwami. */

export type Strona = { href: string; nazwa: string };
export type Grupa = { nazwa: string; hub?: string; strony: Strona[] };
export type Sekcja = {
  slug: string;
  nazwa: string;
  hub?: string;
  wMenu: boolean;
  grupy: Grupa[];
};

const s = (href: string, nazwa: string): Strona => ({ href, nazwa });

export const SEKCJE: Sekcja[] = [
  {
    slug: "uslugi",
    nazwa: "Usługi",
    wMenu: true,
    grupy: [
      {
        nazwa: "Strony internetowe",
        hub: "/strony-www",
        strony: [
          s("/strony-www", "Strony internetowe"),
          s("/landing-page-na-zamowienie", "Landing page na zamówienie"),
          s("/strona-internetowa-w-2-dni", "Strona internetowa w 2 dni"),
          s("/przebudowa-strony-internetowej", "Przebudowa strony internetowej"),
          s("/ile-kosztuje-strona-internetowa", "Ile kosztuje strona internetowa"),
          s("/ile-kosztuje-sklep-internetowy", "Ile kosztuje sklep internetowy"),
          s("/landing-z-platnoscia", "Landing z płatnością"),
          s("/strona-po-wlamaniu", "Ratunek po włamaniu na stronę"),
          s("/mail-firmowy", "Mail firmowy"),
          s("/profil-firmy-google", "Opieka nad wizytówką Google"),
          s("/benchmarking-konkurencji", "Benchmarking konkurencji"),
          s("/dane-firmy-z-nip", "Dane firmy z NIP"),
          s("/ankieta-nps", "Ankieta NPS"),
          s("/rezerwacje-online", "Rezerwacje online na stronę"),
          s("/zamowienia-publiczne-bzp", "Zamówienia publiczne BZP"),
          s("/czat-ai-na-strone", "Czat AI na stronę"),
          s("/kalkulator-wyceny", "Kalkulator wyceny na stronę"),
          s("/widget-opinii", "Widget opinii na stronę"),
          s("/baner-cookies", "Baner cookies i Consent Mode v2"),
          s("/prosba-o-opinie-google", "Prośba o opinię Google"),
          s("/formularz-leadow", "Formularz leadów z listą zgłoszeń"),
          s("/ocena-leada-ai", "Ocena leada przez AI"),
          s("/odpowiedz-na-leada", "Odpowiedź na leada w minutę"),
          s("/skaner-domen", "Skaner domen"),
        ],
      },
      {
        nazwa: "Strony dla branż",
        strony: [
          s("/strona-internetowa-dla-malej-firmy", "Strona internetowa dla małej firmy"),
          s("/strona-internetowa-dla-kancelarii", "Strona internetowa dla kancelarii"),
          s("/strona-internetowa-dla-restauracji", "Strona internetowa dla restauracji"),
          s("/strona-internetowa-dla-firmy-budowlanej", "Strona internetowa dla firmy budowlanej"),
          s("/strona-internetowa-dla-warsztatu-samochodowego", "Strona internetowa dla warsztatu samochodowego"),
          s("/strona-internetowa-dla-fryzjera", "Strona internetowa dla fryzjera"),
          s("/strona-internetowa-dla-salonu-kosmetycznego", "Strona internetowa dla salonu kosmetycznego"),
          s("/strona-internetowa-dla-dentysty", "Strona internetowa dla dentysty"),
          s("/strona-internetowa-dla-fizjoterapeuty", "Strona internetowa dla fizjoterapeuty"),
          s("/strona-internetowa-dla-biura-rachunkowego", "Strona internetowa dla biura rachunkowego"),
          s("/strona-internetowa-dla-fotografa", "Strona internetowa dla fotografa"),
          s("/strona-internetowa-dla-weterynarza", "Strona internetowa dla weterynarza"),
          s("/strona-internetowa-dla-psychologa", "Strona internetowa dla psychologa"),
          s("/strona-internetowa-dla-firmy-sprzatajacej", "Strona internetowa dla firmy sprzątającej"),
          s("/strona-internetowa-dla-firmy-ogrodniczej", "Strona internetowa dla firmy ogrodniczej"),
          s("/strona-internetowa-dla-biura-nieruchomosci", "Strona internetowa dla biura nieruchomości"),
          s("/strona-internetowa-dla-agenta-ubezpieczeniowego", "Strona internetowa dla agenta ubezpieczeniowego"),
          s("/strona-internetowa-dla-szkoly-jezykowej", "Strona internetowa dla szkoły językowej"),
          s("/strona-internetowa-dla-trenera-personalnego", "Strona internetowa dla trenera personalnego"),
          s("/strona-internetowa-dla-firmy-przeprowadzkowej", "Strona internetowa dla firmy przeprowadzkowej"),
          s("/strona-internetowa-dla-studia-tatuazu", "Strona internetowa dla studia tatuażu"),
          s("/strona-internetowa-dla-kawiarni", "Strona internetowa dla kawiarni"),
          s("/strona-internetowa-dla-cukierni", "Strona internetowa dla cukierni"),
          s("/strona-internetowa-dla-notariusza", "Strona internetowa dla notariusza"),
          s("/strona-internetowa-dla-studia-detailingu", "Strona internetowa dla studia detailingu"),
          s("/strona-internetowa-dla-hydraulika", "Strona internetowa dla hydraulika"),
          s("/strona-internetowa-dla-elektryka", "Strona internetowa dla elektryka"),
          s("/strona-internetowa-dla-hotelu", "Strona internetowa dla hotelu"),
          s("/strona-internetowa-dla-pensjonatu", "Strona internetowa dla pensjonatu"),
          s("/strona-internetowa-dla-kwiaciarni", "Strona internetowa dla kwiaciarni"),
          s("/strona-internetowa-dla-architekta", "Strona internetowa dla architekta"),
          s("/strona-internetowa-dla-lekarza", "Strona internetowa dla lekarza"),
          s("/strona-internetowa-dla-przedszkola", "Strona internetowa dla przedszkola"),
          s("/strona-internetowa-dla-dietetyka", "Strona internetowa dla dietetyka"),
          s("/strona-internetowa-dla-logopedy", "Strona internetowa dla logopedy"),
          s("/strona-internetowa-dla-szkoly-jazdy", "Strona internetowa dla szkoły jazdy"),
          s("/strona-internetowa-dla-sali-weselnej", "Strona internetowa dla sali weselnej"),
          s("/strona-internetowa-dla-pomocy-drogowej", "Strona internetowa dla pomocy drogowej"),
          s("/strona-internetowa-dla-dekarza", "Strona internetowa dla dekarza"),
          s("/strona-internetowa-dla-firmy-remontowej", "Strona internetowa dla firmy remontowej"),
          s("/strona-internetowa-dla-stolarza", "Strona internetowa dla stolarza"),
          s("/strona-internetowa-dla-firmy-transportowej", "Strona internetowa dla firmy transportowej"),
          s("/strona-internetowa-dla-groomera", "Strona internetowa dla groomera"),
        ],
      },
      {
        nazwa: "Automatyzacja procesów",
        hub: "/automatyzacja-leadow-crm",
        strony: [
          s("/wlasny-crm", "Własny CRM (FluxCRM)"),
          s("/pakiet-formularz-crm-mail", "Formularz, CRM i mail w 5 dni"),
          s("/automatyzacja-leadow-crm", "Automatyzacja leadów w CRM"),
          s("/automatyzacja-procesow-biznesowych", "Automatyzacja procesów biznesowych"),
          s("/automatyzacja-formularza-do-pipedrive", "Formularz do Pipedrive"),
          s("/automatyczne-przypisywanie-leadow", "Przypisywanie leadów"),
          s("/automatyzacja-follow-up", "Automatyzacja follow-upów"),
          s("/czas-reakcji-na-leada", "Czas reakcji na leada"),
          s("/crm-jako-system-pracy", "CRM jako system pracy"),
          s("/automatyzacja-raportowania", "Automatyzacja raportowania"),
          s("/sprzedaz-stripe-codziennie", "Sprzedaż ze Stripe co dzień"),
          s("/formularz-do-arkusza-i-teams", "Formularz do arkusza i Teams"),
          s("/raportowanie-z-pipedrive", "Raportowanie z Pipedrive"),
          s("/automatyzacja-ai", "Automatyzacja z AI"),
          s("/automatyzacja-pipedrive", "Automatyzacja Pipedrive"),
          s("/automatyzacja-salesforce", "Automatyzacja Salesforce"),
          s("/n8n", "Automatyzacja w n8n"),
          s("/n8n-dla-crm", "n8n dla CRM"),
          s("/wdrozenie-n8n-cena", "Wdrożenie n8n"),
          s("/pogotowie-automatyzacji", "Pogotowie automatyzacji"),
          s("/audyt-chatbota", "Audyt chatbota"),
          s("/asystent-ai-na-stronie", "Asystent AI na stronie"),
          s("/audyt-google-ads", "Audyt Google Ads"),
        ],
      },
      {
        nazwa: "Integracje i dane",
        hub: "/scraping-danych",
        strony: [
          s("/scraping-danych", "Scraping danych"),
          s("/integracje-api", "Integracje API"),
          s("/integracja-crm-z-erp", "Integracja CRM z ERP"),
          s("/audyt-marz", "Audyt marż sklepu"),
          s("/omnibus-w-sklepie", "Omnibus w sklepie"),
          s("/raport-o-firmie-w-internecie", "Raport o firmie w internecie"),
          s("/raport-dostepnosci-wcag", "Raport dostępności WCAG"),
          s("/posty-z-artykulow-bloga", "Posty z artykułów bloga"),
          s("/zalaczniki-z-maila-do-folderow", "Załączniki z maila do folderów"),
          s("/faktury-z-maila-na-dysk", "Faktury z maila na Dysk"),
          s("/transkrypcja-nagran", "Transkrypcja nagrań"),
          s("/protokol-ze-spotkania", "Protokół ze spotkania"),
          s("/kontrola-paliwa", "Kontrola paliwa we flocie"),
        ],
      },
      {
        nazwa: "Branże",
        strony: [
          s("/automatyzacja-dla-ecommerce", "Automatyzacja dla e-commerce"),
          s("/automatyzacja-dla-biur-rachunkowych", "Automatyzacja dla biur rachunkowych"),
          s("/automatyzacja-dla-agencji-marketingowych", "Automatyzacja dla agencji marketingowych"),
          s("/automatyzacja-crm-leasing", "CRM dla firm leasingowych"),
          s("/crm-dla-posrednikow-kredytowych", "CRM dla pośredników kredytowych"),
          s("/oze", "Kalkulator PV dla firm OZE"),
          s("/kalkulator-oze-demo", "Przykładowy kalkulator PV dla firm OZE"),
          s("/kalkulator-ogrodzen-demo", "Przykładowy kalkulator ogrodzeń dla firm"),
          s("/kalkulator-garazy-demo", "Przykładowy kalkulator garaży i wiat"),
          s("/kalkulator-klimatyzacji-demo", "Przykładowy kalkulator klimatyzacji"),
          s("/kalkulator-zadaszen-demo", "Przykładowy kalkulator zadaszeń i pergoli"),
        ],
      },
    ],
  },
  {
    slug: "narzedzia",
    nazwa: "Narzędzia",
    hub: "/narzedzia",
    wMenu: true,
    grupy: [
      {
        nazwa: "Wszystkie narzędzia",
        hub: "/narzedzia",
        strony: [s("/narzedzia", "Narzędzia")],
      },
      {
        nazwa: "Strona i poczta",
        strony: [
          s("/audyt-strony", "Darmowy audyt techniczny"),
          s("/audyt-sklepu", "Darmowy audyt sklepu"),
          s("/czarne-listy", "Czarne listy spamowe"),
          s("/spf-dkim-dmarc", "SPF, DKIM i DMARC z instrukcją"),
          s("/pilnowanie-dns", "Pilnowanie rekordów DNS"),
          s("/kontrola-banera-cookies", "Kontrola banera cookies i Consent Mode v2"),
          s("/narzedzia/generator-polityki-prywatnosci", "Generator polityki prywatności"),
          s("/narzedzia/generator-regulaminu-sklepu", "Generator regulaminu sklepu"),
          s("/narzedzia/czy-sklep-musi-miec-kase-fiskalna", "Czy sklep musi mieć kasę fiskalną"),
          s("/narzedzia/kalkulator-marzy-sklepu-internetowego", "Kalkulator marży sklepu"),
          s("/narzedzia/kalkulator-progu-darmowej-dostawy", "Kalkulator progu darmowej dostawy"),
          s("/pilnowanie-konkurentow", "Pilnowanie zmian u konkurentów"),
          s("/artykul-z-filmu-youtube", "Artykuł z filmu YouTube co tydzień"),
          s("/raport-google-analytics", "Raport Google Analytics prostym językiem"),
          s("/raport-google-ads", "Raport Google Ads z alertem przepalania"),
          s("/strona-wizytowka", "Strona firmy z wizytówki Google"),
          s("/bezpieczny-odbior-plikow", "Bezpieczny odbiór plików"),
          s("/kopia-wordpressa", "Kopia zapasowa WordPressa"),
          s("/polityka-cookies", "Polityka cookies ze skanu"),
          s("/opisy-produktow-z-csv", "Opisy produktów z CSV"),
          s("/faktury-pdf-do-excela", "Faktury PDF do Excela"),
          s("/tlumaczenie-strony-en-de", "Tłumaczenie strony EN i DE"),
          s("/regulamin-sklepu-z-ankiety", "Regulamin sklepu i polityka prywatności"),
          s("/naprawa-https", "Naprawa ostrzeżenia o stronie"),
          s("/pilnowanie-certyfikatu", "Pilnowanie certyfikatu i domeny"),
          s("/monitoring-dostepnosci", "Monitoring dostępności strony"),
          s("/straznik-formularza", "Strażnik formularza kontaktowego"),
          s("/alert-wycieku-hasel", "Alert wycieku haseł"),
          s("/pilnowanie-cen-konkurencji", "Pilnowanie cen konkurencji"),
          s("/audyt-strony-co-miesiac", "Audyt strony co miesiąc"),
          s("/straznik-konwersji", "Strażnik konwersji"),
          s("/pilnowanie-wizytowki-google", "Pilnowanie wizytówki Google"),
          s("/widocznosc-na-frazy-w-google", "Widoczność na frazy w Google"),
          s("/szybkosc-strony-co-miesiac", "Szybkość strony co miesiąc"),
          s("/alert-msig", "Alert MSiG"),
          s("/zmiany-w-krs-kontrahentow", "Zmiany w KRS kontrahentów"),
          s("/kody-qr", "Kody QR z licznikiem skanów"),
          s("/naprawa-wordpress", "Naprawa WordPress"),
          s("/skan-wtyczek-wordpress", "Skan wtyczek WordPressa"),
          s("/widocznosc-w-google", "Widoczność w Google"),
          s("/widocznosc-w-ai", "Widoczność w AI"),
          s("/mapa-strony", "Mapa strony dla Google"),
          s("/podwojny-adres", "Strona pod dwoma adresami"),
          s("/wlasnosc-domeny", "Właściciel domeny"),
          s("/dane-sprzedawcy", "Klient nie wie, komu płaci"),
          s("/kontrola-jezykow", "Kontrola wersji językowej"),
          s("/rejestr-cen", "Rejestr cen w sklepie"),
          s("/panel-zwrotow", "Panel zwrotów i reklamacji"),
          s("/audyt-poczty", "Audyt poczty firmowej"),
          s("/porownanie-seo", "Porównanie SEO z 3 konkurentami"),
        ],
      },
      {
        nazwa: "Firma i rejestry",
        strony: [
          s("/sprawdzenie-nip", "Sprawdzenie NIP"),
          s("/sprawdz-kontrahenta", "Sprawdzony kontrahent"),
          s("/czujka-rejestrowa", "Dłużnik znika z rejestru"),
          s("/sprawdzenie-auta", "Sprawdzenie auta przed zakupem"),
          s("/raport-kontrahenta", "Raport o kontrahencie w PDF"),
          s("/monitoring-kontrahentow", "Monitoring kontrahentów na białej liście VAT"),
          s("/weryfikacja-rachunkow", "Weryfikacja rachunków przed przelewem"),
          s("/adresy-do-edoreczen", "Adresy do e-Doręczeń z listy NIP"),
          s("/analiza-lokalizacji", "Analiza lokalizacji pod punkt"),
          s("/audyt-kurierski", "Audyt faktur kurierskich"),
          s("/paragon-do-arkusza", "Paragon do arkusza"),
          s("/nowe-spolki-w-branzy-i-regionie", "Nowe spółki w branży i regionie"),
          s("/wzmianki-o-firmie-w-sieci", "Wzmianki o firmie w sieci"),
        ],
      },
      {
        nazwa: "Podatki i ZUS",
        strony: [s("/narzedzia/kalkulator-zus", "Kalkulator ZUS 2026 i 2027"), s("/narzedzia/koszty-prowadzenia-jdg", "Koszty prowadzenia JDG 2027"), s("/narzedzia/koszt-zalozenia-dzialalnosci", "Koszt założenia działalności"), s("/narzedzia/wyszukiwarka-pkd", "Wyszukiwarka PKD 2025"), s("/narzedzia/generator-nazwy-firmy", "Generator nazwy firmy"), s("/narzedzia/kalkulator-odsetek-handlowych", "Kalkulator odsetek handlowych"), s("/narzedzia/kalkulator-pit", "Kalkulator PIT 2026 i 2027"), s("/narzedzia/porownanie-form-opodatkowania", "Porównanie form opodatkowania"), s("/kursy-nbp", "Kursy NBP"), s("/kalendarz-terminow", "Kalendarz terminów"), s("/narzedzia/mapa-procesow", "Mapa procesów"), s("/narzedzia/koszt-recznej-pracy", "Koszt ręcznej pracy"), s("/narzedzia/generator-promptu-chatbota", "Generator promptu chatbota"), s("/narzedzia/planer-mvp", "Planer MVP"), s("/narzedzia/etat-b2b-outsourcing", "Etat, B2B czy outsourcing"), s("/narzedzia/porownywarka-ofert-it", "Porównywarka ofert IT"), s("/narzedzia/koszt-obslugi-zamowienia", "Koszt obsługi zamówienia"), s("/narzedzia/narzedzia-integratora", "Narzędzia integratora"), s("/narzedzia/generator-dokumentow", "Generator dokumentów")],
      },
      {
        nazwa: "KSeF i e-Doręczenia",
        strony: [
          s("/ksef-integracja", "Integracja z KSeF"),
          s("/ksef-2027", "Lista KSeF na 2027"),
          s("/numer-ksef", "Sprawdzenie numeru KSeF"),
          s("/faktury-kosztowe-z-ksef-na-mail", "Faktury kosztowe z KSeF na maila"),
          s("/kontrola-faktur-kosztowych", "Kontrola faktur kosztowych przed zapłatą"),
          s("/naleznosci-i-przeterminowane-faktury", "Należności i przeterminowane faktury"),
          s("/przypomnienia-o-platnosciach", "Przypomnienia o płatnościach"),
          s("/faktury-z-excela-do-ksef", "Faktury z Excela do KSeF"),
          s("/paczka-miesieczna-dla-biura", "Paczka miesięczna z KSeF dla biura"),
          s("/e-doreczenia-integracja", "Integracja z e-Doręczeniami"),
          s("/raport-edoreczen", "Raport e-Doręczeń"),
          s("/e-doreczenia-dla-firm", "e-Doręczenia dla dużych firm"),
        ],
      },
      {
        nazwa: "Koszt automatyzacji",
        strony: [
          s("/sygnaly-automatyzacji", "9 sygnałów, że czas na automatyzację"),
          s("/porownanie", "FluxLab, SaaS, Zapier, etat czy Excel"),
          s("/tansze-automatyzacje", "Tańsze automatyzacje"),
          s("/koszt-recznej-obslugi-leadow", "Koszt ręcznej obsługi leadów"),
          s("/audyt-crm", "Audyt CRM"),
          s("/szablony", "Darmowe szablony"),
        ],
      },
      {
        nazwa: "Dla osób prywatnych",
        strony: [
          s("/sprawdz-auto", "Sprawdź auto przed zakupem"),
          s("/import-radar", "ImportRadar DE→PL"),
          s("/dobor-samochodu", "Dobór samochodu"),
          s("/kalkulator-kosztow", "Kalkulator kosztów auta"),
          s("/kalkulator-podatkowy", "Kalkulator podatkowy JDG"),
          s("/ceny-energii-jutro", "Ceny energii na jutro"),
          s("/ceny-mieszkan-deweloperzy", "Ceny mieszkań od deweloperów"),
          s("/nabory-dotacji-oze", "Nabory dotacji OZE"),
          s("/kalkulator-raty-komis", "Kalkulator raty dla komisu"),
          s("/alert-stop-procentowych", "Alert stóp NBP i WIRON"),
          s("/kalkulator-zdolnosci-kredytowej", "Kalkulator zdolności kredytowej"),
          s("/kalkulator-pv-z-magazynem", "Kalkulator PV z magazynem"),
          s("/alert-nowych-ogloszen-auta", "Alert nowych ogłoszeń auta"),
          s("/paliwa-dla-floty", "Ceny paliw dla floty"),
          s("/newsletter-z-bloga", "Newsletter z bloga"),
          s("/landing-z-formularza", "Landing z formularzem"),
        ],
      },
    ],
  },
  {
    slug: "cennik",
    nazwa: "Cennik",
    hub: "/produkty",
    wMenu: true,
    grupy: [
      {
        nazwa: "Cennik",
        hub: "/produkty",
        strony: [s("/produkty", "Cennik")],
      },
    ],
  },
  {
    slug: "strefa-wiedzy",
    nazwa: "Strefa wiedzy",
    hub: "/strefa-wiedzy",
    wMenu: true,
    grupy: [
      {
        nazwa: "Artykuły",
        hub: "/strefa-wiedzy",
        strony: [
          s("/strefa-wiedzy", "Strefa wiedzy"),
          s("/slownik", "Słownik pojęć"),
          s("/materialy", "Materiały do pobrania"),
          s("/strefa-wiedzy/jak-zabezpieczyc-firme-przed-wlamaniem", "Wideo: Zabezpieczenie firmy przed włamaniem, 6 ruchów"),
          s("/strefa-wiedzy/forma-opodatkowania-2027-6-ruchow", "Wideo: Forma opodatkowania 2027, 6 ruchów"),
          s("/strefa-wiedzy/ksef-2027-w-malej-firmie", "Wideo: KSeF w małej firmie od 2027"),
          s("/strefa-wiedzy/e-doreczenia-w-firmie", "Wideo: e-Doręczenia w firmie: obowiązek i 14 dni"),
          s("/strefa-wiedzy/automatyzacja-obslugi-klienta", "Wideo: Automatyzacja obsługi klienta"),
          s("/strefa-wiedzy/od-czego-zaczac-automatyzacje-obslugi-klienta", "Od czego zacząć automatyzację obsługi klienta"),
          s("/strefa-wiedzy/otwarcie-maila-z-oferta", "Wideo: Otwarcie maila a przeczytanie oferty"),
          s("/strefa-wiedzy/crm-dla-posrednika-kredytowego-jedna-sprawa", "Wideo: CRM dla pośrednika kredytowego"),
          s("/strefa-wiedzy/n8n-zapier-czy-wlasny-serwer", "Wideo: n8n na serwerze czy Zapier"),
          s("/strefa-wiedzy/crm-dla-malej-firmy-excel-gotowy-czy-wlasny", "Wideo: CRM dla małej firmy"),
          s("/strefa-wiedzy/strona-dla-malej-firmy-wordpress-wix-czy-nextjs", "Wideo: WordPress, Wix czy Next.js"),
          s("/strefa-wiedzy/crm-dla-posrednika-kredytowego-arkusz-czy-crm", "Wideo: CRM pośrednika: arkusz czy CRM"),
          s("/strefa-wiedzy/lejek-wazony-posrednik-kredytowy", "Wideo: Lejek ważony u pośrednika"),
          s("/strefa-wiedzy/wizytowka-google-i-google-ads", "Wideo: Wizytówka Google i Google Ads"),
          s("/strefa-wiedzy/strona-ktora-sprzedaje", "Wideo: Strona, która sprzedaje"),
          s("/strefa-wiedzy/crm-dla-firmy-fotowoltaicznej-zeszyt-arkusz-czy-crm", "Wideo: CRM dla firmy OZE: zeszyt, arkusz, CRM"),
          s("/strefa-wiedzy/kalkulator-oze-formularz-wycena-czy-kalkulator", "Wideo: Kalkulator OZE: formularz, wycena, kalkulator"),
          s("/strefa-wiedzy/klient-nie-odpowiada-na-oferte", "Klient nie odpowiada na ofertę"),
          s("/strefa-wiedzy/obiekcje-klienta", "Obiekcje klienta: jak odpowiadać"),
          s("/strefa-wiedzy/klient-mowi-za-drogo", "Klient mówi, że za drogo"),
          s("/strefa-wiedzy/spotkanie-z-klientem-przygotowanie", "Przygotowanie do spotkania z klientem"),
          s("/strefa-wiedzy/kategoria/[slug]", "Kategoria artykułów"),
          s("/strefa-wiedzy/ai-w-automatyzacji-firm", "AI w automatyzacji firm"),
          s("/strefa-wiedzy/automatyzacja-crm-od-czego-zaczac", "Automatyzacja CRM z AI, od czego zacząć"),
          s("/strefa-wiedzy/automatyzacja-vs-zatrudnienie", "Automatyzacja vs zatrudnienie"),
          s("/strefa-wiedzy/bledy-w-rejestrze-obiektow-hotelarskich", "Błędy w rejestrze hoteli"),
          s("/strefa-wiedzy/co-jest-nie-tak-ze-stronami-dealerow", "Badanie stron dealerów"),
          s("/strefa-wiedzy/co-to-jest-automatyzacja-procesow-biznesowych", "Czym jest automatyzacja procesów"),
          s("/strefa-wiedzy/crm-dla-jednoosobowej-firmy", "CRM dla jednoosobowej firmy"),
          s("/strefa-wiedzy/czy-ai-widzi-strony-dealerow", "Czy AI widzi strony dealerów"),
          s("/strefa-wiedzy/hubspot-vs-pipedrive", "HubSpot vs Pipedrive"),
          s("/strefa-wiedzy/integracje-api-w-firmie-kiedy-warto", "Integracje API, kiedy warto"),
          s("/strefa-wiedzy/biala-lista-vat-nowe-api", "Biała lista VAT: nowy adres API"),
          s("/strefa-wiedzy/e-doreczenia-adres-prywatny-i-firmowy", "e-Doręczenia: adres prywatny i firmowy"),
          s("/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen", "Czy firma ma adres do e-Doręczeń"),
          s("/strefa-wiedzy/lead-w-weekend-black-friday", "Lead w weekend po Black Friday"),
          s("/strefa-wiedzy/przerwa-swiateczna-w-firmie", "Przerwa świąteczna w firmie"),
          s("/strefa-wiedzy/wygasajace-domeny-jak-znalezc", "Wygasające domeny: jak znaleźć dobrą"),
          s("/strefa-wiedzy/monitoring-konkurencji-co-sprawdzac", "Monitoring konkurencji: co sprawdzać"),
          s("/strefa-wiedzy/faktury-z-ksef-po-zmianie-biura", "Faktury z KSeF po zmianie biura"),
          s("/strefa-wiedzy/faktury-kosztowe-z-ksef", "Faktury kosztowe z KSeF"),
          s("/strefa-wiedzy/faktura-gdy-ksef-nie-dziala", "Faktura, gdy KSeF nie działa"),
          s("/strefa-wiedzy/blad-w-fakturze-ksef", "Błąd w fakturze w KSeF"),
          s("/strefa-wiedzy/faktura-zaliczkowa-ksef", "Faktura zaliczkowa w KSeF"),
          s("/strefa-wiedzy/oznaczenia-jpk-ksef", "Oznaczenia KSeF w JPK_VAT"),
          s("/strefa-wiedzy/numer-ksef-w-przelewie", "Numer KSeF w przelewie"),
          s("/strefa-wiedzy/samofakturowanie-ksef", "Samofakturowanie w KSeF"),
          s("/strefa-wiedzy/faktura-dla-osoby-prywatnej-ksef", "Faktura dla osoby prywatnej a KSeF"),
          s("/strefa-wiedzy/faktura-dla-kontrahenta-zagranicznego-ksef", "Faktura dla firmy zagranicznej a KSeF"),
          s("/strefa-wiedzy/ksef-jdg-zwolniona-z-vat", "KSeF w JDG zwolnionej z VAT"),
          s("/strefa-wiedzy/zalacznik-do-faktury-ksef", "Załącznik do faktury w KSeF"),
          s("/strefa-wiedzy/zaw-fa-ksef", "ZAW-FA w spółce"),
          s("/strefa-wiedzy/gutschrift-ksef", "Gutschrift a KSeF"),
          s("/strefa-wiedzy/faktura-do-paragonu-ksef", "Faktura do paragonu a KSeF"),
          s("/strefa-wiedzy/oznaczenie-fp-faktura-do-paragonu-ksef", "Oznaczenie FP w KSeF"),
          s("/strefa-wiedzy/proforma-ksef", "Proforma a KSeF"),
          s("/strefa-wiedzy/limit-10-tys-poza-ksef", "Limit 10 tys. zł poza KSeF"),
          s("/strefa-wiedzy/certyfikat-ksef", "Certyfikat KSeF"),
          s("/strefa-wiedzy/upo-w-ksef", "UPO w KSeF"),
          s("/strefa-wiedzy/program-do-faktur-przed-ksef-2027", "Program do faktur przed KSeF 2027"),
          s("/strefa-wiedzy/ocr-a-ksef", "OCR a KSeF"),
          s("/strefa-wiedzy/faktura-wewnetrzna-ksef", "Faktura wewnętrzna a KSeF"),
          s("/strefa-wiedzy/faktura-vat-rr-ksef", "Faktura VAT RR w KSeF"),
          s("/strefa-wiedzy/data-wystawienia-faktury-ksef", "Data wystawienia faktury w KSeF"),
          s("/strefa-wiedzy/jaka-forma-opodatkowania-jdg-2026", "Forma opodatkowania JDG 2026"),
          s("/strefa-wiedzy/jak-liczyc-zdrowotna-jdg", "Składka zdrowotna w JDG"),
          s("/strefa-wiedzy/jak-polaczyc-crm-z-innymi-systemami", "Łączenie CRM z systemami"),
          s("/strefa-wiedzy/jak-policzyc-roi-z-automatyzacji", "ROI z automatyzacji"),
          s("/strefa-wiedzy/narzedzie-do-automatyzacji-rozliczen", "Narzędzie do automatyzacji rozliczeń"),
          s("/strefa-wiedzy/jak-uporzadkowac-proces-sprzedazy-w-crm", "Proces sprzedaży w CRM"),
          s("/strefa-wiedzy/jak-zautomatyzowac-raportowanie-w-firmie", "Automatyzacja raportowania w firmie"),
          s("/strefa-wiedzy/kiedy-ai-ma-sens-a-kiedy-nie", "Kiedy AI ma sens"),
          s("/strefa-wiedzy/kiedy-odliczyc-vat-z-faktury-ksef", "Odliczenie VAT z faktury KSeF"),
          s("/strefa-wiedzy/konwersje-pokazuja-zero", "Konwersje pokazują zero"),
          s("/strefa-wiedzy/maile-trafiaja-do-spamu", "Maile trafiają do spamu"),
          s("/strefa-wiedzy/make-vs-n8n", "Make vs n8n"),
          s("/strefa-wiedzy/maly-zus-plus-kiedy-sie-oplaca", "Mały ZUS Plus"),
          s("/strefa-wiedzy/n8n-vs-zapier", "n8n vs Zapier"),
          s("/strefa-wiedzy/najczestsze-bledy-w-raportowaniu-sprzedazy", "Błędy w raportowaniu sprzedaży"),
          s("/strefa-wiedzy/numeracja-faktur-ksef-2027", "Numeracja faktur w KSeF w 2027"),
          s("/strefa-wiedzy/panel-do-sesji-ai", "Panel do sesji AI"),
          s("/strefa-wiedzy/pipedrive-vs-salesforce", "Pipedrive vs Salesforce"),
          s("/strefa-wiedzy/podszywanie-pod-salony-samochodowe", "Podszywanie pod salony samochodowe"),
          s("/strefa-wiedzy/podszywanie-sie-pod-firmowy-email", "Podszywanie pod firmowy adres"),
          s("/strefa-wiedzy/ryczalt-czy-liniowy", "Ryczałt czy liniowy"),
          s("/strefa-wiedzy/salesforce-dla-malej-firmy", "Salesforce dla małej firmy"),
          s("/strefa-wiedzy/skala-czy-liniowy-jdg", "Skala czy liniowy w JDG"),
          s("/strefa-wiedzy/vat-w-jdg-kiedy-warto", "VAT w JDG"),
          s("/strefa-wiedzy/zmiana-formy-opodatkowania-2027", "Zmiana formy opodatkowania na 2027"),
          s("/strefa-wiedzy/zapier-make-n8n-porownanie", "Zapier, Make i n8n"),
          s("/strefa-wiedzy/zapier-vs-make", "Zapier vs Make"),
          s("/ile-spolek-znika-z-krs", "Spółki znikające z KRS"),
          s("/dane-z-badan", "Dane z badań"),
          s("/zapier-make", "Zapier vs Make, wdrożenie"),
          s("/make-vs-n8n-crm", "Make czy n8n w CRM"),
        ],
      },
    ],
  },
  {
    slug: "o-nas",
    nazwa: "O nas",
    wMenu: true,
    grupy: [
      {
        nazwa: "O nas",
        strony: [
          s("/realizacje", "Realizacje"),
          s("/case-study", "Modelowe przepływy"),
          s("/jak-pracuje", "Jak pracujemy"),
          s("/dla-zespolu", "FluxLab w skrócie"),
          s("/jak-zbudowana", "Jak zbudowana jest ta strona"),
          s("/zmiany", "Ostatnie zmiany na stronie"),
          s("/pilotaz", "Program pilotażowy"),
          s("/kontakt", "Kontakt"),
        ],
      },
    ],
  },
  {
    slug: "prawne",
    nazwa: "Prawne i techniczne",
    wMenu: false,
    grupy: [
      {
        nazwa: "Prawne i techniczne",
        strony: [
          s("/polityka-prywatnosci", "Polityka prywatności"),
          s("/regulamin", "Regulamin"),
          s("/nie-licz-mnie", "Nie licz moich wizyt"),
          s("/cv", "CV Pawła Iwanka"),
          s("/panel", "Panel Fluxdesk"),
          s("/dziekuje", "Podziękowanie za zgłoszenie"),
          s("/spis-stron", "Spis stron"),
        ],
      },
    ],
  },
];

function normalizuj(href: string): string {
  const bez = href.split(/[?#]/)[0];
  return bez.length > 1 ? bez.replace(/\/+$/, "") : bez;
}

export function sekcjaStrony(
  href: string,
): { sekcja: Sekcja; grupa: Grupa; strona: Strona } | undefined {
  const h = normalizuj(href);
  for (const sekcja of SEKCJE) {
    for (const grupa of sekcja.grupy) {
      const strona = grupa.strony.find((x) => x.href === h);
      if (strona) return { sekcja, grupa, strona };
    }
  }
  if (h.startsWith("/strefa-wiedzy/")) {
    const sekcja = SEKCJE.find((x) => x.slug === "strefa-wiedzy")!;
    const grupa = sekcja.grupy.find((g) => g.nazwa === "Artykuły")!;
    const kategoria = grupa.strony.find((x) => x.href === "/strefa-wiedzy/kategoria/[slug]")!;
    const strona = h.startsWith("/strefa-wiedzy/kategoria/")
      ? kategoria
      : { href: h, nazwa: "Artykuł" };
    return { sekcja, grupa, strona };
  }
  return undefined;
}

export function nazwaStrony(href: string): string | undefined {
  const h = normalizuj(href);
  for (const sekcja of SEKCJE)
    for (const grupa of sekcja.grupy)
      for (const strona of grupa.strony) if (strona.href === h) return strona.nazwa;
  return undefined;
}

export function wszystkieStrony(): Strona[] {
  const widziane = new Set<string>();
  const wynik: Strona[] = [];
  for (const sekcja of SEKCJE)
    for (const grupa of sekcja.grupy)
      for (const strona of grupa.strony) {
        if (widziane.has(strona.href)) continue;
        widziane.add(strona.href);
        wynik.push(strona);
      }
  return wynik;
}
