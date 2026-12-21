"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Dane = {
  p: [string, string, string, string][];
  dz: Record<string, string>;
  s: Record<string, string>;
  st: Record<string, [string, number][]>;
};

type Kod = {
  k: string;
  n: string;
  d: string;
  s: string;
  nn: string;
  nd: string;
  dawne: { k: string; jeden: boolean }[];
};

type Haslo = { n: string; kody: string[]; t: string; uwaga?: string };

const HASLA: Haslo[] = [
  {
    n: "Strony internetowe i aplikacje",
    kody: ["62.10.B", "74.12.Z", "63.10.D"],
    t: "strony internetowe www witryny aplikacje mobilne programista programowanie oprogramowanie software developer frontend backend wordpress webmaster tworzenie stron",
  },
  {
    n: "Gry komputerowe",
    kody: ["62.10.A", "58.21.Z"],
    t: "gry komputerowe gamedev gry mobilne",
  },
  {
    n: "Informatyk, administrator IT",
    kody: ["62.20.B", "62.90.Z", "95.10.Z"],
    t: "informatyk administrator it helpdesk wdrozenia sieci komputerowe doradztwo informatyczne outsourcing it devops",
  },
  {
    n: "Cyberbezpieczeństwo",
    kody: ["62.20.A"],
    t: "cyberbezpieczenstwo pentesty testy penetracyjne bezpieczenstwo it",
  },
  {
    n: "Hosting i chmura",
    kody: ["63.10.D", "63.10.A"],
    t: "hosting serwery chmura cloud przetwarzanie danych",
  },
  {
    n: "Sklep internetowy",
    kody: ["47.12.Z", "47.71.Z", "47.75.Z", "47.78.Z"],
    t: "sklep internetowy e-commerce ecommerce allegro sprzedaz online sprzedaz przez internet shopify sklep online",
    uwaga:
      "W PKD 2025 nie ma osobnego kodu na sprzedaż przez internet. Kod wybierasz według tego, co sprzedajesz (odzież 47.71.Z, kosmetyki 47.75.Z, różne towary 47.12.Z). Kody 47.91.Z i 47.92.Z są tylko dla pośrednictwa, gdy towar nie jest Twój.",
  },
  {
    n: "Dropshipping i pośrednictwo w sprzedaży",
    kody: ["47.91.Z", "47.92.Z"],
    t: "dropshipping posrednictwo platforma marketplace prowizja afiliacja",
  },
  {
    n: "Marketing, reklama, social media",
    kody: ["73.11.Z", "73.12.Z", "70.20.Z"],
    t: "marketing reklama social media influencer kampanie reklamowe ads pozycjonowanie seo agencja marketingowa media spolecznosciowe facebook instagram",
  },
  {
    n: "Grafik i projektant",
    kody: ["74.12.Z", "74.14.Z"],
    t: "grafik grafika projektowanie graficzne logo identyfikacja wizualna ux ui designer",
  },
  {
    n: "Fotograf",
    kody: ["74.20.Z"],
    t: "fotograf fotografia zdjecia sesje zdjeciowe",
  },
  {
    n: "Filmy, wideo, YouTube",
    kody: ["59.11.Z", "59.12.Z", "60.39.Z"],
    t: "film filmowanie wideo video montaz youtube youtuber vlog vloger kamerzysta operator tiktok streaming podcast",
  },
  {
    n: "Copywriter, pisanie tekstów",
    kody: ["90.11.Z", "73.11.Z"],
    t: "copywriter copywriting teksty pisanie redakcja bloger artykuly dziennikarz ghostwriter",
  },
  { n: "Tłumacz", kody: ["74.30.Z"], t: "tlumacz tlumaczenia przysiegly" },
  {
    n: "Księgowość i podatki",
    kody: ["69.20.A", "69.20.B"],
    t: "ksiegowa ksiegowy ksiegowosc biuro rachunkowe kadry place doradca podatkowy",
  },
  {
    n: "Prawnik",
    kody: ["69.10.Z"],
    t: "prawnik adwokat radca prawny kancelaria",
  },
  {
    n: "Doradztwo i coaching",
    kody: ["70.20.Z", "85.59.B"],
    t: "doradztwo doradca consulting konsultant coach coaching mentor zarzadzanie b2b",
  },
  {
    n: "Szkolenia i kursy online",
    kody: ["85.59.B", "85.59.D"],
    t: "szkolenia kursy kurs online webinar e-learning trener biznesu",
  },
  {
    n: "Korepetycje",
    kody: ["85.59.D"],
    t: "korepetycje korepetytor nauczyciel lekcje",
  },
  {
    n: "Nauka języków",
    kody: ["85.59.A"],
    t: "jezyki jezyk angielski lektor nauka jezyka",
  },
  {
    n: "Trener personalny, fitness",
    kody: ["85.51.Z", "93.13.Z", "93.19.Z"],
    t: "trener personalny fitness silownia joga instruktor sport",
  },
  {
    n: "Fryzjer i barber",
    kody: ["96.21.Z"],
    t: "fryzjer fryzjerka barber salon fryzjerski",
  },
  {
    n: "Kosmetyczka, paznokcie, rzęsy",
    kody: ["96.22.Z"],
    t: "kosmetyczka kosmetolog kosmetyka paznokcie manicure pedicure stylizacja rzesy brwi makijaz wizaz salon urody",
  },
  {
    n: "Masaż i spa",
    kody: ["96.22.Z", "96.23.Z"],
    t: "masaz masazysta spa sauna",
  },
  {
    n: "Tatuaż",
    kody: ["96.99.Z"],
    t: "tatuaz tatuator piercing",
  },
  {
    n: "Psycholog",
    kody: ["86.93.Z"],
    t: "psycholog psychoterapeuta psychoterapia terapia",
  },
  {
    n: "Fizjoterapeuta",
    kody: ["86.95.Z"],
    t: "fizjoterapeuta fizjoterapia rehabilitacja",
  },
  { n: "Dietetyk", kody: ["86.99.B"], t: "dietetyk dietetyczka dieta" },
  { n: "Logopeda", kody: ["86.99.C"], t: "logopeda logopedia" },
  {
    n: "Lekarz i dentysta",
    kody: ["86.21.Z", "86.22.Z", "86.23.Z"],
    t: "lekarz gabinet lekarski dentysta stomatolog",
  },
  {
    n: "Pielęgniarka i położna",
    kody: ["86.94.Z"],
    t: "pielegniarka polozna",
  },
  {
    n: "Opieka nad dziećmi i seniorami",
    kody: ["88.91.Z", "88.10.Z"],
    t: "opieka niania dzieci senior seniorzy opiekunka",
  },
  {
    n: "Restauracja i kawiarnia",
    kody: ["56.11.Z", "56.30.Z"],
    t: "restauracja bistro kawiarnia bar pizzeria gastronomia lokal",
  },
  {
    n: "Food truck",
    kody: ["56.12.Z"],
    t: "food truck foodtruck gastronomia mobilna",
  },
  {
    n: "Catering",
    kody: ["56.21.Z", "56.22.Z"],
    t: "catering katering dieta pudelkowa",
  },
  {
    n: "Piekarnia i cukiernia",
    kody: ["10.71.Z", "47.24.Z"],
    t: "piekarnia cukiernia torty ciasta pieczywo",
  },
  {
    n: "Noclegi i apartamenty na doby",
    kody: ["55.20.Z", "55.10.Z"],
    t: "noclegi apartamenty wynajem krotkoterminowy airbnb booking pensjonat hotel",
  },
  {
    n: "Wynajem mieszkań",
    kody: ["68.20.Z"],
    t: "wynajem mieszkan najem dlugoterminowy lokale",
  },
  {
    n: "Nieruchomości: pośrednik, zarządca",
    kody: ["68.31.Z", "68.32.B", "68.32.A"],
    t: "posrednik nieruchomosci agent nieruchomosci zarzadca zarzadzanie najmem rzeczoznawca wycena",
  },
  {
    n: "Budowa domów",
    kody: ["41.00.A", "43.91.Z", "43.41.Z"],
    t: "budowa domow budowlanka murarz dekarz generalny wykonawca",
  },
  {
    n: "Remonty i wykończenia",
    kody: ["43.34.Z", "43.33.Z", "43.31.Z", "43.35.Z"],
    t: "remonty wykonczenia malowanie malarz glazura plytki podlogi tynki gladzie zlota raczka",
  },
  {
    n: "Elektryk i fotowoltaika",
    kody: ["43.21.Z"],
    t: "elektryk instalacje elektryczne fotowoltaika panele",
  },
  {
    n: "Hydraulik, klimatyzacja, pompy ciepła",
    kody: ["43.22.Z"],
    t: "hydraulik instalacje wodne klimatyzacja pompy ciepla ogrzewanie",
  },
  {
    n: "Okna, drzwi, meble na wymiar",
    kody: ["43.32.Z", "31.00.Z"],
    t: "okna drzwi montaz stolarka meble na wymiar zabudowa kuchnie",
  },
  {
    n: "Ogrodnik",
    kody: ["81.30.Z"],
    t: "ogrodnik ogrody tereny zieleni koszenie",
  },
  {
    n: "Sprzątanie",
    kody: ["81.21.Z", "81.22.B"],
    t: "sprzatanie sprzataczka czyszczenie mycie okien",
  },
  {
    n: "Transport i przeprowadzki",
    kody: ["49.41.Z", "49.42.Z", "52.31.Z"],
    t: "transport przewoz towarow bus tir przeprowadzki spedycja",
  },
  {
    n: "Taxi, Uber, Bolt",
    kody: ["49.33.Z"],
    t: "taxi taksowka uber bolt przewoz osob kierowca",
  },
  {
    n: "Kurier",
    kody: ["53.20.Z"],
    t: "kurier dostawy paczki",
  },
  {
    n: "Mechanik samochodowy",
    kody: ["95.31.A", "95.31.B"],
    t: "mechanik warsztat samochodowy wulkanizacja opony blacharz lakiernik",
  },
  {
    n: "Detailing i myjnia",
    kody: ["95.31.C"],
    t: "detailing myjnia mycie aut folie",
  },
  {
    n: "Serwis komputerów i telefonów",
    kody: ["95.10.Z"],
    t: "serwis naprawa komputerow laptopow telefonow",
  },
  {
    n: "Wynajem samochodów",
    kody: ["77.11.Z"],
    t: "wynajem samochodow wypozyczalnia aut",
  },
  {
    n: "Ubezpieczenia i kredyty",
    kody: ["66.22.Z", "66.19.Z"],
    t: "agent ubezpieczeniowy ubezpieczenia broker posrednik kredytowy kredyty",
  },
  {
    n: "Turystyka",
    kody: ["79.12.Z", "79.11.Z", "79.90.Z"],
    t: "biuro podrozy turystyka pilot wycieczek przewodnik",
  },
  {
    n: "Eventy i wesela",
    kody: ["82.30.Z", "93.29.B"],
    t: "eventy imprezy wesela organizacja wydarzen animator wodzirej konferencje",
  },
  {
    n: "Muzyk i DJ",
    kody: ["90.20.C", "90.11.Z"],
    t: "muzyk dj zespol koncerty wokalista",
  },
  {
    n: "Wirtualna asystentka, obsługa biura",
    kody: ["82.10.Z", "82.20.Z"],
    t: "wirtualna asystentka asystent obsluga biura administracja call center",
  },
  {
    n: "Rekrutacja",
    kody: ["78.10.Z", "78.20.Z"],
    t: "rekrutacja rekruter headhunter agencja pracy",
  },
  {
    n: "Architekt i projektant wnętrz",
    kody: ["71.11.Z", "74.13.Z"],
    t: "architekt architektura projektant wnetrz aranzacja",
  },
  {
    n: "Groomer i usługi dla zwierząt",
    kody: ["96.99.Z", "47.76.B"],
    t: "groomer psy koty zwierzeta hotel dla zwierzat",
  },
  {
    n: "Weterynarz",
    kody: ["75.00.Z"],
    t: "weterynarz weterynaryjna gabinet weterynaryjny technik weterynarii",
  },
  {
    n: "Rękodzieło i biżuteria",
    kody: ["32.13.Z", "32.12.Z", "32.99.Z"],
    t: "rekodzielo bizuteria handmade swiece",
  },
];

