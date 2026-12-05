/** Koszt obsługi jednego zamówienia w sklepie online. Czysta logika, bez zależności. */

export type KrokId = "przyjecie" | "pakowanie" | "etykieta" | "faktura" | "kontakt" | "zwroty";

export type Krok = {
  id: KrokId;
  nazwa: string;
  opis: string;
  /** Minuty pracy na jedno zamówienie (zwroty: minuty na jeden zwrot). */
  min: number;
  /** Jaka część czasu zostaje po automatyzacji kroku, w procentach. */
  zostaje: number;
  /** Czy krok jest zautomatyzowany. */
  auto: boolean;
};

export type Dane = {
  wartosc: number;
  marzaProc: number;
  stawka: number;
  kroki: Krok[];
  opakowanie: number;
  prowizjaProc: number;
  platnoscProc: number;
  platnoscStala: number;
  kurier: number;
  kurierKlient: number;
  zwrotyProc: number;
  zwrotKurier: number;
  zamowien: number;
  stale: number;
  abonament: number;
};

export const DOMYSLNE_KROKI: Krok[] = [
  { id: "przyjecie", nazwa: "Przyjęcie zamówienia", opis: "Sprawdzenie, przepisanie do magazynu lub arkusza", min: 3, zostaje: 10, auto: false },
  { id: "pakowanie", nazwa: "Kompletowanie i pakowanie", opis: "Zebranie towaru, zapakowanie, zaklejenie", min: 5, zostaje: 90, auto: false },
  { id: "etykieta", nazwa: "Etykieta kuriera", opis: "Nadanie paczki, wydruk etykiety, numer przesyłki", min: 3, zostaje: 10, auto: false },
  { id: "faktura", nazwa: "Faktura lub paragon", opis: "Wystawienie dokumentu i wysyłka do klienta", min: 4, zostaje: 5, auto: false },
  { id: "kontakt", nazwa: "Kontakt z klientem", opis: "Status zamówienia, numer paczki, pytania „gdzie moja paczka”", min: 4, zostaje: 40, auto: false },
  { id: "zwroty", nazwa: "Obsługa zwrotu", opis: "Wiadomości, przyjęcie paczki, korekta, zwrot pieniędzy (minuty na jeden zwrot)", min: 15, zostaje: 50, auto: false },
];

export const DOMYSLNE: Dane = {
  wartosc: 180,
  marzaProc: 35,
  stawka: 40,
  kroki: DOMYSLNE_KROKI,
  opakowanie: 2.5,
  prowizjaProc: 0,
  platnoscProc: 1.5,
  platnoscStala: 0.3,
  kurier: 13,
  kurierKlient: 10,
  zwrotyProc: 8,
  zwrotKurier: 13,
  zamowien: 600,
  stale: 6000,
  abonament: 400,
};

