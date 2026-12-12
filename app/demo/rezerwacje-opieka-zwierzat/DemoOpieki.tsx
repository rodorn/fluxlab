"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Usluga = "spacer" | "petsitting" | "specjalne";
type Platnosc = "calosc" | "zaliczka";

const BEZ = "#d9c2a0";
const LAPKA_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 32 32'><g fill='${BEZ}' stroke='#5b4632' stroke-width='1.4'><ellipse cx='16' cy='21' rx='7' ry='6'/><ellipse cx='7' cy='13' rx='3' ry='4'/><ellipse cx='12.5' cy='7.5' rx='3' ry='4'/><ellipse cx='19.5' cy='7.5' rx='3' ry='4'/><ellipse cx='25' cy='13' rx='3' ry='4'/></g></svg>`;
const KURSOR = `url("data:image/svg+xml;utf8,${LAPKA_SVG.replace(/#/g, "%23").replace(/"/g, "'")}") 14 14, auto`;

const SWIETA = new Set([
  "12-24",
  "12-25",
  "12-26",
  "12-31",
  "01-01",
  "01-06",
  "04-05",
  "04-06",
  "05-01",
  "05-03",
  "11-01",
  "11-11",
]);
const GODZINY = ["7:00", "9:00", "11:00", "13:00", "15:00", "17:00", "19:00"];
const DNI = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];
const MIESIACE = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

const CENNIK = {
  spacer30: 35,
  spacer60: 55,
  kolejnyPiesSpacer: 0.5,
  doba: 120,
  kolejneZwierzeDoba: 40,
  swietaProc: 0.3,
  lekiDzien: 15,
};

const KOD_RABATOWY = "MRUCZEK10";

const klucz = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const mmdd = (d: Date) =>
  `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dzis = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const dodajDni = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const zl = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`;
const dataPl = (d: Date) =>
  d.toLocaleDateString("pl-PL", { day: "numeric", month: "long" });

function zajeteDni(usluga: Usluga): Set<string> {
  const s = new Set<string>();
  const start = dzis();
  for (let i = 0; i < 70; i++) {
    const d = dodajDni(start, i);
    const h =
      (d.getDate() * 7 +
        d.getMonth() * 13 +
        (usluga === "petsitting" ? 3 : 5)) %
      11;
    if (h === 0 || h === 4) s.add(klucz(d));
  }
  return s;
}

function zajeteGodziny(d: Date): Set<string> {
  const s = new Set<string>();
  GODZINY.forEach((g, i) => {
    if ((d.getDate() + i * 3) % 5 === 0) s.add(g);
  });
  return s;
}

