"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Sezon = "niski" | "sredni" | "wysoki";
type Termin = {
  id: string;
  data: string;
  cena: number;
  sezon: Sezon;
  wolne: number;
  staraCena?: number;
  etykieta?: string;
};
type Wycieczka = {
  id: string;
  nazwa: string;
  krotka: string;
  kraj: string;
  dni: number;
  transport: string;
  hotel: string;
  wyzywienie: string;
  miejsca: number;
  doplata1os: number;
  dodatek: { nazwa: string; cena: number };
  kolor: {
    kropka: string;
    ramka: string;
    tekst: string;
    ring: string;
    gradient: string;
  };
  terminy: Termin[];
};

const tm = (
  wid: string,
  data: string,
  cena: number,
  sezon: Sezon,
  wolne: number,
  extra: Partial<Termin> = {},
): Termin => ({
  id: `${wid}-${data}`,
  data,
  cena,
  sezon,
  wolne,
  ...extra,
});

const WYCIECZKI: Wycieczka[] = [
  {
    id: "lizbona",
    nazwa: "Lizbona i Sintra",
    krotka: "Lizbona",
    kraj: "Portugalia",
    dni: 7,
    transport: "samolot z Warszawy",
    hotel: "hotel 3* w centrum",
    wyzywienie: "śniadania",
    miejsca: 12,
    doplata1os: 890,
    dodatek: { nazwa: "Wycieczka do Fatimy", cena: 190 },
    kolor: {
      kropka: "bg-amber-500",
      ramka: "border-l-amber-500",
      tekst: "text-amber-700 dark:text-amber-300",
      ring: "ring-amber-500",
      gradient: "from-amber-400 via-orange-500 to-rose-500",
    },
    terminy: [
      tm("lizbona", "2027-05-08", 3490, "niski", 12),
      tm("lizbona", "2027-05-15", 3690, "niski", 6),
      tm("lizbona", "2027-05-27", 4490, "wysoki", 0, {
        etykieta: "Boże Ciało",
      }),
      tm("lizbona", "2027-06-05", 3790, "sredni", 8, {
        staraCena: 4290,
        etykieta: "first minute",
      }),
      tm("lizbona", "2027-06-12", 3990, "sredni", 3),
      tm("lizbona", "2027-06-26", 4690, "wysoki", 10),
    ],
  },
  {
    id: "zakopane",
    nazwa: "Zakopane i Tatry",
    krotka: "Tatry",
    kraj: "Polska",
    dni: 4,
    transport: "autokar z Warszawy",
    hotel: "pensjonat pod Gubałówką",
    wyzywienie: "śniadania i obiadokolacje",
    miejsca: 30,
    doplata1os: 290,
    dodatek: { nazwa: "Termy Chochołowskie", cena: 129 },
    kolor: {
      kropka: "bg-emerald-500",
      ramka: "border-l-emerald-500",
      tekst: "text-emerald-700 dark:text-emerald-300",
      ring: "ring-emerald-500",
      gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    },
    terminy: [
      tm("zakopane", "2027-05-06", 990, "niski", 24),
      tm("zakopane", "2027-05-13", 1090, "niski", 17),
      tm("zakopane", "2027-05-27", 1490, "wysoki", 2, {
        etykieta: "Boże Ciało",
      }),
      tm("zakopane", "2027-06-03", 1190, "sredni", 21),
      tm("zakopane", "2027-06-17", 1290, "sredni", 9),
      tm("zakopane", "2027-06-24", 1390, "wysoki", 14),
    ],
  },
  {
    id: "rzym",
    nazwa: "Rzym i Watykan",
    krotka: "Rzym",
    kraj: "Włochy",
    dni: 5,
    transport: "samolot z Krakowa",
    hotel: "hotel 3* przy dworcu Termini",
    wyzywienie: "śniadania",
    miejsca: 16,
    doplata1os: 690,
    dodatek: { nazwa: "Muzea Watykańskie bez kolejki", cena: 210 },
    kolor: {
      kropka: "bg-rose-500",
      ramka: "border-l-rose-500",
      tekst: "text-rose-700 dark:text-rose-300",
      ring: "ring-rose-500",
      gradient: "from-rose-400 via-fuchsia-500 to-indigo-500",
    },
    terminy: [
      tm("rzym", "2027-05-04", 2490, "niski", 3),
      tm("rzym", "2027-05-18", 2690, "niski", 11),
      tm("rzym", "2027-06-01", 2890, "sredni", 16),
      tm("rzym", "2027-06-15", 3190, "sredni", 7),
      tm("rzym", "2027-06-29", 3390, "wysoki", 0),
    ],
  },
  {
    id: "chorwacja",
    nazwa: "Chorwacja, Makarska",
    krotka: "Makarska",
    kraj: "Chorwacja",
    dni: 10,
    transport: "autokar z Katowic",
    hotel: "hotel 4* przy plaży",
    wyzywienie: "all inclusive",
    miejsca: 24,
    doplata1os: 1290,
    dodatek: { nazwa: "Rejs na wyspę Brač", cena: 240 },
    kolor: {
      kropka: "bg-sky-500",
      ramka: "border-l-sky-500",
      tekst: "text-sky-700 dark:text-sky-300",
      ring: "ring-sky-500",
      gradient: "from-sky-400 via-blue-500 to-indigo-600",
    },
    terminy: [
      tm("chorwacja", "2027-05-29", 3290, "niski", 18, {
        staraCena: 3690,
        etykieta: "first minute",
      }),
      tm("chorwacja", "2027-06-05", 3590, "sredni", 20),
      tm("chorwacja", "2027-06-12", 3890, "sredni", 4),
      tm("chorwacja", "2027-06-19", 4290, "wysoki", 15),
      tm("chorwacja", "2027-06-26", 4890, "wysoki", 22),
    ],
  },
];

const SEZONY: Record<
  Sezon,
  {
    nazwa: string;
    komorka: string;
    cena: string;
    plakietka: string;
    kropka: string;
  }
> = {
  niski: {
    nazwa: "niski sezon",
    komorka:
      "border-emerald-300/90 bg-emerald-50/90 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50",
    cena: "text-emerald-700 dark:text-emerald-300",
    plakietka:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200",
    kropka: "bg-emerald-500",
  },
  sredni: {
    nazwa: "sezon",
    komorka:
      "border-sky-300/90 bg-sky-50/90 hover:bg-sky-100 dark:border-sky-700/70 dark:bg-sky-950/40 dark:hover:bg-sky-900/50",
    cena: "text-sky-700 dark:text-sky-300",
    plakietka: "bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200",
    kropka: "bg-sky-500",
  },
  wysoki: {
    nazwa: "wysoki sezon",
    komorka:
      "border-rose-300/90 bg-rose-50/90 hover:bg-rose-100 dark:border-rose-700/70 dark:bg-rose-950/40 dark:hover:bg-rose-900/50",
    cena: "text-rose-700 dark:text-rose-300",
    plakietka:
      "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200",
    kropka: "bg-rose-500",
  },
};