const POPULARNE = [
  "Strony internetowe",
  "Sklep internetowy",
  "Kosmetyczka",
  "Remonty",
  "Transport",
  "Księgowa",
  "Marketing",
  "Trener personalny",
  "Fryzjer",
  "Sprzątanie",
];

const STOP = new Set([
  "i",
  "w",
  "z",
  "na",
  "do",
  "dla",
  "oraz",
  "uslugi",
  "usluga",
  "dzialalnosc",
  "firma",
  "pkd",
  "kod",
  "kody",
]);

const TERMIN = Date.UTC(2026, 11, 31, 23, 0);

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function slowa(s: string) {
  return " " + norm(s).replace(/[^a-z0-9]+/g, " ") + " ";
}

function rdzen(w: string) {
  if (w.length > 6) return w.slice(0, 6);
  if (w.length > 4) return w.slice(0, w.length - 1);
  return w;
}

function jakoKod(q: string) {
  const c = q.toUpperCase().replace(/[^0-9A-Z]/g, "");
  const m = c.match(/^(\d{2})(\d{0,2})([A-Z]?)$/);
  if (!m) return null;
  let k = m[1];
  if (m[2]) k += "." + m[2];
  if (m[2]?.length === 2 && m[3]) k += "." + m[3];
  return { k, pelny: m[2]?.length === 2 && !!m[3] };
}

