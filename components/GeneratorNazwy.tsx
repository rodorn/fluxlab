"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Branza = {
  id: string;
  n: string;
  k: string[];
  en: string[];
  pl: string[];
  sl: string[];
  haslo: string;
  cta: string;
  kolory: [string, string];
};

const BRANZE: Branza[] = [
  {
    id: "uroda",
    n: "Uroda",
    k: [
      "kosmet",
      "paznok",
      "rzes",
      "brwi",
      "makijaz",
      "urod",
      "spa",
      "manicure",
      "beauty",
      "stylizac",
      "depilac",
    ],
    en: ["Glow", "Bella", "Aura", "Lumi", "Velvet", "Silk", "Pure", "Skin"],
    pl: ["Gracja", "Perła", "Aksamit", "Róża", "Jedwab", "Muśnięcie"],
    sl: ["Studio", "Atelier", "Salon", "Instytut", "Beauty"],
    haslo: "Zabiegi, po których klientki wracają",
    cta: "Umów wizytę",
    kolory: ["#db2777", "#f9a8d4"],
  },
  {
    id: "fryzjer",
    n: "Fryzjer i barber",
    k: ["fryzj", "barber", "wlos", "strzyz", "golib"],
    en: ["Cut", "Hair", "Blade", "Fade", "Style", "Comb"],
    pl: ["Grzywa", "Brzytwa", "Loki", "Nożyczki", "Fryz"],
    sl: ["Barber", "Studio", "Hair", "Salon"],
    haslo: "Strzyżenie bez czekania w kolejce",
    cta: "Zarezerwuj termin",
    kolory: ["#1f2937", "#d97706"],
  },
  {
    id: "budowa",
    n: "Budowa i remonty",
    k: [
      "bud",
      "remont",
      "wykoncz",
      "glazur",
      "malarz",
      "murar",
      "dach",
      "tynk",
      "posadz",
      "okn",
      "drzwi",
    ],
    en: ["Build", "Stone", "Frame", "Solid", "Core", "Craft"],
    pl: ["Mur", "Fundament", "Cegła", "Kielnia", "Strop", "Dom"],
    sl: ["Bud", "Remonty", "Budownictwo", "Serwis", "Construct"],
    haslo: "Remont w terminie, z gwarancją na piśmie",
    cta: "Zamów wycenę",
    kolory: ["#b45309", "#fbbf24"],
  },
  {
    id: "it",
    n: "IT i strony",
    k: [
      "program",
      "informaty",
      "strony",
      "aplikac",
      "it ",
      "software",
      "web",
      "kod",
      "devops",
      "admin",
      "seo",
    ],
    en: ["Code", "Pixel", "Byte", "Logic", "Stack", "Nova", "Bit", "Cloud"],
    pl: ["Kod", "Sieć", "Bajt", "Algorytm", "Piksel"],
    sl: ["Labs", "Soft", "Studio", "Digital", "Tech"],
    haslo: "Oprogramowanie, które oszczędza Ci godziny",
    cta: "Porozmawiajmy",
    kolory: ["#2563eb", "#22d3ee"],
  },
  {
    id: "transport",
    n: "Transport",
    k: [
      "transport",
      "przewoz",
      "spedyc",
      "kurier",
      "przeprowadz",
      "logisty",
      "taxi",
      "dostaw",
    ],
    en: ["Cargo", "Route", "Speed", "Express", "Drive", "Move"],
    pl: ["Szlak", "Trakt", "Droga", "Kurs", "Ładunek"],
    sl: ["Trans", "Logistics", "Spedycja", "Przewozy"],
    haslo: "Dowozimy na czas, w całej Polsce",
    cta: "Wyceń przewóz",
    kolory: ["#0f766e", "#5eead4"],
  },
  {
    id: "finanse",
    n: "Księgowość i finanse",
    k: [
      "ksieg",
      "rachunk",
      "podat",
      "finans",
      "kadr",
      "biuro rach",
      "doradca pod",
      "ubezpiecz",
      "kredyt",
    ],
    en: ["Ratio", "Fides", "Tax", "Prime", "Balance", "Vector"],
    pl: ["Bilans", "Saldo", "Rachunek", "Liczba", "Konto"],
    sl: ["Biuro Rachunkowe", "Finanse", "Księgowość", "Consulting"],
    haslo: "Księgowość bez stresu przed terminem",
    cta: "Zapytaj o ofertę",
    kolory: ["#1e3a8a", "#60a5fa"],
  },
  {
    id: "gastro",
    n: "Gastronomia",
    k: [
      "restaur",
      "gastro",
      "kawiar",
      "catering",
      "bistro",
      "food",
      "piekar",
      "cukier",
      "pizz",
      "kuchni",
      "bar ",
    ],
    en: ["Taste", "Spoon", "Fresh", "Fork", "Crumb", "Bowl"],
    pl: ["Smak", "Talerz", "Garnek", "Kęs", "Spiżarnia", "Zupa"],
    sl: ["Bistro", "Kitchen", "Catering", "Smaki", "Kuchnia"],
    haslo: "Domowe jedzenie, które dowozimy w 40 minut",
    cta: "Zobacz menu",
    kolory: ["#c2410c", "#fdba74"],
  },
  {
    id: "fitness",
    n: "Sport i fitness",
    k: [
      "trener",
      "fitness",
      "silown",
      "sport",
      "joga",
      "yoga",
      "pilates",
      "dietet",
      "taniec",
    ],
    en: ["Fit", "Move", "Power", "Pulse", "Strong", "Flex"],
    pl: ["Ruch", "Siła", "Forma", "Kondycja", "Tempo"],
    sl: ["Fit", "Training", "Studio", "Gym", "Club"],
    haslo: "Trening, który pasuje do Twojego dnia",
    cta: "Zapisz się na trening",
    kolory: ["#16a34a", "#a3e635"],
  },
  {
    id: "zdrowie",
    n: "Zdrowie",
    k: [
      "fizjo",
      "psycholog",
      "lekarz",
      "dentys",
      "stomat",
      "rehabil",
      "masaz",
      "terap",
      "logoped",
      "gabinet",
      "medy",
    ],
    en: ["Vita", "Medi", "Care", "Physio", "Balance", "Harmony"],
    pl: ["Zdrowie", "Balans", "Harmonia", "Oddech", "Równowaga"],
    sl: ["Med", "Clinic", "Gabinet", "Centrum"],
    haslo: "Wracasz do formy pod okiem specjalisty",
    cta: "Umów wizytę",
    kolory: ["#0891b2", "#67e8f9"],
  },
  {
    id: "marketing",
    n: "Marketing i media",
    k: [
      "marketing",
      "reklam",
      "social",
      "media",
      "copywr",
      "grafik",
      "brand",
      "influenc",
      "pr ",
    ],
    en: ["Brand", "Spark", "Echo", "Vibe", "Boost", "Buzz"],
    pl: ["Iskra", "Echo", "Głos", "Zasięg", "Pomysł"],
    sl: ["Media", "Agency", "Marketing", "Studio", "Creative"],
    haslo: "Reklama, po której dzwoni telefon",
    cta: "Zamów strategię",
    kolory: ["#7c3aed", "#f472b6"],
  },
  {
    id: "foto",
    n: "Foto i wideo",
    k: ["foto", "fotograf", "film", "wideo", "video", "dron", "montaz", "sesj"],
    en: ["Lens", "Frame", "Focus", "Light", "Shot", "Reel"],
    pl: ["Kadr", "Klatka", "Światło", "Ujęcie", "Migawka"],
    sl: ["Foto", "Studio", "Film", "Visuals"],
    haslo: "Zdjęcia, do których wracasz latami",
    cta: "Sprawdź terminy",
    kolory: ["#111827", "#f59e0b"],
  },
  {
    id: "sprzatanie",
    n: "Sprzątanie",
    k: ["sprzat", "clean", "pran", "myjni", "czyszcz", "porzad"],
    en: ["Clean", "Fresh", "Shine", "Sparkle", "Pure"],
    pl: ["Blask", "Ład", "Porządek", "Lśnienie", "Czystość"],
    sl: ["Clean", "Serwis", "Sprzątanie", "Care"],
    haslo: "Wracasz do czystego domu",
    cta: "Zamów sprzątanie",
    kolory: ["#0284c7", "#7dd3fc"],
  },
  {
    id: "ogrod",
    n: "Ogrody",
    k: ["ogrod", "ziele", "trawn", "drzew", "kwiat", "florys", "krajobr"],
    en: ["Green", "Leaf", "Garden", "Flora", "Moss", "Fern"],
    pl: ["Zieleń", "Liść", "Ogród", "Paproć", "Sad", "Dąb"],
    sl: ["Garden", "Ogrody", "Zieleń", "Design"],
    haslo: "Ogród, który cieszy od wiosny do jesieni",
    cta: "Zamów projekt",
    kolory: ["#15803d", "#86efac"],
  },
  {
    id: "energia",
    n: "Elektryka i OZE",
    k: [
      "elektr",
      "fotowolt",
      "solar",
      "pomp",
      "instalac",
      "prad",
      "oze",
      "klimaty",
      "hydraul",
      "grzew",
    ],
    en: ["Volt", "Watt", "Solar", "Sun", "Flow", "Termo"],
    pl: ["Prąd", "Energia", "Iskra", "Słońce", "Ciepło"],
    sl: ["Elektro", "Energy", "Instal", "Serwis", "Solar"],
    haslo: "Niższe rachunki od pierwszego miesiąca",
    cta: "Policz oszczędność",
    kolory: ["#ca8a04", "#fde047"],
  },
  {
    id: "auto",
    n: "Motoryzacja",
    k: [
      "mechani",
      "samoch",
      "auto",
      "moto",
      "wulkaniz",
      "detailing",
      "lakier",
      "warsztat",
      "opon",
    ],
    en: ["Moto", "Drive", "Gear", "Piston", "Turbo", "Motor"],
    pl: ["Garaż", "Tłok", "Bieg", "Koło", "Warsztat"],
    sl: ["Serwis", "Garage", "Auto", "Moto"],
    haslo: "Naprawa bez niespodzianek na rachunku",
    cta: "Umów naprawę",
    kolory: ["#dc2626", "#fca5a5"],
  },
  {
    id: "nieruchomosci",
    n: "Nieruchomości",
    k: [
      "nieruchom",
      "mieszkan",
      "wynajem",
      "apartam",
      "zarzadz",
      "posrednik",
      "nocleg",
      "dewelop",
    ],
    en: ["Home", "Nest", "Estate", "Prime", "Key", "Haven"],
    pl: ["Dom", "Klucz", "Gniazdo", "Próg", "Adres"],
    sl: ["Nieruchomości", "Estate", "Home", "Invest"],
    haslo: "Mieszkanie, które sprzedasz bez nerwów",
    cta: "Wyceń nieruchomość",
    kolory: ["#334155", "#cbd5e1"],
  },
  {
    id: "edukacja",
    n: "Edukacja",
    k: [
      "korepet",
      "szkol",
      "kurs",
      "nauka",
      "jezyk",
      "angiel",
      "lekcj",
      "przedszk",
      "edukac",
      "nauczyc",
    ],
    en: ["Mentor", "Lingua", "Smart", "Brain", "Bright", "Spark"],
    pl: ["Sowa", "Wiedza", "Lekcja", "Kreda", "Zeszyt"],
    sl: ["Akademia", "School", "Edu", "Szkoła"],
    haslo: "Lekcje, po których oceny idą w górę",
    cta: "Zapisz się",
    kolory: ["#4f46e5", "#a5b4fc"],
  },
  {
    id: "zwierzeta",
    n: "Zwierzęta",
    k: ["pies", "psy", "kot", "zwierz", "groom", "weteryn", "pet", "behawior"],
    en: ["Paw", "Pet", "Tail", "Woof", "Fluffy"],
    pl: ["Łapa", "Ogon", "Futrzak", "Mruczek", "Psiak"],
    sl: ["Pet", "Care", "Salon", "Zoo"],
    haslo: "Twój pupil w dobrych rękach",
    cta: "Umów wizytę",
    kolory: ["#ea580c", "#fed7aa"],
  },
  {
    id: "handel",
    n: "Sklep i handel",
    k: [
      "sklep",
      "handel",
      "sprzedaz",
      "e-commerce",
      "hurt",
      "dropship",
      "allegro",
      "butik",
    ],
    en: ["Shop", "Box", "Market", "Cart", "Store", "Deal"],
    pl: ["Kosz", "Skarb", "Wybór", "Pakunek", "Kram"],
    sl: ["Shop", "Store", "Sklep", "Market"],
    haslo: "Zamawiasz dziś, odbierasz jutro",
    cta: "Zobacz produkty",
    kolory: ["#9333ea", "#d8b4fe"],
  },
  {
    id: "rekodzielo",
    n: "Moda i rękodzieło",
    k: [
      "moda",
      "odzie",
      "krawc",
      "szyc",
      "rekodz",
      "bizuter",
      "handmade",
      "swiec",
      "ceramik",
    ],
    en: ["Thread", "Loom", "Craft", "Linen", "Stitch"],
    pl: ["Nić", "Szew", "Len", "Krosno", "Guzik"],
    sl: ["Atelier", "Design", "Studio", "Craft"],
    haslo: "Robione ręcznie, w jednym egzemplarzu",
    cta: "Zobacz kolekcję",
    kolory: ["#be123c", "#fecdd3"],
  },
  {
    id: "eventy",
    n: "Eventy i śluby",
    k: [
      "event",
      "wesel",
      "slub",
      "impre",
      "dj",
      "muzyk",
      "zespol",
      "konferenc",
      "dekorac",
    ],
    en: ["Event", "Fiesta", "Gala", "Moment", "Party"],
    pl: ["Bal", "Wesele", "Toast", "Chwila", "Biesiada"],
    sl: ["Events", "Studio", "Agencja", "Party"],
    haslo: "Dzień, o którym goście będą mówić",
    cta: "Sprawdź termin",
    kolory: ["#a21caf", "#f0abfc"],
  },
  {
    id: "doradztwo",
    n: "Doradztwo i coaching",
    k: [
      "dorad",
      "coach",
      "consult",
      "szkolen",
      "mentor",
      "biznes",
      "prawn",
      "rekrut",
      "hr ",
    ],
    en: ["Insight", "Vector", "Summit", "Prime", "Compass"],
    pl: ["Kompas", "Ster", "Horyzont", "Most", "Kierunek"],
    sl: ["Consulting", "Doradztwo", "Partners", "Group"],
    haslo: "Decyzje oparte na liczbach, nie na przeczuciu",
    cta: "Umów konsultację",
    kolory: ["#0f172a", "#38bdf8"],
  },
  {
    id: "turystyka",
    n: "Turystyka",
    k: ["turyst", "podroz", "wycieczk", "travel", "przewodnik", "biuro pod"],
    en: ["Trip", "Travel", "Atlas", "Globe", "Wander"],
    pl: ["Szlak", "Globus", "Horyzont", "Mapa", "Wędrówka"],
    sl: ["Travel", "Tours", "Podróże"],
    haslo: "Wyjazdy, które planujemy za Ciebie",
    cta: "Zobacz wyjazdy",
    kolory: ["#0369a1", "#fcd34d"],
  },
];