const ZALICZKA_PROC = 30;
const ZNIZKA_DZIECKO_PROC = 25;
const UBEZPIECZENIE_PROC = 3.5;
const PLN = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`;
const DNI_TYG = ["pon", "wt", "śr", "czw", "pt", "sob", "ndz"];
const MIESIACE = [
  { r: 2027, m: 4, nazwa: "Maj 2027" },
  { r: 2027, m: 5, nazwa: "Czerwiec 2027" },
];
const MIESIACE_DOP = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

function daty(iso: string, dni: number) {
  const [r, m, d] = iso.split("-").map(Number);
  const start = new Date(Date.UTC(r, m - 1, d));
  const koniec = new Date(start.getTime() + (dni - 1) * 86400000);
  const f = (x: Date) => `${x.getUTCDate()} ${MIESIACE_DOP[x.getUTCMonth()]}`;
  return {
    start: f(start),
    koniec: `${f(koniec)} ${koniec.getUTCFullYear()}`,
    miesiac: m - 1,
  };
}

const iso = (r: number, m: number, d: number) =>
  `${r}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

type Rezerwowy = {
  id: number;
  imie: string;
  tel: string;
  osoby: number;
  status: "czeka" | "powiadomiony";
};
const LISTA_START: Record<string, Rezerwowy[]> = {
  "lizbona-2027-05-27": [
    {
      id: 1,
      imie: "Anna Wiśniewska",
      tel: "600 111 222",
      osoby: 2,
      status: "czeka",
    },
    {
      id: 2,
      imie: "Marek Zieliński",
      tel: "601 333 444",
      osoby: 1,
      status: "czeka",
    },
    { id: 3, imie: "Ewa Lis", tel: "602 555 666", osoby: 2, status: "czeka" },
  ],
  "rzym-2027-06-29": [
    {
      id: 4,
      imie: "Tomasz Nowak",
      tel: "603 777 888",
      osoby: 2,
      status: "czeka",
    },
  ],
};
const MIEJSCA_START: Record<string, number> = Object.fromEntries(
  WYCIECZKI.flatMap((w) => w.terminy.map((t) => [t.id, t.wolne])),
);
const WSZYSTKIE = WYCIECZKI.flatMap((w) => w.terminy.map((t) => ({ w, t })));
const LICZBA_OSOB = (l: Rezerwowy[]) => l.reduce((a, r) => a + r.osoby, 0);
const znajdzTermin = (id: string) => WSZYSTKIE.find((x) => x.t.id === id)!;

const KLUCZ_TRYB = "demo_rez_tryb";
const KLUCZ_WIDOK = "demo_rez_widok";

type Krok = "wybor" | "potwierdzenie" | "dokumenty" | "wyslane";
type Rez = {
  numer: string;
  imie: string;
  wycieczka: string;
  termin: string;
  daty: string;
  pozycje: { opis: string; kwota: number }[];
  razem: number;
  zaliczka: number;
  osoby: number;
};

function useLiczba(cel: number) {
  const [v, setV] = useState(cel);
  const biezaca = useRef(cel);
  useEffect(() => {
    const start = biezaca.current;
    if (start === cel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      biezaca.current = cel;
      setV(cel);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 500);
      const val = Math.round(start + (cel - start) * (1 - Math.pow(1 - p, 3)));
      biezaca.current = val;
      setV(val);
      if (p < 1) raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [cel]);
  return v;
}

function Licznik({
  wartosc,
  max,
  min = 0,
  onZmien,
  etykieta,
}: {
  wartosc: number;
  max: number;
  min?: number;
  onZmien: (n: number) => void;
  etykieta: string;
}) {
  const btn =
    "grid h-9 w-9 place-items-center rounded-xl border border-gray-300/80 bg-white/80 text-lg font-bold text-gray-900 transition hover:border-indigo-500 hover:text-indigo-600 disabled:opacity-30 disabled:hover:border-gray-300 disabled:hover:text-gray-900 dark:border-gray-700 dark:bg-gray-900/70 dark:text-white";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label={`${etykieta}: mniej`}
        disabled={wartosc <= min}
        onClick={() => onZmien(wartosc - 1)}
        className={btn}
      >
        −
      </button>
      <span
        className="w-6 text-center text-lg font-bold tabular-nums text-gray-900 dark:text-white"
        aria-live="polite"
      >
        {wartosc}
      </span>
      <button
        type="button"
        aria-label={`${etykieta}: więcej`}
        disabled={wartosc >= max}
        onClick={() => onZmien(wartosc + 1)}
        className={btn}
      >
        +
      </button>
    </div>
  );
}

