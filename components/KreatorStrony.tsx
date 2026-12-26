"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { useRouter } from "next/navigation";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";

type Branza = {
  etykieta: string;
  haslo: string;
  pod: string;
  uslugi: [string, string, string];
  przycisk: string;
  kolor: string;
  zapytanie: [string, string];
  widget: [string, [string, string, string]];
  opisy: [string, string, string];
  uklad: "split" | "pelny" | "luk" | "lewy" | "menu" | "skos" | "srodek";
  liczby?: [string, string][];
  cennik?: [string, string][];
  slowa?: RegExp;
  foto?: string;
};

const BRANZE: Record<string, Branza> = {
  zdrowie: {
    etykieta: "Gabinet",
    haslo: "Umów wizytę bez dzwonienia",
    pod: "Wolne terminy online i przypomnienie SMS dzień przed wizytą.",
    uslugi: ["Konsultacja", "Terapia", "Rehabilitacja"],
    przycisk: "Umów wizytę",
    kolor: "#0f766e",
    zapytanie: ["Anna", "Czy jest wolny termin w piątek po 16?"],
    widget: ["Wolne terminy, jutro", ["9:30", "12:00", "16:15"]],
    opisy: ["Pierwsza wizyta", "Plan leczenia", "Po urazie"],
    uklad: "split",
    slowa:
      /fizjo|gabinet|dent|stomat|lekarz|klinik|przychodni|psycholog|rehab|zdrow|medy|ortod|weteryn|optyk|optycz|okular|masa[żz]/i,
  },
  ogrod: {
    etykieta: "Ogrody",
    haslo: "Ogród, który cieszy od pierwszej wiosny",
    pod: "Projekt, zakładanie i pielęgnacja. Wycena po zdjęciach działki w 48 godzin.",
    uslugi: ["Projekt ogrodu", "Trawnik z rolki", "Nawadnianie"],
    przycisk: "Wyceń ogród",
    kolor: "#4d7c0f",
    zapytanie: ["Joanna", "Działka 600 m², chcemy trawnik i żywopłot. Ile?"],
    widget: ["Wizyta na działce", ["pon 9:00", "śr 15:00", "sob 10:00"]],
    opisy: ["Od 900\u00a0zł", "Od 30\u00a0zł/m²", "Od 3\u00a0500\u00a0zł"],
    uklad: "luk",
    slowa:
      /ogród|ogrod|zieleń|zielen|trawnik|sad\b|kwiat|florys|szkółk|szkolk|arborys|drzew/i,
  },
  budowa: {
    etykieta: "Remonty",
    haslo: "Remont z terminem i ceną z góry",
    pod: "Wycena po zdjęciach w 24 godziny, start prac w dwa tygodnie.",
    uslugi: ["Remonty mieszkań", "Łazienki", "Elewacje"],
    przycisk: "Wyceń remont",
    kolor: "#c2410c",
    zapytanie: ["Marek", "Ile za łazienkę 6 m²? Zdjęcia w załączniku."],
    widget: ["Wycena w 24 h", ["Łazienka", "Kuchnia", "Całość"]],
    opisy: ["Pod klucz", "Od projektu", "Z gwarancją"],
    uklad: "pelny",
    liczby: [
      ["24 h", "na wycenę"],
      ["380", "remontów"],
      ["5 lat", "gwarancji"],
    ],
    slowa:
      /bud|remont|dach|dekarz|instal|elektr|hydraul|architekt|wnętrz|wnetrz|wykończ|wykoncz|okna|okien|stolar|posadz|malar|klimat/i,
  },
  uroda: {
    etykieta: "Uroda",
    haslo: "Twój termin w dwa kliknięcia",
    pod: "Rezerwacja online całą dobę, cennik i metamorfozy w jednym miejscu.",
    uslugi: ["Strzyżenie", "Koloryzacja", "Paznokcie"],
    przycisk: "Zarezerwuj",
    kolor: "#be185d",
    zapytanie: ["Kasia", "Koloryzacja w sobotę rano, da się?"],
    widget: ["Wolne dziś", ["11:00", "13:30", "17:45"]],
    opisy: ["Od 60 zł", "Od 180 zł", "Od 90 zł"],
    uklad: "luk",
    slowa:
      /salon|fryz|beauty|kosmet|uroda|paznok|barber|(?<!car ?)spa\b|makija|brwi|rzęs|rzes|tatua|manicur|pedicur|nails?\b|lash|\bbrow\b/i,
  },
  biuro: {
    etykieta: "Biuro, kancelaria",
    haslo: "Księgowość bez kolejek i stresu",
    pod: "Odpowiadamy w 24 godziny, dokumenty wysyłasz zdjęciem z telefonu.",
    uslugi: ["Księgowość", "Kadry i płace", "Doradztwo"],
    przycisk: "Zapytaj o ofertę",
    kolor: "#1d4ed8",
    zapytanie: ["Firma Nowak", "Szukamy księgowej od stycznia, JDG z VAT."],
    widget: ["Konsultacja online", ["pon 10", "wt 14", "śr 9"]],
    opisy: ["JDG i spółki", "Od 1 osoby", "Podatki, ZUS"],
    uklad: "lewy",
    liczby: [
      ["24 h", "odpowiedź"],
      ["210", "firm w obsłudze"],
      ["15 lat", "doświadczenia"],
    ],
    slowa:
      /kancel|biur|rachun|księg|ksieg|prawn|adwok|radc|notar|doradz|podat|ubezpiecz|nieruchom/i,
  },
  gastro: {
    etykieta: "Gastronomia",
    haslo: "Zamów online albo zarezerwuj stolik",
    pod: "Menu na telefonie, dowóz w okolicy i stolik bez dzwonienia.",
    uslugi: ["Menu dnia", "Catering", "Rezerwacje"],
    przycisk: "Zobacz menu",
    kolor: "#b45309",
    zapytanie: ["Rezerwacja", "Stolik dla 6 osób, sobota 19:00."],
    widget: ["Stolik na dziś", ["18:00", "19:30", "20:45"]],
    opisy: ["Zmienia się co dzień", "Firmy i imprezy", "Bez dzwonienia"],
    uklad: "menu",
    cennik: [
      ["Pizza Margherita", "32 zł"],
      ["Pierogi z mięsem", "29 zł"],
      ["Tiramisu domowe", "19 zł"],
    ],
    slowa:
      /restaur|kawiar|pizz|bistro|\bbar\b|cater|gastro|pierog|kuchni|cukier|piekar|sushi|kebab|burger/i,
  },
  detailing: {
    etykieta: "Detailing",
    haslo: "Lakier jak z salonu, termin bez czekania",
    pod: "Pakiety z ceną od razu, zdjęcia efektów i wolne terminy na ten tydzień.",
    uslugi: ["Korekta lakieru", "Powłoka ceramiczna", "Pranie wnętrza"],
    przycisk: "Wybierz pakiet",
    kolor: "#0e7490",
    zapytanie: ["Tomek", "Ceramika na BMW 3, ile trwa i ile kosztuje?"],
    widget: ["Wolne stanowisko", ["czw 8:00", "pt 12:00", "sob 9:00"]],
    opisy: ["1 albo 2 etapy", "Do 5 lat ochrony", "Ozonowanie gratis"],
    uklad: "pelny",
    liczby: [
      ["640", "aut po detailingu"],
      ["5 lat", "trwałość powłoki"],
      ["24 h", "na odbiór"],
    ],
    slowa:
      /detail|ceramik|powłok|powlok|myjni|polerow|folia|ppf|car ?spa|wosk|car ?wash/i,
  },
  auto: {
    etykieta: "Warsztat",
    haslo: "Naprawa z terminem, nie „jakoś w tygodniu”",
    pod: "Wolne terminy online, wycena przed naprawą i SMS, gdy auto gotowe.",
    uslugi: ["Mechanika", "Diagnostyka", "Opony"],
    przycisk: "Umów serwis",
    kolor: "#dc2626",
    zapytanie: ["Piotr", "Stuki przy hamowaniu, kiedy mogę podjechać?"],
    widget: ["Wolne terminy serwisu", ["jutro 8", "jutro 13", "pt 9:30"]],
    opisy: ["Wycena przed", "Komputerowa", "Wymiana, hotel"],
    uklad: "skos",
    liczby: [
      ["8 h", "średnia naprawa"],
      ["1 200", "aut rocznie"],
      ["12 mies.", "gwarancji"],
    ],
    slowa:
      /warszt|mechan|auto|samoch|opon|wulkan|(?<!office\s)serwis(?!\s*(komput|laptop|telefon|agd|rtv))|lakier|motocyk/i,
  },
  inne: {
    etykieta: "Inna",
    haslo: "Klienci znajdą Cię w Google",
    pod: "Strona, która odpowiada na pytania i zbiera zapytania, zanim zadzwoni konkurencja.",
    uslugi: ["Oferta", "Realizacje", "Opinie"],
    przycisk: "Zapytaj o ofertę",
    kolor: "#6d28d9",
    zapytanie: ["Nowy klient", "Prosimy o ofertę na przyszły tydzień."],
    widget: ["Bezpłatna wycena", ["Dziś", "Jutro", "Ten tydzień"]],
    opisy: ["Ceny od razu", "Zdjęcia prac", "Z Google"],
    uklad: "srodek",
  },
};