const INNE: Branza = {
  id: "inne",
  n: "Inna",
  k: [],
  en: ["Nova", "Prime", "Atlas", "Orbit", "Vector", "Solid"],
  pl: ["Kompas", "Most", "Dąb", "Iskra", "Horyzont"],
  sl: ["Group", "Pro", "Serwis", "Studio"],
  haslo: "Robimy to dobrze, od pierwszego dnia",
  cta: "Skontaktuj się",
  kolory: ["#2563eb", "#a78bfa"],
};

type Styl =
  | "wszystkie"
  | "nowoczesne"
  | "polskie"
  | "krotkie"
  | "osobiste"
  | "lokalne";

const STYLE: { id: Styl; n: string }[] = [
  { id: "wszystkie", n: "Wszystkie" },
  { id: "nowoczesne", n: "Nowoczesne" },
  { id: "polskie", n: "Po polsku" },
  { id: "krotkie", n: "Krótkie" },
  { id: "osobiste", n: "Z imieniem" },
  { id: "lokalne", n: "Z miastem" },
];

const SFX = ["io", "ly", "ia", "ora", "ix", "on", "era", "ova", "um", "ico"];
const PRE = ["Eko", "Pro", "Top", "Neo", "Max", "Euro", "Pol"];
const LITERY = /[^a-z0-9]/g;