function podswietl(tekst: string, rdzenie: string[]) {
  if (!rdzenie.length) return tekst;
  const n = norm(tekst);
  const zakresy: [number, number][] = [];
  for (const r of rdzenie) {
    let i = 0;
    while ((i = n.indexOf(r, i)) !== -1) {
      if (i === 0 || !/[a-z0-9]/.test(n[i - 1]))
        zakresy.push([i, i + r.length]);
      i += r.length;
    }
  }
  if (!zakresy.length) return tekst;
  zakresy.sort((a, b) => a[0] - b[0]);
  const out: ReactNode[] = [];
  let poz = 0;
  for (const [a, b] of zakresy) {
    if (a < poz) continue;
    out.push(tekst.slice(poz, a));
    out.push(
      <mark
        key={a}
        className="rounded bg-amber-200/70 px-0.5 text-inherit dark:bg-amber-400/30"
      >
        {tekst.slice(a, b)}
      </mark>,
    );
    poz = b;
  }
  out.push(tekst.slice(poz));
  return out;
}

const KOLORY = [
  "#16a34a",
  "#a16207",
  "#0891b2",
  "#ca8a04",
  "#2563eb",
  "#ea580c",
  "#db2777",
  "#7c3aed",
  "#0d9488",
  "#dc2626",
  "#4f46e5",
  "#059669",
  "#9333ea",
  "#0284c7",
  "#c026d3",
  "#64748b",
  "#e11d48",
  "#0369a1",
  "#65a30d",
  "#b45309",
  "#475569",
  "#6d28d9",
];