function Kalendarz({
  zajete,
  od,
  doDnia,
  onWybierz,
}: {
  zajete: Set<string>;
  od: Date | null;
  doDnia: Date | null;
  onWybierz: (d: Date) => void;
}) {
  const [miesiac, setMiesiac] = useState(() => {
    const d = dzis();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const t = dzis();
  const pierwszy = (miesiac.getDay() + 6) % 7;
  const ileDni = new Date(
    miesiac.getFullYear(),
    miesiac.getMonth() + 1,
    0,
  ).getDate();
  const komorki: (Date | null)[] = [];
  for (let i = 0; i < pierwszy; i++) komorki.push(null);
  for (let i = 1; i <= ileDni; i++)
    komorki.push(new Date(miesiac.getFullYear(), miesiac.getMonth(), i));
  const maxMiesiac = new Date(t.getFullYear(), t.getMonth() + 2, 1);

  return (
    <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 p-3">
      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          className="px-3 py-1 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/30 disabled:opacity-30"
          disabled={miesiac <= new Date(t.getFullYear(), t.getMonth(), 1)}
          onClick={() =>
            setMiesiac(
              new Date(miesiac.getFullYear(), miesiac.getMonth() - 1, 1),
            )
          }
          aria-label="Poprzedni miesiąc"
        >
          ‹
        </button>
        <span className="font-semibold">
          {MIESIACE[miesiac.getMonth()]} {miesiac.getFullYear()}
        </span>
        <button
          type="button"
          className="px-3 py-1 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/30 disabled:opacity-30"
          disabled={miesiac >= maxMiesiac}
          onClick={() =>
            setMiesiac(
              new Date(miesiac.getFullYear(), miesiac.getMonth() + 1, 1),
            )
          }
          aria-label="Następny miesiąc"
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
        {DNI.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {komorki.map((d, i) => {
          if (!d) return <div key={`p${i}`} />;
          const k = klucz(d);
          const przeszly = d < t;
          const zajety = zajete.has(k);
          const swieto = SWIETA.has(mmdd(d));
          const wZakresie =
            od && doDnia
              ? d >= od && d <= doDnia
              : od
                ? klucz(od) === k
                : false;
          const krawedz =
            (od && klucz(od) === k) || (doDnia && klucz(doDnia) === k);
          return (
            <button
              key={k}
              type="button"
              disabled={przeszly || zajety}
              onClick={() => onWybierz(d)}
              title={
                zajety
                  ? "Termin zajęty"
                  : swieto
                    ? "Święto: dopłata 30%"
                    : undefined
              }
              className={[
                "relative h-10 rounded-lg text-sm transition",
                przeszly ? "text-gray-300 dark:text-gray-600" : "",
                zajety
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-400 line-through"
                  : "",
                !przeszly && !zajety && !wZakresie
                  ? "hover:bg-amber-100 dark:hover:bg-amber-900/30"
                  : "",
                wZakresie ? "bg-amber-200 dark:bg-amber-800/60" : "",
                krawedz ? "ring-2 ring-amber-600 font-semibold" : "",
              ].join(" ")}
            >
              {d.getDate()}
              {swieto && !przeszly && (
                <span className="absolute top-0.5 right-1 text-[9px] text-rose-500">
                  ★
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
        <span>
          <span className="inline-block w-3 h-3 rounded bg-gray-200 dark:bg-gray-700 align-middle mr-1" />
          zajęte
        </span>
        <span>
          <span className="text-rose-500 mr-1">★</span>święto, dopłata 30%
        </span>
      </div>
    </div>
  );
}

export default function DemoOpieki() {
  const [usluga, setUsluga] = useState<Usluga>("spacer");
  const [zarezerwowane, setZarezerwowane] = useState<Record<Usluga, string[]>>({
    spacer: [],
    petsitting: [],
    specjalne: [],
  });
  const [od, setOd] = useState<Date | null>(null);
  const [doDnia, setDoDnia] = useState<Date | null>(null);
  const [godziny, setGodziny] = useState<string[]>([]);
  const [dlugoscSpaceru, setDlugoscSpaceru] = useState<30 | 60>(60);
  const [zwierzeta, setZwierzeta] = useState(1);
  const [leki, setLeki] = useState(false);
  const [rezerwacjeWRoku, setRezerwacjeWRoku] = useState(0);
  const [kod, setKod] = useState("");
  const [platnosc, setPlatnosc] = useState<Platnosc>("zaliczka");
  const [napiwek, setNapiwek] = useState(0);
  const [pupil, setPupil] = useState({
    imie: "",
    gatunek: "Pies",
    rasa: "",
    wiek: "",
    lekiOpis: "",
    uwagi: "",
  });
  const [opisSpecjalne, setOpisSpecjalne] = useState("");
  const [potwierdzenie, setPotwierdzenie] = useState<null | {
    nr: string;
    kwota: number;
    doZaplaty: number;
    odwolanie: Date;
    opis: string;
  }>(null);
  const [blad, setBlad] = useState("");
  const [slady, setSlady] = useState<
    { id: number; x: number; y: number; r: number }[]
  >([]);
  const ramka = useRef<HTMLDivElement>(null);
  const ostatni = useRef(0);
  const licznik = useRef(0);

  useEffect(() => {
    zglosZdarzenie("demo_opieka_wejscie");
  }, []);

  const zajete = useMemo(() => {
    const s = zajeteDni(usluga);
    zarezerwowane[usluga].forEach((k) => s.add(k));
    return s;
  }, [usluga, zarezerwowane]);

  const zmienUsluge = (u: Usluga) => {
    setUsluga(u);
    setOd(null);
    setDoDnia(null);
    setGodziny([]);
    setBlad("");
    zglosZdarzenie(`demo_opieka_${u}`);
  };

  const wybierzDzien = (d: Date) => {
    setBlad("");
    if (usluga !== "petsitting") {
      setOd(d);
      setDoDnia(null);
      setGodziny([]);
      return;
    }
    if (!od || doDnia || d < od) {
      setOd(d);
      setDoDnia(null);
      return;
    }
    for (let x = new Date(od); x <= d; x = dodajDni(x, 1)) {
      if (zajete.has(klucz(x))) {
        setBlad(
          `W wybranym zakresie ${dataPl(x)} jest już zajęty. Wybierz inny zakres.`,
        );
        return;
      }
    }
    setDoDnia(d);
  };

  const dniPobytu = useMemo(() => {
    if (usluga === "petsitting" && od) {
      const koniec = doDnia ?? od;
      const lista: Date[] = [];
      for (let x = new Date(od); x <= koniec; x = dodajDni(x, 1))
        lista.push(new Date(x));
      return lista;
    }
    if (usluga === "spacer" && od) return [od];
    return [];
  }, [usluga, od, doDnia]);

  const wycena = useMemo(() => {
    const pozycje: { opis: string; kwota: number }[] = [];
    if (usluga === "specjalne" || dniPobytu.length === 0)
      return { pozycje, suma: 0 };
    const swieta = dniPobytu.filter((d) => SWIETA.has(mmdd(d))).length;
    if (usluga === "spacer") {
      if (godziny.length === 0) return { pozycje, suma: 0 };
      const cena = dlugoscSpaceru === 30 ? CENNIK.spacer30 : CENNIK.spacer60;
      const naSpacer = cena * (1 + (zwierzeta - 1) * CENNIK.kolejnyPiesSpacer);
      pozycje.push({
        opis: `${godziny.length} × spacer ${dlugoscSpaceru} min, ${zwierzeta} ${zwierzeta === 1 ? "pies" : "psy"}`,
        kwota: naSpacer * godziny.length,
      });
      if (swieta)
        pozycje.push({
          opis: "Dopłata świąteczna 30%",
          kwota: naSpacer * godziny.length * CENNIK.swietaProc,
        });
    } else {
      const naDobe = CENNIK.doba + (zwierzeta - 1) * CENNIK.kolejneZwierzeDoba;
      const n = dniPobytu.length;
      pozycje.push({
        opis: `Petsitting ${n} ${n === 1 ? "doba" : n < 5 ? "doby" : "dób"} × ${zl(naDobe)} (${zwierzeta} ${zwierzeta === 1 ? "zwierzę" : "zwierzęta"})`,
        kwota: naDobe * n,
      });
      if (swieta)
        pozycje.push({
          opis: `Dopłata świąteczna 30% (${swieta} ${swieta === 1 ? "dzień" : "dni"})`,
          kwota: naDobe * swieta * CENNIK.swietaProc,
        });
      if (n >= 14)
        pozycje.push({
          opis: "Zniżka za pobyt od 14 dni (−15%)",
          kwota: -naDobe * n * 0.15,
        });
      else if (n >= 7)
        pozycje.push({
          opis: "Zniżka za pobyt od 7 dni (−10%)",
          kwota: -naDobe * n * 0.1,
        });
    }
    if (leki)
      pozycje.push({
        opis: `Podawanie leków (${dniPobytu.length} × ${zl(CENNIK.lekiDzien)})`,
        kwota: CENNIK.lekiDzien * dniPobytu.length,
      });
    const przedRabatem = pozycje.reduce((a, p) => a + p.kwota, 0);
    const procStaly =
      rezerwacjeWRoku >= 10 ? 0.1 : rezerwacjeWRoku >= 5 ? 0.05 : 0;
    if (procStaly)
      pozycje.push({
        opis: `Stały klient, ${rezerwacjeWRoku}+ rezerwacji w roku (−${procStaly * 100}%)`,
        kwota: -przedRabatem * procStaly,
      });
    if (kod.trim().toUpperCase() === KOD_RABATOWY)
      pozycje.push({
        opis: `Zniżka indywidualna ${KOD_RABATOWY} (−10%)`,
        kwota: -przedRabatem * 0.1,
      });
    return {
      pozycje,
      suma: Math.max(
        0,
        pozycje.reduce((a, p) => a + p.kwota, 0),
      ),
    };
  }, [
    usluga,
    dniPobytu,
    godziny,
    dlugoscSpaceru,
    zwierzeta,
    leki,
    rezerwacjeWRoku,
    kod,
  ]);

  const kwotaNapiwku = wycena.suma * napiwek;
  const doZaplatyTeraz =
    (platnosc === "zaliczka" ? wycena.suma * 0.4 : wycena.suma) + kwotaNapiwku;

  const gotowe =
    usluga === "specjalne"
      ? opisSpecjalne.trim().length > 5 && pupil.imie.trim() !== ""
      : wycena.suma > 0 &&
        pupil.imie.trim() !== "" &&
        (usluga !== "petsitting" || doDnia !== null || od !== null);

  const rezerwuj = () => {
    if (!gotowe) return;
    const nr = `OP-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (usluga === "specjalne") {
      setPotwierdzenie({
        nr,
        kwota: 0,
        doZaplaty: 0,
        odwolanie: dzis(),
        opis: "Zlecenie specjalne: odpowiemy z wyceną w ciągu kilku godzin.",
      });
      zglosZdarzenie("demo_opieka_zlecenie_specjalne");
      return;
    }
    const start = dniPobytu[0];
    const opis =
      usluga === "spacer"
        ? `Spacer ${dlugoscSpaceru} min, ${dataPl(start)}, godz. ${godziny.join(", ")}`
        : `Petsitting ${dataPl(start)} – ${dataPl(dniPobytu[dniPobytu.length - 1])}`;
    setPotwierdzenie({
      nr,
      kwota: wycena.suma,
      doZaplaty: doZaplatyTeraz,
      odwolanie: dodajDni(start, -7),
      opis,
    });
    if (usluga === "petsitting") {
      setZarezerwowane((z) => ({
        ...z,
        petsitting: [...z.petsitting, ...dniPobytu.map(klucz)],
      }));
    }
    zglosZdarzenie(`demo_opieka_rezerwacja_${usluga}`);
  };

  const nowa = () => {
    setPotwierdzenie(null);
    setOd(null);
    setDoDnia(null);
    setGodziny([]);
  };

  const ruch = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ramka.current) return;
    const teraz = performance.now();
    if (teraz - ostatni.current < 90) return;
    ostatni.current = teraz;
    const r = ramka.current.getBoundingClientRect();
    const id = ++licznik.current;
    const slad = {
      id,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      r: (id % 2 ? -1 : 1) * 18,
    };
    setSlady((s) => [...s.slice(-9), slad]);
    setTimeout(() => setSlady((s) => s.filter((x) => x.id !== id)), 700);
  };

  const pole =
    "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm";

  return (
    <div
      ref={ramka}
      onPointerMove={ruch}
      style={{ cursor: KURSOR }}
      className="relative overflow-hidden rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-[#fbf7f1] dark:bg-gray-950 p-4 sm:p-6"
    >
      <style>{`
        .op-demo button, .op-demo a, .op-demo label, .op-demo input, .op-demo select, .op-demo textarea { cursor: ${KURSOR}; }
        @keyframes op-slad { from { opacity: .7; transform: translate(-50%,-50%) scale(1) rotate(var(--r)); } to { opacity: 0; transform: translate(-50%,-50%) scale(.6) rotate(var(--r)); } }
      `}</style>
      {slady.map((s) => (
        <span
          key={s.id}
          aria-hidden
          className="pointer-events-none absolute z-10"
          style={{
            left: s.x,
            top: s.y,
            animation: "op-slad .7s ease-out forwards",
            ["--r" as string]: `${s.r}deg`,
          }}
          dangerouslySetInnerHTML={{
            __html: LAPKA_SVG.replace(
              "width='28' height='28'",
              "width='16' height='16'",
            ),
          }}
        />
      ))}

      <div className="op-demo relative">
        <div className="flex items-center gap-3 mb-4">
          <span dangerouslySetInnerHTML={{ __html: LAPKA_SVG }} />
          <div>
            <p className="font-semibold text-lg">Łapka w Dobrych Rękach</p>
            <p className="text-xs text-gray-500">
              Przykładowa strona opiekunki zwierząt, Warszawa
            </p>
          </div>
        </div>

        {potwierdzenie ? (
          <div className="rounded-xl bg-white dark:bg-gray-900 border border-amber-200 dark:border-amber-900/50 p-5">
            <p className="text-sm text-emerald-600 font-semibold">
              Rezerwacja przyjęta
            </p>
            <p className="mt-1 text-xl font-semibold">Nr {potwierdzenie.nr}</p>
            <p className="mt-2">{potwierdzenie.opis}</p>
            {potwierdzenie.kwota > 0 && (
              <>
                <p className="mt-2">
                  Wartość usługi: <b>{zl(potwierdzenie.kwota)}</b>, zapłacono
                  teraz: <b>{zl(potwierdzenie.doZaplaty)}</b>
                  {platnosc === "zaliczka" && (
                    <>
                      {" "}
                      (zaliczka 40%{napiwek ? " + napiwek" : ""}, reszta po
                      usłudze)
                    </>
                  )}
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Bezpłatne odwołanie do {dataPl(potwierdzenie.odwolanie)} (7
                  dni przed terminem). Termin jest już zablokowany w kalendarzu.
                </p>
              </>
            )}
            <div className="mt-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 p-3 text-sm">
              <p className="font-semibold">Co dostaje klient</p>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                <li>mail i SMS z potwierdzeniem i linkiem do odwołania,</li>
                <li>przypomnienie dzień przed terminem,</li>
                <li>
                  w trakcie opieki zdjęcia i wiadomości od opiekunki w czacie
                  rezerwacji.
                </li>
              </ul>
            </div>
            <div className="mt-4 rounded-lg border border-gray-200 dark:border-gray-800 p-3 text-sm">
              <p className="text-xs text-gray-500 mb-2">
                Czat rezerwacji (podgląd)
              </p>
              <div className="flex gap-2 items-end">
                <div
                  className="w-16 h-16 rounded-lg bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: LAPKA_SVG }}
                />
                <p className="rounded-lg bg-amber-100 dark:bg-amber-900/40 px-3 py-2">
                  {pupil.imie || "Pupil"} po spacerze, zjadł całą miskę.
                  Wszystko w porządku.
                </p>
              </div>
            </div>
            <button type="button" onClick={nowa} className="btn-primary mt-4">
              Nowa rezerwacja
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mb-4" role="tablist">
              {(
                [
                  ["spacer", "Spacery"],
                  ["petsitting", "Petsitting"],
                  ["specjalne", "Zlecenia specjalne"],
                ] as [Usluga, string][]
              ).map(([u, n]) => (
                <button
                  key={u}
                  type="button"
                  role="tab"
                  aria-selected={usluga === u}
                  onClick={() => zmienUsluge(u)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                    usluga === u
                      ? "bg-amber-700 text-white border-amber-700"
                      : "bg-white dark:bg-gray-900 border-amber-200 dark:border-amber-900/50 hover:bg-amber-50"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-4">
                {usluga !== "specjalne" ? (
                  <>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {usluga === "spacer"
                        ? "Wybierz dzień, potem godziny spacerów."
                        : od && !doDnia
                          ? `Początek: ${dataPl(od)}. Kliknij dzień końca pobytu.`
                          : "Kliknij dzień przyjazdu, potem dzień odbioru."}
                    </p>
                    <Kalendarz
                      key={usluga}
                      zajete={zajete}
                      od={od}
                      doDnia={doDnia}
                      onWybierz={wybierzDzien}
                    />
                    {blad && <p className="text-sm text-rose-600">{blad}</p>}
                    {usluga === "spacer" && od && (
                      <div>
                        <p className="text-sm font-medium mb-2">
                          Godziny {dataPl(od)}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {GODZINY.map((g) => {
                            const zajeta = zajeteGodziny(od).has(g);
                            const wybrana = godziny.includes(g);
                            return (
                              <button
                                key={g}
                                type="button"
                                disabled={zajeta}
                                onClick={() =>
                                  setGodziny((x) =>
                                    wybrana
                                      ? x.filter((y) => y !== g)
                                      : [...x, g],
                                  )
                                }
                                className={`px-3 py-1.5 rounded-lg text-sm border ${
                                  zajeta
                                    ? "line-through text-gray-400 border-gray-200 dark:border-gray-800"
                                    : wybrana
                                      ? "bg-amber-700 text-white border-amber-700"
                                      : "border-amber-200 dark:border-amber-900/50 hover:bg-amber-50 dark:hover:bg-amber-900/30"
                                }`}
                              >
                                {g}
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-3 flex gap-2 text-sm">
                          {([30, 60] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setDlugoscSpaceru(m)}
                              className={`px-3 py-1.5 rounded-lg border ${
                                dlugoscSpaceru === m
                                  ? "bg-amber-100 dark:bg-amber-900/40 border-amber-600"
                                  : "border-amber-200 dark:border-amber-900/50"
                              }`}
                            >
                              {m} min (
                              {zl(m === 30 ? CENNIK.spacer30 : CENNIK.spacer60)}
                              )
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Przewóz do weterynarza, opieka nad zwierzęciem po zabiegu,
                      karmienie ptaków na działce. Opisz, czego potrzebujesz,
                      odpiszemy z wyceną.
                    </p>
                    <textarea
                      className={`${pole} h-32`}
                      value={opisSpecjalne}
                      onChange={(e) => setOpisSpecjalne(e.target.value)}
                      placeholder="Np. wizyta u weterynarza 18.12 o 16:00, odbiór z Mokotowa"
                    />
                  </div>
                )}

                <div className="rounded-xl bg-white dark:bg-gray-900 border border-amber-200 dark:border-amber-900/50 p-4">
                  <p className="font-semibold mb-3">Karta pupila</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className={pole}
                      placeholder="Imię *"
                      value={pupil.imie}
                      onChange={(e) =>
                        setPupil({ ...pupil, imie: e.target.value })
                      }
                    />
                    <select
                      className={pole}
                      value={pupil.gatunek}
                      onChange={(e) =>
                        setPupil({ ...pupil, gatunek: e.target.value })
                      }
                    >
                      {["Pies", "Kot", "Królik", "Ptak", "Inne"].map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>
                    <input
                      className={pole}
                      placeholder="Rasa"
                      value={pupil.rasa}
                      onChange={(e) =>
                        setPupil({ ...pupil, rasa: e.target.value })
                      }
                    />
                    <input
                      className={pole}
                      placeholder="Wiek"
                      value={pupil.wiek}
                      onChange={(e) =>
                        setPupil({ ...pupil, wiek: e.target.value })
                      }
                    />
                    <input
                      className={`${pole} col-span-2`}
                      placeholder="Leki i dawkowanie"
                      value={pupil.lekiOpis}
                      onChange={(e) =>
                        setPupil({ ...pupil, lekiOpis: e.target.value })
                      }
                    />
                    <textarea
                      className={`${pole} col-span-2 h-16`}
                      placeholder="Nawyki, lęki, karmienie"
                      value={pupil.uwagi}
                      onChange={(e) =>
                        setPupil({ ...pupil, uwagi: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {usluga !== "specjalne" && (
                  <div className="rounded-xl bg-white dark:bg-gray-900 border border-amber-200 dark:border-amber-900/50 p-4 space-y-3 text-sm">
                    <label className="flex items-center justify-between gap-3">
                      <span>
                        Liczba {usluga === "spacer" ? "psów" : "zwierząt"}
                      </span>
                      <span className="flex items-center gap-2">
                        <button
                          type="button"
                          className="w-8 h-8 rounded-lg border border-amber-200 dark:border-amber-900/50"
                          onClick={() =>
                            setZwierzeta((n) => Math.max(1, n - 1))
                          }
                        >
                          −
                        </button>
                        <b className="w-4 text-center">{zwierzeta}</b>
                        <button
                          type="button"
                          className="w-8 h-8 rounded-lg border border-amber-200 dark:border-amber-900/50"
                          onClick={() =>
                            setZwierzeta((n) => Math.min(5, n + 1))
                          }
                        >
                          +
                        </button>
                      </span>
                    </label>
                    <label className="flex items-center justify-between gap-3">
                      <span>
                        Podawanie leków (+{zl(CENNIK.lekiDzien)}/dzień)
                      </span>
                      <input
                        type="checkbox"
                        checked={leki}
                        onChange={(e) => setLeki(e.target.checked)}
                        className="w-5 h-5 accent-amber-700"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-3">
                      <span>Rezerwacje w tym roku</span>
                      <select
                        className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1"
                        value={rezerwacjeWRoku}
                        onChange={(e) =>
                          setRezerwacjeWRoku(Number(e.target.value))
                        }
                      >
                        <option value={0}>0–4</option>
                        <option value={5}>5–9 (−5%)</option>
                        <option value={10}>10+ (−10%)</option>
                      </select>
                    </label>
                    <label className="flex items-center justify-between gap-3">
                      <span>Kod zniżki</span>
                      <input
                        className="w-36 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 uppercase"
                        placeholder={KOD_RABATOWY}
                        value={kod}
                        onChange={(e) => setKod(e.target.value)}
                      />
                    </label>
                  </div>
                )}

                <div className="rounded-xl bg-white dark:bg-gray-900 border border-amber-200 dark:border-amber-900/50 p-4 text-sm">
                  <p className="font-semibold mb-2">Wycena</p>
                  {usluga === "specjalne" ? (
                    <p className="text-gray-600 dark:text-gray-400">
                      Wycena indywidualna, przychodzi mailem i SMS-em.
                    </p>
                  ) : wycena.pozycje.length === 0 ? (
                    <p className="text-gray-500">
                      {usluga === "spacer"
                        ? "Wybierz dzień i godzinę spaceru."
                        : "Wybierz zakres dat w kalendarzu."}
                    </p>
                  ) : (
                    <>
                      <ul className="space-y-1">
                        {wycena.pozycje.map((p) => (
                          <li
                            key={p.opis}
                            className="flex justify-between gap-3"
                          >
                            <span
                              className={
                                p.kwota < 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : ""
                              }
                            >
                              {p.opis}
                            </span>
                            <span className="whitespace-nowrap">
                              {p.kwota < 0 ? "−" : ""}
                              {zl(Math.abs(p.kwota))}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 pt-2 border-t border-amber-100 dark:border-amber-900/40 flex justify-between font-semibold text-base">
                        <span>Razem</span>
                        <span>{zl(wycena.suma)}</span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {(
                          [
                            [
                              "zaliczka",
                              `Zaliczka 40%: ${zl(wycena.suma * 0.4)}`,
                            ],
                            ["calosc", `Całość: ${zl(wycena.suma)}`],
                          ] as [Platnosc, string][]
                        ).map(([p, n]) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPlatnosc(p)}
                            className={`px-3 py-2 rounded-lg border text-left ${
                              platnosc === p
                                ? "bg-amber-100 dark:bg-amber-900/40 border-amber-600"
                                : "border-amber-200 dark:border-amber-900/50"
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                      <p className="mt-3 mb-1">Napiwek dla opiekunki</p>
                      <div className="flex gap-2">
                        {[0, 0.1, 0.2, 0.3].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => {
                              setNapiwek(n);
                              if (n) zglosZdarzenie("demo_opieka_napiwek");
                            }}
                            className={`flex-1 px-2 py-1.5 rounded-lg border ${
                              napiwek === n
                                ? "bg-amber-100 dark:bg-amber-900/40 border-amber-600"
                                : "border-amber-200 dark:border-amber-900/50"
                            }`}
                          >
                            {n ? `${n * 100}%` : "Bez"}
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 flex justify-between font-semibold text-base">
                        <span>Do zapłaty teraz</span>
                        <span>{zl(doZaplatyTeraz)}</span>
                      </div>
                      {dniPobytu[0] && (
                        <p className="mt-1 text-xs text-gray-500">
                          Bezpłatne odwołanie do{" "}
                          {dataPl(dodajDni(dniPobytu[0], -7))}, czyli 7 dni
                          przed terminem.
                        </p>
                      )}
                    </>
                  )}
                  <button
                    type="button"
                    disabled={!gotowe}
                    onClick={rezerwuj}
                    className="btn-primary w-full mt-4 disabled:opacity-40"
                  >
                    {usluga === "specjalne"
                      ? "Wyślij zlecenie"
                      : "Rezerwuję i płacę online"}
                  </button>
                  {!pupil.imie.trim() && (
                    <p className="mt-2 text-xs text-gray-500">
                      Wpisz imię pupila w karcie.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