const CZCIONKI = [
  "font-extrabold tracking-tight",
  "font-serif italic font-semibold",
  "font-mono uppercase tracking-[0.18em] text-[0.82em]",
  "font-light uppercase tracking-[0.22em] text-[0.85em]",
  "font-black lowercase tracking-tight",
  "font-semibold",
];

type Propozycja = {
  nazwa: string;
  style: Styl[];
  r: string;
  slug: string;
  ocena: number;
};
type StanDomeny = "wolna" | "zajeta" | "nieznany" | "sprawdzam";

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function slugNazwy(s: string) {
  return norm(s).replace(/&/g, "i").replace(LITERY, "");
}

function duza(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++)
    h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function losowe(ziarno: number) {
  let a = ziarno >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SAMOGLOSKI = /[aeiouyąęó]$/i;

function zlep(a: string, b: string) {
  let x = a;
  if (SAMOGLOSKI.test(x) && /^[aeiouy]/i.test(b)) x = x.slice(0, -1);
  if (x.slice(-1).toLowerCase() === b.charAt(0).toLowerCase())
    x = x.slice(0, -1);
  return duza(x + b);
}

function rdzen(s: string) {
  const t = s.replace(/\s+/g, "");
  return t.length > 6 ? t.slice(0, SAMOGLOSKI.test(t.slice(0, 5)) ? 5 : 4) : t;
}

function ocenaNazwy(n: string) {
  const l = norm(n).replace(/[^a-z]/g, "");
  let s = 10;
  if (l.length < 4) s -= 4;
  if (l.length > 14) s -= l.length - 14;
  if (/[bcdfghjklmnpqrstvwxz]{4,}/.test(l)) s -= 4;
  if (/[aeiouy]{3,}/.test(l)) s -= 3;
  if (/(.)\1\1/.test(l)) s -= 6;
  else if (/([^ls])\1/.test(l)) s -= 1;
  return s;
}

const STOP = new Set([
  "i",
  "w",
  "z",
  "na",
  "do",
  "dla",
  "oraz",
  "firma",
  "usluga",
  "uslugi",
  "sklep",
  "dzialalnosc",
]);

function wykryj(tekst: string): Branza | null {
  const t = ` ${norm(tekst)} `;
  if (!t.trim()) return null;
  let naj: Branza | null = null;
  let max = 0;
  for (const b of BRANZE) {
    const ile = b.k.filter((k) => t.includes(k)).length;
    if (ile > max) {
      max = ile;
      naj = b;
    }
  }
  return naj;
}

const ZLEPKI: Record<string, string[]> = {
  budowa: ["bud", "max", "pol", "mex"],
  it: ["tech", "soft", "ex"],
  energia: ["tech", "max", "pol", "ex"],
  auto: ["max", "pol", "ex", "tech"],
  transport: ["pol", "trans", "ex", "max"],
  finanse: ["pol", "ex", "fin"],
  sprzatanie: ["max", "pol", "ex"],
  handel: ["pol", "max", "ex", "mix"],
  gastro: ["pol", "ex"],
  ogrod: ["pol", "ex"],
  inne: ["pol", "max", "ex", "mix"],
};
const SFX_RODZIME = ["ia", "on", "ex", "ix", "ova"];
const PRZED = new Set([
  "Studio",
  "Atelier",
  "Salon",
  "Instytut",
  "Akademia",
  "Szkoła",
  "Gabinet",
  "Centrum",
  "Biuro Rachunkowe",
  "Agencja",
  "Bistro",
  "Kuchnia",
  "Pracownia",
]);

function slowaZ(t: string) {
  return t
    .split(/[^\p{L}]+/u)
    .filter((w) => w.length >= 3 && !STOP.has(norm(w)))
    .map(duza);
}

function generuj(
  b: Branza,
  tekst: string,
  wlasne: string,
  imie: string,
  nazwisko: string,
  miasto: string,
  ziarno: number,
): Propozycja[] {
  const rnd = losowe(
    ziarno * 7919 + hash(b.id + tekst + wlasne + imie + nazwisko + miasto),
  );
  const wybierz = <T,>(t: T[]) => t[Math.floor(rnd() * t.length)];
  const uz = [
    ...new Set([
      ...slowaZ(wlasne),
      ...(b.id === "inne" ? slowaZ(tekst).slice(0, 3) : []),
    ]),
  ];
  const zl = ZLEPKI[b.id] ?? [];
  const przed = b.sl.filter((x) => PRZED.has(x));
  const out: { nazwa: string; style: Styl[]; r: string }[] = [];
  const dodaj = (nazwa: string, style: Styl[], r: string) =>
    out.push({ nazwa, style, r });

  for (const r of [...b.en, ...uz]) {
    dodaj(`${r} ${wybierz(b.sl)}`, ["nowoczesne"], r);
    if (przed.length) dodaj(`${wybierz(przed)} ${r}`, ["nowoczesne"], r);
    dodaj(zlep(r, wybierz(SFX)), ["nowoczesne", "krotkie"], r);
    dodaj(zlep(r, wybierz(SFX)), ["krotkie"], r);
    const r2 = wybierz(b.en.filter((x) => x !== r));
    if (r2 && r.length + r2.length <= 11)
      dodaj(duza(r) + duza(r2), ["nowoczesne"], r);
  }
  for (const r of [...b.pl, ...uz]) {
    dodaj(`${r} ${wybierz(b.sl)}`, ["polskie"], r);
    if (przed.length) dodaj(`${wybierz(przed)} ${r}`, ["polskie"], r);
    if (r.length > 7 || /[ąćęłńóśźż]/i.test(r)) continue;
    if (zl.length) {
      dodaj(zlep(rdzen(r), wybierz(zl)), ["polskie"], r);
      dodaj(zlep(wybierz(PRE), r.toLowerCase()), ["polskie"], r);
    }
    dodaj(zlep(r, wybierz(SFX_RODZIME)), ["krotkie", "polskie"], r);
  }
  const osoby = [imie.trim(), nazwisko.trim()]
    .filter((x) => x.length >= 2)
    .map(duza);
  for (const o of osoby) {
    for (let i = 0; i < 3; i++) {
      dodaj(`${o} ${wybierz(b.sl)}`, ["osobiste"], o);
      dodaj(`${wybierz(b.en)} by ${o}`, ["osobiste", "nowoczesne"], o);
    }
    if (zl.length)
      dodaj(zlep(rdzen(o), wybierz(zl)), ["osobiste", "polskie"], o);
    dodaj(zlep(rdzen(o), wybierz(SFX)), ["osobiste", "krotkie"], o);
  }
  if (imie.trim() && nazwisko.trim())
    dodaj(
      `${duza(imie.trim()).charAt(0)}${duza(nazwisko.trim()).charAt(0)} ${wybierz(b.sl)}`,
      ["osobiste"],
      "inicjaly",
    );
  const m = miasto.trim();
  if (m.length >= 3) {
    const md = m.split(/\s+/).map(duza).join(" ");
    for (let i = 0; i < 4; i++) {
      const r = wybierz([...b.en, ...b.pl]);
      dodaj(`${r} ${md}`, ["lokalne"], r);
      if (przed.length) dodaj(`${wybierz(przed)} ${md}`, ["lokalne"], md + i);
    }
    if (zl.length)
      dodaj(zlep(rdzen(md), wybierz(zl)), ["lokalne", "polskie"], md);
  }

  const widziane = new Set<string>();
  return out
    .filter((p) => {
      const s = slugNazwy(p.nazwa);
      if (s.length < 3 || widziane.has(s)) return false;
      widziane.add(s);
      return true;
    })
    .map((p) => ({
      ...p,
      slug: slugNazwy(p.nazwa),
      ocena: ocenaNazwy(p.nazwa) + rnd() * 4 + (uz.includes(p.r) ? 3 : 0),
    }))
    .sort((a, b) => b.ocena - a.ocena);
}

function wybor(lista: Propozycja[], styl: Styl, ile: number) {
  const uzyte = new Map<string, number>();
  const wynik: Propozycja[] = [];
  for (const p of lista) {
    if (styl !== "wszystkie" && !p.style.includes(styl)) continue;
    if (
      p.slug.length > 16 &&
      !p.style.includes("osobiste") &&
      !p.style.includes("lokalne")
    )
      continue;
    const n = uzyte.get(p.r) ?? 0;
    if (n >= (styl === "wszystkie" ? 1 : 2)) continue;
    uzyte.set(p.r, n + 1);
    wynik.push(p);
    if (wynik.length >= ile) break;
  }
  return wynik;
}

function Logo({
  nazwa,
  kolory,
  duzy = false,
}: {
  nazwa: string;
  kolory: [string, string];
  duzy?: boolean;
}) {
  const h = hash(nazwa);
  const czc = CZCIONKI[h % CZCIONKI.length];
  const inicjaly = nazwa
    .split(/[\s&]+/)
    .filter((w) => w && w !== "by")
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
  const ksztalt = ["rounded-full", "rounded-lg", "rounded-none rotate-45"][
    (h >>> 3) % 3
  ];
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <span
        className={`flex shrink-0 items-center justify-center ${duzy ? "h-10 w-10" : "h-8 w-8"} ${ksztalt}`}
        style={{
          background: `linear-gradient(135deg, ${kolory[0]}, ${kolory[1]})`,
        }}
        aria-hidden
      >
        <span
          className={`text-xs font-bold text-white ${ksztalt.includes("rotate") ? "-rotate-45" : ""}`}
        >
          {inicjaly}
        </span>
      </span>
      <span className={`truncate ${duzy ? "text-xl" : "text-lg"} ${czc}`}>
        {nazwa}
      </span>
    </span>
  );
}