export default function DemoRezerwacji() {
  const [miejsca, setMiejsca] = useState<Record<string, number>>(MIEJSCA_START);
  const [lista, setLista] = useState<Record<string, Rezerwowy[]>>(LISTA_START);
  const [tid, setTid] = useState("lizbona-2027-05-08");
  const [filtr, setFiltr] = useState<string>("wszystkie");
  const [miesiacMob, setMiesiacMob] = useState(0);
  const [dorosli, setDorosli] = useState(2);
  const [dzieci, setDzieci] = useState(0);
  const [pokoj1, setPokoj1] = useState(false);
  const [dodatek, setDodatek] = useState(false);
  const [ubezpieczenie, setUbezpieczenie] = useState(false);
  const [umowaInfo, setUmowaInfo] = useState(false);
  const [imie, setImie] = useState("");
  const [mail, setMail] = useState("");
  const [krok, setKrok] = useState<Krok>("wybor");
  const [rez, setRez] = useState<Rez | null>(null);
  const [rImie, setRImie] = useState("");
  const [rTel, setRTel] = useState("");
  const [rOsoby, setROsoby] = useState(2);
  const [rPotw, setRPotw] = useState("");
  const [biuroKomunikat, setBiuroKomunikat] = useState("");
  const [biuroWid, setBiuroWid] = useState("lizbona");
  const [ciemny, setCiemny] = useState(false);
  const [widok, setWidok] = useState<"klient" | "biuro">("klient");

  useEffect(() => {
    let t = "jasny";
    try {
      t = localStorage.getItem(KLUCZ_TRYB) === "ciemny" ? "ciemny" : "jasny";
      if (localStorage.getItem(KLUCZ_WIDOK) === "biuro") setWidok("biuro");
    } catch {}
    setCiemny(t === "ciemny");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", ciemny);
  }, [ciemny]);

  function ustawTryb(c: boolean) {
    setCiemny(c);
    try {
      localStorage.setItem(KLUCZ_TRYB, c ? "ciemny" : "jasny");
    } catch {}
  }

  function ustawWidok(w: "klient" | "biuro") {
    setWidok(w);
    try {
      localStorage.setItem(KLUCZ_WIDOK, w);
    } catch {}
  }

  const { w, t } = znajdzTermin(tid);
  const wolne = miejsca[tid];
  const dor = Math.max(1, Math.min(dorosli, wolne));
  const dz = Math.max(0, Math.min(dzieci, wolne - dor));
  const osoby = dor + dz;
  const cenaDziecka =
    Math.round((t.cena * (100 - ZNIZKA_DZIECKO_PROC)) / 100 / 10) * 10;
  const pozycje: { opis: string; kwota: number }[] = [
    { opis: `Dorosły × ${dor}`, kwota: t.cena * dor },
  ];
  if (dz > 0)
    pozycje.push({ opis: `Dziecko 2-11 lat × ${dz}`, kwota: cenaDziecka * dz });
  if (pokoj1)
    pozycje.push({
      opis: `Pokój 1-osobowy × ${dor}`,
      kwota: w.doplata1os * dor,
    });
  if (dodatek)
    pozycje.push({
      opis: `${w.dodatek.nazwa} × ${osoby}`,
      kwota: w.dodatek.cena * osoby,
    });
  const przedUbezp = pozycje.reduce((a, p) => a + p.kwota, 0);
  if (ubezpieczenie)
    pozycje.push({
      opis: `Ubezpieczenie od rezygnacji ${UBEZPIECZENIE_PROC.toLocaleString("pl-PL")}%`,
      kwota: Math.round((przedUbezp * UBEZPIECZENIE_PROC) / 100),
    });
  const razem = pozycje.reduce((a, p) => a + p.kwota, 0);
  const zaliczka = Math.round((razem * ZALICZKA_PROC) / 100);
  const razemAnim = useLiczba(razem);
  const zaliczkaAnim = useLiczba(zaliczka);
  const cenaAnim = useLiczba(t.cena);
  const d = daty(t.data, w.dni);

  function wybierz(id: string) {
    if (krok !== "wybor") return;
    setTid(id);
    setRPotw("");
    setUmowaInfo(false);
    const x = znajdzTermin(id);
    setMiesiacMob(daty(x.t.data, 1).miesiac === 4 ? 0 : 1);
  }

  function wybierzWycieczke(id: string) {
    setFiltr(id);
    const x = WYCIECZKI.find((v) => v.id === id)!;
    const pierwszy = x.terminy.find((v) => miejsca[v.id] > 0) ?? x.terminy[0];
    wybierz(pierwszy.id);
  }

  function zarezerwuj(e: React.FormEvent) {
    e.preventDefault();
    if (osoby > wolne) return;
    zglosZdarzenie("demo_rezerwacja");
    setMiejsca((m) => ({ ...m, [tid]: m[tid] - osoby }));
    setRez({
      numer: `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      imie: imie.trim() || "Jan Kowalski",
      wycieczka: w.nazwa,
      termin: tid,
      daty: `${d.start} do ${d.koniec}`,
      pozycje,
      razem,
      zaliczka,
      osoby,
    });
    setKrok("potwierdzenie");
  }

  function naListe(e: React.FormEvent) {
    e.preventDefault();
    zglosZdarzenie("demo_lista_rezerwowa");
    const nowy: Rezerwowy = {
      id: Date.now(),
      imie: rImie.trim() || "Jan Kowalski",
      tel: rTel.trim() || "600 000 000",
      osoby: rOsoby,
      status: "czeka",
    };
    const poz = (lista[tid] ?? []).length + 1;
    setLista((l) => ({ ...l, [tid]: [...(l[tid] ?? []), nowy] }));
    setRPotw(
      `Jesteś ${poz}. na liście rezerwowej: ${w.nazwa}, wyjazd ${d.start}. Damy znać SMS-em.`,
    );
    setRImie("");
    setRTel("");
  }

  function rezygnacja(id: string, ile: number) {
    zglosZdarzenie("demo_rezygnacja");
    const x = znajdzTermin(id);
    const kiedy = daty(x.t.data, 1).start;
    const nowe = Math.min(x.w.miejsca, miejsca[id] + ile);
    setMiejsca((m) => ({ ...m, [id]: nowe }));
    const l = lista[id] ?? [];
    const pierwszy = l[0];
    if (pierwszy && pierwszy.status === "czeka" && pierwszy.osoby <= nowe) {
      setLista((v) => ({
        ...v,
        [id]: v[id].map((r, i) =>
          i === 0 ? { ...r, status: "powiadomiony" } : r,
        ),
      }));
      setBiuroKomunikat(
        `${x.w.nazwa}, wyjazd ${kiedy}: klient zrezygnował z ${ile} miejsc. System wysłał SMS do ${pierwszy.imie} (${pierwszy.tel}): „Zwolniło się ${pierwszy.osoby} ${pierwszy.osoby === 1 ? "miejsce" : "miejsca"} na wyjazd ${kiedy}, ${x.w.nazwa}. Potwierdź w ciągu 24 godzin: link do rezerwacji.”`,
      );
    } else {
      setBiuroKomunikat(
        `${x.w.nazwa}, wyjazd ${kiedy}: klient zrezygnował z ${ile} miejsc, wolnych jest teraz ${nowe}.${l.length ? " Pierwsza osoba z listy potrzebuje więcej miejsc, czeka dalej." : ""}`,
      );
    }
  }

  function przenies(id: string, r: Rezerwowy) {
    zglosZdarzenie("demo_przeniesienie");
    const x = znajdzTermin(id);
    setMiejsca((m) => ({ ...m, [id]: Math.max(0, m[id] - r.osoby) }));
    setLista((v) => ({ ...v, [id]: v[id].filter((z) => z.id !== r.id) }));
    setBiuroKomunikat(
      `Przeniesiono: ${r.imie}, ${r.osoby} ${r.osoby === 1 ? "osoba" : "osoby"}, na listę uczestników: ${x.w.nazwa}, wyjazd ${daty(x.t.data, 1).start}. Klient dostaje mail z kwotą zaliczki i prośbą o dokumenty.`,
    );
  }

  function dalej(nast: Krok, zdarzenie: string) {
    zglosZdarzenie(zdarzenie);
    setKrok(nast);
  }

  function od_nowa() {
    setKrok("wybor");
  }

  function resetDemo() {
    setMiejsca(MIEJSCA_START);
    setLista(LISTA_START);
    setRPotw("");
    setBiuroKomunikat("");
    setTid("lizbona-2027-05-08");
    setFiltr("wszystkie");
    setMiesiacMob(0);
    setKrok("wybor");
  }

  const widoczne =
    filtr === "wszystkie"
      ? WSZYSTKIE
      : WSZYSTKIE.filter((x) => x.w.id === filtr);
  const najtanszy =
    filtr === "wszystkie"
      ? null
      : widoczne
          .filter((x) => miejsca[x.t.id] > 0)
          .sort((a, b) => a.t.cena - b.t.cena)[0]?.t.id;
  const procent = Math.round((wolne / w.miejsca) * 100);
  const zablokowany = krok !== "wybor";

  const pole =
    "mt-1 w-full rounded-xl border border-gray-300/80 dark:border-gray-700 bg-white/80 dark:bg-gray-900/70 px-3 py-2.5 text-base transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30";
  const panel =
    "rounded-2xl border border-white/70 bg-white/60 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/50";

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-gradient-to-br from-amber-300/40 to-rose-400/30 blur-3xl dark:from-amber-500/10 dark:to-rose-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-sky-300/40 to-indigo-400/30 blur-3xl dark:from-sky-500/10 dark:to-indigo-500/10"
      />
      <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/55 p-3 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.35)] backdrop-blur-2xl sm:p-6 dark:border-white/10 dark:bg-gray-900/45">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
            Demo: wycieczki, ceny i dane są przykładowe
          </p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                [
                  "Jasny",
                  "Ciemny",
                  !ciemny,
                  (v: boolean) => ustawTryb(!v),
                  "Tryb",
                ],
                [
                  "Klient",
                  "Biuro",
                  widok === "klient",
                  (v: boolean) => ustawWidok(v ? "klient" : "biuro"),
                  "Widok",
                ],
              ] as const
            ).map(([a, b, lewy, zmien, nazwa]) => (
              <div
                key={nazwa}
                role="group"
                aria-label={nazwa}
                className="inline-flex rounded-full border border-gray-200/80 bg-white/70 p-0.5 text-xs font-semibold dark:border-gray-700 dark:bg-gray-900/60"
              >
                <button
                  type="button"
                  aria-pressed={lewy}
                  onClick={() => zmien(true)}
                  className={`rounded-full px-3 py-1.5 transition ${lewy ? "bg-indigo-600 text-white shadow" : "text-gray-700 dark:text-gray-300"}`}
                >
                  {a}
                </button>
                <button
                  type="button"
                  aria-pressed={!lewy}
                  onClick={() => zmien(false)}
                  className={`rounded-full px-3 py-1.5 transition ${!lewy ? "bg-indigo-600 text-white shadow" : "text-gray-700 dark:text-gray-300"}`}
                >
                  {b}
                </button>
              </div>
            ))}
          </div>
        </div>

        {widok === "klient" && (
          <>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {WYCIECZKI.map((x) => {
                const ceny = x.terminy.map((v) => v.cena);
                const min = Math.min(...ceny);
                const max = Math.max(...ceny);
                const sel = filtr === x.id;
                return (
                  <button
                    key={x.id}
                    type="button"
                    disabled={zablokowany}
                    onClick={() => wybierzWycieczke(x.id)}
                    aria-pressed={sel}
                    className={`group relative overflow-hidden rounded-2xl border border-white/70 bg-white/70 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:hover:translate-y-0 dark:border-white/10 dark:bg-gray-900/60 ${sel ? `ring-2 ${x.kolor.ring}` : ""}`}
                  >
                    <div
                      className={`relative h-14 bg-gradient-to-br sm:h-16 ${x.kolor.gradient}`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 200 60"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full opacity-40 transition-transform duration-700 group-hover:scale-110"
                      >
                        <path
                          d="M0 45 Q 25 30 50 42 T 100 40 T 150 38 T 200 44 V60 H0 Z"
                          fill="white"
                          fillOpacity="0.35"
                        />
                        <path
                          d="M0 52 Q 30 42 60 50 T 120 48 T 200 52 V60 H0 Z"
                          fill="white"
                          fillOpacity="0.5"
                        />
                        <circle
                          cx="168"
                          cy="16"
                          r="9"
                          fill="white"
                          fillOpacity="0.55"
                        />
                      </svg>
                      <span className="absolute left-2.5 top-2 text-[10px] font-semibold uppercase tracking-wider text-white/90 sm:text-[11px]">
                        {x.kraj}
                      </span>
                      <span className="absolute bottom-1.5 right-2 rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                        {x.dni} dni
                      </span>
                    </div>
                    <div className="p-2.5 sm:p-3">
                      <p className="text-sm font-bold leading-tight text-gray-900 sm:text-base dark:text-white">
                        {x.nazwa}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-gray-500 dark:text-gray-400">
                        {x.transport}
                      </p>
                      <p className="mt-2 text-[11px] text-gray-600 dark:text-gray-400">
                        od{" "}
                        <span
                          className={`text-base font-extrabold tabular-nums sm:text-lg ${x.kolor.tekst}`}
                        >
                          {PLN(min)}
                        </span>
                      </p>
                      <div
                        className="mt-1.5 flex h-6 items-end gap-[3px]"
                        aria-hidden="true"
                      >
                        {x.terminy.map((v) => (
                          <span
                            key={v.id}
                            className={`flex-1 rounded-t-sm ${SEZONY[v.sezon].kropka} ${miejsca[v.id] === 0 ? "opacity-30" : "opacity-80"}`}
                            style={{
                              height: `${30 + ((v.cena - min) / Math.max(1, max - min)) * 70}%`,
                            }}
                          />
                        ))}
                      </div>
                      <p className="mt-1 text-[10px] text-gray-500 dark:text-gray-400">
                        do {PLN(max)} w szczycie
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-white">
                    Kalendarz terminów z cenami
                  </h2>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Przy każdym terminie cena od osoby. Kolor ceny to sezon.
                  </p>
                </div>
                <div className="-mx-1 flex max-w-full gap-1 overflow-x-auto px-1 pb-1 text-xs font-semibold">
                  {[
                    {
                      id: "wszystkie",
                      krotka: "Wszystkie",
                      kolor: {
                        kropka:
                          "bg-gradient-to-r from-amber-500 via-rose-500 to-sky-500",
                      },
                    },
                    ...WYCIECZKI,
                  ].map((x) => (
                    <button
                      key={x.id}
                      type="button"
                      disabled={zablokowany}
                      onClick={() =>
                        x.id === "wszystkie"
                          ? setFiltr("wszystkie")
                          : wybierzWycieczke(x.id)
                      }
                      aria-pressed={filtr === x.id}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 transition ${filtr === x.id ? "border-indigo-600 bg-indigo-600 text-white shadow" : "border-gray-200/80 bg-white/70 text-gray-700 hover:border-indigo-400 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-300"}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${x.kolor.kropka}`}
                      />
                      {x.krotka}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-600 dark:text-gray-400">
                {(Object.keys(SEZONY) as Sezon[]).map((s) => (
                  <span key={s} className="inline-flex items-center gap-1">
                    <span
                      className={`h-2.5 w-2.5 rounded-sm ${SEZONY[s].kropka}`}
                    />
                    {SEZONY[s].nazwa}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1">
                  <span className="rounded-full bg-violet-600 px-1 text-[9px] font-bold leading-4 text-white">
                    %
                  </span>
                  promocja
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="rounded bg-gray-300 px-1 text-[9px] font-bold leading-4 text-gray-600 line-through dark:bg-gray-700 dark:text-gray-300">
                    brak
                  </span>
                  wyprzedane, lista rezerwowa
                </span>
              </div>

              <div
                className="mt-3 flex gap-1 lg:hidden"
                role="tablist"
                aria-label="Miesiąc"
              >
                {MIESIACE.map((m, i) => (
                  <button
                    key={m.nazwa}
                    type="button"
                    role="tab"
                    aria-selected={miesiacMob === i}
                    onClick={() => setMiesiacMob(i)}
                    className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${miesiacMob === i ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" : "bg-white/60 text-gray-700 dark:bg-gray-900/50 dark:text-gray-300"}`}
                  >
                    {m.nazwa}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid gap-6 lg:grid-cols-2">
                {MIESIACE.map((m, mi) => {
                  const offset =
                    (new Date(Date.UTC(m.r, m.m, 1)).getUTCDay() + 6) % 7;
                  const ileDni = new Date(
                    Date.UTC(m.r, m.m + 1, 0),
                  ).getUTCDate();
                  return (
                    <div
                      key={m.nazwa}
                      className={miesiacMob === mi ? "" : "hidden lg:block"}
                    >
                      <p className="mb-1 hidden text-sm font-bold text-gray-900 lg:block dark:text-white">
                        {m.nazwa}
                      </p>
                      <div className="grid grid-cols-7 gap-1 text-center sm:gap-1.5">
                        {DNI_TYG.map((dn) => (
                          <div
                            key={dn}
                            className="py-1 text-[10px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
                          >
                            {dn}
                          </div>
                        ))}
                        {Array.from({ length: offset }, (_, i) => (
                          <div key={`p${i}`} />
                        ))}
                        {Array.from({ length: ileDni }, (_, i) => i + 1).map(
                          (dzien) => {
                            const tego = widoczne.filter(
                              (x) => x.t.data === iso(m.r, m.m, dzien),
                            );
                            if (tego.length === 0) {
                              return (
                                <div
                                  key={dzien}
                                  className="flex min-h-[58px] items-start justify-start rounded-xl p-1 text-[10px] text-gray-400 sm:min-h-[70px] dark:text-gray-600"
                                >
                                  {dzien}
                                </div>
                              );
                            }
                            if (filtr !== "wszystkie") {
                              const { t: x } = tego[0];
                              const wl = miejsca[x.id];
                              const pelny = wl === 0;
                              const wyb = x.id === tid;
                              const rezOs = LICZBA_OSOB(lista[x.id] ?? []);
                              return (
                                <button
                                  key={dzien}
                                  type="button"
                                  disabled={zablokowany}
                                  aria-pressed={wyb}
                                  aria-label={`${dzien} ${MIESIACE_DOP[m.m]}, ${PLN(x.cena)} od osoby, ${SEZONY[x.sezon].nazwa}, ${pelny ? `brak miejsc, na liście rezerwowej ${rezOs}` : `${wl} wolnych miejsc`}`}
                                  onClick={() => wybierz(x.id)}
                                  className={`relative flex min-h-[58px] flex-col items-center justify-between rounded-xl border p-1 leading-none transition duration-200 sm:min-h-[70px] ${
                                    pelny
                                      ? "border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800/60"
                                      : SEZONY[x.sezon].komorka
                                  } ${wyb ? "z-10 scale-105 ring-2 ring-indigo-600 ring-offset-1 ring-offset-white dark:ring-offset-gray-900" : ""} ${zablokowany && !wyb ? "opacity-50" : ""}`}
                                >
                                  <span className="self-start text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                                    {dzien}
                                  </span>
                                  <span
                                    className={`text-[11px] font-extrabold tabular-nums tracking-tight sm:text-sm ${pelny ? "text-gray-400 line-through" : SEZONY[x.sezon].cena}`}
                                  >
                                    {x.cena.toLocaleString("pl-PL")}
                                    <span className="hidden text-[10px] font-semibold sm:inline">
                                      {" "}
                                      zł
                                    </span>
                                  </span>
                                  <span
                                    className={`text-[9px] font-semibold sm:text-[10px] ${pelny ? "text-gray-500" : wl <= 4 ? "text-amber-700 dark:text-amber-300" : "text-gray-600 dark:text-gray-400"}`}
                                  >
                                    {pelny
                                      ? rezOs > 0
                                        ? `+${rezOs} rez.`
                                        : "brak"
                                      : `${wl} wolne`}
                                  </span>
                                  {x.staraCena && (
                                    <span className="absolute -right-1 -top-1.5 rounded-full bg-violet-600 px-1 text-[9px] font-bold leading-4 text-white shadow">
                                      %
                                    </span>
                                  )}
                                  {najtanszy === x.id && (
                                    <span className="absolute -top-2 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-600 px-1.5 text-[9px] font-bold leading-4 text-white shadow sm:block">
                                      najtaniej
                                    </span>
                                  )}
                                </button>
                              );
                            }
                            return (
                              <div
                                key={dzien}
                                className="flex min-h-[58px] flex-col gap-0.5 rounded-xl border border-gray-200/70 bg-white/50 p-0.5 sm:min-h-[70px] sm:p-1 dark:border-gray-700/60 dark:bg-gray-900/40"
                              >
                                <span className="self-start pl-0.5 text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                                  {dzien}
                                </span>
                                {tego.map(({ w: wx, t: x }) => {
                                  const pelny = miejsca[x.id] === 0;
                                  const wyb = x.id === tid;
                                  return (
                                    <button
                                      key={x.id}
                                      type="button"
                                      disabled={zablokowany}
                                      aria-pressed={wyb}
                                      aria-label={`${dzien} ${MIESIACE_DOP[m.m]}, ${wx.nazwa}, ${PLN(x.cena)} od osoby, ${SEZONY[x.sezon].nazwa}${pelny ? ", brak miejsc" : ""}`}
                                      onClick={() => wybierz(x.id)}
                                      className={`relative flex items-center justify-center rounded-md border-l-[3px] bg-white px-0.5 py-[3px] text-[10px] font-extrabold tabular-nums leading-none shadow-sm transition hover:-translate-y-px sm:justify-between sm:px-1 sm:text-[11px] dark:bg-gray-900 ${wx.kolor.ramka} ${
                                        pelny
                                          ? "text-gray-400 line-through"
                                          : SEZONY[x.sezon].cena
                                      } ${wyb ? "ring-2 ring-indigo-600" : ""}`}
                                    >
                                      <span className="hidden truncate text-[9px] font-semibold text-gray-500 sm:inline dark:text-gray-400">
                                        {wx.krotka}
                                      </span>
                                      {x.cena.toLocaleString("pl-PL")}
                                      {x.staraCena && (
                                        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-violet-600" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            );
                          },
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {filtr === "wszystkie" && (
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-600 dark:text-gray-400">
                  {WYCIECZKI.map((x) => (
                    <span key={x.id} className="inline-flex items-center gap-1">
                      <span
                        className={`h-2.5 w-[3px] rounded-full ${x.kolor.kropka}`}
                      />
                      {x.nazwa}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div
              key={tid}
              className={`mt-6 animate-fade-up p-4 sm:p-5 ${panel}`}
              aria-live="polite"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${w.kolor.tekst}`}
                  >
                    {w.kraj}, {w.dni} dni
                  </p>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {w.nazwa}
                  </h3>
                  <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">
                    Wyjazd {d.start}, powrót {d.koniec}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    {w.transport}, {w.hotel}, {w.wyzywienie}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${SEZONY[t.sezon].plakietka}`}
                    >
                      {SEZONY[t.sezon].nazwa}
                    </span>
                    {t.etykieta && (
                      <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-800 dark:bg-violet-900/50 dark:text-violet-200">
                        {t.etykieta}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  {t.staraCena && (
                    <p className="text-sm text-gray-500 line-through">
                      {PLN(t.staraCena)}
                    </p>
                  )}
                  <p
                    className={`text-3xl font-extrabold tabular-nums tracking-tight ${SEZONY[t.sezon].cena}`}
                  >
                    {PLN(cenaAnim)}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    od osoby dorosłej
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {wolne > 0
                      ? `Wolne miejsca: ${wolne} z ${w.miejsca}`
                      : `Brak wolnych miejsc, na liście rezerwowej ${LICZBA_OSOB(lista[tid] ?? [])} os.`}
                  </span>
                  {wolne > 0 && wolne <= 4 && (
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                      Ostatnie miejsca
                    </span>
                  )}
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200/80 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${w.kolor.gradient}`}
                    style={{ width: `${procent}%` }}
                  />
                </div>
              </div>

              {krok === "wybor" && wolne > 0 && (
                <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_320px]">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Warianty cen tego terminu
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2">
                        {[
                          ["Dorosły, pokój 2-os.", t.cena, "cena bazowa"],
                          [
                            "Dorosły, pokój 1-os.",
                            t.cena + w.doplata1os,
                            `dopłata ${PLN(w.doplata1os)}`,
                          ],
                          [
                            "Dziecko 2-11 lat",
                            cenaDziecka,
                            `${ZNIZKA_DZIECKO_PROC}% taniej`,
                          ],
                        ].map(([n, c, o]) => (
                          <div
                            key={n as string}
                            className="rounded-xl border border-gray-200/80 bg-white/70 px-2 py-2 sm:px-3 dark:border-gray-700/70 dark:bg-gray-900/60"
                          >
                            <p className="text-[10px] leading-tight text-gray-600 sm:text-[11px] dark:text-gray-400">
                              {n}
                            </p>
                            <p className="mt-1 text-sm font-extrabold tabular-nums text-gray-900 sm:text-lg dark:text-white">
                              {PLN(c as number)}
                            </p>
                            <p className="text-[10px] text-gray-500 dark:text-gray-400">
                              {o}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex items-center justify-between rounded-xl border border-gray-200/80 bg-white/70 px-3 py-2 dark:border-gray-700/70 dark:bg-gray-900/60">
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            Dorośli
                          </p>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400">
                            po {PLN(t.cena)}
                          </p>
                        </div>
                        <Licznik
                          etykieta="Dorośli"
                          wartosc={dor}
                          min={1}
                          max={Math.min(6, wolne - dz)}
                          onZmien={setDorosli}
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-gray-200/80 bg-white/70 px-3 py-2 dark:border-gray-700/70 dark:bg-gray-900/60">
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            Dzieci 2-11 lat
                          </p>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400">
                            po {PLN(cenaDziecka)}
                          </p>
                        </div>
                        <Licznik
                          etykieta="Dzieci"
                          wartosc={dz}
                          max={Math.min(4, wolne - dor)}
                          onZmien={setDzieci}
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Zakwaterowanie
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {[
                          [false, "Pokój 2-osobowy", "w cenie"],
                          [
                            true,
                            "Pokój 1-osobowy",
                            `+${PLN(w.doplata1os)} / os.`,
                          ],
                        ].map(([v, n, o]) => (
                          <button
                            key={n as string}
                            type="button"
                            aria-pressed={pokoj1 === v}
                            onClick={() => setPokoj1(v as boolean)}
                            className={`rounded-xl border px-3 py-2 text-left transition ${pokoj1 === v ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/50" : "border-gray-200/80 bg-white/70 hover:border-indigo-400 dark:border-gray-700/70 dark:bg-gray-900/60"}`}
                          >
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              {n}
                            </p>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400">
                              {o}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      {[
                        [
                          dodatek,
                          setDodatek,
                          w.dodatek.nazwa,
                          `+${PLN(w.dodatek.cena)} / os.`,
                        ],
                        [
                          ubezpieczenie,
                          setUbezpieczenie,
                          "Ubezpieczenie od kosztów rezygnacji",
                          `+${UBEZPIECZENIE_PROC.toLocaleString("pl-PL")}% ceny`,
                        ],
                      ].map(([v, set, n, o]) => (
                        <label
                          key={n as string}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition ${v ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50" : "border-gray-200/80 bg-white/70 hover:border-indigo-400 dark:border-gray-700/70 dark:bg-gray-900/60"}`}
                        >
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={v as boolean}
                              onChange={(e) =>
                                (set as (b: boolean) => void)(e.target.checked)
                              }
                              className="h-4 w-4 accent-indigo-600"
                            />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {n as string}
                            </span>
                          </span>
                          <span className="whitespace-nowrap text-xs font-semibold text-gray-600 dark:text-gray-400">
                            {o as string}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <form
                    onSubmit={zarezerwuj}
                    className="flex flex-col rounded-2xl border border-indigo-200/70 bg-gradient-to-b from-indigo-50/90 to-white/80 p-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:to-gray-900/60"
                  >
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Twoja wycena
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {pozycje.map((p) => (
                        <li
                          key={p.opis}
                          className="flex justify-between gap-2 text-gray-700 dark:text-gray-300"
                        >
                          <span>{p.opis}</span>
                          <span className="whitespace-nowrap font-semibold tabular-nums">
                            {PLN(p.kwota)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 border-t border-indigo-200/70 pt-3 dark:border-indigo-900/60">
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          Razem
                        </span>
                        <span className="text-2xl font-extrabold tabular-nums text-gray-900 dark:text-white">
                          {PLN(razemAnim)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>Zaliczka {ZALICZKA_PROC}% po rezerwacji</span>
                        <span className="font-semibold tabular-nums">
                          {PLN(zaliczkaAnim)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>Reszta 30 dni przed wyjazdem</span>
                        <span className="font-semibold tabular-nums">
                          {PLN(razem - zaliczka)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        zglosZdarzenie("demo_wzor_umowy");
                        setUmowaInfo((v) => !v);
                      }}
                      aria-expanded={umowaInfo}
                      className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:decoration-indigo-600 dark:text-indigo-300"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                        <path d="M14 3v5h5M9 13h6M9 17h6" />
                      </svg>
                      Wzór umowy
                    </button>
                    {umowaInfo && (
                      <p
                        className="mt-2 animate-fade-up rounded-xl bg-white/80 p-2.5 text-xs text-gray-700 dark:bg-gray-900/70 dark:text-gray-300"
                        role="status"
                      >
                        W wersji dla biura ten link otwiera wzór umowy o udział
                        w imprezie turystycznej, który dostarcza biuro, z wybranym terminem i wariantem ceny. W demo nie podpinamy
                        dokumentu.
                      </p>
                    )}
                    <label className="mt-4 text-sm font-medium text-gray-900 dark:text-white">
                      Imię i nazwisko
                      <input
                        value={imie}
                        onChange={(e) => setImie(e.target.value)}
                        placeholder="Jan Kowalski"
                        className={pole}
                      />
                    </label>
                    <label className="mt-3 text-sm font-medium text-gray-900 dark:text-white">
                      E-mail
                      <input
                        type="email"
                        value={mail}
                        onChange={(e) => setMail(e.target.value)}
                        placeholder="jan@example.com"
                        className={pole}
                      />
                    </label>
                    <button type="submit" className="btn-primary mt-4 w-full">
                      Zarezerwuj {osoby}{" "}
                      {osoby === 1
                        ? "miejsce"
                        : osoby < 5
                          ? "miejsca"
                          : "miejsc"}
                      , {PLN(razem)}
                    </button>
                  </form>
                </div>
              )}

              {krok === "wybor" && wolne === 0 && (
                <div className="mt-5 rounded-2xl border border-indigo-300/60 bg-indigo-50/60 p-4 sm:p-5 dark:border-indigo-800 dark:bg-indigo-950/30">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Ten termin jest wyprzedany
                  </h3>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    Zapisz się na listę rezerwową. Gdy ktoś zrezygnuje, pierwsza
                    osoba z listy dostaje SMS z propozycją miejsca.
                  </p>
                  {rPotw ? (
                    <div
                      className="mt-3 rounded-xl border border-emerald-300/60 bg-emerald-50 p-3 text-sm text-gray-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-white"
                      role="status"
                    >
                      {rPotw}
                    </div>
                  ) : null}
                  <form
                    onSubmit={naListe}
                    className="mt-4 grid gap-4 sm:grid-cols-2"
                  >
                    <label className="text-sm font-medium text-gray-900 dark:text-white">
                      Imię i nazwisko
                      <input
                        value={rImie}
                        onChange={(e) => setRImie(e.target.value)}
                        placeholder="Jan Kowalski"
                        className={pole}
                      />
                    </label>
                    <label className="text-sm font-medium text-gray-900 dark:text-white">
                      Telefon
                      <input
                        type="tel"
                        value={rTel}
                        onChange={(e) => setRTel(e.target.value)}
                        placeholder="600 100 200"
                        className={pole}
                      />
                    </label>
                    <label className="text-sm font-medium text-gray-900 dark:text-white">
                      Liczba osób
                      <select
                        value={rOsoby}
                        onChange={(e) => setROsoby(Number(e.target.value))}
                        className={pole}
                      >
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="btn-primary w-full sm:w-auto"
                      >
                        Zapisz na listę rezerwową
                      </button>
                    </div>
                  </form>
                  <button
                    type="button"
                    onClick={resetDemo}
                    className="mt-4 text-sm font-semibold text-indigo-600 underline dark:text-indigo-400"
                  >
                    Zacznij demo od nowa (przywróć wszystkie terminy)
                  </button>
                </div>
              )}

              {krok === "potwierdzenie" && rez && (
                <div className="mt-5 animate-fade-up rounded-2xl border border-emerald-300/60 bg-emerald-50/70 p-4 sm:p-5 dark:border-emerald-800 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-600 text-white">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      Rezerwacja przyjęta, numer {rez.numer}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                    {rez.imie}, zarezerwowano {rez.osoby}{" "}
                    {rez.osoby === 1
                      ? "miejsce"
                      : rez.osoby < 5
                        ? "miejsca"
                        : "miejsc"}
                    : {rez.wycieczka}, {rez.daty}. Zostało {miejsca[rez.termin]}{" "}
                    z {znajdzTermin(rez.termin).w.miejsca}.
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                    {rez.pozycje.map((p) => (
                      <div key={p.opis} className="contents">
                        <dt className="text-gray-600 dark:text-gray-400">
                          {p.opis}
                        </dt>
                        <dd className="text-right font-semibold tabular-nums text-gray-900 sm:text-left dark:text-white">
                          {PLN(p.kwota)}
                        </dd>
                      </div>
                    ))}
                    <dt className="border-t border-emerald-300/60 pt-1.5 font-semibold text-gray-900 dark:text-white">
                      Cena łącznie
                    </dt>
                    <dd className="border-t border-emerald-300/60 pt-1.5 text-right font-bold tabular-nums text-gray-900 sm:text-left dark:text-white">
                      {PLN(rez.razem)}
                    </dd>
                    <dt className="text-gray-600 dark:text-gray-400">
                      Zaliczka ({ZALICZKA_PROC}%) do wpłaty
                    </dt>
                    <dd className="text-right font-semibold tabular-nums text-gray-900 sm:text-left dark:text-white">
                      {PLN(rez.zaliczka)}
                    </dd>
                  </dl>
                  <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                    W tej chwili system wysyła klientowi mail z prośbą o dokumenty i kwotą zaliczki.
                  </p>
                  <button
                    type="button"
                    onClick={() => dalej("dokumenty", "demo_mail")}
                    className="btn-primary mt-4"
                  >
                    Zobacz ten mail
                  </button>
                </div>
              )}

              {krok === "dokumenty" && rez && (
                <div className="mt-5 animate-fade-up overflow-hidden rounded-2xl border border-gray-200 bg-white text-sm shadow-lg dark:border-gray-700 dark:bg-gray-950">
                  <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-4 py-2 dark:border-gray-800 dark:bg-gray-900">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs text-gray-500">
                      Skrzynka klienta (podgląd)
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-xs text-gray-500">
                      Od: biuro@twoje-biuro.pl (przykład)
                    </p>
                    <p className="text-xs text-gray-500">
                      Temat: Rezerwacja {rez.numer}: dokumenty i zaliczka
                    </p>
                    <p className="mt-3 text-gray-800 dark:text-gray-200">
                      Dzień dobry, {rez.imie},
                    </p>
                    <p className="mt-2 text-gray-800 dark:text-gray-200">
                      dziękujemy za rezerwację: {rez.wycieczka}, {rez.daty} (
                      {rez.osoby} os.). Cena łącznie {PLN(rez.razem)}. Do
                      potwierdzenia miejsc potrzebujemy zaliczki{" "}
                      {PLN(rez.zaliczka)} oraz danych z paszportów lub dowodów.
                    </p>
                    <button
                      type="button"
                      onClick={() => dalej("wyslane", "demo_link_dokumentow")}
                      className="btn-primary mt-4"
                    >
                      Prześlij dokumenty (link z maila)
                    </button>
                  </div>
                </div>
              )}

              {krok === "wyslane" && rez && (
                <div className="mt-5 animate-fade-up rounded-2xl border border-gray-200/80 bg-white/70 p-4 sm:p-5 dark:border-gray-700 dark:bg-gray-900/60">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Dokumenty dla rezerwacji {rez.numer}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    {Array.from({ length: rez.osoby }, (_, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between rounded-xl bg-gray-100 px-3 py-2 dark:bg-gray-800"
                      >
                        <span>Uczestnik {i + 1}: paszport lub dowód</span>
                        <span className="rounded-full border border-dashed border-gray-400 px-2 py-0.5 text-xs text-gray-500">
                          wybierz plik (demo)
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                    Biuro widzi, kto przesłał dokumenty, a kto jeszcze nie, i samo wysyła przypomnienie przed terminem zaliczki. Zaliczka:{" "}
                    {PLN(rez.zaliczka)}.
                  </p>
                  <button
                    type="button"
                    onClick={od_nowa}
                    className="mt-4 text-sm font-semibold text-indigo-600 underline dark:text-indigo-400"
                  >
                    Zarezerwuj kolejne miejsca
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {widok === "biuro" && (
          <div className={`mt-5 p-4 sm:p-5 ${panel}`}>
            <p className="mb-3 flex items-start gap-2 rounded-xl bg-gray-900 px-3 py-2 text-sm font-semibold text-white dark:bg-gray-100 dark:text-gray-900">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="mt-0.5 h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span>
                Panel biura, dostęp po zalogowaniu. Klienci tego nie widzą.
              </span>
            </p>
            <h3 className="font-bold text-gray-900 dark:text-white">
              Widok biura: wyjazdy, obłożenie i listy rezerwowe
            </h3>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Tak widzi to pracownik biura. Przycisk „Klient rezygnuje”
              pokazuje, co dzieje się, gdy ktoś odwoła wyjazd.
            </p>
            <div className="mt-3 flex gap-1 overflow-x-auto pb-1 text-xs font-semibold">
              {WYCIECZKI.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={biuroWid === x.id}
                  onClick={() => setBiuroWid(x.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 transition ${biuroWid === x.id ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-200/80 bg-white/70 text-gray-700 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-300"}`}
                >
                  <span className={`h-2 w-2 rounded-full ${x.kolor.kropka}`} />
                  {x.krotka}
                </button>
              ))}
            </div>
            {biuroKomunikat && (
              <p
                className="mt-3 rounded-xl border border-amber-300/60 bg-amber-50 p-3 text-sm text-gray-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-white"
                role="status"
              >
                {biuroKomunikat}
              </p>
            )}
            <ul className="mt-3 space-y-3">
              {WYCIECZKI.find((x) => x.id === biuroWid)!.terminy.map((x) => {
                const bw = WYCIECZKI.find((v) => v.id === biuroWid)!;
                const l = lista[x.id] ?? [];
                const zajete = bw.miejsca - miejsca[x.id];
                const przychod = zajete * x.cena;
                return (
                  <li
                    key={x.id}
                    className="rounded-xl border border-gray-200/70 bg-white/70 p-3 text-sm dark:border-gray-700/60 dark:bg-gray-900/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Wyjazd {daty(x.data, 1).start}: zajęte {zajete}/
                        {bw.miejsca}
                        <span
                          className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${SEZONY[x.sezon].plakietka}`}
                        >
                          {PLN(x.cena)}
                        </span>
                      </span>
                      <button
                        type="button"
                        disabled={zajete < 2}
                        onClick={() => rezygnacja(x.id, 2)}
                        className="rounded-xl border border-gray-300 px-3 py-1 text-xs font-semibold text-gray-900 transition hover:border-indigo-500 disabled:opacity-40 dark:border-gray-600 dark:text-white"
                      >
                        Klient rezygnuje (2 os.)
                      </button>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${bw.kolor.gradient}`}
                        style={{ width: `${(zajete / bw.miejsca) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                      Sprzedane: {PLN(przychod)}
                    </p>
                    {l.length === 0 ? (
                      <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                        Lista rezerwowa pusta.
                      </p>
                    ) : (
                      <ol className="mt-2 space-y-1.5">
                        {l.map((r, i) => (
                          <li
                            key={r.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-100 px-2 py-1.5 dark:bg-gray-800"
                          >
                            <span className="text-gray-900 dark:text-white">
                              {i + 1}. {r.imie}, {r.osoby} os., {r.tel}
                              {r.status === "powiadomiony" && (
                                <span className="ml-2 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  SMS wysłany
                                </span>
                              )}
                            </span>
                            {r.status === "powiadomiony" && (
                              <button
                                type="button"
                                onClick={() => przenies(x.id, r)}
                                className="btn-primary !px-3 !py-1 text-xs"
                              >
                                Przenieś na listę uczestników
                              </button>
                            )}
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