/** Odmiany w obrębie branży, rozpoznane po nazwie firmy. */
const ODMIANY: { k: string; slowa: RegExp; z: Partial<Branza> }[] = [
  {
    k: "inne",
    slowa: /^(?!.*(stowarz|fundac|klub|ps[aóoy]|pies|zwierz|dzieci|żłob|zlob|nia[ńn]))(?=.*(opiek|senior|starośc|starosc)).*(dom|rezyden|ośrod|osrod|opiek|senior)/i,
    z: {
      foto: "o-dom-opieki",
      etykieta: "Dom opieki",
      haslo: "Spokojna starość w miejscu, które sam możesz obejrzeć",
      pod: "Pokoje ze zdjęciami, opieka całą dobę, cennik pobytu i wolne miejsca.",
      uslugi: ["Pobyt stały", "Pobyt czasowy", "Rehabilitacja"],
      przycisk: "Umów wizytę w ośrodku",
      zapytanie: ["Pani Joanna", "Szukam miejsca dla mamy po udarze od stycznia. Jest wolny pokój?"],
      widget: ["Wolne miejsca", ["pokój 1-os. (1)", "pokój 2-os. (2)", "od 15 sty"]],
      opisy: ["Od 5 900 zł/mies.", "Od 220 zł/doba", "W cenie"],
      liczby: [["24 h", "opieka pielęgniarska"], ["32", "mieszkańców"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /^(?!.*(stowarz|fundac|klub|ps[aóoy]|pies|zwierz|dzieci|żłob|zlob|nia[ńn]))(?=.*(opiek|senior|starośc|starosc)).*(dom|rezyden|ośrod|osrod|opiek|senior)/i,
    z: {
      foto: "o-dom-opieki",
      etykieta: "Dom opieki",
      haslo: "Spokojna starość w miejscu, które sam możesz obejrzeć",
      pod: "Pokoje ze zdjęciami, opieka całą dobę, cennik pobytu i wolne miejsca.",
      uslugi: ["Pobyt stały", "Pobyt czasowy", "Rehabilitacja"],
      przycisk: "Umów wizytę w ośrodku",
      zapytanie: ["Pani Joanna", "Szukam miejsca dla mamy po udarze od stycznia. Jest wolny pokój?"],
      widget: ["Wolne miejsca", ["pokój 1-os. (1)", "pokój 2-os. (2)", "od 15 sty"]],
      opisy: ["Od 5 900 zł/mies.", "Od 220 zł/doba", "W cenie"],
      liczby: [["24 h", "opieka pielęgniarska"], ["32", "mieszkańców"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /drukar|poligraf|\bdruk/i,
    z: {
      foto: "o-drukarnia",
      etykieta: "Drukarnia",
      haslo: "Wydruk na jutro, cena od razu",
      pod: "Oferta z cenami za nakład, przesłanie pliku, druk ekspres i wysyłka.",
      uslugi: ["Ulotki i wizytówki", "Banery i plakaty", "Katalogi"],
      przycisk: "Wyślij plik do druku",
      zapytanie: ["Michał", "500 ulotek A5, dwustronnie, kreda 170 g, na piątek. Ile?"],
      widget: ["Realizacja", ["ekspres 24 h", "standard 3 dni", "kurier 1 dzień"]],
      opisy: ["Od 89 zł/1000", "Od 69 zł/m²", "Od 9 zł/szt."],
      liczby: [["20 000+", "zleceń"], ["24 h", "druk ekspres"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /kajak|spływ|splyw|kanu/i,
    z: {
      foto: "o-kajaki",
      etykieta: "Spływy kajakowe",
      haslo: "Rzeka, cisza i kajak gotowy na starcie",
      pod: "Trasy z czasem płynięcia, cennik z transportem, wolne kajaki i rezerwacja.",
      uslugi: ["Trasa 2 h", "Trasa 5 h", "Spływy dla grup"],
      przycisk: "Zarezerwuj kajaki",
      zapytanie: ["Piotrek", "6 kajaków na sobotę 18 lipca, trasa na pół dnia, z dowozem?"],
      widget: ["Wolne kajaki", ["sob 11 lip (14)", "nd 12 lip (20)", "sob 18 lip (6)"]],
      opisy: ["Od 70 zł/kajak", "Od 110 zł/kajak", "Od 60 zł/os."],
      liczby: [["60", "kajaków"], ["5 tras", "od 2 do 8 h"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*jubil).*zegar/i,
    z: {
      foto: "o-zegarmistrz",
      etykieta: "Zegarmistrz",
      haslo: "Zegarek po dziadku znowu chodzi",
      pod: "Naprawa i serwis zegarków, renowacja zegarów, cennik i wycena po zdjęciu.",
      uslugi: ["Wymiana baterii", "Serwis mechanizmu", "Renowacja zegarów"],
      przycisk: "Wyceń naprawę",
      zapytanie: ["Pan Zbigniew", "Zegarek automatyczny po ojcu spóźnia 10 minut na dobę. Warto?"],
      widget: ["Czas naprawy", ["bateria 10 min", "czyszczenie 7 dni", "zegar ścienny 3 tyg."]],
      opisy: ["Od 25 zł", "Od 250 zł", "Od 400 zł"],
      liczby: [["35 lat", "w zawodzie"], ["8 000+", "naprawionych"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /kart(ing|odrom)|gokart/i,
    z: {
      foto: "o-karting",
      etykieta: "Tor kartingowy",
      haslo: "Adrenalina, pomiar czasu i podium dla zwycięzcy",
      pod: "Cennik przejazdów, wolne godziny, urodziny, grand prix dla firm i vouchery.",
      uslugi: ["Przejazdy 10 min", "Grand prix dla firm", "Urodziny"],
      przycisk: "Zarezerwuj tor",
      zapytanie: ["Bartek", "Kawalerski, 10 osób, sobota 18:00, grand prix z podium. Wolne?"],
      widget: ["Wolne godziny", ["pt 19:00", "sob 18:00", "nd 14:00"]],
      opisy: ["Od 59 zł", "Od 149 zł/os.", "Od 69 zł/os."],
      liczby: [["800 m", "toru"], ["20", "gokartów"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /strzel/i,
    z: {
      foto: "o-strzelnica",
      etykieta: "Strzelnica",
      haslo: "Pierwszy strzał z instruktorem obok",
      pod: "Pakiety z cenami, rezerwacja stanowiska, kursy na patent i vouchery.",
      uslugi: ["Pakiety dla początkujących", "Kurs na patent", "Imprezy firmowe"],
      przycisk: "Zarezerwuj stanowisko",
      zapytanie: ["Kasia", "Voucher na strzelanie dla męża na urodziny, pakiet z AK i Glockiem."],
      widget: ["Wolne stanowiska", ["pt 17:00", "sob 12:00", "sob 15:30"]],
      opisy: ["Od 199 zł", "Od 1 200 zł", "Od 249 zł/os."],
      liczby: [["12", "stanowisk"], ["30+", "rodzajów broni"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "gastro",
    slowa: /truck|na k[óo]łkach/i,
    z: {
      foto: "o-foodtruck",
      etykieta: "Food truck",
      haslo: "Dziś stoimy bliżej, niż myślisz",
      pod: "Menu z cenami, grafik postojów, wynajem na wesela i eventy firmowe.",
      uslugi: ["Menu", "Gdzie stoimy", "Wynajem na imprezy"],
      przycisk: "Zapytaj o wynajem",
      zapytanie: ["Ola", "Wesele 150 osób 4 lipca, truck na poprawiny o 23:00. Cena?"],
      widget: ["Gdzie stoimy", ["pt: Rynek 12-20", "sob: festiwal", "nd: plaża 13-21"]],
      opisy: ["Od 29 zł", "Śr-nd", "Od 35 zł/porcja"],
      liczby: [["300+", "imprez"], ["150", "porcji na godzinę"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /truck|na k[óo]łkach/i,
    z: {
      foto: "o-foodtruck",
      etykieta: "Food truck",
      haslo: "Dziś stoimy bliżej, niż myślisz",
      pod: "Menu z cenami, grafik postojów, wynajem na wesela i eventy firmowe.",
      uslugi: ["Menu", "Gdzie stoimy", "Wynajem na imprezy"],
      przycisk: "Zapytaj o wynajem",
      zapytanie: ["Ola", "Wesele 150 osób 4 lipca, truck na poprawiny o 23:00. Cena?"],
      widget: ["Gdzie stoimy", ["pt: Rynek 12-20", "sob: festiwal", "nd: plaża 13-21"]],
      opisy: ["Od 29 zł", "Śr-nd", "Od 35 zł/porcja"],
      liczby: [["300+", "imprez"], ["150", "porcji na godzinę"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /pasiek|pszczel|\bmiod|\bmiód|\bbarć|\bbarc\b/i,
    z: {
      foto: "o-pasieka",
      etykieta: "Pasieka",
      haslo: "Miód prosto z ula, z adresem pasieki na słoiku",
      pod: "Rodzaje miodu z cenami, zamówienie z wysyłką, odbiór w pasiece i zestawy.",
      uslugi: ["Miody", "Zestawy na prezent", "Produkty pszczele"],
      przycisk: "Zamów miód",
      zapytanie: ["Ania", "2 słoiki lipowego i 1 gryczany, kurier do Gdańska. Ile?"],
      widget: ["Dostępne miody", ["lipowy", "gryczany", "spadziowy"]],
      opisy: ["Od 45 zł/słoik", "Od 99 zł", "Od 35 zł"],
      liczby: [["120", "uli"], ["3 pokolenia", "pszczelarzy"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /detekty/i,
    z: {
      foto: "o-detektyw",
      etykieta: "Detektyw",
      haslo: "Odpowiedź, której potrzebujesz, w pełnej dyskrecji",
      pod: "Usługi dla osób i firm, licencja, zasady poufności i dyskretny formularz.",
      uslugi: ["Sprawy rodzinne", "Sprawy dla firm", "Ustalanie miejsca pobytu"],
      przycisk: "Napisz dyskretnie",
      zapytanie: ["Klient", "Podejrzewam, że pracownik na L4 pracuje u konkurencji. Co dalej?"],
      widget: ["Kontakt", ["odpowiedź w 2 h", "spotkanie poza biurem", "poufnie"]],
      opisy: ["Od 1 200 zł", "Od 2 500 zł", "Od 1 500 zł"],
      liczby: [["Licencja", "MSWiA"], ["20 lat", "doświadczenia"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "biuro",
    slowa: /detekty/i,
    z: {
      foto: "o-detektyw",
      etykieta: "Detektyw",
      haslo: "Odpowiedź, której potrzebujesz, w pełnej dyskrecji",
      pod: "Usługi dla osób i firm, licencja, zasady poufności i dyskretny formularz.",
      uslugi: ["Sprawy rodzinne", "Sprawy dla firm", "Ustalanie miejsca pobytu"],
      przycisk: "Napisz dyskretnie",
      zapytanie: ["Klient", "Podejrzewam, że pracownik na L4 pracuje u konkurencji. Co dalej?"],
      widget: ["Kontakt", ["odpowiedź w 2 h", "spotkanie poza biurem", "poufnie"]],
      opisy: ["Od 1 200 zł", "Od 2 500 zł", "Od 1 500 zł"],
      liczby: [["Licencja", "MSWiA"], ["20 lat", "doświadczenia"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "ogrod",
    slowa: /ogrodze|p[łl]ot(?!er)|bram[ya]\b|furtk/i,
    z: {
      foto: "o-ogrodzenia",
      etykieta: "Ogrodzenia",
      haslo: "Ogrodzenie postawione w 2 dni, bez niespodzianek w cenie",
      pod: "Rodzaje ogrodzeń z ceną za metr, bramy z automatyką, realizacje i wycena.",
      uslugi: ["Ogrodzenia panelowe", "Bramy przesuwne", "Ogrodzenia nowoczesne"],
      przycisk: "Wyceń ogrodzenie",
      zapytanie: ["Krzysiek", "Działka 30×40 m, panel 1,5 m, brama przesuwna z napędem. Ile?"],
      widget: ["Wolne terminy montażu", ["od 12 sty", "od 2 lut", "marzec"]],
      opisy: ["Od 129 zł/mb", "Od 4 900 zł", "Od 390 zł/mb"],
      liczby: [["1 400+", "ogrodzeń"], ["Gwarancja", "5 lat"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /ogrodze|p[łl]ot(?!er)|bram[ya]\b|furtk/i,
    z: {
      foto: "o-ogrodzenia",
      etykieta: "Ogrodzenia",
      haslo: "Ogrodzenie postawione w 2 dni, bez niespodzianek w cenie",
      pod: "Rodzaje ogrodzeń z ceną za metr, bramy z automatyką, realizacje i wycena.",
      uslugi: ["Ogrodzenia panelowe", "Bramy przesuwne", "Ogrodzenia nowoczesne"],
      przycisk: "Wyceń ogrodzenie",
      zapytanie: ["Krzysiek", "Działka 30×40 m, panel 1,5 m, brama przesuwna z napędem. Ile?"],
      widget: ["Wolne terminy montażu", ["od 12 sty", "od 2 lut", "marzec"]],
      opisy: ["Od 129 zł/mb", "Od 4 900 zł", "Od 390 zł/mb"],
      liczby: [["1 400+", "ogrodzeń"], ["Gwarancja", "5 lat"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /ogrodze|p[łl]ot(?!er)|bram[ya]\b|furtk/i,
    z: {
      foto: "o-ogrodzenia",
      etykieta: "Ogrodzenia",
      haslo: "Ogrodzenie postawione w 2 dni, bez niespodzianek w cenie",
      pod: "Rodzaje ogrodzeń z ceną za metr, bramy z automatyką, realizacje i wycena.",
      uslugi: ["Ogrodzenia panelowe", "Bramy przesuwne", "Ogrodzenia nowoczesne"],
      przycisk: "Wyceń ogrodzenie",
      zapytanie: ["Krzysiek", "Działka 30×40 m, panel 1,5 m, brama przesuwna z napędem. Ile?"],
      widget: ["Wolne terminy montażu", ["od 12 sty", "od 2 lut", "marzec"]],
      opisy: ["Od 129 zł/mb", "Od 4 900 zł", "Od 390 zł/mb"],
      liczby: [["1 400+", "ogrodzeń"], ["Gwarancja", "5 lat"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /fundac/i,
    z: {
      foto: "o-fundacja",
      etykieta: "Fundacja",
      haslo: "Pomagasz z nami. Każda wpłata ma imię i nazwisko",
      pod: "Projekty i podopieczni, wpłata BLIK w jednym kroku, KRS do 1,5% i sprawozdania.",
      uslugi: ["Wpłać darowiznę", "Przekaż 1,5%", "Zostań wolontariuszem"],
      przycisk: "Wesprzyj nas",
      zapytanie: ["Magda", "Chcę co miesiąc wpłacać 50 zł na leczenie Zosi, da się?"],
      widget: ["Zbiórka: rehabilitacja Zosi", ["zebrane 18 400 zł", "cel 25 000 zł", "312 darczyńców"]],
      opisy: ["BLIK, karta, przelew", "KRS 0000123456", "Od 16 lat"],
      liczby: [["1 200+", "podopiecznych"], ["94%", "wpłat na cele"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /fundac/i,
    z: {
      foto: "o-fundacja",
      etykieta: "Fundacja",
      haslo: "Pomagasz z nami. Każda wpłata ma imię i nazwisko",
      pod: "Projekty i podopieczni, wpłata BLIK w jednym kroku, KRS do 1,5% i sprawozdania.",
      uslugi: ["Wpłać darowiznę", "Przekaż 1,5%", "Zostań wolontariuszem"],
      przycisk: "Wesprzyj nas",
      zapytanie: ["Magda", "Chcę co miesiąc wpłacać 50 zł na leczenie Zosi, da się?"],
      widget: ["Zbiórka: rehabilitacja Zosi", ["zebrane 18 400 zł", "cel 25 000 zł", "312 darczyńców"]],
      opisy: ["BLIK, karta, przelew", "KRS 0000123456", "Od 16 lat"],
      liczby: [["1 200+", "podopiecznych"], ["94%", "wpłat na cele"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /fundac/i,
    z: {
      foto: "o-fundacja",
      etykieta: "Fundacja",
      haslo: "Pomagasz z nami. Każda wpłata ma imię i nazwisko",
      pod: "Projekty i podopieczni, wpłata BLIK w jednym kroku, KRS do 1,5% i sprawozdania.",
      uslugi: ["Wpłać darowiznę", "Przekaż 1,5%", "Zostań wolontariuszem"],
      przycisk: "Wesprzyj nas",
      zapytanie: ["Magda", "Chcę co miesiąc wpłacać 50 zł na leczenie Zosi, da się?"],
      widget: ["Zbiórka: rehabilitacja Zosi", ["zebrane 18 400 zł", "cel 25 000 zł", "312 darczyńców"]],
      opisy: ["BLIK, karta, przelew", "KRS 0000123456", "Od 16 lat"],
      liczby: [["1 200+", "podopiecznych"], ["94%", "wpłat na cele"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /stowarzysz/i,
    z: {
      foto: "o-stowarzyszenie",
      etykieta: "Stowarzyszenie",
      haslo: "Robimy razem więcej, niż każdy z nas osobno",
      pod: "Działania i wydarzenia, deklaracja członkowska online, składki i dokumenty.",
      uslugi: ["Wydarzenia i spotkania", "Deklaracja członkowska", "Składki online"],
      przycisk: "Dołącz do nas",
      zapytanie: ["Andrzej", "Chciałbym dołączyć, jaka jest składka i kiedy spotkanie?"],
      widget: ["Najbliższe spotkania", ["czw 18:00", "sob 10:00 rajd", "15 sty walne"]],
      opisy: ["Raz w miesiącu", "Online w 2 min", "60 zł/rok"],
      liczby: [["140", "członków"], ["35", "wydarzeń w roku"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /stowarzysz/i,
    z: {
      foto: "o-stowarzyszenie",
      etykieta: "Stowarzyszenie",
      haslo: "Robimy razem więcej, niż każdy z nas osobno",
      pod: "Działania i wydarzenia, deklaracja członkowska online, składki i dokumenty.",
      uslugi: ["Wydarzenia i spotkania", "Deklaracja członkowska", "Składki online"],
      przycisk: "Dołącz do nas",
      zapytanie: ["Andrzej", "Chciałbym dołączyć, jaka jest składka i kiedy spotkanie?"],
      widget: ["Najbliższe spotkania", ["czw 18:00", "sob 10:00 rajd", "15 sty walne"]],
      opisy: ["Raz w miesiącu", "Online w 2 min", "60 zł/rok"],
      liczby: [["140", "członków"], ["35", "wydarzeń w roku"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /stowarzysz/i,
    z: {
      foto: "o-stowarzyszenie",
      etykieta: "Stowarzyszenie",
      haslo: "Robimy razem więcej, niż każdy z nas osobno",
      pod: "Działania i wydarzenia, deklaracja członkowska online, składki i dokumenty.",
      uslugi: ["Wydarzenia i spotkania", "Deklaracja członkowska", "Składki online"],
      przycisk: "Dołącz do nas",
      zapytanie: ["Andrzej", "Chciałbym dołączyć, jaka jest składka i kiedy spotkanie?"],
      widget: ["Najbliższe spotkania", ["czw 18:00", "sob 10:00 rajd", "15 sty walne"]],
      opisy: ["Raz w miesiącu", "Online w 2 min", "60 zł/rok"],
      liczby: [["140", "członków"], ["35", "wydarzeń w roku"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /parafi|kości[oó]ł|kosciol/i,
    z: {
      foto: "o-parafia",
      etykieta: "Parafia",
      haslo: "Msze, ogłoszenia i kancelaria w jednym miejscu",
      pod: "Porządek mszy, ogłoszenia z niedzieli, intencje, sakramenty i godziny kancelarii.",
      uslugi: ["Porządek mszy", "Ogłoszenia duszpasterskie", "Sakramenty"],
      przycisk: "Napisz do kancelarii",
      zapytanie: ["Pani Krystyna", "Chcę zamówić mszę za męża w lutym, jakie są wolne terminy?"],
      widget: ["Msze w niedzielę", ["8:00, 10:30", "12:00", "18:00"]],
      opisy: ["Pn-sob 7:00 i 18:00", "Co niedzielę", "Chrzest, ślub, pogrzeb"],
      liczby: [["1923", "rok budowy kościoła"], ["6", "wspólnot"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(suk|ślub|slub|kraw|mod[ay]|tatua|tatt|fryz|makija|foto)).*(atelier|artyst|rzeźb|rzezb|galeri|grafik[ai] art|obraz)/i,
    z: {
      foto: "o-artysta",
      etykieta: "Artysta",
      haslo: "Obraz, który zatrzyma wzrok każdego gościa",
      pod: "Portfolio w dużych zdjęciach, prace na sprzedaż, zamówienia i wystawy.",
      uslugi: ["Obrazy olejne", "Grafiki i druki", "Prace na zamówienie"],
      przycisk: "Zapytaj o pracę",
      zapytanie: ["Ewa", "Czy obraz z serii Morze 100×70 jest jeszcze dostępny?"],
      widget: ["Dostępne prace", ["Morze III, 100×70", "Las, 80×60", "druki A3"]],
      opisy: ["Od 1 800 zł", "Od 240 zł", "Od 2 500 zł"],
      liczby: [["14", "wystaw"], ["220+", "prac w kolekcjach"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(film|wideo|video|muzy|nagra|reklam|event|imprez)).*(produkc|fabryk|wytwórn|wytworn|\bcnc\b|tworzyw|opakowa|konstrukcj)/i,
    z: {
      foto: "o-produkcja",
      etykieta: "Firma produkcyjna",
      haslo: "Seria na termin, z jakością, którą da się zmierzyć",
      pod: "Możliwości produkcji, park maszynowy, certyfikaty i zapytanie z rysunkiem.",
      uslugi: ["Obróbka CNC", "Produkcja seryjna", "Prototypy"],
      przycisk: "Wyślij zapytanie",
      zapytanie: ["Marek, zakupy", "Potrzebujemy 2 000 szt. obudowy wg rysunku, termin 6 tygodni."],
      widget: ["Wycena", ["rysunek PDF/STEP", "odpowiedź 48 h", "próbka 7 dni"]],
      opisy: ["Tolerancja ±0,01 mm", "Od 500 szt.", "Od 5 dni"],
      liczby: [["38", "maszyn"], ["ISO 9001", "certyfikat"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /^(?!.*(film|wideo|video|muzy|nagra|reklam|event|imprez)).*(produkc|fabryk|wytwórn|wytworn|\bcnc\b|tworzyw|opakowa|konstrukcj)/i,
    z: {
      foto: "o-produkcja",
      etykieta: "Firma produkcyjna",
      haslo: "Seria na termin, z jakością, którą da się zmierzyć",
      pod: "Możliwości produkcji, park maszynowy, certyfikaty i zapytanie z rysunkiem.",
      uslugi: ["Obróbka CNC", "Produkcja seryjna", "Prototypy"],
      przycisk: "Wyślij zapytanie",
      zapytanie: ["Marek, zakupy", "Potrzebujemy 2 000 szt. obudowy wg rysunku, termin 6 tygodni."],
      widget: ["Wycena", ["rysunek PDF/STEP", "odpowiedź 48 h", "próbka 7 dni"]],
      opisy: ["Tolerancja ±0,01 mm", "Od 500 szt.", "Od 5 dni"],
      liczby: [["38", "maszyn"], ["ISO 9001", "certyfikat"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /^(?!.*(artyst|obraz|portret|sztuk|galeri|atelier|samoch|auto|lakier)).*(malar|malowan|gładzi|gladzi)/i,
    z: {
      foto: "o-malarz",
      etykieta: "Malarz",
      haslo: "Odświeżone mieszkanie w tydzień, bez sprzątania po ekipie",
      pod: "Cena za m², zdjęcia przed i po, wolne terminy i wycena po zdjęciu pokoju.",
      uslugi: ["Malowanie mieszkań", "Gładzie gipsowe", "Elewacje"],
      przycisk: "Wyceń malowanie",
      zapytanie: ["Natalia", "Mieszkanie 54 m², 3 pokoje, białe ściany. Ile i kiedy?"],
      widget: ["Wolne terminy", ["od 12 sty", "od 26 sty", "luty"]],
      opisy: ["Od 18 zł/m²", "Od 35 zł/m²", "Od 45 zł/m²"],
      liczby: [["600+", "mieszkań"], ["Folie i taśmy", "w cenie"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(artyst|obraz|portret|sztuk|galeri|atelier|samoch|auto|lakier)).*(malar|malowan|gładzi|gladzi)/i,
    z: {
      foto: "o-malarz",
      etykieta: "Malarz",
      haslo: "Odświeżone mieszkanie w tydzień, bez sprzątania po ekipie",
      pod: "Cena za m², zdjęcia przed i po, wolne terminy i wycena po zdjęciu pokoju.",
      uslugi: ["Malowanie mieszkań", "Gładzie gipsowe", "Elewacje"],
      przycisk: "Wyceń malowanie",
      zapytanie: ["Natalia", "Mieszkanie 54 m², 3 pokoje, białe ściany. Ile i kiedy?"],
      widget: ["Wolne terminy", ["od 12 sty", "od 26 sty", "luty"]],
      opisy: ["Od 18 zł/m²", "Od 35 zł/m²", "Od 45 zł/m²"],
      liczby: [["600+", "mieszkań"], ["Folie i taśmy", "w cenie"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /aptek|farmac/i,
    z: {
      foto: "o-apteka",
      etykieta: "Apteka",
      haslo: "Lek odłożony na Twoje nazwisko, zanim wyjdziesz z domu",
      pod: "Godziny i dyżury, rezerwacja leku z e-receptą, szczepienia i usługi farmaceutyczne.",
      uslugi: ["Rezerwacja leku", "Szczepienia", "Pomiar ciśnienia"],
      przycisk: "Zarezerwuj lek",
      zapytanie: ["Pan Henryk", "Mam e-receptę na lek na ciśnienie, odbiorę po 17. Jest?"],
      widget: ["Dziś otwarte", ["8:00-21:00", "dyżur nd 9-15", "parking"]],
      opisy: ["Odbiór w 2 h", "Bez kolejki", "Bezpłatnie"],
      liczby: [["4 000+", "leków na miejscu"], ["7 dni", "w tygodniu"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /aptek|farmac/i,
    z: {
      foto: "o-apteka",
      etykieta: "Apteka",
      haslo: "Lek odłożony na Twoje nazwisko, zanim wyjdziesz z domu",
      pod: "Godziny i dyżury, rezerwacja leku z e-receptą, szczepienia i usługi farmaceutyczne.",
      uslugi: ["Rezerwacja leku", "Szczepienia", "Pomiar ciśnienia"],
      przycisk: "Zarezerwuj lek",
      zapytanie: ["Pan Henryk", "Mam e-receptę na lek na ciśnienie, odbiorę po 17. Jest?"],
      widget: ["Dziś otwarte", ["8:00-21:00", "dyżur nd 9-15", "parking"]],
      opisy: ["Odbiór w 2 h", "Bez kolejki", "Bezpłatnie"],
      liczby: [["4 000+", "leków na miejscu"], ["7 dni", "w tygodniu"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "auto",
    slowa: /motocyk|\bmoto\b|skuter|quad/i,
    z: {
      foto: "o-motocykle",
      etykieta: "Warsztat motocyklowy",
      haslo: "Motocykl gotowy na sezon, zanim zrobi się ciepło",
      pod: "Przegląd przed sezonem, naprawy, opony, przechowywanie zimowe i zapis na termin.",
      uslugi: ["Przegląd przed sezonem", "Przechowywanie zimowe", "Opony i zawieszenie"],
      przycisk: "Zapisz motocykl",
      zapytanie: ["Kuba", "Yamaha MT-07, przegląd i olej przed sezonem. Wolny termin w marcu?"],
      widget: ["Wolne terminy", ["10 mar", "14 mar", "21 mar"]],
      opisy: ["Od 390 zł", "Od 590 zł/sezon", "Od 120 zł"],
      liczby: [["1 500+", "motocykli"], ["Wszystkie marki", "japońskie i EU"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /motocyk|\bmoto\b|skuter|quad/i,
    z: {
      foto: "o-motocykle",
      etykieta: "Warsztat motocyklowy",
      haslo: "Motocykl gotowy na sezon, zanim zrobi się ciepło",
      pod: "Przegląd przed sezonem, naprawy, opony, przechowywanie zimowe i zapis na termin.",
      uslugi: ["Przegląd przed sezonem", "Przechowywanie zimowe", "Opony i zawieszenie"],
      przycisk: "Zapisz motocykl",
      zapytanie: ["Kuba", "Yamaha MT-07, przegląd i olej przed sezonem. Wolny termin w marcu?"],
      widget: ["Wolne terminy", ["10 mar", "14 mar", "21 mar"]],
      opisy: ["Od 390 zł", "Od 590 zł/sezon", "Od 120 zł"],
      liczby: [["1 500+", "motocykli"], ["Wszystkie marki", "japońskie i EU"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /^(?!.*(lekarsk|psycholog|logoped|dietet|terap|weteryn|dent|stomat)).*(przychodni|poradni|centrum medyczn|\bpoz\b|nzoz)/i,
    z: {
      foto: "o-przychodnia",
      etykieta: "Przychodnia",
      haslo: "Wizyta u lekarza bez czekania na telefonie",
      pod: "Lekarze i grafik przyjęć, rejestracja online, NFZ i prywatnie, cennik badań.",
      uslugi: ["Lekarz rodzinny NFZ", "Specjaliści", "Badania i USG"],
      przycisk: "Umów wizytę",
      zapytanie: ["Pani Anna", "Szukam wizyty u internisty w tym tygodniu, jest coś rano?"],
      widget: ["Wolne terminy", ["wt 8:20", "śr 11:40", "pt 9:00"]],
      opisy: ["NFZ", "Od 180 zł", "Od 150 zł"],
      liczby: [["12", "lekarzy"], ["9 000+", "pacjentów"], ["4,7", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(lekarsk|psycholog|logoped|dietet|terap|weteryn|dent|stomat)).*(przychodni|poradni|centrum medyczn|\bpoz\b|nzoz)/i,
    z: {
      foto: "o-przychodnia",
      etykieta: "Przychodnia",
      haslo: "Wizyta u lekarza bez czekania na telefonie",
      pod: "Lekarze i grafik przyjęć, rejestracja online, NFZ i prywatnie, cennik badań.",
      uslugi: ["Lekarz rodzinny NFZ", "Specjaliści", "Badania i USG"],
      przycisk: "Umów wizytę",
      zapytanie: ["Pani Anna", "Szukam wizyty u internisty w tym tygodniu, jest coś rano?"],
      widget: ["Wolne terminy", ["wt 8:20", "śr 11:40", "pt 9:00"]],
      opisy: ["NFZ", "Od 180 zł", "Od 150 zł"],
      liczby: [["12", "lekarzy"], ["9 000+", "pacjentów"], ["4,7", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /protet|techni(k|ka) dent|laborator\S* (protet|dent)/i,
    z: {
      foto: "o-protetyka",
      etykieta: "Pracownia protetyczna",
      haslo: "Korona na czas, dopasowana za pierwszym razem",
      pod: "Zakres prac, CAD/CAM, czas wykonania, kurier do gabinetu i zlecenie ze skanem.",
      uslugi: ["Korony i mosty", "Protezy", "Licówki i szyny"],
      przycisk: "Wyślij zlecenie",
      zapytanie: ["Gabinet Uśmiech", "Korona cyrkonowa na 26, kolor A2, skan w załączniku. Termin?"],
      widget: ["Czas wykonania", ["korona 4 dni", "proteza 7 dni", "szyna 3 dni"]],
      opisy: ["Od 350 zł", "Od 900 zł", "Od 600 zł"],
      liczby: [["60+", "gabinetów"], ["CAD/CAM", "i druk 3D"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "zdrowie",
    slowa: /protet|techni(k|ka) dent|laborator\S* (protet|dent)/i,
    z: {
      foto: "o-protetyka",
      etykieta: "Pracownia protetyczna",
      haslo: "Korona na czas, dopasowana za pierwszym razem",
      pod: "Zakres prac, CAD/CAM, czas wykonania, kurier do gabinetu i zlecenie ze skanem.",
      uslugi: ["Korony i mosty", "Protezy", "Licówki i szyny"],
      przycisk: "Wyślij zlecenie",
      zapytanie: ["Gabinet Uśmiech", "Korona cyrkonowa na 26, kolor A2, skan w załączniku. Termin?"],
      widget: ["Czas wykonania", ["korona 4 dni", "proteza 7 dni", "szyna 3 dni"]],
      opisy: ["Od 350 zł", "Od 900 zł", "Od 600 zł"],
      liczby: [["60+", "gabinetów"], ["CAD/CAM", "i druk 3D"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*\bps(ów|ow|a|y)\b).*(szkole[nń]|akademia rozwoju|trening mened)/i,
    z: {
      foto: "o-szkolenia",
      etykieta: "Szkolenia dla firm",
      haslo: "Szkolenia, po których zespół robi to lepiej",
      pod: "Katalog szkoleń z terminami, szkolenia zamknięte, trenerzy i zapis online.",
      uslugi: ["Szkolenia otwarte", "Szkolenia zamknięte", "Szkolenia online"],
      przycisk: "Zapytaj o szkolenie",
      zapytanie: ["Joanna", "Szkolenie z obsługi klienta dla 14 osób w marcu, u nas w biurze?"],
      widget: ["Najbliższe terminy", ["12-13 sty", "26-27 sty", "9-10 lut"]],
      opisy: ["Od 790 zł/os.", "Od 4 900 zł", "Od 490 zł/os."],
      liczby: [["3 000+", "uczestników"], ["9,4/10", "ocena szkoleń"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(ppf|foli|powłok|powlok|detail|garage|\bcar)).*(ceramik|ceramicz|garncar|glina\b)/i,
    z: {
      foto: "o-ceramika",
      etykieta: "Pracownia ceramiki",
      haslo: "Wieczór przy kole garncarskim i kubek, który zrobisz sam",
      pod: "Warsztaty z wolnymi miejscami, vouchery, imprezy grupowe i sklep z ceramiką.",
      uslugi: ["Warsztaty na kole", "Vouchery na prezent", "Wieczory panieńskie"],
      przycisk: "Zarezerwuj miejsce",
      zapytanie: ["Kasia", "Voucher dla dwóch osób na koło, na urodziny przyjaciółki."],
      widget: ["Wolne miejsca", ["pt 18:00 (3)", "sob 11:00 (2)", "sob 15:00 (5)"]],
      opisy: ["Od 180 zł/os.", "Od 180 zł", "Od 1 200 zł"],
      liczby: [["2 500+", "uczestników"], ["3 h", "warsztat"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "detailing",
    slowa: /^(?!.*(ppf|foli|powłok|powlok|detail|garage|\bcar)).*(ceramik|ceramicz|garncar|glina\b)/i,
    z: {
      foto: "o-ceramika",
      etykieta: "Pracownia ceramiki",
      haslo: "Wieczór przy kole garncarskim i kubek, który zrobisz sam",
      pod: "Warsztaty z wolnymi miejscami, vouchery, imprezy grupowe i sklep z ceramiką.",
      uslugi: ["Warsztaty na kole", "Vouchery na prezent", "Wieczory panieńskie"],
      przycisk: "Zarezerwuj miejsce",
      zapytanie: ["Kasia", "Voucher dla dwóch osób na koło, na urodziny przyjaciółki."],
      widget: ["Wolne miejsca", ["pt 18:00 (3)", "sob 11:00 (2)", "sob 15:00 (5)"]],
      opisy: ["Od 180 zł/os.", "Od 180 zł", "Od 1 200 zł"],
      liczby: [["2 500+", "uczestników"], ["3 h", "warsztat"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "auto",
    slowa: /^(?!.*(ppf|foli|powłok|powlok|detail|garage|\bcar)).*(ceramik|ceramicz|garncar|glina\b)/i,
    z: {
      foto: "o-ceramika",
      etykieta: "Pracownia ceramiki",
      haslo: "Wieczór przy kole garncarskim i kubek, który zrobisz sam",
      pod: "Warsztaty z wolnymi miejscami, vouchery, imprezy grupowe i sklep z ceramiką.",
      uslugi: ["Warsztaty na kole", "Vouchery na prezent", "Wieczory panieńskie"],
      przycisk: "Zarezerwuj miejsce",
      zapytanie: ["Kasia", "Voucher dla dwóch osób na koło, na urodziny przyjaciółki."],
      widget: ["Wolne miejsca", ["pt 18:00 (3)", "sob 11:00 (2)", "sob 15:00 (5)"]],
      opisy: ["Od 180 zł/os.", "Od 180 zł", "Od 1 200 zł"],
      liczby: [["2 500+", "uczestników"], ["3 h", "warsztat"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /zabaw|bawialn|fikoł|fikol/i,
    z: {
      foto: "o-salazabaw",
      etykieta: "Sala zabaw",
      haslo: "Urodziny, po których dzieci padają ze zmęczenia, a Ty nie sprzątasz",
      pod: "Cennik wejść, pakiety urodzinowe z rezerwacją, atrakcje i godziny.",
      uslugi: ["Wejścia bez limitu", "Urodziny z animatorem", "Strefa maluchów"],
      przycisk: "Zarezerwuj urodziny",
      zapytanie: ["Marta", "Urodziny 5-latka, 15 dzieci, sobota 12:00. Jest wolne?"],
      widget: ["Wolne urodziny", ["sob 12:00", "sob 16:00", "nd 11:00"]],
      opisy: ["Od 25 zł", "Od 59 zł/dziecko", "Od 15 zł"],
      liczby: [["600 m²", "atrakcji"], ["4 sale", "urodzinowe"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /kamper|camper/i,
    z: {
      foto: "o-kampery",
      etykieta: "Wypożyczalnia kamperów",
      haslo: "Wakacje bez hotelu, z widokiem, jaki wybierzesz",
      pod: "Flota ze zdjęciami, cena za dobę, kalendarz dostępności i rezerwacja.",
      uslugi: ["Kampery 4-osobowe", "Kampery 6-osobowe", "Wyposażenie gratis"],
      przycisk: "Sprawdź termin",
      zapytanie: ["Tomek", "Kamper dla 2+2 na 10 dni w lipcu, nad morze. Wolny?"],
      widget: ["Dostępność w lipcu", ["1-10 lip", "12-22 lip", "24-31 lip"]],
      opisy: ["Od 490 zł/doba", "Od 590 zł/doba", "Rowery, grill"],
      liczby: [["6", "kamperów"], ["Kat. B", "prawo jazdy"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "auto",
    slowa: /kamper|camper/i,
    z: {
      foto: "o-kampery",
      etykieta: "Wypożyczalnia kamperów",
      haslo: "Wakacje bez hotelu, z widokiem, jaki wybierzesz",
      pod: "Flota ze zdjęciami, cena za dobę, kalendarz dostępności i rezerwacja.",
      uslugi: ["Kampery 4-osobowe", "Kampery 6-osobowe", "Wyposażenie gratis"],
      przycisk: "Sprawdź termin",
      zapytanie: ["Tomek", "Kamper dla 2+2 na 10 dni w lipcu, nad morze. Wolny?"],
      widget: ["Dostępność w lipcu", ["1-10 lip", "12-22 lip", "24-31 lip"]],
      opisy: ["Od 490 zł/doba", "Od 590 zł/doba", "Rowery, grill"],
      liczby: [["6", "kamperów"], ["Kat. B", "prawo jazdy"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /hostel/i,
    z: {
      foto: "o-hostel",
      etykieta: "Hostel",
      haslo: "Łóżko w centrum taniej niż na portalu",
      pod: "Pokoje ze zdjęciami i ceną, rezerwacja bez prowizji, dojazd i grupy.",
      uslugi: ["Pokoje wieloosobowe", "Pokoje prywatne", "Grupy i wycieczki"],
      przycisk: "Zarezerwuj bezpośrednio",
      zapytanie: ["Lena", "2 łóżka na 3 noce od piątku, jest coś w pokoju 4-osobowym?"],
      widget: ["Wolne łóżka", ["pt-pn 2 łóżka", "sob-nd 4 łóżka", "pokój 2-os."]],
      opisy: ["Od 59 zł/noc", "Od 169 zł/noc", "Od 49 zł/os."],
      liczby: [["-10%", "rezerwacja u nas"], ["5 min", "od dworca"], ["4,7", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*jog).*pilates/i,
    z: {
      foto: "o-pilates",
      etykieta: "Studio pilates",
      haslo: "Silne plecy i lepsza postawa po miesiącu",
      pod: "Grafik reformer i mata, karnety, zajęcia dla początkujących i zapis online.",
      uslugi: ["Reformer", "Mata dla początkujących", "Zajęcia indywidualne"],
      przycisk: "Zapisz się na zajęcia",
      zapytanie: ["Ola", "Nigdy nie ćwiczyłam pilatesu, które zajęcia na start?"],
      widget: ["Wolne miejsca", ["pn 7:00 (2)", "śr 18:30 (1)", "sob 10:00 (4)"]],
      opisy: ["Od 79 zł", "Od 59 zł", "Od 180 zł"],
      liczby: [["12", "reformerów"], ["Max 8", "osób w grupie"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /fotobud|fotolustr|selfie|photo ?booth/i,
    z: {
      foto: "o-fotobudka",
      etykieta: "Fotobudka",
      haslo: "Zdjęcia, które goście zabiorą do domu",
      pod: "Pakiety z ceną, wydruki bez limitu, przykładowe zdjęcia i wolne daty.",
      uslugi: ["Fotobudka klasyczna", "Fotolustro", "Fotobudka 360"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Kasia i Bartek", "Wesele 20 czerwca pod Krakowem, 120 gości. Ile za 3 h?"],
      widget: ["Wolne soboty", ["13 cze", "27 cze", "11 lip"]],
      opisy: ["Od 990 zł", "Od 1 290 zł", "Od 1 190 zł"],
      liczby: [["400+", "imprez"], ["Bez limitu", "wydruków"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /fotobud|fotolustr|selfie|photo ?booth/i,
    z: {
      foto: "o-fotobudka",
      etykieta: "Fotobudka",
      haslo: "Zdjęcia, które goście zabiorą do domu",
      pod: "Pakiety z ceną, wydruki bez limitu, przykładowe zdjęcia i wolne daty.",
      uslugi: ["Fotobudka klasyczna", "Fotolustro", "Fotobudka 360"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Kasia i Bartek", "Wesele 20 czerwca pod Krakowem, 120 gości. Ile za 3 h?"],
      widget: ["Wolne soboty", ["13 cze", "27 cze", "11 lip"]],
      opisy: ["Od 990 zł", "Od 1 290 zł", "Od 1 190 zł"],
      liczby: [["400+", "imprez"], ["Bez limitu", "wydruków"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /event|imprez|integr/i,
    z: {
      foto: "o-eventy",
      etykieta: "Agencja eventowa",
      haslo: "Integracja, o której zespół mówi do kolejnej",
      pod: "Realizacje, rodzaje imprez, budżety od i zapytanie z liczbą gości.",
      uslugi: ["Imprezy integracyjne", "Gale i jubileusze", "Pikniki firmowe"],
      przycisk: "Zapytaj o wycenę",
      zapytanie: ["Agnieszka", "Integracja dla 80 osób w maju, 2 dni, budżet ok. 60 tys."],
      widget: ["Wolne terminy", ["maj: 2 weekendy", "czerwiec: 1", "wrzesień: 3"]],
      opisy: ["Od 450 zł/os.", "Od 25 000 zł", "Od 180 zł/os."],
      liczby: [["350+", "eventów"], ["48 h", "na ofertę"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /klub sport|klub karat|klub siatk|klub piłk|klub pilk|piłkar|pilkar|siatkar|karate|judo|\buks\b|\bmks\b/i,
    z: {
      foto: "o-klub",
      etykieta: "Klub sportowy",
      haslo: "Treningi, na które dziecko czeka cały tydzień",
      pod: "Grupy według rocznika, treningi, składki i zapis na trening próbny.",
      uslugi: ["Grupy dziecięce", "Juniorzy", "Obozy letnie"],
      przycisk: "Zapisz na trening próbny",
      zapytanie: ["Paweł", "Syn rocznik 2018, nigdy nie grał. Jest grupa na start?"],
      widget: ["Treningi próbne", ["wt 17:00", "czw 17:00", "sob 10:00"]],
      opisy: ["Od 150 zł/mies.", "Od 180 zł/mies.", "Od 1 490 zł"],
      liczby: [["240", "zawodników"], ["12", "trenerów"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /^(?!.*(tapic|stolar|kuchen|na wymiar|renowac)).*(meblow|sof[ay]\b|\bmeble\b)/i,
    z: {
      foto: "o-meble",
      etykieta: "Salon meblowy",
      haslo: "Sofa, którą zobaczysz i sprawdzisz przed zakupem",
      pod: "Kolekcje z cenami, meble na stanie i na zamówienie, salon i transport.",
      uslugi: ["Sofy i narożniki", "Stoły i krzesła", "Sypialnie"],
      przycisk: "Zapytaj o dostępność",
      zapytanie: ["Robert", "Narożnik szary, 280 cm, jest na stanie z dostawą?"],
      widget: ["Odbiór i dostawa", ["od ręki", "do 7 dni", "na zamówienie 4 tyg."]],
      opisy: ["Od 2 490 zł", "Od 1 890 zł", "Od 3 900 zł"],
      liczby: [["1 200 m²", "salonu"], ["Dostawa", "z wniesieniem"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /^(?!.*(tapic|stolar|kuchen|na wymiar|renowac)).*(meblow|sof[ay]\b|\bmeble\b)/i,
    z: {
      foto: "o-meble",
      etykieta: "Salon meblowy",
      haslo: "Sofa, którą zobaczysz i sprawdzisz przed zakupem",
      pod: "Kolekcje z cenami, meble na stanie i na zamówienie, salon i transport.",
      uslugi: ["Sofy i narożniki", "Stoły i krzesła", "Sypialnie"],
      przycisk: "Zapytaj o dostępność",
      zapytanie: ["Robert", "Narożnik szary, 280 cm, jest na stanie z dostawą?"],
      widget: ["Odbiór i dostawa", ["od ręki", "do 7 dni", "na zamówienie 4 tyg."]],
      opisy: ["Od 2 490 zł", "Od 1 890 zł", "Od 3 900 zł"],
      liczby: [["1 200 m²", "salonu"], ["Dostawa", "z wniesieniem"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "uroda",
    slowa: /^(?!.*(tapic|stolar|kuchen|na wymiar|renowac)).*(meblow|sof[ay]\b|\bmeble\b)/i,
    z: {
      foto: "o-meble",
      etykieta: "Salon meblowy",
      haslo: "Sofa, którą zobaczysz i sprawdzisz przed zakupem",
      pod: "Kolekcje z cenami, meble na stanie i na zamówienie, salon i transport.",
      uslugi: ["Sofy i narożniki", "Stoły i krzesła", "Sypialnie"],
      przycisk: "Zapytaj o dostępność",
      zapytanie: ["Robert", "Narożnik szary, 280 cm, jest na stanie z dostawą?"],
      widget: ["Odbiór i dostawa", ["od ręki", "do 7 dni", "na zamówienie 4 tyg."]],
      opisy: ["Od 2 490 zł", "Od 1 890 zł", "Od 3 900 zł"],
      liczby: [["1 200 m²", "salonu"], ["Dostawa", "z wniesieniem"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /coach|mentoring/i,
    z: {
      foto: "o-coach",
      etykieta: "Coaching",
      haslo: "Wiesz, czego chcesz. Razem dojdziemy tam szybciej",
      pod: "Z czym pracuję, jak wygląda proces, pakiety z ceną i bezpłatna rozmowa.",
      uslugi: ["Coaching kariery", "Coaching dla menedżerów", "Sesje online"],
      przycisk: "Umów bezpłatną rozmowę",
      zapytanie: ["Kasia", "Myślę o zmianie pracy, ale się boję. Od czego zaczynamy?"],
      widget: ["Bezpłatna rozmowa 20 min", ["wt 18:00", "czw 12:30", "pt 9:00"]],
      opisy: ["Od 350 zł", "Od 2 400 zł", "Od 300 zł"],
      liczby: [["300+", "sesji"], ["ICF", "certyfikat"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /glazur|płytkarz|plytkarz|terakot/i,
    z: {
      foto: "o-glazurnik",
      etykieta: "Glazurnik",
      haslo: "Łazienka z płytkami równo, co do milimetra",
      pod: "Realizacje przed i po, cena za metr, wolne terminy i wycena ze zdjęć.",
      uslugi: ["Łazienki pod klucz", "Wielki format", "Schody i tarasy"],
      przycisk: "Wyceń ze zdjęć",
      zapytanie: ["Piotr", "Łazienka 6 m², płytki 120x60, wolny termin w lutym?"],
      widget: ["Najbliższy wolny tydzień", ["2-6 lut", "16-20 lut", "2-6 mar"]],
      opisy: ["Od 120 zł/m²", "Od 160 zł/m²", "Od 140 zł/m²"],
      liczby: [["400+", "łazienek"], ["2 lata", "gwarancji"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /glazur|płytkarz|plytkarz|terakot/i,
    z: {
      foto: "o-glazurnik",
      etykieta: "Glazurnik",
      haslo: "Łazienka z płytkami równo, co do milimetra",
      pod: "Realizacje przed i po, cena za metr, wolne terminy i wycena ze zdjęć.",
      uslugi: ["Łazienki pod klucz", "Wielki format", "Schody i tarasy"],
      przycisk: "Wyceń ze zdjęć",
      zapytanie: ["Piotr", "Łazienka 6 m², płytki 120x60, wolny termin w lutym?"],
      widget: ["Najbliższy wolny tydzień", ["2-6 lut", "16-20 lut", "2-6 mar"]],
      opisy: ["Od 120 zł/m²", "Od 160 zł/m²", "Od 140 zł/m²"],
      liczby: [["400+", "łazienek"], ["2 lata", "gwarancji"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /nagra[nń]|mastering|recording|studio muzyczn/i,
    z: {
      foto: "o-nagrania",
      etykieta: "Studio nagrań",
      haslo: "Brzmisz jak na płycie, a nie jak z próby",
      pod: "Próbki przed i po miksie, sprzęt, cennik za godzinę i rezerwacja sesji.",
      uslugi: ["Nagrania zespołów", "Miks i mastering", "Podcasty i lektor"],
      przycisk: "Zarezerwuj sesję",
      zapytanie: ["Bartek", "Chcemy nagrać 3 utwory z zespołem, jeden weekend wystarczy?"],
      widget: ["Wolne dni studyjne", ["sob 10 sty", "nd 11 sty", "sob 17 sty"]],
      opisy: ["Od 120 zł/h", "Od 350 zł/utwór", "Od 90 zł/h"],
      liczby: [["600+", "utworów"], ["40 m²", "sala nagrań"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /szewc|szewsk|obuwi|kaletn|fleczk/i,
    z: {
      foto: "o-szewc",
      etykieta: "Szewc",
      haslo: "Ulubione buty do noszenia jeszcze przez lata",
      pod: "Cennik napraw, czas naprawy, torebki i skóra, godziny otwarcia.",
      uslugi: ["Fleki i zelówki", "Zamki i torebki", "Renowacja skóry"],
      przycisk: "Zapytaj o naprawę",
      zapytanie: ["Ewa", "Kozaki, odklejona podeszwa. Zrobicie do piątku?"],
      widget: ["Czas naprawy", ["od ręki", "na jutro", "do 5 dni"]],
      opisy: ["Od 25 zł", "Od 40 zł", "Od 60 zł"],
      liczby: [["30 lat", "w zawodzie"], ["Od ręki", "fleki"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "auto",
    slowa: /lakierni|lakiernik|blachar/i,
    z: {
      foto: "o-lakiernik",
      etykieta: "Blacharstwo i lakiernictwo",
      haslo: "Kolor dobrany tak, że nikt nie zauważy naprawy",
      pod: "Zdjęcia przed i po, cena za element, szkody z OC i AC, wycena ze zdjęć.",
      uslugi: ["Naprawy powypadkowe", "Lakierowanie elementów", "Szkody z OC i AC"],
      przycisk: "Wyceń ze zdjęć",
      zapytanie: ["Michał", "Wgnieciony błotnik i zderzak, szkoda z OC sprawcy. Ile to potrwa?"],
      widget: ["Wolne terminy przyjęcia", ["pon 8:00", "śr 8:00", "pt 8:00"]],
      opisy: ["Od 900 zł", "Od 600 zł/element", "Bezgotówkowo"],
      liczby: [["1 500+", "napraw"], ["Auto", "zastępcze"], ["4,8", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /kominiar/i,
    z: {
      foto: "o-kominiarz",
      etykieta: "Usługi kominiarskie",
      haslo: "Przegląd komina z protokołem w jeden dzień",
      pod: "Przeglądy, czyszczenie, odbiory do gazu, cennik i zapis na termin.",
      uslugi: ["Przegląd roczny", "Czyszczenie przewodów", "Odbiór do gazu"],
      przycisk: "Zapisz się na przegląd",
      zapytanie: ["Andrzej", "Dom jednorodzinny, kocioł gazowy i kominek. Potrzebny protokół."],
      widget: ["Wolne terminy", ["pon 9-12", "wt 13-16", "czw 9-12"]],
      opisy: ["Od 150 zł", "Od 80 zł/przewód", "Od 250 zł"],
      liczby: [["Mistrz", "kominiarski"], ["Protokół", "w dniu przeglądu"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "budowa",
    slowa: /kominiar/i,
    z: {
      foto: "o-kominiarz",
      etykieta: "Usługi kominiarskie",
      haslo: "Przegląd komina z protokołem w jeden dzień",
      pod: "Przeglądy, czyszczenie, odbiory do gazu, cennik i zapis na termin.",
      uslugi: ["Przegląd roczny", "Czyszczenie przewodów", "Odbiór do gazu"],
      przycisk: "Zapisz się na przegląd",
      zapytanie: ["Andrzej", "Dom jednorodzinny, kocioł gazowy i kominek. Potrzebny protokół."],
      widget: ["Wolne terminy", ["pon 9-12", "wt 13-16", "czw 9-12"]],
      opisy: ["Od 150 zł", "Od 80 zł/przewód", "Od 250 zł"],
      liczby: [["Mistrz", "kominiarski"], ["Protokół", "w dniu przeglądu"], ["4,9", "ocena Google"]],
    },
  },
  {
    k: "uroda",
    slowa: /makija|make ?up|wizaż|wizaz/i,
    z: {
      foto: "o-makijaz",
      etykieta: "Makijażystka",
      haslo: "Makijaż, który wytrzyma cały ślub i wesele",
      pod: "Portfolio, cennik, dojazd do klientki, próbny makijaż i wolne daty.",
      uslugi: ["Makijaż ślubny", "Makijaż wieczorowy", "Dojazd do domu"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Weronika", "Ślub 12 czerwca, makijaż dla mnie i mamy. Data wolna?"],
      widget: ["Wolne daty", ["sob 12 cze", "sob 19 cze", "sob 26 cze"]],
      opisy: ["Od 450 zł", "Od 250 zł", "Od 50 zł"],
      liczby: [["300+", "panien młodych"], ["12 h", "trwałość"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /makija|make ?up|wizaż|wizaz/i,
    z: {
      foto: "o-makijaz",
      etykieta: "Makijażystka",
      haslo: "Makijaż, który wytrzyma cały ślub i wesele",
      pod: "Portfolio, cennik, dojazd do klientki, próbny makijaż i wolne daty.",
      uslugi: ["Makijaż ślubny", "Makijaż wieczorowy", "Dojazd do domu"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Weronika", "Ślub 12 czerwca, makijaż dla mnie i mamy. Data wolna?"],
      widget: ["Wolne daty", ["sob 12 cze", "sob 19 cze", "sob 26 cze"]],
      opisy: ["Od 450 zł", "Od 250 zł", "Od 50 zł"],
      liczby: [["300+", "panien młodych"], ["12 h", "trwałość"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "uroda",
    slowa: /sukni|sukien|bridal|salon ślubn|salon slubn/i,
    z: {
      foto: "o-suknie",
      etykieta: "Salon sukien ślubnych",
      haslo: "Suknia, w której poczujesz, że to ta",
      pod: "Kolekcje i projektanci, ceny od, zapis na przymiarkę i poprawki.",
      uslugi: ["Kolekcje projektantów", "Suknie na zamówienie", "Poprawki krawieckie"],
      przycisk: "Umów przymiarkę",
      zapytanie: ["Natalia", "Ślub we wrześniu, szukam sukni boho. Przyjdę z mamą w sobotę?"],
      widget: ["Wolne przymiarki", ["sob 10:00", "sob 13:00", "wt 17:00"]],
      opisy: ["Od 3 500 zł", "Od 6 000 zł", "Od 200 zł"],
      liczby: [["400+", "sukien"], ["90 min", "przymiarka"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /sukni|sukien|bridal|salon ślubn|salon slubn/i,
    z: {
      foto: "o-suknie",
      etykieta: "Salon sukien ślubnych",
      haslo: "Suknia, w której poczujesz, że to ta",
      pod: "Kolekcje i projektanci, ceny od, zapis na przymiarkę i poprawki.",
      uslugi: ["Kolekcje projektantów", "Suknie na zamówienie", "Poprawki krawieckie"],
      przycisk: "Umów przymiarkę",
      zapytanie: ["Natalia", "Ślub we wrześniu, szukam sukni boho. Przyjdę z mamą w sobotę?"],
      widget: ["Wolne przymiarki", ["sob 10:00", "sob 13:00", "wt 17:00"]],
      opisy: ["Od 3 500 zł", "Od 6 000 zł", "Od 200 zł"],
      liczby: [["400+", "sukien"], ["90 min", "przymiarka"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /behawior|tresur|szkoleni\w* ps|psia szkoł|psia szkol/i,
    z: {
      foto: "o-behawiorysta",
      etykieta: "Behawiorysta psów",
      haslo: "Spokojny spacer zamiast walki na smyczy",
      pod: "Problemy, z którymi pracuję, konsultacje w domu i online, cennik i zapis.",
      uslugi: ["Konsultacja domowa", "Kurs szczeniaka", "Konsultacja online"],
      przycisk: "Opisz problem psa",
      zapytanie: ["Monika", "Pies szczeka i wyje, gdy zostaje sam. Sąsiedzi się skarżą."],
      widget: ["Wolne konsultacje", ["śr 17:00", "pt 10:00", "sob 9:00"]],
      opisy: ["Od 250 zł", "Od 600 zł", "Od 180 zł"],
      liczby: [["700+", "psów"], ["Online", "cała Polska"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /animat|animacj/i,
    z: {
      foto: "o-animator",
      etykieta: "Animacje dla dzieci",
      haslo: "Urodziny, o których dzieci mówią cały tydzień",
      pod: "Pakiety z ceną, zabawy według wieku, wesela i przedszkola, wolne terminy.",
      uslugi: ["Urodziny w domu i sali", "Kącik dziecięcy na weselu", "Pikniki i przedszkola"],
      przycisk: "Sprawdź termin",
      zapytanie: ["Ania", "Urodziny 6-latka, 12 dzieci, sobota 14:00. Co proponujecie?"],
      widget: ["Wolne terminy", ["sob 11:00", "sob 15:00", "nd 12:00"]],
      opisy: ["Od 450 zł", "Od 200 zł/h", "Od 600 zł"],
      liczby: [["1 200+", "imprez"], ["Do 30", "dzieci"], ["5,0", "ocena Google"]],
    },
  },
  {
    k: "inne",
    slowa: /pralni|prasowal|czyszczeni\w* chemiczn|laundry/i,
    z: {
      foto: "o-pralnia",
      etykieta: "Pralnia chemiczna",
      haslo: "Garnitur na wesele gotowy na jutro",
      pod: "Cennik za sztukę, ekspres w 24 h i odbiór spod drzwi.",
      uslugi: ["Pranie chemiczne", "Kołdry i zasłony", "Odbiór i dowóz"],
      przycisk: "Zamów odbiór",
      zapytanie: [
        "Marek",
        "Garnitur i 5 koszul na piątek, odbierzecie z Mokotowa?",
      ],
      widget: [
        "Odbiór spod drzwi",
        ["dziś 18-20", "jutro 8-10", "jutro 18-20"],
      ],
      opisy: ["Od 39 zł", "Od 45 zł", "Od 15 zł"],
      liczby: [
        ["24 h", "ekspres"],
        ["Dowóz", "w cenie od 100 zł"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /krawc|krawiec|krawieck|szycie na miar|igiełk|igielk/i,
    z: {
      foto: "o-krawcowa",
      etykieta: "Pracownia krawiecka",
      haslo: "Ubranie, które leży jak szyte na Ciebie",
      pod: "Cennik poprawek, szycie na miarę i zapis na przymiarkę.",
      uslugi: ["Poprawki i skracanie", "Szycie na miarę", "Suknie ślubne"],
      przycisk: "Umów przymiarkę",
      zapytanie: ["Ola", "Sukienka na wesele do zwężenia, zdążycie do soboty?"],
      widget: ["Wolne przymiarki", ["wt 17:00", "śr 12:30", "czw 18:00"]],
      opisy: ["Od 25 zł", "Od 450 zł", "Od 150 zł"],
      liczby: [
        ["20 lat", "przy maszynie"],
        ["3 dni", "na poprawki"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /stadnin|jeździeck|jezdzieck|stajni|jazd\w* konn|\bkoni\b/i,
    z: {
      foto: "o-stadnina",
      etykieta: "Stadnina koni",
      haslo: "Pierwsza jazda, po której dziecko chce wracać",
      pod: "Cennik jazd, obozy dla dzieci, pensjonat dla koni i rezerwacja godziny.",
      uslugi: ["Jazdy dla dzieci", "Rajdy terenowe", "Pensjonat dla koni"],
      przycisk: "Zarezerwuj jazdę",
      zapytanie: ["Monika", "Córka ma 8 lat, pierwsza jazda w sobotę rano?"],
      widget: ["Wolne jazdy", ["sob 10:00", "sob 12:00", "nd 11:00"]],
      opisy: ["Od 90 zł/h", "Od 120 zł", "Od 1 100 zł/mies."],
      liczby: [
        ["14", "koni"],
        ["Instruktorzy", "z licencją PZJ"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /zespół|zespol|kapel|\bband\b|orkiestr/i,
    z: {
      foto: "o-zespol",
      etykieta: "Zespół muzyczny",
      haslo: "Gramy na żywo, aż ostatni goście wyjdą z parkietu",
      pod: "Nagrania z wesel, repertuar, skład i sprawdzenie wolnej daty.",
      uslugi: ["Wesela", "Bankiety firmowe", "Studniówki"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Paulina", "Wesele 4 września pod Tarnowem, gracie jeszcze?"],
      widget: ["Wolne soboty 2027", ["5 czerwca", "24 lipca", "18 września"]],
      opisy: ["Od 6 500 zł", "Od 4 000 zł", "Od 5 000 zł"],
      liczby: [
        ["300+", "wesel"],
        ["5 osób", "na żywo"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /piekar|zakwas|\bchleb|bakery/i,
    z: {
      foto: "o-piekarnia",
      etykieta: "Piekarnia rzemieślnicza",
      haslo: "Chleb na zakwasie, prosto z pieca od 6 rano",
      pod: "Pieczywo ze zdjęciami, sklepy z godzinami i zamówienia na święta.",
      uslugi: ["Chleby na zakwasie", "Drożdżówki i ciasta", "Dostawy dla firm"],
      przycisk: "Zamów na święta",
      zapytanie: [
        "Halina",
        "10 bochenków i 3 blachy sernika na komunię 16 maja",
      ],
      widget: ["Odbiór zamówień", ["pt od 6:00", "sob od 6:00", "nd 7-12"]],
      opisy: ["Od 9 zł", "Od 4 zł", "Wycena w 24 h"],
      liczby: [
        ["6:00", "świeży chleb"],
        ["5", "sklepów"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /zoolog|\bzoo\b|akwary|terrary|karm\w* dla/i,
    z: {
      foto: "o-zoologiczny",
      etykieta: "Sklep zoologiczny",
      haslo: "Karma, której szukasz, czeka na półce",
      pod: "Marki na stanie, akwarystyka, odbiór zamówienia i dowóz karmy.",
      uslugi: ["Karmy dla psów i kotów", "Akwarystyka", "Dowóz karmy"],
      przycisk: "Zamów z odbiorem",
      zapytanie: [
        "Kuba",
        "Worek karmy 12 kg dla labradora, odbiorę dziś po 17?",
      ],
      widget: ["Dowóz karmy", ["dziś 18-20", "jutro 10-12", "sob 9-11"]],
      opisy: ["Od 49 zł", "Od 15 zł", "Dowóz od 150 zł"],
      liczby: [
        ["40+", "marek karm"],
        ["Odbiór", "tego samego dnia"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /wulkaniz|\bopon|felg/i,
    z: {
      foto: "o-wulkanizacja",
      etykieta: "Wulkanizacja",
      haslo: "Wymiana opon na godzinę, bez kolejki",
      pod: "Cena za komplet, zapis online w sezonie i przechowalnia opon.",
      uslugi: ["Wymiana opon", "Przechowalnia", "Naprawa i prostowanie felg"],
      przycisk: "Zapisz się na godzinę",
      zapytanie: ["Tomek", "Wymiana zimowych na letnie, Golf, jutro rano?"],
      widget: ["Wolne godziny", ["jutro 8:30", "jutro 11:00", "pt 15:30"]],
      opisy: ["Od 100 zł/komplet", "Od 120 zł/sezon", "Od 30 zł"],
      liczby: [
        ["30 min", "komplet"],
        ["800", "kompletów w przechowalni"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /tapice|renowac\w* mebl|obici/i,
    z: {
      foto: "o-tapicer",
      etykieta: "Tapicer",
      haslo: "Stary fotel jak nowy, w tkaninie, którą wybierzesz",
      pod: "Zdjęcia przed i po, cennik od, wzorniki tkanin i wycena ze zdjęcia.",
      uslugi: ["Renowacja mebli", "Tapicerka samochodowa", "Meble na wymiar"],
      przycisk: "Wyceń ze zdjęcia",
      zapytanie: ["Ewa", "Fotel po babci do nowego obicia, ile mniej więcej?"],
      widget: [
        "Wolne terminy",
        ["od 8 stycznia", "od 15 stycznia", "od 22 stycznia"],
      ],
      opisy: ["Od 350 zł", "Od 900 zł", "Wycena w 24 h"],
      liczby: [
        ["1 200+", "odnowionych mebli"],
        ["300", "wzorów tkanin"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /tapice|renowac\w* mebl|obici/i,
    z: {
      foto: "o-tapicer",
      etykieta: "Tapicer",
      haslo: "Stary fotel jak nowy, w tkaninie, którą wybierzesz",
      pod: "Zdjęcia przed i po, cennik od, wzorniki tkanin i wycena ze zdjęcia.",
      uslugi: ["Renowacja mebli", "Tapicerka samochodowa", "Meble na wymiar"],
      przycisk: "Wyceń ze zdjęcia",
      zapytanie: ["Ewa", "Fotel po babci do nowego obicia, ile mniej więcej?"],
      widget: [
        "Wolne terminy",
        ["od 8 stycznia", "od 15 stycznia", "od 22 stycznia"],
      ],
      opisy: ["Od 350 zł", "Od 900 zł", "Wycena w 24 h"],
      liczby: [
        ["1 200+", "odnowionych mebli"],
        ["300", "wzorów tkanin"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /tapice|renowac\w* mebl|obici/i,
    z: {
      foto: "o-tapicer",
      etykieta: "Tapicer",
      haslo: "Stary fotel jak nowy, w tkaninie, którą wybierzesz",
      pod: "Zdjęcia przed i po, cennik od, wzorniki tkanin i wycena ze zdjęcia.",
      uslugi: ["Renowacja mebli", "Tapicerka samochodowa", "Meble na wymiar"],
      przycisk: "Wyceń ze zdjęcia",
      zapytanie: ["Ewa", "Fotel po babci do nowego obicia, ile mniej więcej?"],
      widget: [
        "Wolne terminy",
        ["od 8 stycznia", "od 15 stycznia", "od 22 stycznia"],
      ],
      opisy: ["Od 350 zł", "Od 900 zł", "Wycena w 24 h"],
      liczby: [
        ["1 200+", "odnowionych mebli"],
        ["300", "wzorów tkanin"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /rower|\bbike|szprych/i,
    z: {
      foto: "o-rower",
      etykieta: "Serwis rowerowy",
      haslo: "Rower gotowy na sezon w 2 dni",
      pod: "Cennik przeglądów, zapis na termin, serwis rowerów elektrycznych.",
      uslugi: ["Przegląd roczny", "Rowery elektryczne", "Wypożyczalnia"],
      przycisk: "Zapisz rower",
      zapytanie: [
        "Adam",
        "Przegląd szosy i wymiana łańcucha, wolne w tym tygodniu?",
      ],
      widget: ["Wolne terminy", ["śr", "czw", "sob"]],
      opisy: ["Od 120 zł", "Od 180 zł", "Od 60 zł/dzień"],
      liczby: [
        ["2 dni", "na przegląd"],
        ["E-bike", "serwis silników"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /rower|\bbike|szprych/i,
    z: {
      foto: "o-rower",
      etykieta: "Serwis rowerowy",
      haslo: "Rower gotowy na sezon w 2 dni",
      pod: "Cennik przeglądów, zapis na termin, serwis rowerów elektrycznych.",
      uslugi: ["Przegląd roczny", "Rowery elektryczne", "Wypożyczalnia"],
      przycisk: "Zapisz rower",
      zapytanie: [
        "Adam",
        "Przegląd szosy i wymiana łańcucha, wolne w tym tygodniu?",
      ],
      widget: ["Wolne terminy", ["śr", "czw", "sob"]],
      opisy: ["Od 120 zł", "Od 180 zł", "Od 60 zł/dzień"],
      liczby: [
        ["2 dni", "na przegląd"],
        ["E-bike", "serwis silników"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /pływan|plywan|basen|\bswim/i,
    z: {
      foto: "o-plywanie",
      etykieta: "Szkoła pływania",
      haslo: "Dziecko, które pływa bez strachu",
      pod: "Grupy według wieku, baseny i godziny, cennik za semestr i zapis online.",
      uslugi: ["Maluchy od 4 lat", "Dzieci i młodzież", "Dorośli od zera"],
      przycisk: "Zapisz dziecko",
      zapytanie: [
        "Agnieszka",
        "Syn 7 lat, nie pływa, grupa po 16 na Ursynowie?",
      ],
      widget: ["Wolne miejsca", ["pn 16:30", "śr 17:15", "sob 9:00"]],
      opisy: ["Od 560 zł/semestr", "Od 600 zł", "Od 90 zł/lekcja"],
      liczby: [
        ["1 200", "dzieci rocznie"],
        ["6 osób", "w grupie"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /kamerzyst|filmowan|wideofilm|video|wideo|teledysk/i,
    z: {
      foto: "o-kamerzysta",
      etykieta: "Kamerzysta",
      haslo: "Film, do którego wracacie co rocznicę",
      pod: "Showreel na pierwszym ekranie, pakiety z ceną, ujęcia z drona i wolne daty.",
      uslugi: ["Film ślubny", "Film reklamowy", "Ujęcia z drona"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Julia", "Ślub 14 czerwca pod Krakowem, jest jeszcze wolne?"],
      widget: ["Wolne daty 2027", ["12 czerwca", "3 lipca", "28 sierpnia"]],
      opisy: ["Od 3 900 zł", "Od 2 500 zł", "Od 600 zł"],
      liczby: [
        ["180+", "filmów"],
        ["Dron", "z uprawnieniami"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa:
      /^(?!.*(foto|film|video|wideo)).*(wedding|ślubn|slubn|śluby\b|sluby\b|organizac\w* (ślub|slub|wesel))/i,
    z: {
      foto: "o-wedding",
      etykieta: "Wedding planner",
      haslo: "Wy cieszycie się dniem ślubu, my pilnujemy reszty",
      pod: "Pakiety organizacji z ceną, realizacje wesel i formularz z datą ślubu.",
      uslugi: ["Pełna organizacja", "Koordynacja w dniu ślubu", "Dekoracje"],
      przycisk: "Sprawdź termin",
      zapytanie: [
        "Kasia",
        "Ślub we wrześniu 2027, 120 gości, macie wolny termin?",
      ],
      widget: [
        "Wolne terminy 2027",
        ["5 czerwca", "21 sierpnia", "11 września"],
      ],
      opisy: ["Od 9 000 zł", "Od 3 500 zł", "Od 2 000 zł"],
      liczby: [
        ["150+", "wesel"],
        ["1 osoba", "kontakt do końca"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /\bdj\b|didżej|didzej|wodzirej|oprawa muzycz/i,
    z: {
      foto: "o-dj",
      etykieta: "DJ i wodzirej",
      haslo: "Parkiet pełny od pierwszego tańca do rana",
      pod: "Nagrania z sal, pakiety z ceną i sprawdzenie, czy Wasza data jest wolna.",
      uslugi: ["Wesela", "Osiemnastki", "Imprezy firmowe"],
      przycisk: "Sprawdź datę",
      zapytanie: ["Bartek", "Wesele 19 czerwca w Dworku pod Lipami, gracie?"],
      widget: ["Wolne soboty", ["12 czerwca", "10 lipca", "4 września"]],
      opisy: ["Od 3 500 zł", "Od 1 800 zł", "Od 2 500 zł"],
      liczby: [
        ["400+", "imprez"],
        ["Światło", "i ciężki dym"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /podróż|podroz|wycieczk|\btravel|(?<!agro)turystycz|wczas|\btour/i,
    z: {
      foto: "o-podroze",
      etykieta: "Biuro podróży",
      haslo: "Wyjazd zaplanowany przez ludzi, a nie przez algorytm",
      pod: "Wycieczki z terminem i ceną, wyjazdy dla grup i szkół, licencja organizatora.",
      uslugi: ["Wycieczki objazdowe", "Wyjazdy dla grup", "Wycieczki szkolne"],
      przycisk: "Zapytaj o wyjazd",
      zapytanie: [
        "Renata",
        "Wycieczka dla 40 seniorów do Włoch w maju, ile za osobę?",
      ],
      widget: [
        "Najbliższe wyjazdy",
        ["Rzym 12.04", "Chorwacja 20.06", "Bałkany 5.07"],
      ],
      opisy: ["Od 2 490 zł", "Wycena w 24 h", "Od 890 zł"],
      liczby: [
        ["20 lat", "na rynku"],
        ["Gwarancja", "w rejestrze"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /ochron|security|monitoring|\balarm|konwoj|konwój/i,
    z: {
      foto: "o-ochrona",
      etykieta: "Agencja ochrony",
      haslo: "Grupa interwencyjna na miejscu w 10 minut",
      pod: "Ochrona fizyczna, monitoring i alarmy, koncesja MSWiA i wycena bez wizyty.",
      uslugi: ["Ochrona fizyczna", "Monitoring", "Ochrona imprez"],
      przycisk: "Poproś o wycenę",
      zapytanie: [
        "Robert",
        "Ochrona magazynu nocą, 2 posterunki, ile miesięcznie?",
      ],
      widget: [
        "Czas reakcji",
        ["centrum 8 min", "przedmieścia 12 min", "24/7"],
      ],
      opisy: ["Od 28 zł/h", "Od 99 zł/mies.", "Wycena w 24 h"],
      liczby: [
        ["Koncesja", "MSWiA"],
        ["120", "obiektów"],
        ["10 min", "reakcja"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /osteopat|terapi\w* manualn|chiroprakt/i,
    z: {
      foto: "o-osteopata",
      etykieta: "Osteopata",
      haslo: "Ból kręgosłupa, z którym nie musisz żyć",
      pod: "Z czym przyjść, jak wygląda wizyta, cennik i wolne terminy online.",
      uslugi: ["Ból kręgosłupa", "Bóle głowy", "Osteopatia niemowląt"],
      przycisk: "Umów wizytę",
      zapytanie: [
        "Piotr",
        "Od tygodnia boli mnie odcinek lędźwiowy, macie coś szybko?",
      ],
      widget: ["Wolne terminy", ["jutro 8:30", "czw 17:00", "pt 12:00"]],
      opisy: ["Od 250 zł", "Od 220 zł", "Od 200 zł"],
      liczby: [
        ["6 000+", "wizyt"],
        ["60 min", "pierwsza wizyta"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa:
      /\bagd\b|\brtv\b|pralk|pralek|lodówk|lodowk|lodówek|lodowek|zmywar|piekarnik/i,
    z: {
      foto: "o-agd",
      etykieta: "Serwis AGD",
      haslo: "Pralka naprawiona u Ciebie w domu, nawet jutro",
      pod: "Cennik z dojazdem, marki, które naprawiamy, i zgłoszenie usterki online.",
      uslugi: ["Pralki", "Lodówki", "Zmywarki"],
      przycisk: "Zgłoś usterkę",
      zapytanie: [
        "Iwona",
        "Pralka Bosch nie odpompowuje wody, kiedy możecie przyjechać?",
      ],
      widget: ["Najbliższy dojazd", ["jutro 9:00", "jutro 15:00", "śr 11:00"]],
      opisy: ["Od 150 zł", "Od 180 zł", "Od 160 zł"],
      liczby: [
        ["9 000+", "napraw"],
        ["Dojazd", "+ diagnoza 99 zł"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /żłob|zlob|klub malucha/i,
    z: {
      foto: "o-zlobek",
      etykieta: "Żłobek",
      haslo: "Spokojny start dziecka i spokojny powrót do pracy",
      pod: "Czesne po dofinansowaniu, plan dnia, opiekunki i zapisy na wolne miejsca.",
      uslugi: ["Opieka 7:00–17:00", "Własna kuchnia", "Zajęcia sensoryczne"],
      przycisk: "Zapisz dziecko",
      zapytanie: ["Ania", "Synek ma 14 miesięcy, jest miejsce od marca?"],
      widget: ["Wolne miejsca", ["od lutego 2", "od marca 3", "od września 8"]],
      opisy: ["1 900 zł/mies.", "Wyżywienie 15 zł/dzień", "W cenie"],
      liczby: [
        ["5", "opiekunek"],
        ["1:5", "opiekunka na dzieci"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa:
      /hotel dla ps|psi hotel|dla zwierz|psiakowo|opieka nad ps|pet ?hotel|hotelik dla/i,
    z: {
      foto: "o-hotelpsy",
      etykieta: "Hotel dla psów",
      haslo: "Pies na wakacjach, kiedy Ty jesteś na urlopie",
      pod: "Kojce i wybieg na zdjęciach, cennik za dobę, wymagania i rezerwacja terminu.",
      uslugi: [
        "Pobyt z wybiegiem",
        "Spacery indywidualne",
        "Zdjęcia codziennie",
      ],
      przycisk: "Zarezerwuj pobyt",
      zapytanie: ["Kuba", "Labrador, 10 dni w lipcu, jest jeszcze miejsce?"],
      widget: ["Wolne miejsca", ["ferie 4", "lipiec 2", "sierpień 3"]],
      opisy: ["Od 60 zł/doba", "Od 20 zł", "Gratis"],
      liczby: [
        ["3 000+", "psich gości"],
        ["1 ha", "wybiegu"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /escape|pokój zagad|pokoj zagad|zagadek/i,
    z: {
      foto: "o-escape",
      etykieta: "Escape room",
      haslo: "60 minut, zamknięte drzwi i zagadka do rozwiązania",
      pod: "Pokoje z poziomem trudności, cennik za grupę i rezerwacja godziny online.",
      uslugi: ["Laboratorium", "Klątwa faraona", "Napad na bank"],
      przycisk: "Zarezerwuj pokój",
      zapytanie: ["Szymon", "Urodziny, 6 osób, sobota wieczorem, coś wolnego?"],
      widget: ["Wolne godziny", ["dziś 19:30", "sob 18:00", "sob 21:00"]],
      opisy: ["Od 160 zł/grupa", "Od 180 zł/grupa", "Od 200 zł/grupa"],
      liczby: [
        ["3", "pokoje"],
        ["25 000+", "graczy"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /ślusar|slusar|\bzamk|awaryjne otwier/i,
    z: {
      foto: "o-slusarz",
      etykieta: "Ślusarz 24h",
      haslo: "Otwieramy drzwi w 30 minut, także w nocy",
      pod: "Cena z dojazdem podana od razu, bez niespodzianek przy drzwiach.",
      uslugi: ["Otwieranie drzwi", "Wymiana zamków", "Montaż wkładek"],
      przycisk: "Zadzwoń teraz",
      zapytanie: ["Tomek", "Zatrzasnąłem drzwi na Mokotowie, ile za otwarcie?"],
      widget: ["Dojazd", ["teraz 25 min", "w nocy 35 min", "całą dobę"]],
      opisy: ["Od 150 zł", "Od 120 zł", "Od 90 zł"],
      liczby: [
        ["24/7", "całą dobę"],
        ["30 min", "średni dojazd"],
        ["4,9", "ocena Google"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /\bokn|okien|drzwi|rolet|żaluzj|zaluzj|moskit/i,
    z: {
      foto: "o-okna",
      etykieta: "Okna i drzwi",
      haslo: "Ciepłe okna z montażem w 4 tygodnie",
      pod: "Okna PCV i drewniane z ceną z montażem, realizacje z okolicy i darmowy pomiar.",
      uslugi: ["Okna PCV", "Drzwi zewnętrzne", "Rolety"],
      przycisk: "Umów pomiar",
      zapytanie: ["Agnieszka", "Wymiana 6 okien w domu, kiedy pomiar?"],
      widget: ["Wolne pomiary", ["pon 16:00", "śr 10:00", "sob 9:00"]],
      opisy: ["Od 950 zł", "Od 3 200 zł", "Od 450 zł"],
      liczby: [
        ["2 400+", "okien zamontowanych"],
        ["0 zł", "pomiar"],
        ["5 lat", "gwarancji"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /komput|laptop|\bpc\b|telefon[óo]w|smartfon|serwis it|informaty/i,
    z: {
      foto: "o-komputer",
      etykieta: "Serwis komputerowy",
      haslo: "Naprawa laptopa w 48 godzin",
      pod: "Cennik napraw, odzyskiwanie danych i zgłoszenie naprawy przez formularz.",
      uslugi: ["Naprawa laptopów", "Odzyskiwanie danych", "Wymiana ekranu"],
      przycisk: "Zgłoś naprawę",
      zapytanie: [
        "Paweł",
        "Laptop nie włącza się po zalaniu, da się uratować dane?",
      ],
      widget: [
        "Status naprawy",
        ["diagnoza 24 h", "naprawa 48 h", "odbiór dziś"],
      ],
      opisy: ["Od 120 zł", "Od 300 zł", "Od 250 zł"],
      liczby: [
        ["6 000+", "napraw"],
        ["0 zł", "diagnoza przy naprawie"],
        ["48 h", "średni czas"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /komis|używan|uzywan|skup aut|skup samoch/i,
    z: {
      foto: "o-komis",
      etykieta: "Komis samochodowy",
      haslo: "Sprawdzone auta z historią i gwarancją",
      pod: "Auta na sprzedaż ze zdjęciami i ceną, raty, leasing i skup aut za gotówkę.",
      uslugi: ["Auta na sprzedaż", "Raty i leasing", "Skup aut"],
      przycisk: "Umów jazdę próbną",
      zapytanie: [
        "Michał",
        "Golf 2018 z ogłoszenia, mogę przyjechać w sobotę?",
      ],
      widget: ["Jazdy próbne", ["dziś 17:00", "pt 12:00", "sob 10:00"]],
      opisy: ["Od 18 900 zł", "Rata od 590 zł", "Wycena w 1 h"],
      liczby: [
        ["40+", "aut na placu"],
        ["12 mies.", "gwarancji"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /tłumacz|tlumacz|przysięg|przysieg|translat/i,
    z: {
      foto: "o-tlumacz",
      etykieta: "Biuro tłumaczeń",
      haslo: "Tłumaczenie przysięgłe w 24 godziny",
      pod: "Wycena z przesłanego pliku, cennik za stronę i wysyłka tłumaczenia kurierem.",
      uslugi: [
        "Tłumaczenia przysięgłe",
        "Tłumaczenia zwykłe",
        "Tryb ekspresowy",
      ],
      przycisk: "Wyceń tłumaczenie",
      zapytanie: ["Natalia", "Akt urodzenia na niemiecki, na kiedy i ile?"],
      widget: [
        "Termin realizacji",
        ["ekspres 24 h", "standard 3 dni", "kurier jutro"],
      ],
      opisy: ["Od 55 zł/str.", "Od 40 zł/str.", "+50%"],
      liczby: [
        ["12", "języków"],
        ["15 000+", "stron"],
        ["24 h", "tryb ekspres"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /jubil|złotni|zlotni|biżuter|bizuter|pierścion|obrączk|zegarmistrz/i,
    z: {
      foto: "o-jubiler",
      etykieta: "Jubiler",
      haslo: "Obrączki na wymiar, wykonane w naszej pracowni",
      pod: "Obrączki i pierścionki z ceną, biżuteria na zamówienie, naprawa i grawer.",
      uslugi: ["Obrączki", "Pierścionki zaręczynowe", "Naprawa i grawer"],
      przycisk: "Umów wizytę",
      zapytanie: [
        "Karolina",
        "Szukamy obrączek na czerwiec, możemy przyjść w sobotę?",
      ],
      widget: ["Wolne wizyty", ["czw 17:00", "pt 15:30", "sob 11:00"]],
      opisy: ["Od 1 900 zł/para", "Od 1 400 zł", "Od 60 zł"],
      liczby: [
        ["30 lat", "w zawodzie"],
        ["Grawer", "gratis"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "uroda",
    slowa: /rzęs|rzes|lash|\bbrow\b/i,
    z: {
      foto: "o-rzesy",
      etykieta: "Stylistka rzęs",
      haslo: "Rzęsy, które wyglądają naturalnie przez 3 tygodnie",
      pod: "Galeria efektów, cennik z czasem zabiegu i zapis online wieczorem.",
      uslugi: ["Przedłużanie 1:1", "Objętościowe", "Lifting rzęs"],
      przycisk: "Zapisz się",
      zapytanie: [
        "Ola",
        "Uzupełnienie rzęs po 3 tygodniach, jest coś w piątek?",
      ],
      widget: ["Wolne terminy", ["jutro 18:00", "pt 10:30", "sob 9:00"]],
      opisy: ["Od 160 zł", "Od 200 zł", "Od 140 zł"],
      liczby: [
        ["5 000+", "stylizacji"],
        ["5,0", "ocena Google"],
        ["Online", "zapis 24/7"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /podolog|stóp|stop[ay]\b|wrastaj/i,
    z: {
      foto: "o-podolog",
      etykieta: "Gabinet podologiczny",
      haslo: "Wrastający paznokieć bez bólu i bez skalpela",
      pod: "Problemy stóp z opisem zabiegu, cennik i najbliższe wolne terminy.",
      uslugi: ["Wrastające paznokcie", "Pękające pięty", "Odciski"],
      przycisk: "Umów wizytę",
      zapytanie: [
        "Halina",
        "Boli wrastający paznokieć, macie coś w tym tygodniu?",
      ],
      widget: ["Wolne terminy", ["jutro 15:00", "czw 9:30", "sob 11:00"]],
      opisy: ["Od 150 zł", "Od 120 zł", "Od 100 zł"],
      liczby: [
        ["7 000+", "zabiegów"],
        ["Klamry", "bez operacji"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /\bjog[aiy]|\byoga|pilates|medytac/i,
    z: {
      foto: "o-joga",
      etykieta: "Studio jogi",
      haslo: "Pierwsze zajęcia za darmo, nie musisz być rozciągnięty",
      pod: "Grafik zajęć z poziomem, karnety i krótki przewodnik dla początkujących.",
      uslugi: ["Joga dla początkujących", "Vinyasa", "Pilates"],
      przycisk: "Zapisz się na zajęcia",
      zapytanie: ["Marta", "Nigdy nie ćwiczyłam jogi, które zajęcia wybrać?"],
      widget: ["Najbliższe zajęcia", ["dziś 18:30", "śr 7:00", "sob 10:00"]],
      opisy: ["0 zł pierwsze", "Karnet 8 wejść 280 zł", "Multisport"],
      liczby: [
        ["30", "zajęć w tygodniu"],
        ["6", "nauczycieli"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /dezynsek|deratyz|dezynfek|szkodnik|\bddd\b|pluskw|karaluch/i,
    z: {
      foto: "o-dezynsekcja",
      etykieta: "Dezynsekcja",
      haslo: "Pluskwy i karaluchy znikają po dwóch wizytach",
      pod: "Szkodniki z opisem zabiegu, cennik z gwarancją i dyskretny przyjazd w 24 godziny.",
      uslugi: ["Pluskwy", "Karaluchy i prusaki", "Deratyzacja"],
      przycisk: "Zamów zabieg",
      zapytanie: [
        "Kamil",
        "Pluskwy w mieszkaniu 50 m², kiedy możecie przyjechać?",
      ],
      widget: ["Najbliższy termin", ["jutro 8:00", "jutro 14:00", "pt 9:00"]],
      opisy: ["Od 450 zł", "Od 350 zł", "Od 300 zł"],
      liczby: [
        ["24 h", "przyjazd"],
        ["Gwarancja", "skuteczności"],
        ["Auto", "bez logo"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /korepet|matemat|matur|egzamin|tutor/i,
    z: {
      foto: "o-korepetycje",
      etykieta: "Korepetycje",
      haslo: "Matura i egzamin ósmoklasisty bez stresu",
      pod: "Przedmioty i poziomy, cena za lekcję, wyniki uczniów i lekcja próbna.",
      uslugi: ["Matematyka", "Fizyka", "Matura rozszerzona"],
      przycisk: "Umów lekcję próbną",
      zapytanie: ["Beata", "Syn w 8 klasie, matematyka 2 razy w tygodniu?"],
      widget: ["Wolne godziny", ["pon 17:00", "śr 18:30", "sob 10:00"]],
      opisy: ["Od 90 zł/60 min", "Od 90 zł/60 min", "Od 120 zł/60 min"],
      liczby: [
        ["140+", "uczniów"],
        ["82%", "średni wynik z matury"],
        ["Online", "albo u mnie"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /muzycz|muzyk|pianin|fortepian|gitar|wokal|perkus|skrzyp/i,
    z: {
      foto: "o-muzyka",
      etykieta: "Szkoła muzyczna",
      haslo: "Pierwszy utwór już po miesiącu",
      pod: "Instrumenty, nauczyciele, cennik i zapis na darmową lekcję próbną.",
      uslugi: ["Pianino", "Gitara", "Śpiew"],
      przycisk: "Zapisz na lekcję próbną",
      zapytanie: ["Marta", "Córka 7 lat, pianino we wtorki po 16?"],
      widget: ["Wolne miejsca", ["wt 16:00", "czw 17:15", "sob 11:00"]],
      opisy: ["Od 90 zł/45 min", "Od 80 zł/45 min", "Od 90 zł/45 min"],
      liczby: [
        ["300+", "uczniów"],
        ["12", "nauczycieli"],
        ["2", "koncerty w roku"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /tańc|tanc|taniec|dance|balet|salsa|zumba/i,
    z: {
      foto: "o-taniec",
      etykieta: "Szkoła tańca",
      haslo: "Zatańczysz, nawet jeśli nigdy nie tańczyłeś",
      pod: "Grafik grup, kurs pierwszego tańca dla par i zapis na lekcję próbną.",
      uslugi: ["Pierwszy taniec", "Dla par", "Dla dzieci"],
      przycisk: "Zapisz się na próbną",
      zapytanie: [
        "Kasia",
        "Pierwszy taniec, ślub 14 czerwca, kiedy zaczynamy?",
      ],
      widget: [
        "Wolne miejsca w grupach",
        ["pon 19:00: 3", "śr 18:00: 2", "sob 11:00: 5"],
      ],
      opisy: ["Od 600 zł", "Od 280 zł/mies.", "Od 160 zł/mies."],
      liczby: [
        ["1 200+", "par na parkiecie"],
        ["8", "instruktorów"],
        ["12 lat", "w mieście"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /pogrzeb|funeral|kremac/i,
    z: {
      foto: "o-pogrzeb",
      etykieta: "Dom pogrzebowy",
      haslo: "Zajmiemy się wszystkim, z szacunkiem i spokojem",
      pod: "Telefon całą dobę, jasne kroki dla rodziny i rozliczenie z zasiłku ZUS.",
      uslugi: ["Organizacja pogrzebu", "Kremacja", "Formalności"],
      przycisk: "Zadzwoń, całą dobę",
      zapytanie: ["Anna", "Tata zmarł w nocy w szpitalu, co teraz robimy?"],
      widget: [
        "Dyżur całodobowy",
        ["telefon 24/7", "dojazd w 1 h", "formalności za Ciebie"],
      ],
      opisy: ["Rozliczenie z ZUS", "Od 3 500 zł", "Pełne załatwienie"],
      liczby: [
        ["24/7", "telefon"],
        ["30 lat", "tradycji"],
        ["0 zł", "z góry przy zasiłku"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /siłown|silown|\bgym\b|klub fitness|fitness klub/i,
    z: {
      foto: "o-silownia",
      etykieta: "Siłownia",
      haslo: "Pierwszy trening za darmo, karnet bez umowy",
      pod: "Cennik karnetów, grafik zajęć, trenerzy i godziny otwarcia w jednym miejscu.",
      uslugi: ["Karnet open", "Zajęcia grupowe", "Trener personalny"],
      przycisk: "Odbierz darmowe wejście",
      zapytanie: ["Michał", "Macie karnet poranny i honorujecie Multisport?"],
      widget: [
        "Dziś w grafiku",
        ["7:00 crossfit", "18:00 zdrowy kręgosłup", "19:30 boks"],
      ],
      opisy: ["Od 119 zł/mies.", "W karnecie", "Od 120 zł"],
      liczby: [
        ["1 400 m²", "sali"],
        ["6:00–23:00", "codziennie"],
        ["2 300+", "klubowiczów"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /jazd|\bosk\b/i,
    z: {
      foto: "o-szkolajazdy",
      etykieta: "Szkoła jazdy",
      haslo: "Prawo jazdy za pierwszym razem",
      pod: "Najbliższy kurs, cena z teorią i jazdami, zapis online w minutę.",
      uslugi: ["Kurs kat. B", "Jazdy doszkalające", "Raty"],
      przycisk: "Zapisz się na kurs",
      zapytanie: ["Ola", "Kiedy startuje najbliższy kurs kat. B?"],
      widget: ["Najbliższe kursy", ["7.01", "14.01", "21.01"]],
      opisy: ["Od 3 200 zł", "Od 120 zł/h", "0% bez zaświadczeń"],
      liczby: [
        ["86%", "zdawalność"],
        ["9", "instruktorów"],
        ["2 400+", "kursantów"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /przedszkol|żłob|zlob|klub malucha/i,
    z: {
      foto: "o-przedszkole",
      etykieta: "Przedszkole",
      haslo: "Przedszkole, w którym dziecko czuje się jak w domu",
      pod: "Plan dnia, zajęcia dodatkowe, jadłospis i zapisy na nowy rok online.",
      uslugi: ["Grupy", "Zajęcia dodatkowe", "Jadłospis"],
      przycisk: "Zapisz dziecko",
      zapytanie: ["Marta", "Czy są wolne miejsca dla 3-latka od września?"],
      widget: ["Dzień otwarty", ["sob 10:00", "sob 12:00", "śr 16:00"]],
      opisy: ["Do 18 dzieci w grupie", "Angielski i rytmika", "Własna kuchnia"],
      liczby: [
        ["6:30–17:30", "godziny"],
        ["18", "dzieci w grupie"],
        ["12 lat", "doświadczenia"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /agrotury|siedlisk|gospodarstw|zagrod|na wsi/i,
    z: {
      foto: "o-agro",
      etykieta: "Agroturystyka",
      haslo: "Cisza, las i domowe śniadania",
      pod: "Pokoje i domki ze zdjęciami, cena za noc i rezerwacja bez prowizji portali.",
      uslugi: ["Pokoje", "Domki", "Okolica"],
      przycisk: "Sprawdź termin",
      zapytanie: ["Kasia", "2 dorosłych i dziecko, 3 noce w lipcu?"],
      widget: ["Wolne terminy", ["10–13 lip", "17–20 lip", "24–27 lip"]],
      opisy: ["Od 180 zł/noc", "Od 390 zł/noc", "Jezioro 300 m"],
      liczby: [
        ["4 000+", "gości"],
        ["0%", "prowizji"],
        ["9,6", "ocena gości"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /pensjonat|hotel|nocleg|apartament|agrotury|domki|willa|zajazd/i,
    z: {
      foto: "o-pensjonat",
      etykieta: "Noclegi",
      haslo: "Rezerwacja bezpośrednio, bez prowizji portali",
      pod: "Pokoje ze zdjęciami i ceną za noc, wolne terminy i rezerwacja w 2 minuty.",
      uslugi: ["Pokoje", "Okolica", "Cennik"],
      przycisk: "Sprawdź termin",
      zapytanie: [
        "Kasia",
        "Pokój dla 2 osób z dzieckiem, 14–17.02, jest wolny?",
      ],
      widget: ["Wolne pokoje", ["pt–nd", "ferie", "majówka"]],
      opisy: ["Od 220\u00a0zł za noc", "Szlaki i wyciągi", "Śniadania w cenie"],
      liczby: [
        ["12", "pokoi"],
        ["9,4", "ocena gości"],
        ["0%", "prowizji"],
      ],
    },
  },
  {
    k: "ogrod",
    slowa: /kwiaciar|kwiat|florys|bukiet/i,
    z: {
      foto: "o-kwiaciarnia",
      etykieta: "Kwiaciarnia",
      haslo: "Kwiaty z dostawą tego samego dnia",
      pod: "Bukiety z ceną, zamówienie online, dostawa po mieście i bilecik z życzeniami.",
      uslugi: ["Bukiety", "Śluby", "Wieńce"],
      przycisk: "Zamów bukiet",
      zapytanie: ["Tomek", "Bukiet na 18 urodziny na jutro 12:00, da się?"],
      widget: ["Dostawa dziś", ["do 12:00", "do 16:00", "do 19:00"]],
      opisy: ["Od 89\u00a0zł", "Florystyka ślubna", "Na zamówienie"],
      liczby: [
        ["3 h", "dostawa"],
        ["40", "bukietów dziennie"],
        ["4,9", "ocena"],
      ],
    },
  },
  {
    k: "budowa",
    slowa:
      /^(?!.*elektr).*(fotowolt|\bpv\b|pomp[ay] ciep|solar|magazyn energii)/i,
    z: {
      foto: "o-fotowoltaika",
      etykieta: "Fotowoltaika",
      haslo: "Prąd z dachu, rachunek niższy o 80%",
      pod: "Kalkulator oszczędności, realizacje z mocą instalacji i dotacje w jednym miejscu.",
      uslugi: ["Fotowoltaika", "Pompy ciepła", "Magazyny energii"],
      przycisk: "Policz oszczędność",
      zapytanie: ["Piotr", "Rachunek 450 zł/mies., dom 160 m², ile kWp?"],
      widget: [
        "Twoja instalacja",
        ["6,5 kWp", "zwrot w 6 lat", "dotacja do 16 tys. zł"],
      ],
      opisy: ["Od 18 900 zł", "Od 34 900 zł", "Od 15 900 zł"],
      liczby: [
        ["640+", "instalacji"],
        ["4,2 MWp", "mocy"],
        ["25 lat", "gwarancji"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /klimat|rekuperac|chłodnic|chlodnic/i,
    z: {
      foto: "o-klimatyzacja",
      etykieta: "Klimatyzacja",
      haslo: "Chłodno w domu jeszcze w tym tygodniu",
      pod: "Cena z urządzeniem i montażem, wolne terminy i wycena ze zdjęć ściany.",
      uslugi: ["Montaż", "Serwis", "Rekuperacja"],
      przycisk: "Wyceń montaż",
      zapytanie: ["Ania", "Sypialnia 16 m², blok, 3 piętro, kiedy montaż?"],
      widget: ["Wolne terminy montażu", ["czw 9:00", "pt 12:00", "pon 8:00"]],
      opisy: ["Od 3 900 zł", "Od 250 zł", "Od 14 900 zł"],
      liczby: [
        ["2 100+", "montaży"],
        ["48 h", "do montażu"],
        ["5 lat", "gwarancji"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /bruk|kostk|podjazd/i,
    z: {
      foto: "o-brukarz",
      etykieta: "Brukarstwo",
      haslo: "Podjazd, który przetrwa 30 zim",
      pod: "Realizacje przed i po, cena za m² z podbudową i wycena ze zdjęć terenu.",
      uslugi: ["Podjazdy", "Tarasy", "Chodniki"],
      przycisk: "Wyceń podjazd",
      zapytanie: [
        "Robert",
        "Podjazd 80 m², kostka grafitowa, termin w kwietniu?",
      ],
      widget: [
        "Wolne terminy",
        ["kwiecień: 2 tyg.", "maj: 1 tydz.", "czerwiec: 3 tyg."],
      ],
      opisy: ["Od 140 zł/m²", "Od 160 zł/m²", "Od 110 zł/m²"],
      liczby: [
        ["38 000 m²", "ułożonych"],
        ["400+", "podjazdów"],
        ["5 lat", "gwarancji"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /architekt|wnętrz|wnetrz/i,
    z: {
      foto: "o-architekt",
      etykieta: "Architektura",
      haslo: "Projekt domu i wnętrz od koncepcji do odbioru",
      pod: "Realizacje z opisem, etapy współpracy i cena za metr podana od razu.",
      uslugi: ["Projekty domów", "Wnętrza", "Nadzór"],
      przycisk: "Umów konsultację",
      zapytanie: [
        "Anna",
        "Dom 140 m² na działce pod Warszawą, ile kosztuje projekt?",
      ],
      widget: ["Konsultacja", ["pon 10:00", "śr 14:00", "pt 11:00"]],
      opisy: ["Od 150\u00a0zł/m²", "Od 120\u00a0zł/m²", "Na budowie"],
      liczby: [
        ["85", "projektów"],
        ["6 tyg.", "projekt wnętrza"],
        ["15 lat", "praktyki"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /dekar|dach|pokryc/i,
    z: {
      foto: "o-dekarz",
      etykieta: "Dekarstwo",
      haslo: "Dach szczelny na lata, wycena ze zdjęć",
      pod: "Nowe pokrycia, naprawy po wichurze, rynny. Wycena w 24 godziny po zdjęciach.",
      uslugi: ["Pokrycia", "Naprawy", "Rynny"],
      przycisk: "Wyceń dach",
      zapytanie: ["Paweł", "Wiatr zerwał kilka dachówek, kiedy możecie?"],
      widget: [
        "Najbliższy termin",
        ["naprawa: 2 dni", "rynny: 5 dni", "dach: marzec"],
      ],
      opisy: ["Dachówka, blacha", "Po wichurze", "Stal i PVC"],
      liczby: [
        ["340+", "dachów"],
        ["10 lat", "gwarancji"],
        ["24 h", "na wycenę"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /stolar|mebl|na wymiar/i,
    z: {
      foto: "o-stolarz",
      etykieta: "Meble na wymiar",
      haslo: "Meble na wymiar, które pasują co do milimetra",
      pod: "Pomiar, projekt 3D, produkcja we własnym warsztacie i montaż w 6 tygodni.",
      uslugi: ["Kuchnie", "Szafy", "Garderoby"],
      przycisk: "Umów pomiar",
      zapytanie: ["Agnieszka", "Kuchnia 3,2 m w L, ile to kosztuje?"],
      widget: ["Wolne pomiary", ["pn 16:00", "śr 10:00", "sob 9:00"]],
      opisy: ["Od 2 400 zł/mb", "Od 3 800 zł", "Projekt 3D gratis"],
      liczby: [
        ["6 tyg.", "realizacji"],
        ["600+", "kuchni"],
        ["5 lat", "gwarancji"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /hydraul|kanaliz|wod-kan/i,
    z: {
      foto: "o-hydraulik",
      etykieta: "Hydraulika",
      haslo: "Hydraulik z dojazdem tego samego dnia",
      pod: "Awarie, wymiana instalacji i biały montaż. Cena za usługę podana przed przyjazdem.",
      uslugi: ["Awarie", "Instalacje wod-kan", "Biały montaż"],
      przycisk: "Wezwij hydraulika",
      zapytanie: ["Ewa", "Cieknie syfon pod umywalką, dacie radę dziś?"],
      widget: ["Wolne dziś", ["12:00", "15:30", "18:00"]],
      opisy: ["W 2 godziny", "Od 2\u00a0500\u00a0zł", "Od 150\u00a0zł"],
      liczby: [
        ["2 h", "dojazd"],
        ["1 400", "zleceń"],
        ["2 lata", "gwarancji"],
      ],
    },
  },
  {
    k: "budowa",
    slowa: /elektr|fotowolt/i,
    z: {
      foto: "o-elektryk",
      etykieta: "Elektryka",
      haslo: "Elektryk z uprawnieniami SEP i ceną z góry",
      pod: "Instalacje w domach i mieszkaniach, rozdzielnice, pomiary z protokołem.",
      uslugi: ["Instalacje", "Rozdzielnice", "Pomiary"],
      przycisk: "Zamów elektryka",
      zapytanie: [
        "Piotr",
        "Wybija bezpiecznik w kuchni, kiedy możecie przyjechać?",
      ],
      widget: ["Wolne terminy", ["wt 8:00", "czw 12:00", "pt 16:00"]],
      opisy: ["Pod klucz", "Z protokołem", "Wymiana w 1 dzień"],
      liczby: [
        ["SEP", "uprawnienia"],
        ["600", "instalacji"],
        ["24 h", "na wycenę"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /kredyt|hipote|doradc|finans/i,
    z: {
      foto: "o-kredyt",
      etykieta: "Doradca kredytowy",
      haslo: "Kredyt, którego bank Ci sam nie zaproponował",
      pod: "Porównanie ofert z kilkunastu banków, kalkulator raty i rozmowa jeszcze dziś.",
      uslugi: ["Hipoteczny", "Gotówkowy", "Konsolidacja"],
      przycisk: "Policz moją ratę",
      zapytanie: ["Marta", "500 tys. na 25 lat, umowa B2B od roku, da radę?"],
      widget: [
        "Rata przykładowa",
        ["400 tys. / 30 lat", "około 2 690 zł", "15 banków w porównaniu"],
      ],
      opisy: ["Dla klienta 0 zł", "Od 7,2%", "Jedna rata"],
      liczby: [
        ["15", "banków"],
        ["1 100+", "kredytów"],
        ["0 zł", "dla klienta"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /geode|geodez|mapy do cel|podział dział|podzial dzial/i,
    z: {
      foto: "o-geodeta",
      etykieta: "Geodeta",
      haslo: "Mapa do projektu w 2 tygodnie, nie w 2 miesiące",
      pod: "Cennik usług, termin wykonania i obsługiwane gminy. Zlecenie z numerem działki online.",
      uslugi: ["Mapa do projektu", "Tyczenie budynku", "Podział działki"],
      przycisk: "Zleć pomiar",
      zapytanie: [
        "Kamil",
        "Mapa do celów projektowych, działka 123/4, ile czekam?",
      ],
      widget: [
        "Najbliższe terminy",
        ["pomiar: wtorek", "mapa: 14 dni", "tyczenie: 3 dni"],
      ],
      opisy: ["Od 1 800 zł", "Od 1 200 zł", "Od 2 500 zł"],
      liczby: [
        ["3 200+", "operatów"],
        ["6", "powiatów"],
        ["19 lat", "uprawnień"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /kancel|prawn|adwok|radc|notar/i,
    z: {
      foto: "o-prawo",
      etykieta: "Kancelaria",
      haslo: "Pomoc prawna bez czekania na termin",
      pod: "Pierwsza konsultacja online w 48 godzin, koszt sprawy znasz przed startem.",
      uslugi: ["Prawo rodzinne", "Umowy i spory", "Windykacja"],
      zapytanie: ["Ewa", "Rozwód z podziałem majątku, kiedy konsultacja?"],
      opisy: ["Rozwody, alimenty", "Firmy i osoby", "Od wezwania"],
      liczby: [
        ["48 h", "do konsultacji"],
        ["480", "spraw rocznie"],
        ["15 lat", "praktyki"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /nieruchom/i,
    z: {
      foto: "o-nieruchomosci",
      etykieta: "Nieruchomości",
      haslo: "Mieszkania z ceną, metrażem i planem od razu",
      pod: "Oferty ze zdjęciami i rzutami, prezentacja umówiona online.",
      uslugi: ["Sprzedaż", "Wynajem", "Wycena"],
      zapytanie: ["Ola", "3 pokoje na Mokotowie do 900 tys., coś jest?"],
      opisy: ["Bez prowizji kupującego", "Najem z umową", "W 3 dni"],
      liczby: [
        ["120", "ofert"],
        ["14 dni", "średnia sprzedaż"],
        ["9 lat", "na rynku"],
      ],
    },
  },
  {
    k: "biuro",
    slowa: /ubezpiecz/i,
    z: {
      foto: "o-ubezpieczenia",
      etykieta: "Ubezpieczenia",
      haslo: "Porównanie polis w 15 minut",
      pod: "OC, dom i firma: oferty kilku towarzystw obok siebie, bez wizyty w biurze.",
      uslugi: ["OC i AC", "Dom i mieszkanie", "Firma"],
      zapytanie: ["Kamil", "OC się kończy 15.01, porównacie oferty?"],
      opisy: ["12 towarzystw", "Od 300\u00a0zł rocznie", "OC zawodowe"],
      liczby: [
        ["15 min", "porównanie"],
        ["12", "towarzystw"],
        ["2 300", "polis rocznie"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /wesel|bankiet|przyjęć|przyjec|dworek/i,
    z: {
      foto: "o-salaweselna",
      etykieta: "Sala weselna",
      haslo: "Wesele, które goście wspominają latami",
      pod: "Wolne soboty, menu z ceną za osobę i umówienie oglądania sali online.",
      uslugi: ["Sala", "Menu", "Noclegi"],
      przycisk: "Sprawdź termin",
      zapytanie: [
        "Natalia i Kuba",
        "Czy 12.09.2027 jest wolny? Ok. 120 gości.",
      ],
      widget: ["Wolne soboty 2027", ["5.06", "28.08", "18.09"]],
      opisy: ["Do 180 gości", "Od 290 zł/os.", "Ogród i plener"],
      liczby: [
        ["180", "miejsc"],
        ["420+", "wesel"],
        ["30", "pokoi"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /cater|garmaż|garmaz/i,
    z: {
      foto: "o-catering",
      etykieta: "Catering",
      haslo: "Catering na przyjęcie, wycena jeszcze dziś",
      pod: "Menu z ceną za osobę, zamówienie z liczbą gości i dowóz na miejsce.",
      uslugi: ["Komunie i chrzciny", "Eventy firmowe", "Stypy"],
      przycisk: "Wyceń przyjęcie",
      zapytanie: ["Agnieszka", "Komunia 30 osób, 16 maja, ile to wyjdzie?"],
      widget: ["Wolne terminy", ["sob 9.05", "nd 10.05", "sob 16.05"]],
      opisy: ["Od 89 zł/os.", "Od 65 zł/os.", "Od 59 zł/os."],
      liczby: [
        ["1 200+", "przyjęć"],
        ["30 km", "dowozu gratis"],
        ["24 h", "na wycenę"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /pizz/i,
    z: {
      foto: "o-pizza",
      etykieta: "Pizzeria",
      haslo: "Pizza z pieca, dowóz w 35 minut",
      cennik: [
        ["Margherita", "32 zł"],
        ["Diavola", "38 zł"],
        ["Quattro formaggi", "41 zł"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /sushi/i,
    z: {
      foto: "o-sushi",
      etykieta: "Sushi",
      haslo: "Sushi na dowóz i na miejscu",
      cennik: [
        ["Zestaw 24 szt.", "89 zł"],
        ["Futomaki łosoś", "36 zł"],
        ["Nigiri tuńczyk", "18 zł"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /cukier|piekar|cukr|tort/i,
    z: {
      foto: "o-cukiernia",
      etykieta: "Cukiernia",
      haslo: "Torty na zamówienie, odbiór o wybranej godzinie",
      pod: "Zamówisz online z dwudniowym wyprzedzeniem, płacisz przy odbiorze.",
      uslugi: ["Torty", "Ciasta", "Słodki stół"],
      przycisk: "Zamów tort",
      zapytanie: ["Magda", "Tort na 20 osób na sobotę, czekoladowy?"],
      widget: ["Odbiór tortu", ["pt 16:00", "sob 10:00", "sob 14:00"]],
      cennik: [
        ["Tort czekoladowy", "od 180 zł"],
        ["Sernik baskijski", "79 zł"],
        ["Tarta z owocami", "65 zł"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /kawiar|kaw[ay]\b|cafe|caf[eé]/i,
    z: {
      foto: "o-kawiarnia",
      etykieta: "Kawiarnia",
      haslo: "Kawa, śniadania i stolik bez kolejki",
      cennik: [
        ["Flat white", "16 zł"],
        ["Śniadanie dnia", "34 zł"],
        ["Sernik", "18 zł"],
      ],
    },
  },
  {
    k: "gastro",
    slowa: /kebab|burger/i,
    z: {
      foto: "o-burger",
      etykieta: "Burgery",
      haslo: "Zamów online, odbierz bez czekania",
      cennik: [
        ["Burger klasyk", "34 zł"],
        ["Frytki belgijskie", "14 zł"],
        ["Lemoniada", "12 zł"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /estetycz|botoks|botox|kwas hialur|mezoterap/i,
    z: {
      foto: "o-estetyka",
      etykieta: "Medycyna estetyczna",
      haslo: "Naturalny efekt, zabiegi wykonuje lekarz",
      pod: "Zabiegi z opisem i ceną, kwalifikacje lekarza, konsultacja online.",
      uslugi: ["Kwas hialuronowy", "Toksyna botulinowa", "Mezoterapia"],
      przycisk: "Umów konsultację",
      zapytanie: [
        "Monika",
        "Konsultacja przed zabiegiem, macie termin w czwartek?",
      ],
      widget: ["Wolne konsultacje", ["czw 16:00", "pt 11:30", "sob 10:00"]],
      opisy: ["Od 900 zł", "Od 700 zł", "Od 450 zł"],
      liczby: [
        ["8 000+", "zabiegów"],
        ["Lekarz", "z prawem wykonywania zawodu"],
        ["15 min", "konsultacji"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /masa[żz]/i,
    z: {
      foto: "o-masaz",
      etykieta: "Gabinet masażu",
      haslo: "Godzina, po której plecy przestają boleć",
      pod: "Rodzaje masażu z ceną i czasem, wolne terminy i vouchery na prezent.",
      uslugi: ["Klasyczny", "Relaksacyjny", "Sportowy"],
      przycisk: "Zarezerwuj masaż",
      zapytanie: ["Ewa", "Masaż pleców 60 min, jutro po 17?"],
      widget: ["Wolne terminy", ["jutro 17:30", "czw 12:00", "sob 10:00"]],
      opisy: ["Od 160 zł", "Od 190 zł", "Od 180 zł"],
      liczby: [
        ["9 000+", "masaży"],
        ["5,0", "ocena Google"],
        ["Voucher", "w 2 minuty"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /optyk|optycz|okular|soczew|wzrok/i,
    z: {
      foto: "o-optyk",
      etykieta: "Optyk",
      haslo: "Badanie wzroku dziś, okulary w 3 dni",
      pod: "Wolne terminy badania, oprawki i soczewki z cenami, zapis online.",
      uslugi: ["Badanie wzroku", "Okulary", "Soczewki"],
      przycisk: "Umów badanie",
      zapytanie: [
        "Halina",
        "Badanie wzroku i progresy, macie termin w sobotę?",
      ],
      widget: [
        "Wolne terminy badania",
        ["dziś 16:30", "jutro 10:00", "sob 11:15"],
      ],
      opisy: ["Gratis przy zakupie", "Od 390 zł", "Od 89 zł/mies."],
      liczby: [
        ["12 000+", "badań"],
        ["600+", "oprawek"],
        ["3 dni", "do odbioru"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /dietet|dieto|żywieni|zywieni/i,
    z: {
      foto: "o-dietetyk",
      etykieta: "Dietetyk",
      haslo: "Dieta, którą da się utrzymać",
      pod: "Konsultacja w gabinecie albo online, jadłospis w 5 dni i kontrola co 2 tygodnie.",
      uslugi: ["Konsultacja", "Jadłospis", "Pakiet 3 mies."],
      przycisk: "Umów konsultację",
      zapytanie: [
        "Karolina",
        "Insulinooporność, czy jest termin online w środę?",
      ],
      widget: ["Wolne konsultacje", ["pon 17:00", "śr 9:30", "pt 12:00"]],
      opisy: ["Od 180 zł", "Na 14 dni", "Od 490 zł"],
      liczby: [
        ["-7 kg", "średnio w 3 mies."],
        ["1 200+", "pacjentów"],
        ["5,0", "ocena Google"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /logoped/i,
    z: {
      foto: "o-logopeda",
      etykieta: "Logopeda",
      haslo: "Dziecko mówi wyraźnie, rodzic wie, co ćwiczyć",
      pod: "Diagnoza, terapia dzieci i dorosłych, ćwiczenia do domu po każdych zajęciach.",
      uslugi: ["Diagnoza", "Terapia", "Online"],
      przycisk: "Zapisz dziecko",
      zapytanie: ["Magda", "Syn ma 4 lata i sepleni, kiedy diagnoza?"],
      widget: ["Wolne terminy", ["wt 15:30", "czw 16:15", "sob 10:00"]],
      opisy: ["Od 150 zł", "30 lub 45 min", "Ćwiczenia PDF"],
      liczby: [
        ["2,5+", "lat i starsi"],
        ["800+", "dzieci"],
        ["10 lat", "praktyki"],
      ],
    },
  },
  {
    k: "zdrowie",
    slowa: /dent|stomat|ortod|uśmiech|usmiech/i,
    z: {
      foto: "o-dentysta",
      etykieta: "Stomatologia",
      haslo: "Leczenie bez bólu i bez czekania",
      uslugi: ["Przegląd", "Leczenie", "Higienizacja"],
      zapytanie: ["Marta", "Boli ząb, czy jest termin jeszcze dziś?"],
      opisy: ["Od 150\u00a0zł", "Ze znieczuleniem", "Od 300\u00a0zł"],
    },
  },
  {
    k: "zdrowie",
    slowa: /weteryn|\bvet\b|zwierz/i,
    z: {
      foto: "o-weterynarz",
      etykieta: "Weterynarz",
      haslo: "Wizyta dla pupila bez stania w kolejce",
      uslugi: ["Szczepienia", "Konsultacja", "Zabiegi"],
      zapytanie: ["Ania", "Kot nie je od wczoraj, kiedy mogę przyjść?"],
      opisy: ["Psy i koty", "Od 120\u00a0zł", "Z narkozą"],
    },
  },
  {
    k: "zdrowie",
    slowa: /psycholog|terap|psychiatr/i,
    z: {
      foto: "o-psycholog",
      etykieta: "Psycholog",
      haslo: "Pierwsza rozmowa w tym tygodniu",
      pod: "Spotkania w gabinecie albo online, przypomnienie SMS dzień wcześniej.",
      uslugi: ["Konsultacja", "Terapia", "Online"],
      zapytanie: ["Michał", "Czy jest termin online w czwartek wieczorem?"],
      opisy: ["50 minut", "Indywidualna, par", "Z całej Polski"],
    },
  },
  {
    k: "uroda",
    slowa: /groom|psi fryz|psów|psow|piesk|psiak/i,
    z: {
      foto: "o-groomer",
      etykieta: "Groomer",
      haslo: "Pupil pachnący i ostrzyżony jak z wystawy",
      pod: "Cennik według rasy i wagi, zdjęcie psa po wizycie, zapis bez dzwonienia.",
      uslugi: ["Kąpiel", "Strzyżenie", "Trymowanie"],
      przycisk: "Umów pupila",
      zapytanie: ["Ewa", "Maltańczyk, strzyżenie i kąpiel w sobotę?"],
      widget: ["Wolne terminy", ["pt 11:00", "sob 9:00", "sob 13:30"]],
      opisy: ["Od 80 zł", "Od 120 zł", "Od 150 zł"],
      liczby: [
        ["3 500+", "psów"],
        ["5,0", "ocena Google"],
        ["1:1", "bez klatek"],
      ],
    },
  },
  {
    k: "uroda",
    slowa: /paznok|manicur|pedicur|nails?\b|hybryd/i,
    z: {
      foto: "o-paznokcie",
      etykieta: "Paznokcie",
      haslo: "Paznokcie na 3 tygodnie, termin jeszcze w tym tygodniu",
      pod: "Galeria stylizacji, cennik manicure i pedicure, zapis online o każdej porze.",
      uslugi: ["Manicure hybrydowy", "Żel", "Pedicure"],
      przycisk: "Zarezerwuj termin",
      zapytanie: ["Natalia", "Hybryda z frenchem w piątek po 16?"],
      widget: ["Wolne terminy", ["jutro 15:00", "pt 17:30", "sob 9:00"]],
      opisy: ["Od 110 zł", "Od 160 zł", "Od 140 zł"],
      liczby: [
        ["14 000+", "stylizacji"],
        ["4,9", "ocena Google"],
        ["3 tyg.", "trwałości"],
      ],
    },
  },
  {
    k: "uroda",
    slowa: /barber/i,
    z: {
      foto: "o-barber",
      etykieta: "Barber",
      haslo: "Strzyżenie i broda bez czekania",
      uslugi: ["Strzyżenie", "Broda", "Combo"],
      zapytanie: ["Kuba", "Strzyżenie z brodą jutro po 18?"],
      opisy: ["Od 70 zł", "Od 50 zł", "Od 110 zł"],
    },
  },
  {
    k: "uroda",
    slowa: /tatua|tattoo|\bink\b/i,
    z: {
      foto: "o-tatuaz",
      etykieta: "Tatuaż",
      haslo: "Wzór, wycena i sesja bez telefonu",
      uslugi: ["Mały wzór", "Rękaw", "Konsultacja"],
      zapytanie: ["Ola", "Mały wzór na nadgarstek, ile i kiedy?"],
      opisy: ["Od 300 zł", "Od 2 000 zł", "Bezpłatna"],
    },
  },
  {
    k: "auto",
    slowa:
      /wypożycz|wypozycz|wynaj[eę]m (aut|samoch)|rent ?a ?car|autorent|car ?rent/i,
    z: {
      foto: "o-wypozyczalnia",
      etykieta: "Wypożyczalnia",
      haslo: "Auto na dziś, z podstawieniem pod drzwi",
      pod: "Flota z ceną za dobę, jasne warunki najmu i rezerwacja w 3 minuty.",
      uslugi: ["Osobowe", "SUV", "Dostawcze"],
      przycisk: "Zarezerwuj auto",
      zapytanie: ["Tomek", "Kombi na tydzień od piątku, z lotniska?"],
      widget: [
        "Dostępne dziś",
        ["Skoda Octavia", "Toyota RAV4", "Renault Master"],
      ],
      opisy: ["Od 129 zł/doba", "Od 199 zł/doba", "Od 219 zł/doba"],
      liczby: [
        ["40", "aut we flocie"],
        ["24/7", "podstawienie"],
        ["0 zł", "limitu km w kraju"],
      ],
    },
  },
  {
    k: "detailing",
    slowa: /myjni|car ?wash/i,
    z: {
      foto: "o-myjnia",
      etykieta: "Myjnia",
      haslo: "Ręczne mycie bez stania w kolejce",
      pod: "Cennik pakietów, czyszczenie wnętrza i zapis na konkretną godzinę.",
      uslugi: ["Mycie zewnętrzne", "Wnętrze", "Pakiet pełny"],
      przycisk: "Zapisz się na mycie",
      zapytanie: ["Michał", "Pakiet pełny dla SUV-a jutro po 15?"],
      widget: ["Wolne godziny dziś", ["12:30", "15:00", "17:30"]],
      opisy: ["Od 50 zł", "Od 90 zł", "Od 160 zł"],
      liczby: [
        ["25 000+", "umytych aut"],
        ["45 min", "pakiet pełny"],
        ["4,8", "ocena Google"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /pomoc drog|holow|lawet/i,
    z: {
      foto: "o-pomocdrogowa",
      etykieta: "Pomoc drogowa 24h",
      haslo: "Laweta w 30 minut, całą dobę",
      pod: "Dzwonisz albo wysyłasz lokalizację jednym przyciskiem. Cenę znasz przed przyjazdem.",
      uslugi: ["Holowanie", "Odpalanie", "Transport aut"],
      przycisk: "Wyślij lokalizację",
      zapytanie: ["Marek", "Stoję na S8 przy zjeździe na Radzymin, ile?"],
      widget: ["Dojazd teraz", ["Miasto 25 min", "S8 35 min", "A2 40 min"]],
      opisy: ["Od 150 zł", "Od 80 zł", "Do 3,5 t"],
      liczby: [
        ["24/7", "dyżur"],
        ["30 min", "średni dojazd"],
        ["4 900+", "holowań"],
      ],
    },
  },
  {
    k: "auto",
    slowa: /opon|wulkan/i,
    z: {
      foto: "o-opony",
      etykieta: "Wulkanizacja",
      haslo: "Wymiana opon bez stania w kolejce",
      uslugi: ["Wymiana opon", "Wyważanie", "Hotel opon"],
      zapytanie: ["Bartek", "Zmiana na zimowe w sobotę, jest miejsce?"],
      opisy: ["Od 120\u00a0zł", "Z wymianą", "Od 150\u00a0zł/sezon"],
    },
  },
  {
    k: "inne",
    slowa: /foto|fotograf|film|wideo|video/i,
    z: {
      foto: "o-foto",
      etykieta: "Fotografia",
      haslo: "Zdjęcia, które sprzedają, z terminem od ręki",
      pod: "Portfolio, pakiety z ceną i wolne terminy sesji na jednej stronie.",
      uslugi: ["Sesje", "Śluby", "Dla firm"],
      przycisk: "Zarezerwuj sesję",
      zapytanie: ["Natalia", "Sesja rodzinna w plenerze w maju, wolne?"],
      widget: ["Wolne terminy sesji", ["sob 10:00", "nd 16:00", "pt 18:00"]],
      opisy: ["Od 450\u00a0zł", "Od 3\u00a0900\u00a0zł", "Produkt i ludzie"],
    },
  },
  {
    k: "inne",
    slowa:
      /jog|fitness|trener|siłown|silown|pilates|crossfit|taniec|tańc|tanc/i,
    z: {
      foto: "o-fitness",
      etykieta: "Trening",
      haslo: "Zajęcia z zapisem online i karnetem w telefonie",
      pod: "Grafik na cały tydzień, pierwsze wejście za darmo, płatność kartą.",
      uslugi: ["Grafik zajęć", "Karnety", "Trening osobisty"],
      przycisk: "Zapisz się",
      zapytanie: ["Iga", "Czy są jeszcze miejsca na wtorek 18:00?"],
      widget: ["Wolne miejsca dziś", ["7:00", "12:15", "18:00"]],
      opisy: ["7 dni w tygodniu", "Od 149\u00a0zł", "Od 120\u00a0zł"],
    },
  },
  {
    k: "inne",
    slowa: /szkoł|szkol|kurs|korepet|język|jezyk|akadem|nauk/i,
    z: {
      foto: "o-szkola",
      etykieta: "Kursy",
      haslo: "Zapisy na kurs bez telefonów i maili",
      pod: "Grupy, poziomy i terminy w jednym miejscu, test poziomujący online.",
      uslugi: ["Kursy grupowe", "Indywidualnie", "Dla firm"],
      przycisk: "Zapisz się",
      zapytanie: ["Paweł", "Angielski B1 wieczorami, kiedy start?"],
      widget: ["Najbliższe grupy", ["pon 18:00", "śr 17:30", "sob 10:00"]],
      opisy: ["Do 8 osób", "Online albo na miejscu", "Z fakturą"],
    },
  },
  {
    k: "inne",
    slowa: /sprząt|sprzat|czyst|clean/i,
    z: {
      foto: "o-sprzatanie",
      etykieta: "Sprzątanie",
      haslo: "Sprzątanie z ceną od razu, bez oględzin",
      pod: "Wpisz metraż, wybierz termin, zapłać po usłudze.",
      uslugi: ["Mieszkania", "Biura", "Po remoncie"],
      przycisk: "Wyceń sprzątanie",
      zapytanie: ["Kasia", "Mieszkanie 54 m² po remoncie, kiedy możecie?"],
      widget: ["Wolne ekipy", ["jutro 8:00", "czw 12:00", "sob 9:00"]],
      opisy: ["Od 6\u00a0zł/m²", "Po godzinach", "Z myciem okien"],
    },
  },
  {
    k: "inne",
    slowa:
      /spedyc|logist|transport (krajow|międzynar|miedzynar|ciężar|ciezar|chłod|chlod)|firma transportowa|\btir\b|chłodni|chlodni/i,
    z: {
      foto: "o-transport",
      etykieta: "Transport",
      haslo: "Ładunek dojedzie na czas, z OCP i GPS",
      pod: "Transport krajowy i do UE, chłodnie i plandeki. Wycena frachtu w godzinę.",
      uslugi: ["Krajowy", "UE", "Chłodnie"],
      przycisk: "Wyceń fracht",
      zapytanie: ["Tomasz", "33 palety, Poznań–Lyon, załadunek wtorek?"],
      widget: ["Wolne auta", ["jutro: 2", "środa: 4", "piątek: 3"]],
      opisy: ["24 auta", "OCP 500 tys. €", "Śledzenie GPS"],
      liczby: [
        ["24", "auta"],
        ["18", "krajów"],
        ["15 lat", "na rynku"],
      ],
    },
  },
  {
    k: "inne",
    slowa: /transport|przeprowadz|kurier|przewóz|przewoz/i,
    z: {
      foto: "o-przeprowadzki",
      etykieta: "Przeprowadzki",
      haslo: "Przeprowadzka z ceną przed przyjazdem",
      pod: "Wycena po liście rzeczy, ubezpieczenie ładunku i SMS z godziną przyjazdu.",
      uslugi: ["Mieszkania", "Firmy", "Transport mebli"],
      przycisk: "Wyceń przeprowadzkę",
      zapytanie: ["Tomasz", "Kawalerka z 3. piętra bez windy, sobota?"],
      widget: ["Wolne auta", ["pt 8:00", "sob 7:00", "pon 9:00"]],
      opisy: ["Od 600\u00a0zł", "Po godzinach", "Z wnoszeniem"],
    },
  },
  {
    k: "zdrowie",
    slowa:
      /lekarz|lekarsk|internist|pediatr|ginekolog|kardiolog|dermatolog|okulist|medyc/i,
    z: {
      foto: "o-lekarz",
      etykieta: "Gabinet lekarski",
      haslo: "Wizyta u lekarza bez dzwonienia na rejestrację",
      pod: "Lekarze, godziny przyjęć, cennik wizyt prywatnych i zapis online.",
      uslugi: ["Lekarze", "Cennik", "Badania"],
      przycisk: "Umów wizytę",
      zapytanie: ["Ola", "Czy jest wolny termin do pediatry jutro rano?"],
      widget: ["Wolne terminy, jutro", ["8:15", "11:30", "17:45"]],
      opisy: ["Od 180\u00a0zł", "Bez skierowania", "E-recepta"],
    },
  },
];

function dopasuj(klucz: string, nazwa: string): Branza {
  const b = BRANZE[klucz];
  const o = ODMIANY.find((x) => x.k === klucz && x.slowa.test(nazwa));
  return o ? { ...b, ...o.z } : b;
}

type Ocena = [string, number];
export type Demo = { n: string; k: string; c: string; o: Ocena };

const WZORY: Demo[] = [
  { n: "Fizjo Wola", k: "zdrowie", c: "#0f766e", o: ["4,9", 127] },
  { n: "Remonty Nowak", k: "budowa", c: "#c2410c", o: ["4,8", 212] },
  { n: "Salon Bella", k: "uroda", c: "#be185d", o: ["5,0", 64] },
  { n: "Biuro Rachunkowe Lis", k: "biuro", c: "#1d4ed8", o: ["4,7", 38] },
  { n: "Pizzeria Roma", k: "gastro", c: "#b45309", o: ["4,6", 531] },
  { n: "Auto Serwis Kowal", k: "auto", c: "#dc2626", o: ["4,8", 173] },
  { n: "Studio Jogi Lotos", k: "inne", c: "#6d28d9", o: ["5,0", 41] },
  { n: "Stomatologia Uśmiech", k: "zdrowie", c: "#0284c7", o: ["4,9", 248] },
  { n: "Dekarz Mazur", k: "budowa", c: "#a16207", o: ["4,7", 29] },
  { n: "Barber Kruk", k: "uroda", c: "#27272a", o: ["4,9", 312] },
  { n: "Kancelaria Wrona", k: "biuro", c: "#7f1d1d", o: ["5,0", 23] },
  { n: "Bistro Pod Lipą", k: "gastro", c: "#15803d", o: ["4,7", 96] },
  { n: "Wulkanizacja Opona24", k: "auto", c: "#ea580c", o: ["4,6", 158] },
  { n: "Fotograf Nowicki", k: "inne", c: "#4f46e5", o: ["4,9", 73] },
  { n: "Weterynarz Azor", k: "zdrowie", c: "#16a34a", o: ["4,9", 141] },
  { n: "Ogrody Zielińscy", k: "ogrod", c: "#4d7c0f", o: ["4,8", 57] },
  { n: "Kosmetyka Ewa", k: "uroda", c: "#9333ea", o: ["4,8", 119] },
  { n: "Biuro Podatkowe Sowa", k: "biuro", c: "#0d9488", o: ["4,8", 47] },
  { n: "Cukiernia Róża", k: "gastro", c: "#be123c", o: ["4,9", 402] },
  { n: "Detailing Garaż 7", k: "detailing", c: "#0e7490", o: ["5,0", 88] },
];

type Realizacja = { n: string; d: string; c: string };

const REALIZACJE: Realizacja[] = [
  { n: "FluxCRM", d: "fluxcrm.pl", c: "#4f46e5" },
  { n: "Bałtyk Park", d: "baltyk-park.pl", c: "#c2410c" },
  { n: "Zdolnometr", d: "zdolnometr.pl", c: "#15803d" },
  { n: "4YourBaby", d: "4yourbaby.pl", c: "#ea580c" },
  { n: "Kredyt Konsolidacyjny", d: "kredyt-konsolidacyjny.pl", c: "#0f766e" },
  { n: "A-Consulting", d: "a-consulting.pl", c: "#047857" },
  { n: "56 Kompania", d: "56kompania.pl", c: "#b91c1c" },
  { n: "Portal dla Firm", d: "portal-dla-firm.pl", c: "#166534" },
  { n: "Fluxdesk", d: "fluxdesk.pl", c: "#16a34a" },
  {
    n: "Niska Zdolność Kredytowa",
    d: "niskazdolnosckredytowa.pl",
    c: "#65a30d",
  },
  { n: "2-M.pl", d: "2-m.pl", c: "#c2410c" },
];

type Pozycja = { n: string; demo: number; real: number | null };

function kolejka(lista: Demo[]): Pozycja[] {
  return lista.flatMap((d, i) => {
    const p: Pozycja[] = [{ n: d.n, demo: i, real: null }];
    const j = (i - 1) / 2;
    if (i % 2 === 1 && j < REALIZACJE.length)
      p.push({ n: REALIZACJE[j].n, demo: i, real: j });
    return p;
  });
}

const WYS_REAL = { k: 1800, t: 1385 };

function zrzutRealizacji(d: string, tel: boolean) {
  return `/kreator/realizacje/${d}${tel ? "-m" : ""}.webp`;
}

function ZrzutRealizacji({
  r,
  tel,
  wys,
}: {
  r: Realizacja;
  tel: boolean;
  wys: number;
}) {
  const h = tel ? WYS_REAL.t : WYS_REAL.k;
  return (
    <div
      key={r.d}
      className="kreator-w absolute inset-0 z-40 overflow-hidden bg-white"
      style={{ height: wys }}
    >
      <img
        src={zrzutRealizacji(r.d, tel)}
        alt={`Strona ${r.d}, realizacja Fluxlab`}
        width={tel ? SZER_TEL : SZER_KOMP}
        height={h}
        decoding="async"
        className="kreator-real block max-w-none"
        style={{ ["--dl" as string]: `${wys - h}px` }}
      />
    </div>
  );
}

const KOLORY = [
  "#111827",
  "#1d4ed8",
  "#0f766e",
  "#be185d",
  "#c2410c",
  "#7c3aed",
  "#16a34a",
  "#0891b2",
  "#ca8a04",
];

function ocenaZ(nazwa: string): Ocena {
  let h = 7;
  for (const z of nazwa.trim().toLowerCase())
    h = (h * 31 + z.charCodeAt(0)) >>> 0;
  const o = [4.6, 4.7, 4.8, 4.8, 4.9, 4.9, 5][h % 7];
  return [o.toFixed(1).replace(".", ","), 12 + ((h >>> 3) % 240)];
}

function opinii(n: number) {
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? "opinie" : "opinii";
}

function adresZ(nazwa: string): string {
  const s = nazwa
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 30);
  return `${s || "twojafirma"}.pl`;
}

function wykryj(nazwa: string): string | null {
  for (const [klucz, b] of Object.entries(BRANZE))
    if (b.slowa?.test(nazwa)) return klucz;
  return null;
}

const SZER_KOMP = 960;
const WYS_KOMP = 560;
const SZER_TEL = 360;
const WYS_TEL = 600;
const WYS_TEL_POD = 780;

const useIzoLayout =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const IKONY = [
  "M8 2v3M16 2v3M3.5 9h17M5 4.5h14A1.5 1.5 0 0 1 20.5 6v13a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V6A1.5 1.5 0 0 1 5 4.5Zm3 9 2.5 2.5L16 11",
  "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9Z",
  "M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Zm-3.5 9 2.5 2.5L15.5 10",
];

function Ikona({ d, kolor, r }: { d: string; kolor: string; r: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={r}
      height={r}
      fill="none"
      stroke={kolor}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const SERIF = "'Instrument Serif', Georgia, serif";

function Makieta({
  nazwa,
  klucz,
  b,
  kolor,
  tel,
  ocenaF,
  dlugi = false,
}: {
  nazwa: string;
  klucz: string;
  b: Branza;
  kolor: string;
  tel: boolean;
  ocenaF: Ocena;
  dlugi?: boolean;
}) {
  const firma = nazwa.trim() || "Twoja Firma";
  const inicjal = firma[0]?.toUpperCase() ?? "T";
  const zd = b.foto ?? klucz;
  const foto = `/kreator/${zd}.webp`;
  const u = b.uklad;
  const ciemny = u === "pelny" || u === "menu" || u === "skos";
  const serif = u === "luk" || u === "menu";
  const kanty = u === "pelny" || u === "skos";
  const tlo =
    u === "pelny"
      ? "#0c0a09"
      : u === "menu"
        ? "#1c1410"
        : u === "skos"
          ? "#0b0f14"
          : u === "luk"
            ? "#fbf6f1"
            : u === "lewy"
              ? "#f8fafc"
              : "#fff";
  const etykieta = b.etykieta === "Inna" ? "Twoja branża" : b.etykieta;
  const zdj = (pozycja = "65% 50%") => (
    <img
      src={foto}
      srcSet={`/kreator/${zd}-m.webp 600w, ${foto} 1100w`}
      sizes={ROZMIAR_FOTO}
      width={1100}
      height={733}
      decoding="sync"
      alt=""
      className="h-full w-full object-cover"
      style={{ objectPosition: pozycja }}
      fetchPriority="high"
    />
  );

  const ocena = (
    <span className="flex items-center gap-2.5">
      <span
        className="font-bold tracking-tight"
        style={{ fontSize: tel ? 18 : 26 }}
      >
        {ocenaF[0]}
      </span>
      <span className="leading-tight">
        <span
          className="block"
          style={{
            color: "#f59e0b",
            letterSpacing: 1.5,
            fontSize: tel ? 11 : 13,
          }}
        >
          ★★★★★
        </span>
        <span
          className="block text-slate-500"
          style={{ fontSize: tel ? 10 : 12 }}
        >
          {ocenaF[1]} {opinii(ocenaF[1])} w Google
        </span>
      </span>
    </span>
  );

  const widget = (
    <div
      className={`border shadow-2xl backdrop-blur ${kanty ? "rounded-md" : "rounded-2xl"} ${ciemny ? "border-white/15 bg-white/10 text-white" : "border-white/70 bg-white/95"} ${tel ? "p-3.5" : "p-4"}`}
      style={{
        boxShadow: ciemny
          ? "0 24px 48px -20px rgba(0,0,0,.6)"
          : `0 24px 48px -20px ${kolor}66, 0 8px 20px -12px rgba(15,23,42,.25)`,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold" style={{ fontSize: tel ? 13 : 14 }}>
          {b.widget[0]}
        </span>
        <span
          className={`flex items-center gap-1.5 ${ciemny ? "text-emerald-400" : "text-emerald-600"}`}
          style={{ fontSize: tel ? 10 : 11 }}
        >
          <i className="block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          na żywo
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {b.widget[1].map((o, i) => (
          <span
            key={o}
            className={`border px-1 py-2 text-center font-semibold ${kanty ? "rounded" : "rounded-lg"}`}
            style={{
              fontSize: tel ? 12 : 13,
              background:
                i === 0 ? kolor : ciemny ? "rgba(255,255,255,.06)" : "#fff",
              color:
                i === 0 ? "#fff" : ciemny ? "rgba(255,255,255,.85)" : "#334155",
              borderColor:
                i === 0 ? kolor : ciemny ? "rgba(255,255,255,.15)" : "#e2e8f0",
            }}
          >
            {o}
          </span>
        ))}
      </div>
      <p
        className={ciemny ? "mt-2.5 text-white/55" : "mt-2.5 text-slate-500"}
        style={{ fontSize: tel ? 10.5 : 11.5 }}
      >
        Potwierdzenie SMS od razu, bez dzwonienia
      </p>
    </div>
  );

  const cennik = (
    <div className={ciemny ? "text-stone-900" : ""}>
      {(
        b.cennik ?? b.uslugi.map((x, i) => [x, b.opisy[i]] as [string, string])
      ).map(([n, c]) => (
        <div
          key={n}
          className="flex items-baseline gap-2 py-1.5"
          style={{ fontSize: tel ? 13.5 : 14.5 }}
        >
          <span className="font-medium">{n}</span>
          <i
            className="h-[2px] flex-1"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${ciemny ? "#a8a29e" : `${kolor}88`} 1px, transparent 1.3px)`,
              backgroundSize: "5px 2px",
              backgroundRepeat: "repeat-x",
            }}
          />
          <span className="font-semibold" style={{ color: kolor }}>
            {c}
          </span>
        </div>
      ))}
    </div>
  );

  const liczby = (
    <div className={`flex ${ciemny ? "text-white" : ""}`}>
      {(b.liczby ?? []).map(([a, o], i) => (
        <div
          key={o}
          className={`flex-1 ${i ? (ciemny ? "border-l border-white/15 pl-5" : "border-l border-slate-200 pl-5") : ""}`}
        >
          <span
            className={`block tracking-tight ${u === "lewy" ? "font-semibold" : "font-black"} ${u === "skos" ? "italic" : ""}`}
            style={{
              fontSize: tel ? 20 : 26,
              color: u === "lewy" ? kolor : undefined,
            }}
          >
            {a}
          </span>
          <span
            className={`block uppercase tracking-wider ${ciemny ? "text-white/55" : "text-slate-500"}`}
            style={{ fontSize: tel ? 9.5 : 11 }}
          >
            {o}
          </span>
        </div>
      ))}
    </div>
  );

  const przyciski = (wiekszy: boolean) => (
    <div
      className={`flex items-center gap-3 ${u === "srodek" ? "justify-center" : ""}`}
    >
      <span
        className={`${kanty ? "rounded-md" : "rounded-full"} font-semibold text-white ${u === "pelny" || u === "skos" ? "uppercase tracking-wide" : ""}`}
        style={{
          background: kolor,
          boxShadow: `0 14px 28px -12px ${kolor}`,
          fontSize: wiekszy ? 15 : 14,
          padding: wiekszy ? "12px 24px" : "10px 20px",
        }}
      >
        {b.przycisk}
      </span>
      <span
        className={`${kanty ? "rounded-md" : "rounded-full"} border font-semibold ${ciemny ? "border-white/35 text-white" : "border-slate-300 text-slate-700"}`}
        style={{
          fontSize: wiekszy ? 15 : 14,
          padding: wiekszy ? "12px 20px" : "10px 16px",
        }}
      >
        Zadzwoń
      </span>
    </div>
  );

  const naglowek = (
    <p
      className={`kreator-w kreator-w2 text-balance ${serif ? "font-normal italic leading-[0.98]" : u === "pelny" || u === "skos" ? `font-black uppercase leading-[0.98] tracking-tight ${u === "skos" ? "italic" : ""}` : u === "lewy" ? "font-semibold leading-[1.1] tracking-tight" : "font-bold leading-[1.05] tracking-tight"} ${ciemny ? (u === "menu" ? "text-[#fdf6e3]" : "text-white") : ""}`}
      style={{
        fontFamily: serif ? SERIF : undefined,
        fontSize: tel
          ? serif
            ? 36
            : u === "pelny" || u === "skos"
              ? 27
              : 26
          : serif
            ? 60
            : u === "pelny"
              ? 46
              : u === "skos"
                ? 38
                : u === "lewy"
                  ? 38
                  : u === "srodek"
                    ? 48
                    : 42,
      }}
    >
      {b.haslo}
    </p>
  );

  const nadtytul = (
    <p
      className={`kreator-w kreator-w1 flex items-center gap-2.5 font-semibold uppercase tracking-[0.16em] ${u === "srodek" || (tel && u === "luk") ? "justify-center" : ""}`}
      style={{ color: kolor, fontSize: tel ? 10.5 : 12 }}
    >
      {kanty && (
        <i className="block h-[3px] w-7" style={{ background: kolor }} />
      )}
      {u === "srodek" ? (
        <span
          className="rounded-full border bg-white px-3 py-1"
          style={{ borderColor: `${kolor}33` }}
        >
          {etykieta}
        </span>
      ) : (
        etykieta
      )}
    </p>
  );

  const pod = (
    <p
      className={`kreator-w kreator-w3 ${ciemny ? (u === "menu" ? "text-amber-50/70" : "text-white/70") : "text-slate-600"} ${u === "srodek" ? "mx-auto max-w-[560px] text-center" : ""}`}
      style={{ fontSize: tel ? 14 : 16, lineHeight: 1.55 }}
    >
      {b.pod}
    </p>
  );

  const zapytanie = (
    <div
      key={`z-${b.zapytanie[1]}`}
      className={`kreator-zapytanie absolute z-20 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl ${tel ? "inset-x-6 top-[74px]" : "right-6 top-[92px] w-[290px]"}`}
    >
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-sm font-bold text-white">
        @
      </span>
      <span className="min-w-0">
        <span className="block text-[12.5px] font-semibold text-slate-900">
          Nowe zapytanie ze strony{" "}
          <span className="font-normal text-slate-400">· teraz</span>
        </span>
        <span className="mt-0.5 block text-[12.5px] leading-snug text-slate-600">
          {b.zapytanie[0]}: {b.zapytanie[1]}
        </span>
      </span>
    </div>
  );

  const logo =
    u === "luk" || u === "menu" ? (
      <span
        className={`max-w-[16ch] truncate italic ${u === "menu" ? "text-[#fdf6e3]" : ""}`}
        style={{ fontFamily: SERIF, fontSize: tel ? 22 : 26 }}
      >
        {firma}
      </span>
    ) : (
      <div className="flex items-center gap-2.5">
        <span
          className={`grid place-items-center font-bold text-white ${kanty ? "rounded-md" : "rounded-xl"}`}
          style={{
            background: `linear-gradient(135deg, ${kolor}, ${kolor}b3)`,
            width: tel ? 30 : 36,
            height: tel ? 30 : 36,
            fontSize: tel ? 15 : 17,
          }}
        >
          {inicjal}
        </span>
        <span
          className={`max-w-[16ch] truncate font-semibold tracking-tight ${ciemny ? "text-white" : ""} ${u === "skos" ? "font-black uppercase italic" : u === "pelny" ? "font-black uppercase" : ""}`}
          style={{ fontSize: tel ? 16 : 18 }}
        >
          {firma}
        </span>
      </div>
    );

  const pasek = (
    <div
      className={`relative z-10 flex items-center justify-between ${tel ? "px-5 py-3.5" : "px-9 py-4"} ${u === "lewy" ? "border-b border-slate-200 bg-white" : ""}`}
    >
      {logo}
      {tel ? (
        <span className="flex flex-col gap-1">
          {[5, 5, 3.5].map((w, i) => (
            <i
              key={i}
              className={`block h-0.5 rounded ${i === 2 ? "self-end" : ""} ${ciemny ? "bg-white" : "bg-slate-800"}`}
              style={{ width: w * 4 }}
            />
          ))}
        </span>
      ) : (
        <div
          className={`flex items-center gap-6 text-[14px] ${ciemny ? "text-white/75" : "text-slate-600"}`}
        >
          <span>{u === "menu" ? "Menu" : b.uslugi[0]}</span>
          <span>{u === "menu" ? "Dowóz" : "Cennik"}</span>
          <span>Opinie</span>
          <span>Kontakt</span>
          <span
            className={`${kanty ? "rounded-md" : "rounded-full"} px-4 py-2 font-semibold text-white`}
            style={{ background: kolor }}
          >
            {b.przycisk}
          </span>
        </div>
      )}
    </div>
  );

  const uslugiKarty = (
    <div className="grid gap-2.5">
      {b.uslugi.map((x, i) => (
        <div
          key={x}
          className={`flex items-center gap-3 border p-3 ${kanty ? "rounded-md" : "rounded-2xl"} ${ciemny ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white"}`}
        >
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
            style={{ background: `${kolor}${ciemny ? "33" : "14"}` }}
          >
            <Ikona d={IKONY[i]} kolor={ciemny ? "#fff" : kolor} r={18} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-semibold">
              {x}
            </span>
            <span
              className={`block text-[12px] ${ciemny ? "text-white/55" : "text-slate-500"}`}
            >
              {b.opisy[i]}
            </span>
          </span>
        </div>
      ))}
    </div>
  );

  if (tel) {
    const ksztalt =
      u === "luk"
        ? "mx-12 h-[230px] rounded-t-full"
        : u === "pelny" || u === "menu"
          ? "-mt-[58px] h-[262px]"
          : u === "skos"
            ? "mx-4 h-[200px] rounded-md"
            : u === "lewy"
              ? "mx-4 h-[190px] rounded-xl"
              : "mx-4 h-[200px] rounded-3xl";
    return (
      <div
        className="kreator-makieta relative h-full w-full overflow-hidden text-left"
        style={{ fontFamily: "inherit", color: "#0f172a", background: tlo }}
      >
        {!ciemny && (
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full"
            style={{
              background: `radial-gradient(closest-side, ${kolor}1f, transparent)`,
            }}
          />
        )}
        {pasek}
        <div
          key={foto}
          className={`kreator-foto relative overflow-hidden ${ciemny ? "" : "bg-slate-200"} ${ksztalt}`}
          style={
            u === "skos"
              ? {
                  clipPath: "polygon(0 0,100% 0,100% 82%,0 100%)",
                  background: tlo,
                }
              : ciemny
                ? {
                    background: tlo,
                    maskImage:
                      "linear-gradient(180deg,#000 62%,transparent 97%)",
                    WebkitMaskImage:
                      "linear-gradient(180deg,#000 62%,transparent 97%)",
                  }
                : undefined
          }
        >
          {zdj()}
          <div
            className="absolute inset-x-0 -bottom-px top-0"
            style={{
              background: ciemny
                ? `linear-gradient(180deg, ${tlo}cc 0%, transparent 35%, transparent 55%, ${tlo} 94%)`
                : `linear-gradient(180deg, transparent 45%, ${kolor}55)`,
            }}
          />
          {!ciemny && u !== "luk" && (
            <span className="absolute bottom-3 left-3 rounded-2xl bg-white/95 px-3 py-2 shadow-lg">
              {ocena}
            </span>
          )}
        </div>
        <div
          key={b.haslo}
          className={`relative px-5 ${u === "pelny" || u === "menu" ? "-mt-6" : "pt-5"} ${u === "srodek" || u === "luk" ? "text-center" : ""}`}
        >
          {nadtytul}
          <div className="mt-2">{naglowek}</div>
          <div
            className={`kreator-w kreator-w3 mt-4 ${u === "luk" || u === "srodek" ? "[&>div]:justify-center" : ""}`}
          >
            {przyciski(false)}
          </div>
          <div className="kreator-w kreator-w4 mt-4 text-left">
            {u === "luk" || u === "menu" ? (
              <div
                className={
                  u === "menu" ? "rounded-sm bg-[#fdf8ef] px-4 py-2" : ""
                }
              >
                {cennik}
              </div>
            ) : (
              widget
            )}
          </div>
          {dlugi && (
            <div className="kreator-w kreator-w5 mt-4 text-left">
              {u === "luk" || u === "menu" ? (
                widget
              ) : b.liczby ? (
                <div className="py-2">{liczby}</div>
              ) : null}
              <div className="mt-4">{uslugiKarty}</div>
            </div>
          )}
        </div>
        {zapytanie}
      </div>
    );
  }

  let tresc: React.ReactNode;
  if (u === "pelny") {
    tresc = (
      <>
        <div key={foto} className="kreator-foto absolute inset-0 bg-stone-800">
          {zdj("60% 50%")}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(12,10,9,.95) 0%, rgba(12,10,9,.85) 40%, rgba(12,10,9,.3) 72%, rgba(12,10,9,.15))",
            }}
          />
        </div>
        <div key={b.haslo} className="relative z-10 w-[56%] pl-9 pt-8">
          {nadtytul}
          <div className="mt-4">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-7">{przyciski(true)}</div>
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-0 left-0 z-10 w-[56%] border-t border-white/15 py-5 pl-9 pr-6">
          {liczby}
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-7 right-7 z-10 w-[290px]">
          {widget}
        </div>
      </>
    );
  } else if (u === "luk") {
    tresc = (
      <>
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-[48%]"
          style={{ background: `${kolor}0f` }}
        />
        <div
          key={foto}
          className="kreator-foto absolute bottom-0 right-16 top-[84px] w-[320px] overflow-hidden rounded-t-full bg-slate-200"
        >
          {zdj("60% 40%")}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 55%, ${kolor}55)`,
            }}
          />
          <span className="kreator-w kreator-w3 absolute inset-x-0 bottom-5 mx-auto w-fit rounded-full bg-white/95 px-4 py-2 shadow-lg">
            {ocena}
          </span>
        </div>
        <div key={b.haslo} className="relative w-[54%] pl-12 pt-8">
          {nadtytul}
          <div className="mt-3">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-6">{przyciski(true)}</div>
          <div className="kreator-w kreator-w5 mt-6 w-[318px]">{cennik}</div>
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-6 right-[300px] z-10 w-[250px]">
          {widget}
        </div>
      </>
    );
  } else if (u === "lewy") {
    tresc = (
      <>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.5,
          }}
        />
        <div
          className="absolute bottom-6 left-6 top-[100px] w-[37%] rounded-xl"
          style={{ background: kolor, opacity: 0.14 }}
        />
        <div
          key={foto}
          className="kreator-foto absolute bottom-10 left-10 top-[88px] w-[37%] overflow-hidden rounded-xl bg-slate-200 shadow-xl"
        >
          {zdj("55% 50%")}
        </div>
        <div className="kreator-w kreator-w3 absolute left-[190px] top-[104px] z-10 rounded-xl bg-white px-4 py-3 shadow-xl">
          {ocena}
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-16 left-16 z-10 w-[280px]">
          {widget}
        </div>
        <div key={b.haslo} className="absolute left-[47%] right-10 top-[108px]">
          {nadtytul}
          <div className="mt-3">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-6">{przyciski(true)}</div>
          <div className="kreator-w kreator-w5 mt-8 border-t border-slate-200 pt-5">
            {liczby}
          </div>
        </div>
      </>
    );
  } else if (u === "menu") {
    tresc = (
      <>
        <div
          key={foto}
          className="kreator-foto absolute bottom-0 right-0 top-0 w-[64%] bg-stone-800"
        >
          {zdj("50% 50%")}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, ${tlo} 0%, ${tlo}b3 25%, transparent 60%), linear-gradient(180deg, ${tlo}aa, transparent 25%)`,
            }}
          />
        </div>
        <div key={b.haslo} className="relative z-10 w-[52%] pl-10 pt-9">
          {nadtytul}
          <div className="mt-3">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-7">{przyciski(true)}</div>
          <div className="kreator-w kreator-w5 mt-7 flex items-center gap-2 text-[13px] text-amber-50/70">
            <span style={{ color: "#f59e0b" }}>★★★★★</span> {ocenaF[0]} ·{" "}
            {ocenaF[1]} {opinii(ocenaF[1])} w Google
          </div>
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-8 right-8 z-10 w-[300px] rounded-sm bg-[#fdf8ef] px-5 py-4 shadow-2xl">
          <div className="flex items-baseline justify-between">
            <span
              className="italic text-stone-900"
              style={{ fontFamily: SERIF, fontSize: 26 }}
            >
              Menu dnia
            </span>
            <span className="text-[11px] uppercase tracking-wider text-stone-500">
              dziś
            </span>
          </div>
          <div className="mt-1">{cennik}</div>
        </div>
      </>
    );
  } else if (u === "skos") {
    tresc = (
      <>
        <div
          className="absolute bottom-0 right-0 top-0 w-[60%]"
          style={{
            background: kolor,
            clipPath: "polygon(20% 0, 23% 0, 3% 100%, 0 100%)",
          }}
        />
        <div
          key={foto}
          className="kreator-foto absolute bottom-0 right-0 top-0 w-[57%] bg-slate-800"
          style={{ clipPath: "polygon(22% 0,100% 0,100% 100%,0 100%)" }}
        >
          {zdj("60% 50%")}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,15,20,.7), transparent 30%, transparent 60%, rgba(11,15,20,.6))",
            }}
          />
        </div>
        <div key={b.haslo} className="relative z-10 w-[47%] pl-9 pt-8">
          {nadtytul}
          <div className="mt-4">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-7">{przyciski(true)}</div>
          <div className="kreator-w kreator-w5 mt-9">{liczby}</div>
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-7 right-7 z-10 w-[290px]">
          {widget}
        </div>
      </>
    );
  } else if (u === "srodek") {
    tresc = (
      <>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(60% 50% at 20% 10%, ${kolor}22, transparent), radial-gradient(50% 50% at 85% 20%, ${kolor}14, transparent)`,
          }}
        />
        <div key={b.haslo} className="relative px-24 pt-6 text-center">
          {nadtytul}
          <div className="mt-4">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-6">{przyciski(true)}</div>
        </div>
        <div className="kreator-w kreator-w5 absolute inset-x-9 bottom-0 grid h-[176px] grid-cols-3 gap-4">
          <div className="rounded-t-2xl border border-b-0 border-slate-200 bg-white p-4">
            {b.uslugi.map((x, i) => (
              <div key={x} className="flex items-center gap-2.5 py-1.5">
                <Ikona d={IKONY[i]} kolor={kolor} r={18} />
                <span className="text-[14px] font-semibold">{x}</span>
                <span className="ml-auto text-[12px] text-slate-500">
                  {b.opisy[i]}
                </span>
              </div>
            ))}
          </div>
          <div
            key={foto}
            className="kreator-foto relative overflow-hidden rounded-t-2xl bg-slate-200"
          >
            {zdj("50% 40%")}
            <span className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 shadow-lg">
              {ocena}
            </span>
          </div>
          <div>{widget}</div>
        </div>
      </>
    );
  } else {
    tresc = (
      <>
        <div
          key={foto}
          className="kreator-foto absolute bottom-0 right-0 top-[68px] w-[45%] overflow-hidden rounded-tl-[40px] bg-slate-200"
        >
          {zdj()}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(200deg, transparent 40%, ${kolor}66)`,
            }}
          />
        </div>
        <div className="kreator-w kreator-w3 absolute left-[49%] top-[300px] z-10 rounded-2xl bg-white px-4 py-3 shadow-xl">
          {ocena}
        </div>
        <div className="kreator-w kreator-w5 absolute bottom-7 left-[50%] z-10 w-[300px]">
          {widget}
        </div>
        <div key={b.haslo} className="relative w-[52%] pl-9 pr-6 pt-9">
          {nadtytul}
          <div className="mt-3">{naglowek}</div>
          <div className="mt-4">{pod}</div>
          <div className="kreator-w kreator-w4 mt-6">{przyciski(true)}</div>
          <div className="kreator-w kreator-w5 mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5">
            {b.uslugi.map((x, i) => (
              <div key={x} className="min-w-0">
                <span
                  className="grid h-9 w-9 place-items-center rounded-xl"
                  style={{ background: `${kolor}14` }}
                >
                  <Ikona d={IKONY[i]} kolor={kolor} r={19} />
                </span>
                <span className="mt-2 block truncate text-[14px] font-semibold">
                  {x}
                </span>
                <span className="block text-[12px] text-slate-500">
                  {b.opisy[i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      className="kreator-makieta relative h-full w-full overflow-hidden text-left"
      style={{ fontFamily: "inherit", color: "#0f172a", background: tlo }}
    >
      {u === "split" && (
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${kolor}1f, transparent)`,
          }}
        />
      )}
      {pasek}
      {tresc}
      {zapytanie}
    </div>
  );
}
type Wezel = {
  x: number;
  y: number;
  w: number;
  h: number;
  tag: string;
  atr: string;
  tekst: string;
  typ: "t" | "k" | "i";
};

const PROMIEN = 130;
const MASKA = "radial-gradient(closest-side, #000 70%, transparent 100%)";

function tekstWlasny(el: Element) {
  let t = "";
  for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent;
  return t.replace(/\s+/g, " ").trim();
}

function klasy(el: Element) {
  const c = el.getAttribute("class") ?? "";
  return c
    .split(/\s+/)
    .filter((k) => k && !k.startsWith("kreator"))
    .slice(0, 4)
    .join(" ");
}

function skanujMakiete(rama: HTMLElement, klucz: string): Wezel[] {
  const makiety = [
    ...rama.querySelectorAll<HTMLElement>(".kreator-makieta"),
  ].filter((m) => m.getClientRects().length > 0);
  const m = makiety[makiety.length - 1];
  if (!m) return [];
  const r0 = rama.getBoundingClientRect();
  const kl = (m.parentElement ?? m).getBoundingClientRect();
  const lewo = Math.max(r0.left, kl.left);
  const gora = Math.max(r0.top, kl.top);
  const prawo = Math.min(r0.right, kl.right);
  const dol = Math.min(r0.bottom, kl.bottom);
  const wynik: Wezel[] = [];
  let naglowki = 0;
  for (const el of m.querySelectorAll<HTMLElement>("*")) {
    if (wynik.length >= 260) break;
    const tag = el.tagName.toLowerCase();
    if (tag !== "svg" && el.closest("svg")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 8) continue;
    if (r.right < lewo || r.left > prawo || r.bottom < gora || r.top > dol)
      continue;
    const st = getComputedStyle(el);
    if (st.visibility === "hidden" || st.opacity === "0") continue;
    const poz = {
      x: r.left - r0.left,
      y: r.top - r0.top,
      w: r.width,
      h: r.height,
    };
    if (tag === "img") {
      wynik.push({
        ...poz,
        typ: "i",
        tag: "Image",
        atr: `src="/${klucz}.webp" fill priority`,
        tekst: "",
      });
      continue;
    }
    if (tag === "svg") {
      if (r.width >= 16)
        wynik.push({ ...poz, typ: "i", tag: "Icon", atr: "", tekst: "" });
      continue;
    }
    const t = tekstWlasny(el);
    const tlo =
      st.backgroundColor !== "rgba(0, 0, 0, 0)" &&
      st.backgroundColor !== "transparent";
    const cls = klasy(el);
    if (t) {
      const duzy = parseFloat(st.fontSize) >= 24;
      const przycisk =
        tlo && parseFloat(st.borderTopLeftRadius) > 0 && t.length < 30;
      const nt = duzy
        ? naglowki++
          ? "h2"
          : "h1"
        : przycisk
          ? "a"
          : st.display === "inline"
            ? "span"
            : "p";
      const atr = [
        nt === "a" ? 'href="#kontakt"' : "",
        cls ? `className="${cls}"` : "",
        el.style.background || el.style.color
          ? `style={{ ${el.style.background ? "background" : "color"}: kolor }}`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      wynik.push({ ...poz, typ: "t", tag: nt, atr, tekst: t.slice(0, 80) });
      continue;
    }
    const ramka =
      parseFloat(st.borderTopWidth) > 0 && st.borderTopStyle !== "none";
    if (
      r.width >= 50 &&
      r.height >= 24 &&
      (tlo || ramka || st.backgroundImage !== "none" || st.boxShadow !== "none")
    )
      wynik.push({
        ...poz,
        typ: "k",
        tag: r.width > (prawo - lewo) * 0.8 ? "section" : "div",
        atr: cls ? `className="${cls}"` : "",
        tekst: "",
      });
  }
  const waga = { k: 0, i: 1, t: 2 };
  return wynik.sort((a, b) => waga[a.typ] - waga[b.typ]);
}

function opisWezla(n: Wezel) {
  if (n.typ === "i")
    return n.tag === "Image"
      ? `<Image> WebP ${Math.round(n.w)}×${Math.round(n.h)}, wczytane od razu`
      : "<svg> ikona wektorowa, ostra na każdym ekranie";
  if (n.typ === "k")
    return n.tag === "section"
      ? "<section> sekcja strony"
      : "<div> blok układu";
  if (n.tag === "h1") return "<h1> nagłówek, który czyta Google";
  if (n.tag === "h2") return "<h2> śródtytuł dla Google";
  if (n.tag === "a") return "<a> przycisk prowadzi do kontaktu";
  return `<${n.tag}> tekst widoczny dla Google`;
}

function Rentgen({
  kolor,
  klucz,
  wersja,
  wylacz,
}: {
  kolor: string;
  klucz: string;
  wersja: string;
  wylacz: boolean;
}) {
  const okno = useRef<HTMLDivElement>(null);
  const warstwa = useRef<HTMLDivElement>(null);
  const obwod = useRef<HTMLDivElement>(null);
  const etykieta = useRef<HTMLSpanElement>(null);
  const [wezly, setWezly] = useState<Wezel[]>([]);
  const [wlaczony, setWlaczony] = useState(false);
  const stan = useRef({ nad: false, klucz });
  stan.current.klucz = klucz;
  const lista = useRef<Wezel[]>([]);
  lista.current = wezly;

  useEffect(() => {
    const o = okno.current;
    const w = warstwa.current;
    const s = obwod.current;
    const rama = o?.parentElement;
    if (!o || !w || !s || !rama) return;
    if (
      !matchMedia("(hover: hover) and (pointer: fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let raf = 0;
    let cx = 0;
    let cy = 0;
    let cykl = 0;
    const przesun = () => {
      raf = 0;
      const r = rama.getBoundingClientRect();
      const x = cx - r.left;
      const y = cy - r.top;
      const t = `translate3d(${x - PROMIEN}px,${y - PROMIEN}px,0)`;
      o.style.transform = t;
      s.style.transform = t;
      w.style.transform = `translate3d(${PROMIEN - x}px,${PROMIEN - y}px,0)`;
      const e = etykieta.current;
      if (!e) return;
      let traf: Wezel | undefined;
      for (const n of lista.current)
        if (x >= n.x && x <= n.x + n.w && y >= n.y && y <= n.y + n.h) traf = n;
      const opis = traf ? opisWezla(traf) : "";
      if (e.textContent !== opis) e.textContent = opis;
      e.style.opacity = opis ? "1" : "0";
    };
    const ruch = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(przesun);
    };
    const skanuj = () => setWezly(skanujMakiete(rama, stan.current.klucz));
    const wejscie = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      stan.current.nad = true;
      w.style.width = `${rama.clientWidth}px`;
      w.style.height = `${rama.clientHeight}px`;
      ruch(e);
      skanuj();
      setWlaczony(true);
      clearInterval(cykl);
      cykl = window.setInterval(skanuj, 1200);
    };
    const wyjscie = () => {
      stan.current.nad = false;
      clearInterval(cykl);
      setWlaczony(false);
    };
    rama.addEventListener("pointerenter", wejscie);
    rama.addEventListener("pointermove", ruch, { passive: true });
    rama.addEventListener("pointerleave", wyjscie);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(cykl);
      rama.removeEventListener("pointerenter", wejscie);
      rama.removeEventListener("pointermove", ruch);
      rama.removeEventListener("pointerleave", wyjscie);
    };
  }, []);

  useEffect(() => {
    if (!stan.current.nad) return;
    const rama = okno.current?.parentElement;
    if (!rama) return;
    const t = setTimeout(() => setWezly(skanujMakiete(rama, klucz)), 450);
    return () => clearTimeout(t);
  }, [wersja, klucz]);

  const znacznik = "#7dd3fc";
  return (
    <>
      <div
        ref={okno}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-full transition-opacity duration-300"
        style={{
          width: PROMIEN * 2,
          height: PROMIEN * 2,
          opacity: wlaczony && !wylacz ? 1 : 0,
          willChange: "transform",
          maskImage: MASKA,
          WebkitMaskImage: MASKA,
        }}
      >
        <div
          ref={warstwa}
          className="absolute left-0 top-0 font-mono"
          style={{
            willChange: "transform",
            backgroundColor: "rgba(8,11,22,.95)",
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.07) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          {wezly.map((n, i) => {
            const pelny = n.h >= 26 && n.w >= 150;
            return (
              <div
                key={i}
                className={`absolute overflow-hidden rounded-[3px] text-[10px] leading-[13px] ${n.typ === "i" ? "flex flex-col items-center justify-center text-center" : ""}`}
                style={{
                  left: n.x,
                  top: n.y,
                  width: n.w,
                  height: n.h,
                  border:
                    n.typ === "k"
                      ? "1px dashed rgba(148,163,184,.3)"
                      : `1px solid ${kolor}b3`,
                  background:
                    n.typ === "t"
                      ? `linear-gradient(${kolor}33, ${kolor}33), #0b1020`
                      : n.typ === "i"
                        ? "repeating-linear-gradient(45deg, rgba(148,163,184,.06) 0 8px, transparent 8px 16px), #0b1020"
                        : undefined,
                }}
              >
                {n.typ === "k" ? (
                  <code
                    className="absolute left-1 top-0 -translate-y-px rounded-b-[3px] bg-[#0b1020] px-1 text-[9px]"
                    style={{ color: "rgba(125,211,252,.7)" }}
                  >
                    &lt;{n.tag}&gt;
                  </code>
                ) : n.typ === "i" ? (
                  <code className="px-2">
                    <span style={{ color: znacznik }}>&lt;{n.tag}</span>
                    {n.atr && n.w > 120 && (
                      <span className="block" style={{ color: "#86efac" }}>
                        {n.atr}
                      </span>
                    )}
                    <span style={{ color: znacznik }}>/&gt;</span>
                    {n.w > 60 && n.h > 50 && (
                      <span className="mt-1 block text-[9px] text-slate-400">
                        {Math.round(n.w)} × {Math.round(n.h)} px
                      </span>
                    )}
                  </code>
                ) : pelny ? (
                  <code className="block px-1 py-px">
                    <span
                      className="block truncate"
                      style={{ color: znacznik }}
                    >
                      &lt;{n.tag}
                      {n.atr && (
                        <span style={{ color: "#86efac" }}> {n.atr}</span>
                      )}
                      &gt;
                    </span>
                    <span
                      className="block break-words"
                      style={{ color: "#f1f5f9" }}
                    >
                      {n.tekst}
                      <span style={{ color: znacznik }}>&lt;/{n.tag}&gt;</span>
                    </span>
                  </code>
                ) : (
                  <code className="flex h-full items-center px-1">
                    <span
                      className="block truncate"
                      style={{ color: znacznik }}
                    >
                      &lt;{n.tag}&gt;
                      <span style={{ color: "#f1f5f9" }}>{n.tekst}</span>
                      &lt;/{n.tag}&gt;
                    </span>
                  </code>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div
        ref={obwod}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 rounded-full transition-opacity duration-300"
        style={{
          width: PROMIEN * 2,
          height: PROMIEN * 2,
          opacity: wlaczony && !wylacz ? 1 : 0,
          willChange: "transform",
          boxShadow: `inset 0 0 0 1px ${kolor}aa, inset 0 0 36px ${kolor}55, 0 0 48px -8px ${kolor}aa`,
        }}
      >
        <span
          ref={etykieta}
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white transition-opacity"
          style={{ background: kolor, opacity: 0 }}
        />
      </div>
    </>
  );
}

const ROZMIAR_FOTO = "(max-width: 599px) 330px, 740px";

export default function KreatorStrony({
  przyklady,
  landing = false,
}: {
  przyklady?: Demo[];
  /** Strona landing page: cena i temat zgłoszenia z tej oferty. */
  landing?: boolean;
} = {}) {
  const DEMO = przyklady ?? WZORY;
  const [KOLEJKA] = useState(() => kolejka(DEMO));
  const fp = dopasuj(DEMO[0].k, DEMO[0].n).foto ?? DEMO[0].k;
  preload(`/kreator/${fp}.webp`, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: `/kreator/${fp}-m.webp 600w, /kreator/${fp}.webp 1100w`,
    imageSizes: ROZMIAR_FOTO,
  });
  const router = useRouter();
  const [nazwa, setNazwa] = useState(DEMO[0].n);
  const [branza, setBranza] = useState(DEMO[0].k);
  const [demoI, setDemoI] = useState(0);
  const [realI, setRealI] = useState<number | null>(null);
  const [reczna, setReczna] = useState(false);
  const [kolor, setKolor] = useState<string | null>(null);
  const [skala, setSkala] = useState(0);
  const [tel, setTel] = useState(false);
  const [podglTel, setPodglTel] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [wysylka, setWysylka] = useState(false);
  const ramka = useRef<HTMLDivElement>(null);
  const zgloszone = useRef(new Set<string>());
  const przewiniete = useRef(false);
  const [demo, setDemo] = useState(true);
  const demoRef = useRef(true);
  const korzen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = korzen.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    let i = 0;
    let n = KOLEJKA[0].n.length;
    let faza: "pisze" | "stoi" | "kasuje" = "stoi";
    let pierwszy = true;
    const wolno = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pokaz = (p: Pozycja) => {
      setBranza(DEMO[p.demo].k);
      setDemoI(p.demo);
      setRealI(p.real);
      const nast = KOLEJKA.slice(i + 1).find((q) => q.real !== null);
      if (nast?.real != null)
        new Image().src = zrzutRealizacji(
          REALIZACJE[nast.real].d,
          innerWidth < 600,
        );
    };
    const krok = () => {
      if (!demoRef.current) return;
      const p = KOLEJKA[i];
      const cel = p.n;
      if (wolno) {
        setNazwa(cel);
        pokaz(p);
        i = (i + 1) % KOLEJKA.length;
        t = setTimeout(krok, 4000);
        return;
      }
      if (faza === "pisze") {
        n++;
        setNazwa(cel.slice(0, n));
        if (n === 1) pokaz(p);
        if (n >= cel.length) faza = "stoi";
        t = setTimeout(
          krok,
          n >= cel.length
            ? p.real !== null
              ? 6200
              : 2800
            : 55 + Math.random() * 70,
        );
      } else if (faza === "stoi") {
        faza = "kasuje";
        t = setTimeout(krok, 0);
      } else {
        n--;
        setNazwa(cel.slice(0, n));
        if (n <= 0) {
          faza = "pisze";
          i = (i + 1) % KOLEJKA.length;
          t = setTimeout(krok, 350);
        } else t = setTimeout(krok, 22);
      }
    };
    const io = new IntersectionObserver(
      ([w]) => {
        clearTimeout(t);
        if (w.isIntersecting && demoRef.current) {
          t = setTimeout(krok, pierwszy ? 2200 : 700);
          pierwszy = false;
        }
      },
      { threshold: 0 },
    );
    io.observe(el);
    const wstepne = setTimeout(() => {
      for (const k of Object.keys(BRANZE))
        new Image().src = `/kreator/${k}${innerWidth < 600 ? "-m" : ""}.webp`;
    }, 1500);
    return () => {
      clearTimeout(wstepne);
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  function stopDemo() {
    if (!demoRef.current) return;
    demoRef.current = false;
    setDemo(false);
    setRealI(null);
    setNazwa("");
  }

  const raz = (z: string) => {
    if (zgloszone.current.has(z)) return;
    zgloszone.current.add(z);
    zglosZdarzenie(z);
  };

  useIzoLayout(() => {
    const el = ramka.current;
    if (!el) return;
    const licz = () => {
      const w = el.clientWidth;
      const t = w < 600;
      const k = w / (t ? SZER_TEL : SZER_KOMP);
      el.style.setProperty("--ks", String(k));
      setTel(t);
      setSkala(k);
    };
    licz();
    const ro = new ResizeObserver(licz);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const b = dopasuj(branza, demo ? DEMO[demoI].n : nazwa);
  const real = demo && realI !== null ? REALIZACJE[realI] : null;
  const akcent = kolor ?? (real ? real.c : demo ? DEMO[demoI].c : b.kolor);
  const ocenaF = demo ? DEMO[demoI].o : ocenaZ(nazwa || "Twoja Firma");
  const szer = tel ? SZER_TEL : SZER_KOMP;
  const wys = tel ? WYS_TEL : WYS_KOMP;

  function zmienNazwe(v: string) {
    setNazwa(v);
    raz("kreator_nazwa");
    if (!reczna) {
      const w =
        wykryj(v) ??
        ODMIANY.find((o) => o.slowa.test(v))?.k ??
        (v.trim().length >= 4 ? "inne" : null);
      if (w && w !== branza) setBranza(w);
    }
  }

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const pole = f.elements.namedItem("kontakt") as HTMLInputElement;
    const kontakt = pole.value.trim();
    const maEmail = kontakt.includes("@");
    setBlad(null);
    if (!maEmail && kontakt.replace(/\D/g, "").length < 9) {
      pole.setAttribute("aria-invalid", "true");
      pole.focus();
      setBlad("Wpisz numer telefonu albo adres e-mail.");
      return;
    }
    if (maEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)) {
      pole.setAttribute("aria-invalid", "true");
      pole.focus();
      setBlad("Sprawdź adres e-mail, wygląda na niepełny.");
      return;
    }
    const firma = demo ? "" : nazwa.trim();
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: firma,
      problemType: landing
        ? "Landing page od 490 zł netto (kreator)"
        : "Strona do 5 podstron, 1 050 zł netto (kreator)",
      problemScale: "nie-wiemy",
      message: `Kreator strony: firma „${firma || "nie podano"}”, branża: ${demo ? "nie wybrano (demo)" : b.etykieta}, kolor ${akcent}, adres ${adresZ(firma)}. Chce ${landing ? "taki landing page, od 490 zł netto" : "taką stronę za 1 050 zł netto"}.`,
      contactPref: maEmail ? "email" : "phone",
      phone: maEmail ? "" : kontakt,
      website: (f.elements.namedItem("website") as HTMLInputElement).value,
      krotki: true,
      skad: "",
      powod: "",
      ...readUtm(),
    };
    setWysylka(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dane),
      });
      if (res.ok) {
        if (!dane.website) zglosFormularz("kreator");
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(
        odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.",
      );
    } catch {
      setBlad(
        "Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.",
      );
    }
    setWysylka(false);
  }

  return (
    <div
      ref={korzen}
      data-poza-reklama=""
      className="mt-9 flex w-full max-w-5xl flex-col overflow-x-clip sm:block"
    >
      <style>{`
        @keyframes kreator-w{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes kreator-z{0%,30%{opacity:0;transform:translateY(18px) scale(.96)}38%,92%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6px)}}
        .kreator-ramka{container-type:inline-size}
        .dark .kreator-cien{box-shadow:0 0 0 1px rgba(255,255,255,.06),0 50px 140px -30px var(--kreator-glow),0 0 90px -20px var(--kreator-glow)}
        @container (min-width:600px){.kreator-vt{display:none}}
        @container (max-width:599.98px){.kreator-vk{display:none}}
        .kreator-w{animation:kreator-w .7s cubic-bezier(.22,1,.36,1) both}
        .kreator-w1{animation-delay:.02s}.kreator-w2{animation-delay:.08s}.kreator-w3{animation-delay:.16s}.kreator-w4{animation-delay:.24s}.kreator-w5{animation-delay:.3s}
        .kreator-zapytanie{animation:kreator-z 6s cubic-bezier(.22,1,.36,1) .6s infinite both}
        @keyframes kreator-real{0%,10%{transform:none}100%{transform:translateY(var(--dl))}}
        .kreator-real{animation:kreator-real 6.4s cubic-bezier(.45,.05,.4,1) .3s both}
        @keyframes kreator-f{from{opacity:.01}to{opacity:1}}
        .kreator-foto img{animation:kreator-f 1.1s cubic-bezier(.22,1,.36,1) both}
        .kreator-makieta *{transition:background-color .5s,color .5s,border-color .5s,box-shadow .5s}
        @keyframes kreator-k{50%{opacity:0}}
        .kreator-kursor{animation:kreator-k 1s steps(1) infinite}
        @media (prefers-reduced-motion:reduce){.kreator-w,.kreator-zapytanie,.kreator-foto img,.kreator-real{animation:none}}
      `}</style>

      <div className="relative order-1 mx-auto flex w-full max-w-2xl flex-col gap-2.5 sm:flex-row">
        {demo && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-pre border border-transparent px-4 text-base"
          >
            <span className="invisible">{nazwa}</span>
            <i className="kreator-kursor ml-px block h-5 w-0.5 rounded bg-accent" />
          </span>
        )}
        <label htmlFor="kreator-nazwa" className="sr-only">
          Nazwa Twojej firmy
        </label>
        <input
          id="kreator-nazwa"
          type="text"
          value={nazwa}
          maxLength={40}
          autoComplete="off"
          data-bwignore="true"
          data-1p-ignore="true"
          data-lpignore="true"
          data-form-type="other"
          onChange={(e) => zmienNazwe(e.target.value)}
          onFocus={(e) => {
            stopDemo();
            if (przewiniete.current) return;
            przewiniete.current = true;
            const g = e.currentTarget.getBoundingClientRect().top;
            if (g > 140) window.scrollBy({ top: g - 110, behavior: "smooth" });
          }}
          placeholder="Wpisz nazwę firmy, np. Fizjo Wola"
          className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-base text-gray-900 shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
        />
      </div>
      <div className="order-4 mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-1.5 sm:mt-3">
        {Object.entries(BRANZE).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              stopDemo();
              setBranza(k);
              setReczna(true);
              raz("kreator_branza");
            }}
            aria-pressed={branza === k}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              branza === k
                ? "border-accent bg-accent text-white"
                : "border-gray-300 bg-white/70 text-gray-700 hover:border-accent dark:border-white/15 dark:bg-white/[0.04] dark:text-white/75"
            }`}
          >
            {v.etykieta}
          </button>
        ))}
        {!demo && nazwa.trim() && (
          <span
            className="kreator-paleta ml-1 flex items-center gap-1.5"
            role="group"
            aria-label="Kolor strony"
          >
            {KOLORY.map((k) => (
              <button
                key={k}
                type="button"
                aria-label={`Kolor ${k}`}
                aria-pressed={akcent === k}
                onClick={() => {
                  stopDemo();
                  setKolor(k);
                  raz("kreator_kolor");
                }}
                className={`h-6 w-6 rounded-full border-2 transition ${akcent === k ? "scale-110 border-gray-900 dark:border-white" : "border-white dark:border-white/20"}`}
                style={{ background: k }}
              />
            ))}
          </span>
        )}
      </div>

      <p
        aria-live="polite"
        className="order-2 mx-auto mt-3 flex min-h-5 items-center justify-center gap-2 px-2 text-center text-xs text-gray-500 dark:text-white/55"
      >
        {demo && (
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
        )}
        {demo
          ? "Przykłady piszą się same. Wpisz swoją firmę."
          : nazwa.trim()
            ? "Zmień branżę albo kolor, podgląd przebuduje się od razu."
            : "Podgląd zmienia się z każdą literą."}
      </p>
      {!demo && (
        <div className="scena-wjazd order-2 mx-auto mt-2 text-center">
          <button
            type="button"
            onClick={() => {
              raz("kreator_cta_gora");
              const pole = document.getElementById("kreator-kontakt");
              pole?.scrollIntoView({ behavior: "smooth", block: "center" });
              window.setTimeout(() => pole?.focus({ preventScroll: true }), 600);
            }}
            className="btn-primary"
          >
            {landing ? "Chcę tę stronę, od 490 zł netto" : "Chcę tę stronę za 1 050 zł netto"}
          </button>
        </div>
      )}

      <div className="relative order-3 mx-auto mt-3 w-full max-w-4xl">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-60 dark:-inset-12 dark:opacity-90 blur-3xl transition-colors duration-700"
          style={{
            background: `radial-gradient(60% 60% at 50% 40%, ${akcent}55, transparent 70%)`,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-16 -inset-y-10 -z-10 hidden rounded-[3rem] blur-3xl transition-colors duration-700 dark:block"
          style={{
            background: `radial-gradient(55% 50% at 50% 55%, ${akcent}4d, transparent 72%)`,
          }}
        />
        <div
          data-bez-blasku=""
          className="kreator-ramka overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.45)] dark:border-white/15 kreator-cien"
          style={{ ["--kreator-glow" as string]: `${akcent}cc` }}
        >
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-white/10 dark:bg-[#1b1b22]">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
            <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-lg bg-white px-3 py-1 text-left text-xs text-gray-500 dark:bg-white/[0.07] dark:text-gray-300">
              <svg
                aria-hidden
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {real ? real.d : adresZ(nazwa)}
            </span>
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-emerald-700 md:flex dark:text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {real ? "nasza realizacja" : "podgląd na żywo"}
            </span>
            {!tel && (
              <span
                role="group"
                aria-label="Widok podglądu"
                className="ml-1 hidden shrink-0 rounded-lg border border-gray-200 bg-white p-0.5 sm:flex dark:border-white/10 dark:bg-white/[0.05]"
              >
                {[
                  [false, "Komputer", "M3 5h18v11H3zM8 20h8M12 16v4"],
                  [
                    true,
                    "Telefon",
                    "M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5ZM11 18.5h2",
                  ],
                ].map(([v, et, d]) => (
                  <button
                    key={et as string}
                    type="button"
                    aria-label={et as string}
                    aria-pressed={podglTel === v}
                    onClick={() => {
                      setPodglTel(v as boolean);
                      raz("kreator_widok");
                    }}
                    className={`grid h-6 w-7 place-items-center rounded-md transition ${podglTel === v ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"}`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d={d as string} />
                    </svg>
                  </button>
                ))}
              </span>
            )}
          </div>
          <div
            ref={ramka}
            style={{
              height: skala ? wys * skala : undefined,
            }}
            className={`kreator-ramka relative w-full${skala ? "" : " aspect-[360/600] sm:aspect-[960/560]"}`}
          >
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "(function(){var r=document.currentScript.parentElement,w=r.clientWidth;r.style.setProperty('--ks',String(w/(w<600?360:960)))})()",
              }}
            />
            <div
              className="kreator-vt absolute left-0 top-0 origin-top-left"
              style={{
                width: SZER_TEL,
                height: WYS_TEL,
                transform: "scale(var(--ks,0.95))",
              }}
            >
              <Makieta
                nazwa={nazwa}
                klucz={branza}
                b={b}
                kolor={akcent}
                ocenaF={ocenaF}
                tel
              />
              {real && tel && <ZrzutRealizacji r={real} tel wys={WYS_TEL} />}
            </div>
            <div
              className="kreator-vk absolute left-0 top-0 origin-top-left"
              style={{
                width: SZER_KOMP,
                height: WYS_KOMP,
                transform: "scale(var(--ks,1))",
              }}
            >
              <Makieta
                nazwa={nazwa}
                klucz={branza}
                b={b}
                kolor={akcent}
                ocenaF={ocenaF}
                tel={false}
              />
              {real && !tel && !podglTel && (
                <ZrzutRealizacji r={real} tel={false} wys={WYS_KOMP} />
              )}
            </div>
            {skala > 0 && !tel && podglTel && (
              <div
                className="absolute inset-0 grid place-items-center"
                style={{
                  background: `radial-gradient(70% 90% at 50% 60%, ${akcent}26, #f8fafc 70%), #f8fafc`,
                }}
              >
                {(() => {
                  const s2 = (WYS_KOMP * skala - 32) / (WYS_TEL_POD + 24);
                  return (
                    <div
                      className="kreator-w overflow-hidden rounded-[44px] border-[12px] border-gray-900 bg-gray-900 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.55)]"
                      style={{
                        width: (SZER_TEL + 24) * s2,
                        height: (WYS_TEL_POD + 24) * s2,
                        borderWidth: 12 * s2,
                        borderRadius: 56 * s2,
                      }}
                    >
                      <div
                        className="origin-top-left overflow-hidden"
                        style={{
                          width: SZER_TEL,
                          height: WYS_TEL_POD,
                          transform: `scale(${s2})`,
                          borderRadius: 44,
                        }}
                      >
                        <Makieta
                          nazwa={nazwa}
                          klucz={branza}
                          b={b}
                          kolor={akcent}
                          ocenaF={ocenaF}
                          tel
                          dlugi
                        />
                        {real && (
                          <ZrzutRealizacji r={real} tel wys={WYS_TEL_POD} />
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
            {real && (
              <a
                href={`https://${real.d}/`}
                target="_blank"
                rel="noopener"
                onClick={() => zglosZdarzenie("kreator_realizacja_klik")}
                className="kreator-w absolute bottom-3 left-3 z-30 flex items-center gap-2 rounded-full bg-gray-950/85 py-1.5 pl-2 pr-3 text-xs font-medium text-white shadow-lg ring-1 ring-white/15 backdrop-blur transition hover:bg-gray-950"
              >
                <span className="rounded-full bg-emerald-400 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-emerald-950">
                  Zrobiliśmy
                </span>
                {real.d}
                <svg
                  aria-hidden
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            )}
            <Rentgen
              wylacz={!!real}
              kolor={akcent}
              klucz={branza}
              wersja={`${nazwa}|${branza}|${akcent}|${podglTel}|${skala}`}
            />
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-12 -top-px z-10 hidden h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[10%] -bottom-16 -z-10 hidden h-28 rounded-[50%] opacity-70 blur-2xl transition-colors duration-700 dark:block"
          style={{
            background: `radial-gradient(50% 50% at 50% 50%, ${akcent}88, transparent 70%)`,
          }}
        />
      </div>

      <form
        onSubmit={wyslij}
        noValidate
        className="order-5 mx-auto mt-7 w-full max-w-2xl text-left"
      >
        <p className="text-center text-base font-semibold text-gray-900 dark:text-white">
          {landing
            ? "Taki landing page, gotowy w 2 dni, od 490 zł netto"
            : "Taka strona, gotowa w 2 dni, za 1 050 zł netto"}
        </p>
        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="kreator-website" className="sr-only">
            Zostaw puste
          </label>
          <input
            id="kreator-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
          />
          <label htmlFor="kreator-kontakt" className="sr-only">
            Telefon albo e-mail
          </label>
          <input
            id="kreator-kontakt"
            name="kontakt"
            type="text"
            inputMode="email"
            autoComplete="email"
            onFocus={() => raz("kreator_kontakt")}
            onInput={(e) => e.currentTarget.removeAttribute("aria-invalid")}
            placeholder="Telefon albo e-mail"
            className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-base text-gray-900 shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-red-600 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
          />
          <button
            id="cta-hero"
            type="submit"
            disabled={wysylka}
            className="btn-primary btn-lg whitespace-nowrap"
          >
            {wysylka ? "Wysyłam…" : "Chcę tę stronę"}
          </button>
        </div>
        <div data-zgody-kontener="" className="text-left" />
        {blad && (
          <p role="alert" className="mt-2 text-center text-sm text-red-600">
            {blad}
          </p>
        )}
        <p className="mt-2.5 text-center text-xs text-gray-500 dark:text-white/55">
          Odezwiemy się w ciągu dnia z projektem i terminem. Rozmowa i wycena 0
          zł.
        </p>
      </form>
    </div>
  );
}
