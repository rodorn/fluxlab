// Czysta logika kalkulatora kosztu ręcznej pracy, ROI i czasu zwrotu.

export type Wejscie = {
  /** true: koszt godziny liczony z pensji; false: wpisany ręcznie. */
  zPensji: boolean;
  brutto: number;
  narzut: number;
  godzinWMiesiacu: number;
  stawkaReczna: number;
  wykonan: number;
  minut: number;
  bledyProc: number;
  kosztBledu: number;
  redukcjaCzasu: number;
  redukcjaBledow: number;
  wdrozenie: number;
  utrzymanie: number;
  horyzont: number;
};

export const DOMYSLNE: Wejscie = {
  zPensji: true,
  brutto: 7000,
  narzut: 20.48,
  godzinWMiesiacu: 168,
  stawkaReczna: 50,
  wykonan: 300,
  minut: 8,
  bledyProc: 3,
  kosztBledu: 40,
  redukcjaCzasu: 80,
  redukcjaBledow: 70,
  wdrozenie: 6000,
  utrzymanie: 150,
  horyzont: 24,
};

export type Wynik = {
  stawka: number;
  godzinMies: number;
  kosztCzasuMies: number;
  kosztBledowMies: number;
  kosztMies: number;
  kosztRok: number;
  oszczednoscBruttoMies: number;
  oszczednoscNettoMies: number;
  oszczednoscRok: number;
  godzinOszczednoscRok: number;
  zyskPo12: number;
  roi12: number | null;
  /** Miesiące do zwrotu; null gdy oszczędność netto nie jest dodatnia. */
  zwrot: number | null;
  /** Skumulowany wynik w miesiącach 0..horyzont. */
  seria: number[];
  horyzont: number;
  ostrzezenia: string[];
};

export function dodatnia(x: number): number {
  return Number.isFinite(x) && x > 0 ? x : 0;
}

export function procent(x: number): number {
  return Math.min(100, dodatnia(x));
}

export function stawkaGodziny(w: Wejscie): number {
  if (!w.zPensji) return dodatnia(w.stawkaReczna);
  const g = dodatnia(w.godzinWMiesiacu);
  if (g === 0) return 0;
  return (dodatnia(w.brutto) * (1 + dodatnia(w.narzut) / 100)) / g;
}

export function oblicz(w: Wejscie): Wynik {
  const stawka = stawkaGodziny(w);
  const wyk = dodatnia(w.wykonan);
  const godzinMies = (wyk * dodatnia(w.minut)) / 60;
  const kosztCzasuMies = godzinMies * stawka;
  const kosztBledowMies = wyk * (procent(w.bledyProc) / 100) * dodatnia(w.kosztBledu);
  const kosztMies = kosztCzasuMies + kosztBledowMies;
  const oszczBrutto =
    kosztCzasuMies * (procent(w.redukcjaCzasu) / 100) +
    kosztBledowMies * (procent(w.redukcjaBledow) / 100);
  const utrz = dodatnia(w.utrzymanie);
  const netto = oszczBrutto - utrz;
  const wdr = dodatnia(w.wdrozenie);
  const horyzont = Math.min(120, Math.max(6, Math.round(dodatnia(w.horyzont) || 24)));
  const seria: number[] = [];
  for (let m = 0; m <= horyzont; m++) seria.push(-wdr + netto * m);

  const zwrot = netto > 0 ? wdr / netto : null;
  const zyskPo12 = netto * 12 - wdr;
  const roi12 = wdr > 0 ? (zyskPo12 / wdr) * 100 : null;

  const ostrzezenia: string[] = [];
  if (kosztMies === 0) ostrzezenia.push("Wpisz liczbę wykonań i czas jednego wykonania, wtedy policzymy koszt ręcznej pracy.");
  else if (netto <= 0) ostrzezenia.push("Przy tych założeniach oszczędność nie pokrywa kosztu utrzymania, więc inwestycja się nie zwraca.");
  else if (zwrot !== null && zwrot > horyzont) ostrzezenia.push("Zwrot wypada poza wybranym horyzontem wykresu.");

  return {
    stawka,
    godzinMies,
    kosztCzasuMies,
    kosztBledowMies,
    kosztMies,
    kosztRok: kosztMies * 12,
    oszczednoscBruttoMies: oszczBrutto,
    oszczednoscNettoMies: netto,
    oszczednoscRok: netto * 12,
    godzinOszczednoscRok: godzinMies * (procent(w.redukcjaCzasu) / 100) * 12,
    zyskPo12,
    roi12,
    zwrot,
    seria,
    horyzont,
    ostrzezenia,
  };
}

/** Skumulowany wynik w miesiącu m (wartość liczona, nie z tablicy). */
export function wynikWMiesiacu(w: Wejscie, m: number): number {
  const r = oblicz(w);
  return -dodatnia(w.wdrozenie) + r.oszczednoscNettoMies * m;
}

export const KLUCZE: (keyof Wejscie)[] = [
  "zPensji", "brutto", "narzut", "godzinWMiesiacu", "stawkaReczna", "wykonan", "minut",
  "bledyProc", "kosztBledu", "redukcjaCzasu", "redukcjaBledow", "wdrozenie", "utrzymanie", "horyzont",
];

export function doQuery(w: Wejscie): string {
  const p = new URLSearchParams();
  for (const k of KLUCZE) {
    if (w[k] !== DOMYSLNE[k]) p.set(k, typeof w[k] === "boolean" ? (w[k] ? "1" : "0") : String(w[k]));
  }
  return p.toString();
}

export function zQuery(q: string): Wejscie {
  const p = new URLSearchParams(q);
  const w: Wejscie = { ...DOMYSLNE };
  for (const k of KLUCZE) {
    const v = p.get(k);
    if (v === null) continue;
    if (typeof DOMYSLNE[k] === "boolean") (w[k] as boolean) = v === "1";
    else {
      const n = Number(v);
      if (Number.isFinite(n)) (w[k] as number) = n;
    }
  }
  return w;
}

export function zl(x: number): string {
  const r = Math.round(x);
  return `${r < 0 ? "-" : ""}${String(Math.abs(r)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zł`;
}

export function miesiace(x: number | null): string {
  if (x === null) return "nie zwraca się";
  if (x === 0) return "od pierwszego miesiąca";
  if (x < 1) return "poniżej miesiąca";
  const r = Math.round(x * 10) / 10;
  return `${String(r).replace(".", ",")} mies.`;
}