const kolorSekcji = (s: string) =>
  KOLORY[(s.charCodeAt(0) - 65) % KOLORY.length];

const KLUCZ = "fl_pkd_lista";

export default function WyszukiwarkaPkd() {
  const [dane, setDane] = useState<Dane | null>(null);
  const [q, setQ] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [rozwiniety, setRozwiniety] = useState<string | null>(null);
  const [sekcja, setSekcja] = useState<string | null>(null);
  const [ile, setIle] = useState(12);
  const [dni, setDni] = useState<number | null>(null);
  const [skopiowano, setSkopiowano] = useState<string | null>(null);
  const start = useRef(false);
  const pole = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/dane/pkd-2025.json")
      .then((r) => r.json())
      .then(setDane)
      .catch(() => setDane(null));
    try {
      const z = JSON.parse(localStorage.getItem(KLUCZ) ?? "[]");
      if (Array.isArray(z)) setLista(z.filter((x) => typeof x === "string"));
    } catch {
      /* pusta lista */
    }
    const p = new URLSearchParams(location.search).get("q");
    if (p) setQ(p);
    setDni(Math.ceil((TERMIN - Date.now()) / 86400000));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KLUCZ, JSON.stringify(lista));
    } catch {
      /* bez zapisu */
    }
  }, [lista]);

  const kody = useMemo(() => {
    if (!dane) return null;
    const wstecz: Record<string, { k: string; jeden: boolean }[]> = {};
    for (const [stary, nowe] of Object.entries(dane.st)) {
      for (const [nowy, jeden] of nowe) {
        (wstecz[nowy] ??= []).push({ k: stary, jeden: jeden === 1 });
      }
    }
    const mapa = new Map<string, Kod>();
    for (const [k, n, d, s] of dane.p) {
      mapa.set(k, {
        k,
        n,
        d,
        s,
        nn: slowa(n),
        nd: slowa(d),
        dawne: wstecz[k] ?? [],
      });
    }
    return mapa;
  }, [dane]);

  const wynik = useMemo(() => {
    const pusty = {
      tryb: "pusty" as const,
      hasla: [] as Haslo[],
      lista: [] as { kod: Kod; haslo?: string }[],
      rdzenie: [] as string[],
      stary: null as null | { k: string; nowe: [string, number][] },
    };
    if (!kody || !dane) return pusty;
    const t = q.trim();
    if (!t) return pusty;

    const kod = jakoKod(t);
    if (kod) {
      const stary =
        kod.pelny && dane.st[kod.k] ? { k: kod.k, nowe: dane.st[kod.k] } : null;
      const nowe = [...kody.values()].filter((x) => x.k.startsWith(kod.k));
      const zeStarych = Object.keys(dane.st)
        .filter((s) => !kod.pelny && s.startsWith(kod.k))
        .flatMap((s) => dane.st[s].map(([n]) => n));
      const kolejnosc = [
        ...(stary ? stary.nowe.map(([n]) => n) : []),
        ...nowe.map((x) => x.k),
        ...zeStarych,
      ];
      const widziane = new Set<string>();
      const lista = kolejnosc
        .filter((k) => !widziane.has(k) && widziane.add(k))
        .map((k) => kody.get(k))
        .filter((x): x is Kod => !!x)
        .map((kod): { kod: Kod; haslo?: string } => ({ kod }));
      return { ...pusty, tryb: "kod" as const, lista, stary };
    }

    const tokeny = norm(t)
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 1 && !STOP.has(w));
    if (!tokeny.length) return pusty;
    const rdzenie = tokeny.map(rdzen);

    const hasla = HASLA.filter((h) => {
      const tekst = slowa(h.n + " " + h.t);
      return rdzenie.every((r) => tekst.includes(" " + r));
    });

    const pelne: { kod: Kod; pkt: number }[] = [];
    const czesciowe: { kod: Kod; pkt: number }[] = [];
    for (const kod of kody.values()) {
      let pkt = 0;
      let brak = 0;
      for (const r of rdzenie) {
        if (kod.nn.includes(" " + r)) pkt += 10;
        else if (kod.nd.includes(" " + r)) pkt += 3;
        else brak++;
      }
      if (!pkt) continue;
      if (!brak) pelne.push({ kod, pkt: pkt - kod.n.length / 200 });
      else czesciowe.push({ kod, pkt: pkt - brak * 4 });
    }
    const tekstowe = (pelne.length ? pelne : czesciowe).sort(
      (a, b) => b.pkt - a.pkt,
    );

    const widziane = new Set<string>();
    const lista: { kod: Kod; haslo?: string }[] = [];
    for (const h of hasla) {
      for (const k of h.kody) {
        const kod = kody.get(k);
        if (kod && !widziane.has(k)) {
          widziane.add(k);
          lista.push({ kod, haslo: h.n });
        }
      }
    }
    for (const { kod } of tekstowe) {
      if (!widziane.has(kod.k)) {
        widziane.add(kod.k);
        lista.push({ kod });
      }
    }
    return { ...pusty, tryb: "tekst" as const, hasla, lista, rdzenie };
  }, [q, kody, dane]);

  useEffect(() => {
    setIle(12);
    setRozwiniety(null);
  }, [q]);

  function wpisz(v: string) {
    setQ(v);
    setSekcja(null);
    if (!start.current && v.trim()) {
      start.current = true;
      zglosZdarzenie("narzedzie_start");
    }
  }

  function przelacz(k: string) {
    setLista((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]));
    if (!lista.includes(k)) zglosZdarzenie("pkd_dodaj");
  }

  function glowny(k: string) {
    setLista((l) => [k, ...l.filter((x) => x !== k)]);
  }

  async function kopiuj(tekst: string, id: string) {
    try {
      await navigator.clipboard.writeText(tekst);
      setSkopiowano(id);
      setTimeout(() => setSkopiowano((s) => (s === id ? null : s)), 1600);
      zglosZdarzenie("pkd_kopiuj");
    } catch {
      /* brak schowka */
    }
  }

  const tekstListy = kody
    ? lista
        .map((k, i) => {
          const x = kody.get(k);
          return `${k} ${x?.n ?? ""}${i === 0 ? " (przeważający)" : ""}`;
        })
        .join("\n")
    : "";

  const sekcjaKody =
    sekcja && kody ? [...kody.values()].filter((x) => x.s === sekcja) : null;

  function karta(kod: Kod, haslo?: string) {
    const naLiscie = lista.includes(kod.k);
    const otwarta = rozwiniety === kod.k;
    const jedenDoJeden = wynik.stary?.nowe.find(([n]) => n === kod.k);
    return (
      <li
        key={kod.k}
        className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-accent/40 dark:border-gray-800 dark:bg-gray-950"
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white"
            style={{ background: kolorSekcji(kod.s) }}
            title={dane?.s[kod.s]}
          >
            {kod.s}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <button
                type="button"
                onClick={() => kopiuj(kod.k, kod.k)}
                className="font-mono text-lg font-semibold tracking-tight text-gray-900 hover:text-accent dark:text-white"
                title="Kopiuj kod"
              >
                {kod.k}
              </button>
              {skopiowano === kod.k && (
                <span className="text-xs text-emerald-600">skopiowano</span>
              )}
              {haslo && (
                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                  {haslo}
                </span>
              )}
              {jedenDoJeden && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    jedenDoJeden[1]
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                  }`}
                >
                  {jedenDoJeden[1] ? "odpowiednik 1:1" : "odpowiada części"}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm font-medium text-gray-800 dark:text-gray-200">
              {podswietl(kod.n, wynik.rdzenie)}
            </p>
            {kod.d && (
              <p
                className={`mt-1 text-sm text-gray-600 dark:text-gray-400 ${
                  otwarta ? "" : "line-clamp-2"
                }`}
              >
                {podswietl(kod.d, wynik.rdzenie)}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
              {kod.d && kod.d.length > 140 && (
                <button
                  type="button"
                  onClick={() => setRozwiniety(otwarta ? null : kod.k)}
                  className="text-accent hover:underline"
                >
                  {otwarta ? "Zwiń" : "Co obejmuje"}
                </button>
              )}
              {kod.dawne.length > 0 && (
                <span>
                  Dawniej PKD 2007:{" "}
                  {kod.dawne.slice(0, 4).map((d, i) => (
                    <span key={d.k}>
                      {i > 0 && ", "}
                      <button
                        type="button"
                        onClick={() => wpisz(d.k)}
                        className="font-mono hover:text-accent"
                      >
                        {d.k}
                      </button>
                    </span>
                  ))}
                  {kod.dawne.length > 4 && ` i ${kod.dawne.length - 4} inne`}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => przelacz(kod.k)}
            aria-pressed={naLiscie}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
              naLiscie
                ? "border-accent bg-accent text-white"
                : "border-gray-300 text-gray-700 hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
            }`}
          >
            {naLiscie ? "Dodany" : "Dodaj"}
          </button>
        </div>
      </li>
    );
  }

  const pokazane = wynik.lista.slice(0, ile);

  return (
    <div className="mx-auto max-w-5xl">
      {dni !== null && dni > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-900/20 dark:text-amber-200">
          <span className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-amber-500 px-2 text-lg font-bold tabular-nums text-white">
            {dni}
          </span>
          <span className="flex-1">
            {dni === 1 ? "Został 1 dzień" : `Zostało ${dni} dni`}, żeby samemu
            zmienić kody na PKD 2025 w CEIDG albo KRS. Od 1 stycznia przepisze
            je urząd według klucza, a gdy stary kod ma kilka odpowiedników, może
            wybrać nie ten, który pasuje.
          </span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <label htmlFor="pkd-q" className="sr-only">
            Czym się zajmujesz albo stary kod PKD
          </label>
          <div className="relative">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="pkd-q"
              ref={pole}
              value={q}
              onChange={(e) => wpisz(e.target.value)}
              placeholder="np. strony internetowe, kosmetyczka albo 62.01.Z"
              autoComplete="off"
              enterKeyHint="search"
              className="w-full rounded-2xl border border-gray-300 bg-white py-4 pl-12 pr-12 text-base shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 dark:border-gray-700 dark:bg-gray-950"
            />
            {q && (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  pole.current?.focus();
                }}
                aria-label="Wyczyść"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {POPULARNE.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => wpisz(p)}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                  q === p
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-6" aria-live="polite">
            {!dane && (
              <p className="text-sm text-gray-500">
                Wczytuję 718 kodów PKD 2025…
              </p>
            )}

            {dane && wynik.tryb === "kod" && wynik.stary && (
              <p className="mb-3 text-sm text-gray-700 dark:text-gray-300">
                Stary kod <strong className="font-mono">{wynik.stary.k}</strong>{" "}
                {wynik.stary.nowe.length === 1
                  ? wynik.stary.nowe[0][0] === wynik.stary.k
                    ? "w PKD 2025 ma ten sam numer."
                    : "ma w PKD 2025 jeden odpowiednik."
                  : `rozpada się w PKD 2025 na ${wynik.stary.nowe.length} kody. Wybierz te, które naprawdę wykonujesz.`}
              </p>
            )}

            {dane &&
              wynik.hasla
                .filter((h) => h.uwaga)
                .map((h) => (
                  <p
                    key={h.n}
                    className="mb-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-900 dark:bg-sky-900/20 dark:text-sky-200"
                  >
                    {h.uwaga}
                  </p>
                ))}

            {dane && wynik.tryb !== "pusty" && (
              <>
                <p className="mb-3 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {wynik.lista.length
                    ? `${wynik.lista.length} ${
                        wynik.lista.length === 1
                          ? "kod"
                          : wynik.lista.length % 10 >= 2 &&
                              wynik.lista.length % 10 <= 4 &&
                              (wynik.lista.length % 100 < 10 ||
                                wynik.lista.length % 100 >= 20)
                            ? "kody"
                            : "kodów"
                      }`
                    : "Brak kodu. Opisz działalność inaczej, np. jednym słowem."}
                </p>
                <ul className="space-y-3">
                  {pokazane.map((w) => karta(w.kod, w.haslo))}
                </ul>
                {wynik.lista.length > ile && (
                  <button
                    type="button"
                    onClick={() => setIle((i) => i + 24)}
                    className="mt-4 w-full rounded-xl border border-gray-200 py-2.5 text-sm text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
                  >
                    Pokaż więcej ({wynik.lista.length - ile})
                  </button>
                )}
              </>
            )}

            {dane && wynik.tryb === "pusty" && (
              <div>
                <p className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                  Albo przejrzyj 22 sekcje PKD 2025
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {Object.entries(dane.s).map(([s, nazwa]) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSekcja(sekcja === s ? null : s)}
                      className={`flex items-start gap-2 rounded-lg border p-2.5 text-left text-xs transition-colors ${
                        sekcja === s
                          ? "border-accent bg-accent/5"
                          : "border-gray-200 hover:border-accent/50 dark:border-gray-800"
                      }`}
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[11px] font-bold text-white"
                        style={{ background: kolorSekcji(s) }}
                      >
                        {s}
                      </span>
                      <span className="line-clamp-3 text-gray-700 first-letter:uppercase dark:text-gray-300">
                        {nazwa.charAt(0) + nazwa.slice(1).toLowerCase()}
                      </span>
                    </button>
                  ))}
                </div>
                {sekcjaKody && (
                  <ul className="mt-4 space-y-3">
                    {sekcjaKody.slice(0, ile).map((kod) => karta(kod))}
                    {sekcjaKody.length > ile && (
                      <li>
                        <button
                          type="button"
                          onClick={() => setIle((i) => i + 24)}
                          className="w-full rounded-xl border border-gray-200 py-2.5 text-sm text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
                        >
                          Pokaż więcej ({sekcjaKody.length - ile})
                        </button>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Twoje kody do wniosku
            </p>
            {lista.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Kliknij „Dodaj” przy kodzie. Pierwszy na liście to kod
                przeważający, resztę wpisujesz jako dodatkowe, bez limitu.
              </p>
            ) : (
              <>
                <ol className="mt-3 space-y-2">
                  {lista.map((k, i) => (
                    <li key={k} className="flex items-start gap-2 text-sm">
                      <button
                        type="button"
                        onClick={() => glowny(k)}
                        title={
                          i === 0
                            ? "Kod przeważający"
                            : "Ustaw jako przeważający"
                        }
                        className={`mt-0.5 text-base leading-none ${
                          i === 0
                            ? "text-amber-500"
                            : "text-gray-300 hover:text-amber-500 dark:text-gray-600"
                        }`}
                      >
                        ★
                      </button>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono font-semibold text-gray-900 dark:text-white">
                          {k}
                        </span>
                        {i === 0 && (
                          <span className="ml-1.5 text-xs text-amber-600 dark:text-amber-400">
                            przeważający
                          </span>
                        )}
                        <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                          {kody?.get(k)?.n}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => przelacz(k)}
                        aria-label={`Usuń ${k}`}
                        className="text-gray-400 hover:text-red-500"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  onClick={() => kopiuj(tekstListy, "lista")}
                  className="mt-3 w-full rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                >
                  {skopiowano === "lista" ? "Skopiowano" : "Kopiuj listę"}
                </button>
                <div className="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-3 dark:bg-accent/10">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    Kody są. Teraz klienci.
                  </p>
                  <p className="mt-1 text-xs text-gray-700 dark:text-gray-300">
                    Strona do 5 podstron z formularzem w 2 dni: 1 050 zł netto,
                    hosting w cenie.
                  </p>
                  <a
                    href="/strony-www?utm_source=narzedzie&utm_campaign=wyszukiwarka-pkd"
                    onClick={() => zglosZdarzenie("klik_po_wyniku")}
                    className="btn-primary mt-2 inline-block text-sm"
                  >
                    Zobacz swoją stronę
                  </a>
                </div>
              </>
            )}
          </div>
          <p className="mt-3 px-1 text-xs text-gray-500 dark:text-gray-400">
            Dane: Klasyfikacja PKD 2025, GUS. Wyjaśnienia skrócone; pełny opis
            podklasy jest w wyjaśnieniach GUS.
          </p>
        </aside>
      </div>
    </div>
  );
}
