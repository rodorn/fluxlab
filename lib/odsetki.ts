export type Rodzaj =
  | "ustawowe"
  | "handlowe"
  | "handlowe-publiczny"
  | "maksymalne"
  | "umowne";

// Stopa referencyjna NBP od dnia obowiązywania (static.nbp.pl/dane/stopy, stan z 20.12.2026).
export const STOPA_REF: [string, number][] = [
  ["2015-03-05", 1.5],
  ["2020-03-18", 1.0],
  ["2020-04-09", 0.5],
  ["2020-05-29", 0.1],
  ["2021-10-07", 0.5],
  ["2021-11-04", 1.25],
  ["2021-12-09", 1.75],
  ["2022-01-05", 2.25],
  ["2022-02-09", 2.75],
  ["2022-03-09", 3.5],
  ["2022-04-07", 4.5],
  ["2022-05-06", 5.25],
  ["2022-06-09", 6.0],
  ["2022-07-08", 6.5],
  ["2022-09-08", 6.75],
  ["2023-09-07", 6.0],
  ["2023-10-05", 5.75],
  ["2025-05-08", 5.25],
  ["2025-07-03", 5.0],
  ["2025-09-04", 4.75],
  ["2025-10-09", 4.5],
  ["2025-11-06", 4.25],
  ["2025-12-04", 4.0],
  ["2026-03-05", 3.75],
];

export const OD_DNIA = "2016-01-01";
const DZIEN = 86400000;

export const dataNaMs = (d: string) => Date.parse(d + "T00:00:00Z");
export const msNaDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);

function refW(d: string): number {
  let r = STOPA_REF[0][1];
  for (const [od, v] of STOPA_REF) if (od <= d) r = v;
  return r;
}

function polrocze(d: string): string {
  return d.slice(0, 4) + (d.slice(5, 7) < "07" ? "-01-01" : "-07-01");
}

const zaokr = (x: number) => Math.round(x * 100) / 100;

export function stopa(rodzaj: Rodzaj, d: string, umowna = 0): number {
  const ustawowe = refW(d) + 5.5;
  if (rodzaj === "ustawowe") return zaokr(ustawowe);
  if (rodzaj === "maksymalne") return zaokr(ustawowe * 2);
  if (rodzaj === "umowne") return zaokr(Math.min(umowna, ustawowe * 2));
  const p = polrocze(d);
  const marza =
    rodzaj === "handlowe-publiczny" ? 8 : p >= "2020-01-01" ? 10 : 8;
  return zaokr(refW(p) + marza);
}

function zmiany(rodzaj: Rodzaj, od: string, doD: string): string[] {
  const s = new Set<string>();
  if (rodzaj === "handlowe" || rodzaj === "handlowe-publiczny") {
    for (let r = +od.slice(0, 4); r <= +doD.slice(0, 4); r++) {
      s.add(`${r}-01-01`);
      s.add(`${r}-07-01`);
    }
  } else {
    for (const [d] of STOPA_REF) s.add(d);
  }
  return [...s].filter((d) => d > od && d <= doD).sort();
}

export type Okres = {
  od: string;
  do: string;
  dni: number;
  stopa: number;
  odsetki: number;
};

/** Odsetki od dnia po terminie płatności do dnia zapłaty włącznie, rok 365 dni. */
export function licz(
  kwota: number,
  termin: string,
  zaplata: string,
  rodzaj: Rodzaj,
  umowna = 0,
): { okresy: Okres[]; dni: number; odsetki: number } {
  const start = msNaDate(Math.max(dataNaMs(termin) + DZIEN, dataNaMs(OD_DNIA)));
  if (!(kwota > 0) || start > zaplata)
    return { okresy: [], dni: 0, odsetki: 0 };
  const granice = [start, ...zmiany(rodzaj, start, zaplata)];
  const okresy: Okres[] = granice.map((od, i) => {
    const koniec =
      i + 1 < granice.length
        ? msNaDate(dataNaMs(granice[i + 1]) - DZIEN)
        : zaplata;
    const dni = Math.round((dataNaMs(koniec) - dataNaMs(od)) / DZIEN) + 1;
    const s = stopa(rodzaj, od, umowna);
    return {
      od,
      do: koniec,
      dni,
      stopa: s,
      odsetki: (kwota * s * dni) / 36500,
    };
  });
  const scalone: Okres[] = [];
  for (const o of okresy) {
    const p = scalone[scalone.length - 1];
    if (p && p.stopa === o.stopa) {
      p.do = o.do;
      p.dni += o.dni;
      p.odsetki += o.odsetki;
    } else scalone.push({ ...o });
  }
  const odsetki = zaokr(scalone.reduce((a, o) => a + o.odsetki, 0));
  return {
    okresy: scalone.map((o) => ({ ...o, odsetki: zaokr(o.odsetki) })),
    dni: scalone.reduce((a, o) => a + o.dni, 0),
    odsetki,
  };
}

/** Rekompensata z art. 10 ustawy o przeciwdziałaniu nadmiernym opóźnieniom w transakcjach handlowych. */
export function rekompensataEur(kwota: number): number {
  if (kwota <= 5000) return 40;
  if (kwota < 50000) return 70;
  return 100;
}

/** Miesiąc kursu EUR: ostatni dzień roboczy miesiąca przed miesiącem, w którym świadczenie stało się wymagalne. */
export function miesiacKursu(termin: string): { od: string; do: string } {
  const w = new Date(dataNaMs(termin) + DZIEN);
  const koniec = new Date(Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), 0));
  const poczatek = new Date(
    Date.UTC(koniec.getUTCFullYear(), koniec.getUTCMonth(), 1),
  );
  return { od: msNaDate(+poczatek), do: msNaDate(+koniec) };
}