const KLUCZ = "fl_nazwy";

export default function GeneratorNazwy() {
  const [tekst, setTekst] = useState("");
  const [wlasne, setWlasne] = useState("");
  const [imie, setImie] = useState("");
  const [nazwisko, setNazwisko] = useState("");
  const [miasto, setMiasto] = useState("");
  const [forma, setForma] = useState<"jdg" | "spolka">("jdg");
  const [styl, setStyl] = useState<Styl>("wszystkie");
  const [ziarno, setZiarno] = useState(1);
  const [tylkoWolne, setTylkoWolne] = useState(false);
  const [domeny, setDomeny] = useState<Record<string, StanDomeny>>({});
  const [wybrana, setWybrana] = useState<string | null>(null);
  const [ulubione, setUlubione] = useState<string[]>([]);
  const [skopiowane, setSkopiowane] = useState<string | null>(null);
  const start = useRef(false);
  const makieta = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wybrana) return;
    const el = makieta.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 80 || r.top > window.innerHeight * 0.6)
      el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [wybrana]);

  useEffect(() => {
    try {
      const z = JSON.parse(localStorage.getItem(KLUCZ) || "[]");
      if (Array.isArray(z))
        setUlubione(z.filter((x) => typeof x === "string").slice(0, 30));
    } catch {}
  }, []);

  const wykryta = useMemo(() => wykryj(tekst), [tekst]);
  const branza = wykryta ?? (tekst.trim() ? INNE : BRANZE[0]);

  const wszystkie = useMemo(
    () => generuj(branza, tekst, wlasne, imie, nazwisko, miasto, ziarno),
    [branza, tekst, wlasne, imie, nazwisko, miasto, ziarno],
  );
  const kandydaci = useMemo(
    () => wybor(wszystkie, styl, 30),
    [wszystkie, styl],
  );
  const pokazane = useMemo(
    () =>
      (tylkoWolne
        ? kandydaci.filter((p) => domeny[`${p.slug}.pl`] !== "zajeta")
        : kandydaci
      ).slice(0, 12),
    [kandydaci, tylkoWolne, domeny],
  );

  const doSprawdzenia = useMemo(() => {
    const d = pokazane.map((p) => `${p.slug}.pl`);
    if (tylkoWolne)
      d.push(...kandydaci.slice(12, 24).map((p) => `${p.slug}.pl`));
    if (wybrana) {
      const s = slugNazwy(wybrana);
      const m = slugNazwy(miasto);
      d.push(`${s}.com.pl`, `${s}.eu`);
      if (m) d.push(`${s}${m}.pl`);
    }
    return d;
  }, [pokazane, kandydaci, tylkoWolne, wybrana, miasto]);

  useEffect(() => {
    const nowe = doSprawdzenia.filter((d) => !domeny[d]);
    if (!nowe.length) return;
    const t = setTimeout(async () => {
      setDomeny((p) => ({
        ...p,
        ...Object.fromEntries(nowe.map((d) => [d, "sprawdzam" as const])),
      }));
      try {
        const r = await fetch("/api/domeny-wolne", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domeny: nowe.slice(0, 16) }),
        });
        const j = (await r.json()) as { wyniki?: Record<string, StanDomeny> };
        setDomeny((p) => {
          const n = { ...p };
          for (const d of nowe) n[d] = j.wyniki?.[d] ?? "nieznany";
          return n;
        });
      } catch {
        setDomeny((p) => {
          const n = { ...p };
          for (const d of nowe) n[d] = "nieznany";
          return n;
        });
      }
    }, 450);
    return () => clearTimeout(t);
  }, [doSprawdzenia, domeny]);

  function ruszyl() {
    if (start.current) return;
    start.current = true;
    zglosZdarzenie("narzedzie_start");
  }

  function przelaczUlubiona(n: string) {
    setUlubione((u) => {
      const nowa = u.includes(n)
        ? u.filter((x) => x !== n)
        : [n, ...u].slice(0, 30);
      try {
        localStorage.setItem(KLUCZ, JSON.stringify(nowa));
      } catch {}
      if (!u.includes(n)) zglosZdarzenie("nazwa_zapisz");
      return nowa;
    });
  }

  async function kopiuj(n: string) {
    try {
      await navigator.clipboard.writeText(n);
    } catch {}
    setSkopiowane(n);
    zglosZdarzenie("nazwa_kopiuj");
    setTimeout(() => setSkopiowane((s) => (s === n ? null : s)), 1500);
  }

  function znaczek(d: string) {
    const s = domeny[d];
    if (!s || s === "sprawdzam")
      return (
        <span className="inline-flex items-center gap-1.5 text-gray-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-gray-300 dark:bg-gray-600" />
          {d}
        </span>
      );
    if (s === "wolna")
      return (
        <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {d} wolna
        </span>
      );
    if (s === "zajeta")
      return (
        <span className="inline-flex items-center gap-1.5 text-gray-400 line-through decoration-gray-300">
          <span className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-600" />
          {d}
        </span>
      );
    return <span className="text-gray-400">{d}: nie wiadomo</span>;
  }

  const wolnych = pokazane.filter(
    (p) => domeny[`${p.slug}.pl`] === "wolna",
  ).length;
  const wybranaSlug = wybrana ? slugNazwy(wybrana) : "";
  const domenaWybranej = wybrana
    ? ([
        `${wybranaSlug}.pl`,
        `${wybranaSlug}.com.pl`,
        `${wybranaSlug}.eu`,
        ...(miasto ? [`${wybranaSlug}${slugNazwy(miasto)}.pl`] : []),
      ].find((d) => domeny[d] === "wolna") ?? `${wybranaSlug}.pl`)
    : "";
  const pelnaNazwa = wybrana
    ? forma === "jdg"
      ? `${imie.trim() ? duza(imie.trim()) : "Imię"} ${nazwisko.trim() ? duza(nazwisko.trim()) : "Nazwisko"} ${wybrana}`
      : `${wybrana} sp. z o.o.`
    : "";

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none";

  return (
    <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="space-y-5">
        <label className="block text-sm font-medium text-gray-900 dark:text-white">
          Czym się zajmujesz?
          <input
            value={tekst}
            onChange={(e) => {
              ruszyl();
              setTekst(e.target.value);
              setWybrana(null);
            }}
            placeholder="np. paznokcie i rzęsy, remonty łazienek, korepetycje z matmy"
            className={pole}
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {BRANZE.slice(0, 12).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                ruszyl();
                setTekst(b.n);
                setWybrana(null);
              }}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                branza.id === b.id
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
              }`}
            >
              {b.n}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {wykryta
            ? `Branża: ${wykryta.n}.`
            : tekst.trim()
              ? "Nie rozpoznaliśmy branży, łączymy Twoje słowa z uniwersalnymi."
              : "Przykład dla branży urody. Wpisz swoją działalność."}
        </p>

        <label className="block text-sm text-gray-700 dark:text-gray-300">
          Twoje słowo (opcjonalnie)
          <input
            value={wlasne}
            onChange={(e) => {
              ruszyl();
              setWlasne(e.target.value);
            }}
            placeholder="np. Mila, Wisła, Sowa"
            className={pole}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Imię
            <input
              value={imie}
              onChange={(e) => setImie(e.target.value)}
              className={pole}
              autoComplete="given-name"
            />
          </label>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Nazwisko
            <input
              value={nazwisko}
              onChange={(e) => setNazwisko(e.target.value)}
              className={pole}
              autoComplete="family-name"
            />
          </label>
        </div>
        <label className="block text-sm text-gray-700 dark:text-gray-300">
          Miasto lub dzielnica (opcjonalnie)
          <input
            value={miasto}
            onChange={(e) => setMiasto(e.target.value)}
            placeholder="np. Mokotów, Gdynia"
            className={pole}
          />
        </label>
        <div className="flex gap-2 rounded-xl bg-gray-100 p-1 dark:bg-gray-900">
          {(
            [
              ["jdg", "Jednoosobowa (JDG)"],
              ["spolka", "Spółka z o.o."],
            ] as const
          ).map(([id, n]) => (
            <button
              key={id}
              type="button"
              onClick={() => setForma(id)}
              className={`flex-1 rounded-lg px-3 py-2 text-sm transition ${
                forma === id
                  ? "bg-white font-semibold text-gray-900 shadow dark:bg-gray-800 dark:text-white"
                  : "text-gray-500"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {forma === "jdg"
            ? "W CEIDG nazwa jednoosobowej firmy musi zawierać Twoje imię i nazwisko. Wymyślona część jest dodatkiem i to ją widzą klienci."
            : "Nazwa spółki nie może wprowadzać w błąd ani powtarzać nazwy firmy z tego samego rynku. Przed wnioskiem sprawdź ją w KRS i w bazie znaków towarowych UPRP."}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-1.5">
          {STYLE.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                ruszyl();
                setStyl(s.id);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                styl === s.id
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-900 dark:text-gray-300"
              }`}
            >
              {s.n}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={tylkoWolne}
              onChange={(e) => setTylkoWolne(e.target.checked)}
              className="h-4 w-4 accent-accent"
            />
            Tylko z wolną domeną .pl
          </label>
          <button
            type="button"
            onClick={() => {
              ruszyl();
              setZiarno((z) => z + 1);
              setWybrana(null);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M4 4v6h6M20 20v-6h-6M5.5 15a7 7 0 0 0 12 2.5M18.5 9a7 7 0 0 0-12-2.5" />
            </svg>
            Losuj nowe
          </button>
        </div>

        {(styl === "osobiste" && !imie.trim() && !nazwisko.trim()) ||
        (styl === "lokalne" && miasto.trim().length < 3) ? (
          <p className="mt-6 rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
            {styl === "osobiste"
              ? "Wpisz imię albo nazwisko po lewej."
              : "Wpisz miasto albo dzielnicę po lewej."}
          </p>
        ) : (
          <>
            <p className="mt-4 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {pokazane.length} propozycji, wolnych domen .pl: {wolnych}
            </p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {pokazane.map((p) => {
                const aktywna = wybrana === p.nazwa;
                return (
                  <li key={p.slug}>
                    <div
                      className={`group relative rounded-xl border p-3 transition ${
                        aktywna
                          ? "border-accent bg-accent/5 shadow-lg shadow-accent/10"
                          : "border-gray-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md dark:border-gray-800 dark:hover:border-gray-700"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          ruszyl();
                          setWybrana(aktywna ? null : p.nazwa);
                          if (!aktywna) zglosZdarzenie("nazwa_wybierz");
                        }}
                        className="block w-full pr-14 text-left text-gray-900 dark:text-white"
                        aria-pressed={aktywna}
                      >
                        <Logo nazwa={p.nazwa} kolory={branza.kolory} />
                        <span className="mt-2 block text-xs">
                          {znaczek(`${p.slug}.pl`)}
                        </span>
                      </button>
                      <div className="absolute right-2 top-2 flex gap-0.5">
                        <button
                          type="button"
                          onClick={() => kopiuj(p.nazwa)}
                          className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800"
                          aria-label={`Kopiuj ${p.nazwa}`}
                        >
                          {skopiowane === p.nazwa ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 text-emerald-500"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              aria-hidden
                            >
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden
                            >
                              <rect x="9" y="9" width="11" height="11" rx="2" />
                              <path d="M5 15V5a2 2 0 0 1 2-2h8" />
                            </svg>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => przelaczUlubiona(p.nazwa)}
                          className={`rounded-md p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 ${
                            ulubione.includes(p.nazwa)
                              ? "text-rose-500"
                              : "text-gray-400 hover:text-rose-500"
                          }`}
                          aria-label={
                            ulubione.includes(p.nazwa)
                              ? `Usuń ${p.nazwa} z zapisanych`
                              : `Zapisz ${p.nazwa}`
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill={
                              ulubione.includes(p.nazwa)
                                ? "currentColor"
                                : "none"
                            }
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                          >
                            <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {!wybrana && pokazane.length > 0 && (
              <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
                Kliknij nazwę, żeby zobaczyć ją na stronie firmy i sprawdzić
                inne końcówki domeny.
              </p>
            )}
          </>
        )}

        {wybrana && (
          <div
            ref={makieta}
            className="mt-6 scroll-mt-24 animate-[fade-up_.4s_ease-out]"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-2xl shadow-gray-900/10 dark:border-gray-800">
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="ml-2 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-gray-600 dark:bg-gray-950 dark:text-gray-300">
                  https://{domenaWybranej}
                </span>
              </div>
              <div
                className="relative overflow-hidden p-5 text-white sm:p-7"
                style={{
                  background: `linear-gradient(135deg, ${branza.kolory[0]} 0%, ${branza.kolory[0]}dd 55%, ${branza.kolory[1]} 140%)`,
                }}
              >
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-2xl"
                  style={{ background: branza.kolory[1] }}
                  aria-hidden
                />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="min-w-0 [&_span.truncate]:text-white">
                    <Logo
                      nazwa={wybrana}
                      kolory={["#ffffff33", "#ffffff66"]}
                      duzy
                    />
                  </span>
                  <span className="hidden gap-4 text-xs text-white/80 sm:flex">
                    <span>Oferta</span>
                    <span>Cennik</span>
                    <span>Kontakt</span>
                  </span>
                </div>
                <p className="relative mt-10 max-w-md text-2xl font-bold leading-tight sm:text-3xl">
                  {branza.haslo}
                </p>
                <p className="relative mt-2 text-sm text-white/80">
                  {wybrana}
                  {miasto.trim() ? `, ${miasto.trim()} i okolice` : ""}
                </p>
                <span
                  className="relative mt-5 inline-block rounded-lg bg-white px-4 py-2 text-sm font-semibold"
                  style={{ color: branza.kolory[0] }}
                >
                  {branza.cta}
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Nazwa we wniosku
                </p>
                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                  {pelnaNazwa}
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {forma === "jdg"
                    ? "Tak wpiszesz ją w CEIDG-1."
                    : "Tak trafi do umowy spółki i KRS."}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Domeny
                </p>
                <ul className="mt-1 space-y-1 text-sm">
                  {[
                    `${wybranaSlug}.pl`,
                    `${wybranaSlug}.com.pl`,
                    `${wybranaSlug}.eu`,
                    ...(miasto.trim()
                      ? [`${wybranaSlug}${slugNazwy(miasto)}.pl`]
                      : []),
                  ].map((d) => (
                    <li key={d}>{znaczek(d)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white dark:bg-white/5">
              <p className="font-semibold">
                Nazwa i wolna domena to połowa startu. Druga połowa to klienci.
              </p>
              <p className="mt-1 text-sm text-gray-300">
                Stronę jak powyżej, na Twojej domenie, z formularzem i wizytówką
                Google, zrobimy w 2 dni za 1 050 zł netto. Hosting w cenie.
              </p>
              <a
                href="/strony-www?utm_source=narzedzie&utm_campaign=generator-nazwy"
                onClick={() => zglosZdarzenie("klik_po_wyniku")}
                className="btn-primary mt-3 inline-block text-sm"
              >
                Zobacz, jak wyglądałaby Twoja strona
              </a>
            </div>
          </div>
        )}

        {ulubione.length > 0 && (
          <div className="mt-6 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Zapisane ({ulubione.length})
              </p>
              <button
                type="button"
                onClick={() => kopiuj(ulubione.join("\n"))}
                className="text-xs text-accent hover:underline"
              >
                {skopiowane === ulubione.join("\n")
                  ? "Skopiowano"
                  : "Kopiuj wszystkie"}
              </button>
            </div>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {ulubione.map((n) => (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => setWybrana(n)}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 hover:bg-accent/10 hover:text-accent dark:bg-gray-900 dark:text-gray-300"
                  >
                    {n}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
