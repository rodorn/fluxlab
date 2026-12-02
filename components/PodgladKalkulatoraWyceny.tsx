"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type W = Record<string, number>;
type Param =
  | {
      id: string;
      typ: "suwak";
      etykieta: string;
      min: number;
      max: number;
      krok: number;
      jedn: string;
      dom: number;
    }
  | {
      id: string;
      typ: "wybor";
      etykieta: string;
      opcje: { nazwa: string; v: number }[];
      dom: number;
    };
type Pozycja = {
  nazwa: string;
  opis: string | ((w: W) => string);
  cena: (w: W) => number;
};
type Branza = {
  id: string;
  nazwa: string;
  ikona: string;
  firma: string;
  adres: string;
  tytul: string;
  lead: string;
  punkty: string[];
  tlo: string;
  akcent: string;
  sumaEtykieta: string;
  parametry: Param[];
  pozycje: Pozycja[];
  domyslne: number[];
  fakty: (w: W, wyb: boolean[], suma: number) => [string, string][];
};

const zl = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`;
const liczba = (n: number) =>
  n.toLocaleString("pl-PL", { maximumFractionDigits: 1 });

const MOCE = [2.5, 3.5, 5, 7.1];
const CENA_KLIMY: Record<number, number> = {
  2.5: 2900,
  3.5: 3400,
  5: 4700,
  7.1: 6400,
};
const moc = (w: W) => MOCE.find((m) => m >= w.pow * 0.1 * w.slonce) ?? 7.1;
const sciany = (w: W) => Math.round(w.pow * w.wys * 1.05);

const BRANZE: Branza[] = [
  {
    id: "dachy",
    nazwa: "Dachy",
    ikona: "🏠",
    firma: "Dachy Kowalski",
    adres: "dachy-kowalski.pl/wycena",
    tytul: "Wycena dachu w minutę",
    lead: "Podaj metraż i miasto, zaznacz prace. Cenę widzisz od razu, bez czekania na telefon.",
    punkty: [
      "Ceny netto, bez ukrytych kosztów",
      "Odpowiedź w ciągu jednego dnia roboczego",
    ],
    tlo: "linear-gradient(150deg,#0f172a 0%,#1e1b4b 55%,#4338ca 100%)",
    akcent: "#4f46e5",
    sumaEtykieta: "Razem netto",
    parametry: [
      {
        id: "pow",
        typ: "suwak",
        etykieta: "Powierzchnia dachu",
        min: 40,
        max: 300,
        krok: 5,
        jedn: "m²",
        dom: 120,
      },
      {
        id: "kat",
        typ: "wybor",
        etykieta: "Nachylenie",
        opcje: [
          { nazwa: "Płaski", v: 1 },
          { nazwa: "Średni", v: 1.1 },
          { nazwa: "Stromy", v: 1.25 },
        ],
        dom: 1,
      },
      {
        id: "miasto",
        typ: "wybor",
        etykieta: "Lokalizacja",
        opcje: [
          { nazwa: "Warszawa", v: 1.2 },
          { nazwa: "Kraków", v: 1.1 },
          { nazwa: "Poznań", v: 1.05 },
          { nazwa: "Inna lokalizacja", v: 1 },
        ],
        dom: 0,
      },
    ],
    pozycje: [
      {
        nazwa: "Przegląd dachu",
        opis: "Oględziny i raport ze zdjęciami",
        cena: (w) => 350 * w.miasto,
      },
      {
        nazwa: "Naprawa rynien",
        opis: "Wymiana uszkodzonych odcinków",
        cena: (w) => 8 * w.pow * w.miasto * w.kat,
      },
      {
        nazwa: "Wymiana obróbek blacharskich",
        opis: "Kominy, okna dachowe, wiatrownice",
        cena: (w) => 15 * w.pow * w.miasto * w.kat,
      },
      {
        nazwa: "Malowanie dachu",
        opis: "Czyszczenie i dwie warstwy farby",
        cena: (w) => 35 * w.pow * w.miasto * w.kat,
      },
    ],
    domyslne: [0, 1],
    fakty: (w, wyb) => [
      [
        "Czas prac",
        `${Math.max(1, Math.ceil((w.pow / (wyb[3] ? 60 : 150)) * w.kat))} dni`,
      ],
      wyb[3]
        ? ["Farba", `${Math.ceil(w.pow * 0.25)} l`]
        : ["Ekipa", w.pow > 180 ? "3 dekarzy" : "2 dekarzy"],
      ["Gwarancja", "5 lat"],
    ],
  },
  {
    id: "klima",
    nazwa: "Klimatyzacja",
    ikona: "❄️",
    firma: "Klima Nowak",
    adres: "klima-nowak.pl/dobierz",
    tytul: "Dobierz klimatyzację w 30 sekund",
    lead: "Kalkulator sam dobiera moc urządzeń do metrażu i nasłonecznienia, a potem liczy montaż.",
    punkty: ["Moc dobrana jak przy wizji lokalnej", "Montaż nawet w 3 dni"],
    tlo: "linear-gradient(150deg,#031b2b 0%,#064663 55%,#0ea5e9 100%)",
    akcent: "#0284c7",
    sumaEtykieta: "Razem netto",
    parametry: [
      {
        id: "pokoje",
        typ: "suwak",
        etykieta: "Pomieszczenia",
        min: 1,
        max: 5,
        krok: 1,
        jedn: "",
        dom: 2,
      },
      {
        id: "pow",
        typ: "suwak",
        etykieta: "Metraż pokoju",
        min: 10,
        max: 60,
        krok: 2,
        jedn: "m²",
        dom: 22,
      },
      {
        id: "slonce",
        typ: "wybor",
        etykieta: "Nasłonecznienie",
        opcje: [
          { nazwa: "Północ", v: 0.9 },
          { nazwa: "Typowe", v: 1 },
          { nazwa: "Południe, poddasze", v: 1.3 },
        ],
        dom: 1,
      },
      {
        id: "bud",
        typ: "wybor",
        etykieta: "Budynek",
        opcje: [
          { nazwa: "Mieszkanie", v: 1 },
          { nazwa: "Dom", v: 1.08 },
          { nazwa: "Biuro", v: 1.15 },
        ],
        dom: 0,
      },
    ],
    pozycje: [
      {
        nazwa: "Klimatyzatory ścienne",
        opis: (w) => `${w.pokoje} × ${liczba(moc(w))} kW, klasa A+++, Wi-Fi`,
        cena: (w) => w.pokoje * CENA_KLIMY[moc(w)] * w.bud,
      },
      {
        nazwa: "Montaż z uruchomieniem",
        opis: "Próba szczelności, protokół F-gaz",
        cena: (w) => w.pokoje * 950 * w.bud,
      },
      {
        nazwa: "Dłuższa trasa chłodnicza",
        opis: "Około 4 m ponad standard na pokój",
        cena: (w) => w.pokoje * 4 * 110,
      },
      {
        nazwa: "Pompka skroplin",
        opis: "Gdy nie ma odpływu grawitacyjnego",
        cena: (w) => w.pokoje * 420,
      },
      {
        nazwa: "Przegląd roczny",
        opis: "Czyszczenie i odgrzybianie",
        cena: (w) => w.pokoje * 250,
      },
    ],
    domyslne: [0, 1],
    fakty: (w) => [
      ["Dobrana moc", `${liczba(moc(w))} kW / pokój`],
      ["Prąd latem", `ok. ${zl(((w.pokoje * moc(w)) / 4) * 6 * 92 * 1.1)}`],
      ["Montaż", w.pokoje <= 2 ? "1 dzień" : "2 dni"],
    ],
  },
  {
    id: "sprzatanie",
    nazwa: "Sprzątanie",
    ikona: "✨",
    firma: "Lśni Sprzątanie",
    adres: "lsni-sprzatanie.pl/cennik",
    tytul: "Cena sprzątania od ręki",
    lead: "Metraż, częstotliwość i dodatki. Stałym klientom rabat liczy się sam.",
    punkty: [
      "Środki czystości w cenie",
      "Ta sama osoba przy stałym sprzątaniu",
    ],
    tlo: "linear-gradient(150deg,#022c22 0%,#065f46 55%,#10b981 100%)",
    akcent: "#059669",
    sumaEtykieta: "Za wizytę netto",
    parametry: [
      {
        id: "pow",
        typ: "suwak",
        etykieta: "Powierzchnia",
        min: 25,
        max: 250,
        krok: 5,
        jedn: "m²",
        dom: 70,
      },
      {
        id: "czest",
        typ: "wybor",
        etykieta: "Jak często",
        opcje: [
          { nazwa: "Jednorazowo", v: 1 },
          { nazwa: "Co 2 tygodnie −10%", v: 2 },
          { nazwa: "Co tydzień −20%", v: 4 },
        ],
        dom: 1,
      },
      {
        id: "zw",
        typ: "wybor",
        etykieta: "Zwierzęta",
        opcje: [
          { nazwa: "Brak", v: 1 },
          { nazwa: "Pies lub kot", v: 1.15 },
        ],
        dom: 0,
      },
    ],
    pozycje: [
      {
        nazwa: "Sprzątanie całego lokalu",
        opis: "Kuchnia, łazienki, podłogi, kurze",
        cena: (w) =>
          Math.max(180, w.pow * 4.5) *
          w.zw *
          (w.czest === 4 ? 0.8 : w.czest === 2 ? 0.9 : 1),
      },
      {
        nazwa: "Mycie okien",
        opis: (w) => `Około ${Math.ceil(w.pow / 12)} okien z ramami`,
        cena: (w) => Math.ceil(w.pow / 12) * 30,
      },
      {
        nazwa: "Lodówka i piekarnik",
        opis: "Mycie wnętrza i półek",
        cena: () => 140,
      },
      {
        nazwa: "Pranie kanapy",
        opis: "Ekstrakcyjnie, schnie w 4 godziny",
        cena: () => 220,
      },
      {
        nazwa: "Balkon lub taras",
        opis: "Zamiatanie, mycie barierek",
        cena: () => 90,
      },
    ],
    domyslne: [0, 1],
    fakty: (w, wyb, suma) => [
      [
        "Czas",
        `ok. ${liczba(Math.ceil((w.pow / 22 + (wyb[1] ? w.pow / 40 : 0) + (wyb[3] ? 1 : 0)) * 2) / 2)} h`,
      ],
      ["Ekipa", w.pow > 110 ? "2 osoby" : "1 osoba"],
      w.czest > 1
        ? ["Miesięcznie", zl(suma * w.czest)]
        : ["Termin", "od jutra"],
    ],
  },
  {
    id: "remont",
    nazwa: "Remonty",
    ikona: "🎨",
    firma: "Remonty Wiśniewski",
    adres: "remonty-wisniewski.pl/kalkulator",
    tytul: "Ile kosztuje remont mieszkania?",
    lead: "Z metrażu podłogi liczymy powierzchnię ścian, farbę i czas prac.",
    punkty: ["Materiały liczone co do litra", "Stała cena w umowie"],
    tlo: "linear-gradient(150deg,#2e1065 0%,#6b21a8 55%,#d946ef 100%)",
    akcent: "#9333ea",
    sumaEtykieta: "Robocizna netto",
    parametry: [
      {
        id: "pow",
        typ: "suwak",
        etykieta: "Powierzchnia mieszkania",
        min: 20,
        max: 150,
        krok: 5,
        jedn: "m²",
        dom: 50,
      },
      {
        id: "wys",
        typ: "wybor",
        etykieta: "Wysokość pokoi",
        opcje: [
          { nazwa: "2,5 m", v: 2.5 },
          { nazwa: "2,7 m", v: 2.7 },
          { nazwa: "3 m", v: 3 },
        ],
        dom: 1,
      },
      {
        id: "stan",
        typ: "wybor",
        etykieta: "Stan ścian",
        opcje: [
          { nazwa: "Dobry", v: 1 },
          { nazwa: "Średni", v: 1.2 },
          { nazwa: "Do wyrównania", v: 1.45 },
        ],
        dom: 1,
      },
    ],
    pozycje: [
      {
        nazwa: "Malowanie ścian i sufitów",
        opis: (w) => `${sciany(w) + w.pow} m², dwie warstwy`,
        cena: (w) => (sciany(w) + w.pow) * 16,
      },
      {
        nazwa: "Gładzie gipsowe",
        opis: (w) => `${sciany(w)} m² ścian, szlif`,
        cena: (w) => sciany(w) * 32 * w.stan,
      },
      {
        nazwa: "Panele podłogowe",
        opis: "Z podkładem i montażem",
        cena: (w) => w.pow * 70,
      },
      {
        nazwa: "Listwy przypodłogowe",
        opis: (w) => `Około ${Math.round(w.pow * 0.95)} mb`,
        cena: (w) => Math.round(w.pow * 0.95) * 28,
      },
      {
        nazwa: "Zabezpieczenie i sprzątanie",
        opis: "Folie, taśmy, wywóz gruzu",
        cena: () => 350,
      },
    ],
    domyslne: [0, 1],
    fakty: (w, wyb) => [
      ["Ściany i sufity", `${sciany(w) + w.pow} m²`],
      ["Farba", `${Math.ceil(((sciany(w) + w.pow) * 2) / 10)} l`],
      [
        "Czas",
        `${Math.max(2, Math.ceil((w.pow / 25) * (1 + (wyb[1] ? w.stan : 0) + (wyb[2] ? 0.5 : 0))))} dni`,
      ],
    ],
  },
  {
    id: "garaze",
    nazwa: "Garaże",
    ikona: "🚗",
    firma: "Garaże Zieliński",
    adres: "garaze-zielinski.pl/konfigurator",
    tytul: "Skonfiguruj garaż i poznaj cenę",
    lead: "Wymiary, dach, brama i dojazd. Kalkulator podpowiada też formalności.",
    punkty: ["Montaż w jeden dzień", "Transport naszym autem"],
    tlo: "linear-gradient(150deg,#1c1917 0%,#78350f 55%,#f59e0b 100%)",
    akcent: "#d97706",
    sumaEtykieta: "Razem netto",
    parametry: [
      {
        id: "szer",
        typ: "wybor",
        etykieta: "Szerokość",
        opcje: [
          { nazwa: "3 m", v: 3 },
          { nazwa: "4 m", v: 4 },
          { nazwa: "6 m, na 2 auta", v: 6 },
        ],
        dom: 0,
      },
      {
        id: "dl",
        typ: "suwak",
        etykieta: "Długość",
        min: 5,
        max: 8,
        krok: 0.5,
        jedn: "m",
        dom: 5.5,
      },
      {
        id: "dach",
        typ: "wybor",
        etykieta: "Dach",
        opcje: [
          { nazwa: "Spad w tył", v: 1 },
          { nazwa: "Dwuspadowy", v: 1.15 },
        ],
        dom: 0,
      },
      {
        id: "km",
        typ: "suwak",
        etykieta: "Dojazd",
        min: 0,
        max: 200,
        krok: 10,
        jedn: "km",
        dom: 30,
      },
    ],
    pozycje: [
      {
        nazwa: "Garaż blaszany, ocynk 0,7 mm",
        opis: (w) =>
          `${liczba(w.szer)} × ${liczba(w.dl)} m, ${liczba(w.szer * w.dl)} m²`,
        cena: (w) => w.szer * w.dl * 105 * w.dach,
      },
      {
        nazwa: "Blacha drewnopodobna",
        opis: "Złoty dąb lub orzech",
        cena: (w) => w.szer * w.dl * 26 * w.dach,
      },
      {
        nazwa: "Brama segmentowa z napędem",
        opis: (w) =>
          w.szer >= 6 ? "Szerokość 5 m, dwa piloty" : "Dwa piloty w zestawie",
        cena: (w) => (w.szer >= 6 ? 5200 : 3900),
      },
      {
        nazwa: "Drzwi boczne i okno",
        opis: "Z zamkiem patentowym",
        cena: () => 950,
      },
      {
        nazwa: "Transport i montaż",
        opis: (w) => `${w.km} km od bazy`,
        cena: (w) => 500 + w.km * 3,
      },
    ],
    domyslne: [0, 4],
    fakty: (w) => [
      ["Mieści", w.szer >= 6 ? "2 auta" : "1 auto"],
      ["Formalności", w.szer * w.dl <= 35 ? "zgłoszenie" : "pozwolenie"],
      ["Montaż", "1 dzień"],
    ],
  },
];

const startowe = (b: Branza) =>
  Object.fromEntries(b.parametry.map((p) => [p.id, p.dom]));

function Licznik({ wartosc }: { wartosc: number }) {
  const [v, setV] = useState(wartosc);
  const od = useRef(wartosc);
  useEffect(() => {
    const start = od.current;
    const t0 = performance.now();
    let r = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const e = 1 - Math.pow(1 - p, 3);
      const teraz = start + (wartosc - start) * e;
      od.current = teraz;
      setV(teraz);
      if (p < 1) r = requestAnimationFrame(krok);
    };
    r = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(r);
  }, [wartosc]);
  return <>{zl(v)}</>;
}

export default function PodgladKalkulatoraWyceny() {
  const [bi, setBi] = useState(0);
  const [stan, setStan] = useState(() =>
    BRANZE.map((b) => ({ par: startowe(b) as W, wyb: b.domyslne })),
  );
  const [wyslane, setWyslane] = useState(false);
  const b = BRANZE[bi];
  const { par, wyb } = stan[bi];
  const w: W = Object.fromEntries(
    b.parametry.map((p) => [
      p.id,
      p.typ === "suwak" ? par[p.id] : p.opcje[par[p.id]].v,
    ]),
  );
  const ceny = b.pozycje.map((p) => p.cena(w));
  const suma = wyb.reduce((s, i) => s + ceny[i], 0);
  const zazn = b.pozycje.map((_, i) => wyb.includes(i));
  const fakty = b.fakty(w, zazn, suma);

  const zmien = (nowy: Partial<{ par: W; wyb: number[] }>) => {
    setWyslane(false);
    setStan((s) => s.map((x, i) => (i === bi ? { ...x, ...nowy } : x)));
  };
  const przelacz = (i: number) =>
    zmien({
      wyb: wyb.includes(i) ? wyb.filter((x) => x !== i) : [...wyb, i].sort(),
    });

  return (
    <section
      aria-labelledby="podglad-kalkulatora"
      className="relative"
      style={{ "--ak": b.akcent } as CSSProperties}
    >
      <style>{`@keyframes kwIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
      <h2
        id="podglad-kalkulatora"
        className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl"
      >
        Tak wygląda to na stronie Twojej firmy
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
        Wybierz branżę, przesuń suwaki i zaznacz usługi. Każda branża liczy z
        innych danych: metrażu, mocy, częstotliwości, wymiarów. To podgląd na
        przykładowych cenach, nic nie wysyłamy. W abonamencie ustawiasz własne
        parametry i stawki.
      </p>

      <div
        role="tablist"
        aria-label="Branża"
        className="mt-6 flex flex-wrap gap-2"
      >
        {BRANZE.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={bi === i}
            onClick={() => {
              setWyslane(false);
              setBi(i);
            }}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              bi === i
                ? "border-transparent text-white shadow-lg"
                : "border-gray-200 bg-white text-gray-700 hover:-translate-y-0.5 hover:shadow dark:border-white/15 dark:bg-white/5 dark:text-gray-200"
            }`}
            style={bi === i ? { background: x.tlo } : undefined}
          >
            <span aria-hidden>{x.ikona}</span>
            {x.nazwa}
          </button>
        ))}
      </div>

      <div className="relative mt-4">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 opacity-60 blur-3xl transition-all duration-700"
          style={{
            background: `radial-gradient(40% 50% at 15% 30%, ${b.akcent}99, transparent 70%), radial-gradient(40% 50% at 85% 75%, rgba(16,185,129,.35), transparent 70%)`,
          }}
        />
        <div
          className="overflow-hidden rounded-2xl border border-white/15 bg-white ring-1 ring-black/5 transition-shadow duration-700"
          style={{ boxShadow: `0 30px 80px -20px ${b.akcent}8c` }}
        >
          <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-100 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span
              key={b.id}
              className="flex-1 animate-[kwIn_0.4s_ease-out] truncate rounded-md bg-white px-3 py-1 text-center text-xs text-gray-500"
            >
              🔒 {b.adres}
            </span>
          </div>

          <div
            key={b.id}
            className="grid animate-[kwIn_0.45s_ease-out] grid-cols-[minmax(0,1fr)] md:grid-cols-[1fr_1.35fr]"
          >
            <div
              className="relative flex flex-col justify-between gap-8 overflow-hidden p-7 text-white sm:p-9"
              style={{ background: b.tlo }}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-2xl"
                style={{
                  background: "radial-gradient(circle,#ffffff,transparent 70%)",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full opacity-30 blur-2xl"
                style={{
                  background: "radial-gradient(circle,#34d399,transparent 70%)",
                }}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg ring-1 ring-white/25 backdrop-blur"
                  aria-hidden
                >
                  {b.ikona}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
                  {b.firma}
                </span>
              </div>
              <div className="relative">
                <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                  {b.tytul}
                </h3>
                <p className="mt-3 max-w-xs text-sm text-white/85">{b.lead}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-white/90">
                  {b.punkty.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400/90 text-[10px] font-bold text-emerald-950"
                        aria-hidden
                      >
                        ✓
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="relative divide-y divide-white/10 rounded-xl bg-white/10 px-4 py-1 ring-1 ring-white/15 backdrop-blur">
                {fakty.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-3 py-2"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-white/65">
                      {k}
                    </dt>
                    <dd className="text-sm font-bold tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-gradient-to-b from-white to-slate-50 p-6 text-gray-900 sm:p-8">
              <div className="grid gap-x-6 gap-y-4 lg:grid-cols-2">
                {b.parametry.map((p) =>
                  p.typ === "suwak" ? (
                    <div key={p.id}>
                      <div className="flex items-end justify-between">
                        <p className="text-sm font-semibold text-gray-500">
                          {p.etykieta}
                        </p>
                        <p className="whitespace-nowrap text-xl font-extrabold tabular-nums text-[var(--ak)]">
                          {liczba(par[p.id])}
                          {p.jedn && ` ${p.jedn}`}
                        </p>
                      </div>
                      <input
                        type="range"
                        min={p.min}
                        max={p.max}
                        step={p.krok}
                        value={par[p.id]}
                        onChange={(e) =>
                          zmien({
                            par: { ...par, [p.id]: Number(e.target.value) },
                          })
                        }
                        aria-label={p.etykieta}
                        className="mt-2 w-full accent-[var(--ak)]"
                      />
                    </div>
                  ) : (
                    <div key={p.id}>
                      <p className="text-sm font-semibold text-gray-500">
                        {p.etykieta}
                      </p>
                      <div
                        className="mt-2 flex flex-wrap gap-1.5"
                        role="radiogroup"
                        aria-label={p.etykieta}
                      >
                        {p.opcje.map((o, i) => (
                          <button
                            key={o.nazwa}
                            type="button"
                            role="radio"
                            aria-checked={par[p.id] === i}
                            onClick={() =>
                              zmien({ par: { ...par, [p.id]: i } })
                            }
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                              par[p.id] === i
                                ? "border-[var(--ak)] bg-[var(--ak)] text-white shadow"
                                : "border-gray-300 bg-white text-gray-700 hover:border-[var(--ak)]"
                            }`}
                          >
                            {o.nazwa}
                          </button>
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </div>

              <p className="mt-5 text-sm font-semibold text-gray-500">Zakres</p>
              <div className="mt-2 space-y-2" role="group" aria-label="Usługi">
                {b.pozycje.map((p, i) => {
                  const on = zazn[i];
                  return (
                    <button
                      key={p.nazwa}
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => przelacz(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition-all duration-200 ${
                        on
                          ? "border-[var(--ak)] bg-[color-mix(in_srgb,var(--ak)_7%,white)] shadow-md ring-1 ring-[var(--ak)]"
                          : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-[var(--ak)] hover:shadow-md"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-all ${
                          on
                            ? "scale-110 border-[var(--ak)] bg-[var(--ak)] text-white"
                            : "border-gray-300 text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-gray-900">
                          {p.nazwa}
                        </span>
                        <span className="block truncate text-xs text-gray-500">
                          {typeof p.opis === "function" ? p.opis(w) : p.opis}
                        </span>
                      </span>
                      <span
                        className={`whitespace-nowrap text-sm font-bold tabular-nums ${on ? "text-[var(--ak)]" : "text-gray-700"}`}
                      >
                        {zl(ceny[i])}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-gray-900 px-5 py-4 text-white shadow-lg">
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                  <div>
                    <p className="whitespace-nowrap text-xs uppercase tracking-wider text-gray-400">
                      {b.sumaEtykieta}
                    </p>
                    <p
                      className="whitespace-nowrap text-3xl font-extrabold tabular-nums"
                      aria-live="polite"
                    >
                      <Licznik wartosc={suma} />
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      lub 12 × {zl(suma / 12)}, raty 0%
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!wyb.length}
                    onClick={() => setWyslane(true)}
                    className="shrink-0 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-40"
                    style={{ background: b.tlo }}
                  >
                    {wyslane ? "Wysłano (przykład) ✓" : "Poproś o wycenę"}
                  </button>
                </div>
                <div
                  className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10"
                  aria-hidden
                >
                  {wyb.map((i, k) => (
                    <span
                      key={i}
                      title={b.pozycje[i].nazwa}
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${suma ? (ceny[i] / suma) * 100 : 0}%`,
                        background: b.akcent,
                        opacity: 1 - k * 0.18,
                        marginLeft: k ? 2 : 0,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
