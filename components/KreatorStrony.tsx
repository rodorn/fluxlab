"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  },
};

const KOLORY = ["#111827", "#1d4ed8", "#0f766e", "#be185d", "#c2410c"];

function adresZ(nazwa: string): string {
  const s = nazwa
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 22);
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

function Makieta({
  nazwa,
  b,
  kolor,
  tel,
}: {
  nazwa: string;
  b: Branza;
  kolor: string;
  tel: boolean;
}) {
  const firma = nazwa.trim() || "Twoja Firma";
  const inicjal = firma[0]?.toUpperCase() ?? "T";
  return (
    <div
      className="kreator-makieta relative h-full w-full overflow-hidden bg-white text-left"
      style={{ fontFamily: "inherit", color: "#0f172a" }}
    >
      <div
        className="absolute inset-x-0 top-0 h-[70%]"
        style={{
          background: `radial-gradient(120% 90% at 85% 10%, ${kolor}22, transparent 60%), linear-gradient(180deg, ${kolor}0d, #fff)`,
        }}
      />
      <div
        className={`relative flex items-center justify-between ${tel ? "px-5 py-4" : "px-10 py-5"}`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="grid place-items-center rounded-lg font-bold text-white"
            style={{
              background: kolor,
              width: tel ? 30 : 34,
              height: tel ? 30 : 34,
              fontSize: tel ? 15 : 17,
            }}
          >
            {inicjal}
          </span>
          <span
            className="max-w-[16ch] truncate font-semibold"
            style={{ fontSize: tel ? 16 : 18 }}
          >
            {firma}
          </span>
        </div>
        {tel ? (
          <span className="flex flex-col gap-1">
            <i className="block h-0.5 w-5 rounded bg-slate-800" />
            <i className="block h-0.5 w-5 rounded bg-slate-800" />
            <i className="block h-0.5 w-5 rounded bg-slate-800" />
          </span>
        ) : (
          <div className="flex items-center gap-7 text-[15px] text-slate-600">
            <span>{b.uslugi[0]}</span>
            <span>Cennik</span>
            <span>Opinie</span>
            <span>Kontakt</span>
            <span
              className="rounded-lg px-4 py-2 font-semibold text-white"
              style={{ background: kolor }}
            >
              {b.przycisk}
            </span>
          </div>
        )}
      </div>

      <div
        key={b.haslo}
        className={`relative grid ${tel ? "grid-cols-1 gap-6 px-5 pt-6" : "grid-cols-[1.15fr_1fr] gap-10 px-10 pt-10"}`}
      >
        <div>
          <p
            className="kreator-w kreator-w1 font-semibold uppercase tracking-[0.14em]"
            style={{ color: kolor, fontSize: tel ? 11 : 12 }}
          >
            {b.etykieta === "Inna" ? "Twoja branża" : b.etykieta}
          </p>
          <h3
            className="kreator-w kreator-w2 mt-3 font-bold leading-[1.08] tracking-tight"
            style={{ fontSize: tel ? 30 : 44 }}
          >
            {b.haslo}
          </h3>
          <p
            className="kreator-w kreator-w3 mt-4 text-slate-600"
            style={{ fontSize: tel ? 15 : 17, lineHeight: 1.5 }}
          >
            {b.pod}
          </p>
          <div className="kreator-w kreator-w4 mt-6 flex items-center gap-3">
            <span
              className="rounded-xl px-5 py-3 font-semibold text-white shadow-lg"
              style={{
                background: kolor,
                fontSize: tel ? 15 : 16,
                boxShadow: `0 10px 24px -10px ${kolor}`,
              }}
            >
              {b.przycisk}
            </span>
            <span
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700"
              style={{ fontSize: tel ? 15 : 16 }}
            >
              Zadzwoń
            </span>
          </div>
          <p
            className="kreator-w kreator-w5 mt-5 text-slate-500"
            style={{ fontSize: tel ? 13 : 14 }}
          >
            <span style={{ color: "#f59e0b", letterSpacing: 2 }}>★★★★★</span>{" "}
            opinie klientów z Google
          </p>
        </div>
        <div
          className={`grid gap-3 ${tel ? "grid-cols-3" : "grid-cols-1 content-start pt-2"}`}
        >
          {b.uslugi.map((u, i) => (
            <div
              key={u}
              className={`kreator-w rounded-2xl border border-slate-200 bg-white/90 shadow-sm ${tel ? "p-3" : "flex items-center gap-4 p-4"}`}
              style={{ animationDelay: `${0.35 + i * 0.1}s` }}
            >
              <span
                className="grid shrink-0 place-items-center rounded-xl"
                style={{
                  background: `${kolor}18`,
                  width: tel ? 32 : 44,
                  height: tel ? 32 : 44,
                }}
              >
                <span
                  className="rounded-full"
                  style={{
                    background: kolor,
                    width: tel ? 10 : 14,
                    height: tel ? 10 : 14,
                  }}
                />
              </span>
              <span
                className={
                  tel
                    ? "mt-2 block text-[12px] font-semibold leading-tight"
                    : "flex-1"
                }
              >
                <span className={tel ? "" : "block text-[17px] font-semibold"}>
                  {u}
                </span>
                {!tel && (
                  <span className="mt-0.5 block text-[14px] text-slate-500">
                    Termin i cena od razu na stronie
                  </span>
                )}
              </span>
              {!tel && <span style={{ color: kolor }}>→</span>}
            </div>
          ))}
        </div>
      </div>

      <div
        key={`z-${b.zapytanie[1]}`}
        className={`kreator-zapytanie absolute flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xl ${tel ? "inset-x-4 bottom-4" : "bottom-6 right-8 w-[340px]"}`}
      >
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-sm font-bold text-white">
          @
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold text-slate-900">
            Nowe zapytanie ze strony{" "}
            <span className="font-normal text-slate-400">· teraz</span>
          </span>
          <span className="mt-0.5 block text-[13px] leading-snug text-slate-600">
            {b.zapytanie[0]}: {b.zapytanie[1]}
          </span>
        </span>
      </div>
    </div>
  );
}

export default function KreatorStrony() {
  const router = useRouter();
  const [nazwa, setNazwa] = useState("");
  const [branza, setBranza] = useState("inne");
  const [reczna, setReczna] = useState(false);
  const [kolor, setKolor] = useState<string | null>(null);
  const [skala, setSkala] = useState(0);
  const [tel, setTel] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [wysylka, setWysylka] = useState(false);
  const ramka = useRef<HTMLDivElement>(null);
  const zgloszone = useRef(new Set<string>());
  const przewiniete = useRef(false);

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
      setTel(t);
      setSkala(w / (t ? SZER_TEL : SZER_KOMP));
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
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: nazwa.trim(),
      problemType:
        "Strona do 5 podstron, 1 050 zł (kreator na stronie głównej)",
      problemScale: "nie-wiemy",
      message: `Kreator na stronie głównej: firma „${nazwa.trim() || "nie podano"}”, branża: ${b.etykieta}, kolor ${akcent}, adres ${adresZ(nazwa)}. Chce taką stronę za 1 050 zł.`,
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
      data-poza-reklama=""
      className="animate-fade-up-1 mt-9 w-full max-w-5xl"
    >
      <style>{`
        @keyframes kreator-w{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes kreator-z{0%,30%{opacity:0;transform:translateY(18px) scale(.96)}38%,92%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6px)}}
        .kreator-w{animation:kreator-w .7s cubic-bezier(.22,1,.36,1) both}
        .kreator-w1{animation-delay:.02s}.kreator-w2{animation-delay:.08s}.kreator-w3{animation-delay:.16s}.kreator-w4{animation-delay:.24s}.kreator-w5{animation-delay:.3s}
        .kreator-zapytanie{animation:kreator-z 6s cubic-bezier(.22,1,.36,1) .6s infinite both}
        .kreator-makieta *{transition:background-color .5s,color .5s,border-color .5s,box-shadow .5s}
        @media (prefers-reduced-motion:reduce){.kreator-w,.kreator-zapytanie{animation:none}}
      `}</style>

      <div className="mx-auto flex max-w-2xl flex-col gap-2.5 sm:flex-row">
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
            if (przewiniete.current) return;
            przewiniete.current = true;
            const g = e.currentTarget.getBoundingClientRect().top;
            if (g > 140) window.scrollBy({ top: g - 110, behavior: "smooth" });
          }}
          placeholder="Wpisz nazwę firmy, np. Fizjo Wola"
          className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-base text-gray-900 shadow-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
        />
      </div>
      <div className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-center gap-1.5">
        {Object.entries(BRANZE).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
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
                setKolor(k);
                raz("kreator_kolor");
              }}
              className={`h-6 w-6 rounded-full border-2 transition ${akcent === k ? "scale-110 border-gray-900 dark:border-white" : "border-white dark:border-white/20"}`}
              style={{ background: k }}
            />
          ))}
        </span>
      </div>

      <div className="relative mx-auto mt-6 max-w-4xl">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-60 blur-3xl transition-colors duration-700"
          style={{
            background: `radial-gradient(60% 60% at 50% 40%, ${akcent}55, transparent 70%)`,
          }}
        />
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.45)] dark:border-white/10">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
            <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-lg bg-white px-3 py-1 text-left text-xs text-gray-500">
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
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-emerald-700 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              podgląd na żywo
            </span>
          </div>
          <div
            ref={ramka}
            className="relative w-full"
            style={{
              height: skala ? wys * skala : undefined,
              aspectRatio: skala ? undefined : "960 / 560",
            }}
          >
            {skala > 0 && (
              <div
                className="absolute left-0 top-0 origin-top-left"
                style={{
                  width: szer,
                  height: wys,
                  transform: `scale(${skala})`,
                }}
              >
                <Makieta nazwa={nazwa} b={b} kolor={akcent} tel={tel} />
              </div>
            )}
          </div>
        </div>
      </div>

      <form
        onSubmit={wyslij}
        noValidate
        className="mx-auto mt-7 max-w-2xl text-left"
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
