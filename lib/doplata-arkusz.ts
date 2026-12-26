import type { OkresDpd } from "@/lib/stawki-dpd";

type Komorka = string | number | Date | null;

export type Pozycja = {
  wiersz: number;
  nr: string;
  data: string;
  waga: number;
  baza: number;
  naliczona: number;
  powinna: number;
  stawka: number;
  roznica: number;
};
export type WynikFaktury = {
  pozycje: Pozycja[];
  /** Naliczono za dużo, od największej różnicy. */
  zawyzone: Pozycja[];
  nadplata: number;
  /** Numery wierszy, których nie dało się odczytać. */
  pominiete: number[];
  /** Nagłówki kolumn: data, waga, kwota bazowa, dopłata; puste bez nagłówka. */
  kolumny: string[];
};

const klucz = (v: Komorka) =>
  String(v ?? "")
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function liczba(v: Komorka) {
  if (typeof v === "number") return v;
  let s = String(v ?? "").replace(/[^\d.,-]/g, "");
  const p = Math.max(s.lastIndexOf(","), s.lastIndexOf("."));
  if (p >= 0) s = `${s.slice(0, p).replace(/[.,]/g, "")}.${s.slice(p + 1)}`;
  return /\d/.test(s) ? Number(s) : NaN;
}

function data(v: Komorka) {
  if (v instanceof Date)
    return Number.isNaN(v.getTime()) ? "" : v.toISOString().slice(0, 10);
  const s = String(v ?? "").trim();
  const a = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (a) return a[0];
  const b = /^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})/.exec(s);
  return b ? `${b[3]}-${b[2].padStart(2, "0")}-${b[1].padStart(2, "0")}` : "";
}

type Kolumny = {
  data: number;
  waga: number;
  baza: number;
  doplata: number;
  nr: number;
};

function kolumny(w: Komorka[]): Kolumny | null {
  const n = w.map(klucz);
  const szukaj = (...wzory: RegExp[]) => {
    for (const x of wzory) {
      const i = n.findIndex((k) => x.test(k));
      if (i >= 0) return i;
    }
    return -1;
  };
  const doplata = szukaj(
    /^(?!.*(%|proc|stawk)).*paliw/,
    /^(?!.*(%|proc|stawk)).*fuel/,
  );
  const k = {
    data: szukaj(
      /data.*nad/,
      /nad.*data/,
      /^data(?!.*(faktur|wyst|dor))/,
      /data/,
    ),
    waga: szukaj(/waga.*(rozl|tary|fakt)/, /waga/, /^kg$/),
    baza: szukaj(
      /^(?!.*(paliw|fuel|numer|nr\b)).*baz/,
      /^(?!.*(paliw|fuel|numer|nr\b|list)).*(fracht|przewoz)/,
      /^(?!.*(paliw|fuel|brutto|vat|razem|suma|doplat|pobran|numer|nr\b)).*(cena|kwota|oplata|netto|wartosc)/,
    ),
    doplata,
    nr: szukaj(
      /list.*przew/,
      /(nr|numer).*(przes|pacz|list)/,
      /przesylk|waybill/,
    ),
  };
  return k.data >= 0 && k.waga >= 0 && k.baza >= 0 && k.doplata >= 0 ? k : null;
}

/** Ta sama reguła co w app/api/sprawdz-doplate/route.ts, dla wszystkich wierszy. */
export function sprawdzFakture(
  wiersze: Komorka[][],
  okresy: OkresDpd[],
): WynikFaktury {
  let start = 0;
  let k: Kolumny | null = null;
  let nazwy: string[] = [];
  for (let i = 0; i < Math.min(wiersze.length, 30) && !k; i++) {
    k = kolumny(wiersze[i]);
    if (k) {
      start = i + 1;
      nazwy = [k.data, k.waga, k.baza, k.doplata].map((n) =>
        String(wiersze[i][n]).trim(),
      );
    }
  }
  if (!k) {
    const pierwszy = wiersze.find((w) => w.some((c) => String(c ?? "").trim()));
    if (!pierwszy || !data(pierwszy[0]) || Number.isNaN(liczba(pierwszy[3])))
      throw new Error(
        "Nie znaleźliśmy kolumn: data nadania, waga, kwota bazowa i dopłata paliwowa. Nazwij je tak w pierwszym wierszu.",
      );
    k = { data: 0, waga: 1, baza: 2, doplata: 3, nr: -1 };
  }
  const pozycje: Pozycja[] = [];
  const pominiete: number[] = [];
  for (let i = start; i < wiersze.length; i++) {
    const w = wiersze[i];
    if (!w.some((c) => String(c ?? "").trim())) continue;
    const d = data(w[k.data]);
    const waga = liczba(w[k.waga]);
    const baza = liczba(w[k.baza]);
    const naliczona = liczba(w[k.doplata]);
    const okres = okresy.find(([od, doDnia]) => d >= od && d <= doDnia);
    if (!okres || !(waga > 0) || !(baza > 0) || !(naliczona >= 0)) {
      pominiete.push(i + 1);
      continue;
    }
    const stawka = okres[waga <= 20 ? 2 : waga <= 31.5 ? 3 : 4];
    const powinna = Math.round(baza * (stawka / 100) * 100) / 100;
    pozycje.push({
      wiersz: i + 1,
      nr: k.nr >= 0 ? String(w[k.nr] ?? "").trim() : "",
      data: d,
      waga,
      baza,
      naliczona,
      powinna,
      stawka,
      roznica: Math.round((naliczona - powinna) * 100) / 100,
    });
  }
  if (!pozycje.length)
    throw new Error(
      "Nie odczytaliśmy żadnej przesyłki. Każdy wiersz potrzebuje daty nadania, wagi, kwoty bazowej i dopłaty paliwowej.",
    );
  const zawyzone = pozycje
    .filter((p) => p.roznica > Math.max(0.02, p.powinna * 0.005))
    .sort((a, b) => b.roznica - a.roznica);
  return {
    pozycje,
    zawyzone,
    nadplata:
      Math.round(zawyzone.reduce((s, p) => s + p.roznica, 0) * 100) / 100,
    pominiete,
    kolumny: nazwy,
  };
}