/** Liczba z pola tekstowego: przecinek lub kropka, puste i błędne daje null. */
export function liczba(s: string): number | null {
  const t = s.trim().replace(/\s/g, "").replace(",", ".");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export type Skladniki = {
  praca: number;
  opakowanie: number;
  platnosc: number;
  prowizja: number;
  kurier: number;
  zwroty: number;
};

export type Rozbicie = {
  skladniki: Skladniki;
  koszt: number;
  marzaTowar: number;
  marzaPo: number;
  marzaProcPo: number;
  minutyKrokow: Record<KrokId, number>;
  minutyRazem: number;
};

/** Minuty kroku na jedno zamówienie, z uwzględnieniem automatyzacji i odsetka zwrotów. */
export function minutyKroku(k: Krok, zwrotyProc: number, automatyzacja: boolean): number {
  const baza = k.id === "zwroty" ? (k.min * zwrotyProc) / 100 : k.min;
  return automatyzacja && k.auto ? (baza * k.zostaje) / 100 : baza;
}

export function rozbij(d: Dane, automatyzacja: boolean): Rozbicie {
  const minutyKrokow = {} as Record<KrokId, number>;
  let minutyRazem = 0;
  for (const k of d.kroki) {
    const m = minutyKroku(k, d.zwrotyProc, automatyzacja);
    minutyKrokow[k.id] = m;
    minutyRazem += m;
  }
  const cenaMinuty = d.stawka / 60;
  const zwrotMinuty = minutyKrokow.zwroty ?? 0;
  const zwrotPrzesylki = (d.zwrotyProc / 100) * d.zwrotKurier;
  const skladniki: Skladniki = {
    praca: (minutyRazem - zwrotMinuty) * cenaMinuty,
    opakowanie: d.opakowanie,
    platnosc: (d.wartosc * d.platnoscProc) / 100 + d.platnoscStala,
    prowizja: (d.wartosc * d.prowizjaProc) / 100,
    kurier: Math.max(0, d.kurier - d.kurierKlient),
    zwroty: zwrotMinuty * cenaMinuty + zwrotPrzesylki,
  };
  const koszt = Object.values(skladniki).reduce((a, b) => a + b, 0);
  const marzaTowar = (d.wartosc * d.marzaProc) / 100;
  const marzaPo = marzaTowar - koszt;
  return {
    skladniki,
    koszt,
    marzaTowar,
    marzaPo,
    marzaProcPo: d.wartosc > 0 ? (marzaPo / d.wartosc) * 100 : 0,
    minutyKrokow,
    minutyRazem,
  };
}

export type Wynik = {
  bez: Rozbicie;
  z: Rozbicie;
  oszczednoscZamowienie: number;
  oszczednoscMiesiac: number;
  oszczednoscRok: number;
  godzinyMiesiac: number;
  /** Zamówień miesięcznie, od których oszczędność pokrywa abonament; null gdy nie ma czego pokrywać lub oszczędność wynosi 0. */
  progAutomatyzacji: number | null;
  /** Zamówień miesięcznie, od których marża po kosztach pokrywa koszty stałe; null gdy marża po kosztach nie jest dodatnia. */
  progSklepuBez: number | null;
  progSklepuZ: number | null;
  wynikMiesiacBez: number;
  wynikMiesiacZ: number;
  ileAuto: number;
};

export function policz(d: Dane): Wynik {
  const bez = rozbij(d, false);
  const z = rozbij(d, true);
  const ileAuto = d.kroki.filter((k) => k.auto).length;
  const oszczednoscZamowienie = bez.koszt - z.koszt;
  const abonament = ileAuto > 0 ? d.abonament : 0;
  const oszczednoscMiesiac = oszczednoscZamowienie * d.zamowien - abonament;
  const progAut = oszczednoscZamowienie > 1e-9 ? abonament / oszczednoscZamowienie : null;
  const prog = (marza: number, stale: number) => (marza > 1e-9 ? stale / marza : null);
  return {
    bez,
    z,
    oszczednoscZamowienie,
    oszczednoscMiesiac,
    oszczednoscRok: oszczednoscMiesiac * 12,
    godzinyMiesiac: ((bez.minutyRazem - z.minutyRazem) * d.zamowien) / 60,
    progAutomatyzacji: progAut,
    progSklepuBez: prog(bez.marzaPo, d.stale),
    progSklepuZ: prog(z.marzaPo, d.stale + abonament),
    wynikMiesiacBez: bez.marzaPo * d.zamowien - d.stale,
    wynikMiesiacZ: z.marzaPo * d.zamowien - d.stale - abonament,
    ileAuto,
  };
}

/** Błędy pól, po jednym komunikacie na pole; puste = dane poprawne. */
export function sprawdz(d: Dane): string[] {
  const b: string[] = [];
  if (!(d.wartosc > 0)) b.push("Wartość zamówienia musi być większa od zera.");
  if (d.marzaProc > 100) b.push("Marża na towarze nie może przekraczać 100% wartości zamówienia.");
  if (d.zwrotyProc > 100) b.push("Odsetek zwrotów nie może przekraczać 100%.");
  if (d.prowizjaProc > 100 || d.platnoscProc > 100) b.push("Prowizje w procentach nie mogą przekraczać 100%.");
  if (!(d.zamowien > 0)) b.push("Podaj liczbę zamówień w miesiącu.");
  return b;
}

const KLUCZE: [string, keyof Omit<Dane, "kroki">][] = [
  ["w", "wartosc"], ["m", "marzaProc"], ["s", "stawka"], ["op", "opakowanie"], ["pr", "prowizjaProc"],
  ["pl", "platnoscProc"], ["ps", "platnoscStala"], ["k", "kurier"], ["kk", "kurierKlient"],
  ["zw", "zwrotyProc"], ["zk", "zwrotKurier"], ["n", "zamowien"], ["st", "stale"], ["ab", "abonament"],
];

/** Stan do query stringa: tylko wartości różne od domyślnych. */
export function doParametrow(d: Dane): string {
  const p = new URLSearchParams();
  for (const [k, pole] of KLUCZE) if (d[pole] !== DOMYSLNE[pole]) p.set(k, String(d[pole]));
  d.kroki.forEach((k, i) => {
    const dom = DOMYSLNE_KROKI[i];
    if (k.min !== dom.min) p.set(`t${i}`, String(k.min));
    if (k.zostaje !== dom.zostaje) p.set(`z${i}`, String(k.zostaje));
  });
  const auto = d.kroki.map((k) => (k.auto ? "1" : "0")).join("");
  if (auto !== "000000") p.set("a", auto);
  return p.toString();
}

export function zParametrow(q: string): Dane {
  const p = new URLSearchParams(q);
  const d: Dane = { ...DOMYSLNE, kroki: DOMYSLNE_KROKI.map((k) => ({ ...k })) };
  const num = (s: string | null): number | null => {
    if (s === null || s === "") return null;
    const n = Number(s);
    return Number.isFinite(n) && n >= 0 && n < 1e9 ? n : null;
  };
  for (const [k, pole] of KLUCZE) {
    const n = num(p.get(k));
    if (n !== null) d[pole] = n;
  }
  const a = p.get("a") ?? "";
  d.kroki.forEach((k, i) => {
    const t = num(p.get(`t${i}`));
    const z = num(p.get(`z${i}`));
    if (t !== null) k.min = t;
    if (z !== null) k.zostaje = Math.min(100, z);
    if (a.length === d.kroki.length) k.auto = a[i] === "1";
  });
  return d;
}

export function zl(x: number, miejsca = 2): string {
  const znak = x < -0.005 ? "-" : "";
  return (
    znak +
    Math.abs(x).toLocaleString("pl-PL", { minimumFractionDigits: miejsca, maximumFractionDigits: miejsca }) +
    " zł"
  );
}

/** Wszystkie klucze query stringa używane przez narzędzie (reszta, np. utm, zostaje nietknięta). */
export function kluczeParametrow(): string[] {
  const k = KLUCZE.map(([s]) => s);
  for (let i = 0; i < DOMYSLNE_KROKI.length; i++) k.push(`t${i}`, `z${i}`);
  k.push("a");
  return k;
}

/** Zaokrągla w górę do 1, 2 lub 5 razy potęga dziesięciu. */
export function ladnaGorna(x: number): number {
  if (!(x > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(x)));
  for (const m of [1, 2, 5, 10]) if (m * p >= x) return m * p;
  return 10 * p;
}
