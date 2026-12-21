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
  slowa?: RegExp;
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
    slowa:
      /fizjo|gabinet|dent|stomat|lekarz|klinik|przychodni|psycholog|rehab|zdrow|medy|ortod|weteryn/i,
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
    slowa:
      /bud|remont|dach|instal|elektr|hydraul|wykończ|wykoncz|ogrod|okna|okien|stolar|posadz|malar|klimat/i,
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
    slowa:
      /salon|fryz|beauty|kosmet|uroda|paznok|barber|spa\b|makija|brwi|rzęs|rzes|tatua/i,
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
    slowa:
      /restaur|kawiar|pizz|bistro|\bbar\b|cater|gastro|pierog|kuchni|cukier|piekar|sushi|kebab|burger/i,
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
    slowa:
      /warszt|mechan|auto|samoch|opon|wulkan|serwis|detail|lakier|myjni|motocyk/i,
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
  },
};

const DEMO = [
  "Fizjo Wola",
  "Remonty Nowak",
  "Salon Bella",
  "Biuro Rachunkowe Lis",
  "Pizzeria Roma",
  "Auto Serwis Kowal",
];

const KOLORY = ["#111827", "#1d4ed8", "#0f766e", "#be185d", "#c2410c"];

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

function Makieta({
  nazwa,
  klucz,
  b,
  kolor,
  tel,
}: {
  nazwa: string;
  klucz: string;
  b: Branza;
  kolor: string;
  tel: boolean;
}) {
  const firma = nazwa.trim() || "Twoja Firma";
  const inicjal = firma[0]?.toUpperCase() ?? "T";
  const foto = `/kreator/${klucz}.webp`;

  const ocena = (
    <span className="flex items-center gap-2.5">
      <span
        className="font-bold tracking-tight"
        style={{ fontSize: tel ? 18 : 26 }}
      >
        4,9
      </span>
      <span className="leading-tight">
        <span
          className="block"
          style={{ color: "#f59e0b", letterSpacing: 1.5, fontSize: tel ? 11 : 13 }}
        >
          ★★★★★
        </span>
        <span className="block text-slate-500" style={{ fontSize: tel ? 10 : 12 }}>
          127 opinii w Google
        </span>
      </span>
    </span>
  );

  const widget = (
    <div
      className={`rounded-2xl border border-white/70 bg-white/95 shadow-2xl backdrop-blur ${tel ? "p-3.5" : "p-4"}`}
      style={{ boxShadow: `0 24px 48px -20px ${kolor}66, 0 8px 20px -12px rgba(15,23,42,.25)` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold" style={{ fontSize: tel ? 13 : 14 }}>
          {b.widget[0]}
        </span>
        <span className="flex items-center gap-1.5 text-emerald-600" style={{ fontSize: tel ? 10 : 11 }}>
          <i className="block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          na żywo
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {b.widget[1].map((o, i) => (
          <span
            key={o}
            className="rounded-lg border px-1 py-2 text-center font-semibold"
            style={{
              fontSize: tel ? 12 : 13,
              background: i === 0 ? kolor : "#fff",
              color: i === 0 ? "#fff" : "#334155",
              borderColor: i === 0 ? kolor : "#e2e8f0",
            }}
          >
            {o}
          </span>
        ))}
      </div>
      <p className="mt-2.5 text-slate-500" style={{ fontSize: tel ? 10.5 : 11.5 }}>
        Potwierdzenie SMS od razu, bez dzwonienia
      </p>
    </div>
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

  return (
    <div
      className="kreator-makieta relative h-full w-full overflow-hidden bg-white text-left"
      style={{ fontFamily: "inherit", color: "#0f172a" }}
    >
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full"
        style={{ background: `radial-gradient(closest-side, ${kolor}1f, transparent)` }}
      />
      <div
        className={`relative z-10 flex items-center justify-between ${tel ? "px-5 py-3.5" : "px-9 py-4"}`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="grid place-items-center rounded-xl font-bold text-white"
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
            className="max-w-[16ch] truncate font-semibold tracking-tight"
            style={{ fontSize: tel ? 16 : 18 }}
          >
            {firma}
          </span>
        </div>
        {tel ? (
          <span className="flex flex-col gap-1">
            <i className="block h-0.5 w-5 rounded bg-slate-800" />
            <i className="block h-0.5 w-5 rounded bg-slate-800" />
            <i className="block h-0.5 w-3.5 self-end rounded bg-slate-800" />
          </span>
        ) : (
          <div className="flex items-center gap-6 text-[14px] text-slate-600">
            <span>{b.uslugi[0]}</span>
            <span>Cennik</span>
            <span>Opinie</span>
            <span>Kontakt</span>
            <span
              className="rounded-full px-4 py-2 font-semibold text-white"
              style={{ background: kolor }}
            >
              {b.przycisk}
            </span>
          </div>
        )}
      </div>

      {tel ? (
        <>
          <div
            key={foto}
            className="kreator-foto relative mx-4 h-[200px] overflow-hidden rounded-3xl bg-slate-200"
          >
            <img src={foto} srcSet={`/kreator/${klucz}-m.webp 600w, ${foto} 1100w`} sizes={ROZMIAR_FOTO} width={1100} height={733} decoding="sync" alt="" className="h-full w-full object-cover object-[65%_50%]" fetchPriority="high" />
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(180deg, transparent 45%, ${kolor}55)` }}
            />
            <span className="absolute bottom-3 left-3 rounded-2xl bg-white/95 px-3 py-2 shadow-lg">
              {ocena}
            </span>
          </div>
          <div key={b.haslo} className="relative px-5 pt-5">
            <p
              className="kreator-w kreator-w1 font-semibold uppercase tracking-[0.16em]"
              style={{ color: kolor, fontSize: 10.5 }}
            >
              {b.etykieta === "Inna" ? "Twoja branża" : b.etykieta}
            </p>
            <p
              className="kreator-w kreator-w2 mt-2 text-balance font-bold leading-[1.08] tracking-tight"
              style={{ fontSize: 26 }}
            >
              {b.haslo}
            </p>
            <div className="kreator-w kreator-w3 mt-4 flex items-center gap-2.5">
              <span
                className="rounded-full px-5 py-2.5 text-[14px] font-semibold text-white"
                style={{ background: kolor, boxShadow: `0 10px 22px -10px ${kolor}` }}
              >
                {b.przycisk}
              </span>
              <span className="rounded-full border border-slate-300 px-4 py-2.5 text-[14px] font-semibold text-slate-700">
                Zadzwoń
              </span>
            </div>
            <div className="kreator-w kreator-w4 mt-4">{widget}</div>
          </div>
        </>
      ) : (
        <>
          <div
            key={foto}
            className="kreator-foto absolute bottom-0 right-0 top-[68px] w-[45%] overflow-hidden rounded-tl-[40px] bg-slate-200"
          >
            <img src={foto} srcSet={`/kreator/${klucz}-m.webp 600w, ${foto} 1100w`} sizes={ROZMIAR_FOTO} width={1100} height={733} decoding="sync" alt="" className="h-full w-full object-cover object-[65%_50%]" fetchPriority="high" />
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(200deg, transparent 40%, ${kolor}66)` }}
            />
          </div>
          <div
            className="kreator-w kreator-w3 absolute left-[49%] top-[300px] z-10 rounded-2xl bg-white px-4 py-3 shadow-xl"
          >
            {ocena}
          </div>
          <div className="kreator-w kreator-w5 absolute bottom-7 left-[50%] z-10 w-[300px]">
            {widget}
          </div>
          <div key={b.haslo} className="relative w-[52%] pl-9 pr-6 pt-9">
            <p
              className="kreator-w kreator-w1 font-semibold uppercase tracking-[0.16em]"
              style={{ color: kolor, fontSize: 12 }}
            >
              {b.etykieta === "Inna" ? "Twoja branża" : b.etykieta}
            </p>
            <p
              className="kreator-w kreator-w2 mt-3 text-balance font-bold leading-[1.05] tracking-tight"
              style={{ fontSize: 42 }}
            >
              {b.haslo}
            </p>
            <p
              className="kreator-w kreator-w3 mt-4 text-slate-600"
              style={{ fontSize: 16, lineHeight: 1.55 }}
            >
              {b.pod}
            </p>
            <div className="kreator-w kreator-w4 mt-6 flex items-center gap-3">
              <span
                className="rounded-full px-6 py-3 text-[15px] font-semibold text-white"
                style={{ background: kolor, boxShadow: `0 14px 28px -12px ${kolor}` }}
              >
                {b.przycisk}
              </span>
              <span className="rounded-full border border-slate-300 px-5 py-3 text-[15px] font-semibold text-slate-700">
                Zadzwoń
              </span>
            </div>
            <div className="kreator-w kreator-w5 mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5">
              {b.uslugi.map((u, i) => (
                <div key={u} className="min-w-0">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-xl"
                    style={{ background: `${kolor}14` }}
                  >
                    <Ikona d={IKONY[i]} kolor={kolor} r={19} />
                  </span>
                  <span className="mt-2 block truncate text-[14px] font-semibold">{u}</span>
                  <span className="block text-[12px] text-slate-500">{b.opisy[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      {zapytanie}
    </div>
  );
}

const ROZMIAR_FOTO = "(max-width: 599px) 330px, 740px";

export default function KreatorStrony() {
  preload("/kreator/zdrowie.webp", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: "/kreator/zdrowie-m.webp 600w, /kreator/zdrowie.webp 1100w",
    imageSizes: ROZMIAR_FOTO,
  });
  const router = useRouter();
  const [nazwa, setNazwa] = useState(DEMO[0]);
  const [branza, setBranza] = useState(() => wykryj(DEMO[0]) ?? "inne");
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
    let n = DEMO[0].length;
    let faza: "pisze" | "stoi" | "kasuje" = "stoi";
    let pierwszy = true;
    const wolno = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ustaw = (v: string) => {
      setNazwa(v);
      const w = wykryj(v);
      if (w) setBranza(w);
    };
    const krok = () => {
      if (!demoRef.current) return;
      const cel = DEMO[i];
      if (wolno) {
        ustaw(cel);
        i = (i + 1) % DEMO.length;
        t = setTimeout(krok, 4000);
        return;
      }
      if (faza === "pisze") {
        n++;
        setNazwa(cel.slice(0, n));
        if (n === 1) {
          const w = wykryj(cel);
          if (w) setBranza(w);
        }
        if (n >= cel.length) faza = "stoi";
        t = setTimeout(krok, n >= cel.length ? 2800 : 55 + Math.random() * 70);
      } else if (faza === "stoi") {
        faza = "kasuje";
        t = setTimeout(krok, 0);
      } else {
        n--;
        setNazwa(cel.slice(0, n));
        if (n <= 0) {
          faza = "pisze";
          i = (i + 1) % DEMO.length;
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
      for (const k of Object.keys(BRANZE)) new Image().src = `/kreator/${k}${innerWidth < 600 ? "-m" : ""}.webp`;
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

  const b = BRANZE[branza];
  const akcent = kolor ?? b.kolor;
  const szer = tel ? SZER_TEL : SZER_KOMP;
  const wys = tel ? WYS_TEL : WYS_KOMP;

  function zmienNazwe(v: string) {
    setNazwa(v);
    raz("kreator_nazwa");
    if (!reczna) {
      const w = wykryj(v);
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
      problemType:
        "Strona do 5 podstron, 1 050 zł (kreator)",
      problemScale: "nie-wiemy",
      message: `Kreator strony: firma „${firma || "nie podano"}”, branża: ${demo ? "nie wybrano (demo)" : b.etykieta}, kolor ${akcent}, adres ${adresZ(firma)}. Chce taką stronę za 1 050 zł.`,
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
        @keyframes kreator-f{from{opacity:.01}to{opacity:1}}
        .kreator-foto img{animation:kreator-f 1.1s cubic-bezier(.22,1,.36,1) both}
        .kreator-makieta *{transition:background-color .5s,color .5s,border-color .5s,box-shadow .5s}
        @keyframes kreator-k{50%{opacity:0}}
        .kreator-kursor{animation:kreator-k 1s steps(1) infinite}
        @media (prefers-reduced-motion:reduce){.kreator-w,.kreator-zapytanie,.kreator-foto img{animation:none}}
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
          autoComplete="organization"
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
        <span
          className="ml-1 flex items-center gap-1.5"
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
              {adresZ(nazwa)}
            </span>
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-emerald-700 md:flex dark:text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              podgląd na żywo
            </span>
            {!tel && (
              <span
                role="group"
                aria-label="Widok podglądu"
                className="ml-1 hidden shrink-0 rounded-lg border border-gray-200 bg-white p-0.5 sm:flex dark:border-white/10 dark:bg-white/[0.05]"
              >
                {[
                  [false, "Komputer", "M3 5h18v11H3zM8 20h8M12 16v4"],
                  [true, "Telefon", "M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5ZM11 18.5h2"],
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
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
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
              style={{ width: SZER_TEL, height: WYS_TEL, transform: "scale(var(--ks,0.95))" }}
            >
              <Makieta nazwa={nazwa} klucz={branza} b={b} kolor={akcent} tel />
            </div>
            <div
              className="kreator-vk absolute left-0 top-0 origin-top-left"
              style={{ width: SZER_KOMP, height: WYS_KOMP, transform: "scale(var(--ks,1))" }}
            >
              <Makieta nazwa={nazwa} klucz={branza} b={b} kolor={akcent} tel={false} />
            </div>
            {skala > 0 && !tel && podglTel && (
              <div
                className="absolute inset-0 grid place-items-center"
                style={{ background: `radial-gradient(70% 90% at 50% 60%, ${akcent}26, #f8fafc 70%), #f8fafc` }}
              >
                {(() => {
                  const s2 = (WYS_KOMP * skala - 40) / (WYS_TEL + 24);
                  return (
                    <div
                      className="kreator-w overflow-hidden rounded-[44px] border-[12px] border-gray-900 bg-gray-900 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.55)]"
                      style={{ width: (SZER_TEL + 24) * s2, height: (WYS_TEL + 24) * s2, borderWidth: 12 * s2, borderRadius: 44 * s2 }}
                    >
                      <div
                        className="origin-top-left overflow-hidden"
                        style={{ width: SZER_TEL, height: WYS_TEL, transform: `scale(${s2})`, borderRadius: 32 }}
                      >
                        <Makieta nazwa={nazwa} klucz={branza} b={b} kolor={akcent} tel />
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-12 -top-px z-10 hidden h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[10%] -bottom-16 -z-10 hidden h-28 rounded-[50%] opacity-70 blur-2xl transition-colors duration-700 dark:block"
          style={{ background: `radial-gradient(50% 50% at 50% 50%, ${akcent}88, transparent 70%)` }}
        />
      </div>

      <form
        onSubmit={wyslij}
        noValidate
        className="order-5 mx-auto mt-7 w-full max-w-2xl text-left"
      >
        <p className="text-center text-base font-semibold text-gray-900 dark:text-white">
          Taka strona, gotowa w 2 dni, za 1 050 zł netto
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
