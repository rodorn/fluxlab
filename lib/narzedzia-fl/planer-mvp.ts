export type Moscow = "must" | "should" | "could" | "wont";
export type TypProduktu = "web" | "mobile" | "sklep" | "marketplace" | "wewnetrzne" | "landing";

export interface Funkcja {
  id: string;
  nazwa: string;
  /** Wartość biznesowa 1 do 5. */
  wartosc: number;
  /** Wysiłek developerski w dniach roboczych jednej osoby. */
  wysilek: number;
  moscow: Moscow;
}

export const MOSCOW_NAZWY: Record<Moscow, string> = {
  must: "Must",
  should: "Should",
  could: "Could",
  wont: "Won't",
};
export const MOSCOW_OPIS: Record<Moscow, string> = {
  must: "bez tego produkt nie działa",
  should: "ważne, ale da się obejść",
  could: "miłe, jeśli starczy miejsca",
  wont: "nie teraz",
};

export interface Zalozenia {
  /** Dni jednej osoby na konfigurację projektu, logowanie, wdrożenie. */
  fundament: number;
  /** Udział testów i poprawek w dniach funkcji, 0 do 1. */
  qa: number;
  /** Udział koordynacji projektu, 0 do 1. */
  pm: number;
  /** Udział projektowania interfejsu, 0 do 1. */
  design: number;
  /** Bufor na niepewność szacunków, 0 do 1; liczony do górnej widełki. */
  bufor: number;
}

export const TYPY: { id: TypProduktu; nazwa: string; opis: string; zalozenia: Zalozenia }[] = [
  { id: "web", nazwa: "Aplikacja webowa", opis: "konta użytkowników, panel, logika biznesowa", zalozenia: { fundament: 8, qa: 0.2, pm: 0.1, design: 0.12, bufor: 0.25 } },
  { id: "mobile", nazwa: "Aplikacja mobilna", opis: "iOS i Android, publikacja w sklepach", zalozenia: { fundament: 12, qa: 0.25, pm: 0.1, design: 0.15, bufor: 0.3 } },
  { id: "sklep", nazwa: "Sklep internetowy", opis: "katalog, koszyk, płatności", zalozenia: { fundament: 6, qa: 0.2, pm: 0.08, design: 0.12, bufor: 0.2 } },
  { id: "marketplace", nazwa: "Platforma dwustronna", opis: "dwie role użytkowników, rozliczenia", zalozenia: { fundament: 14, qa: 0.25, pm: 0.12, design: 0.12, bufor: 0.35 } },
  { id: "wewnetrzne", nazwa: "Narzędzie wewnętrzne", opis: "dla pracowników, bez rozbudowanego designu", zalozenia: { fundament: 4, qa: 0.15, pm: 0.06, design: 0.04, bufor: 0.2 } },
  { id: "landing", nazwa: "Strona z formularzem i panelem", opis: "prosta strona z zapisem danych", zalozenia: { fundament: 3, qa: 0.15, pm: 0.05, design: 0.1, bufor: 0.15 } },
];

export interface Stan {
  funkcje: Funkcja[];
  typ: TypProduktu;
  zalozenia: Zalozenia;
  /** Liczba deweloperów pracujących równolegle. */
  zespol: number;
  /** Dni efektywnej pracy jednej osoby w tygodniu (reszta to spotkania, poprawki). */
  dniWTygodniu: number;
  /** Stawka za dzień pracy w zł netto. */
  stawka: number;
  /** Budżet na MVP w zł netto, 0 = bez limitu. */
  budzet: number;
  /** Czy zakres ma mieścić się w budżecie według górnej, czy dolnej widełki. */
  limitWedlug: "gorna" | "dolna";
}

export const FUNKCJE_PRZYKLAD: Funkcja[] = [
  { id: "f1", nazwa: "Rejestracja i logowanie", wartosc: 5, wysilek: 4, moscow: "must" },
  { id: "f2", nazwa: "Dodawanie zlecenia przez klienta", wartosc: 5, wysilek: 6, moscow: "must" },
  { id: "f3", nazwa: "Panel wykonawcy z listą zleceń", wartosc: 4, wysilek: 7, moscow: "must" },
  { id: "f4", nazwa: "Płatność online", wartosc: 4, wysilek: 8, moscow: "should" },
  { id: "f5", nazwa: "Powiadomienia e-mail", wartosc: 3, wysilek: 3, moscow: "should" },
  { id: "f6", nazwa: "Oceny i opinie", wartosc: 2, wysilek: 5, moscow: "could" },
  { id: "f7", nazwa: "Czat między użytkownikami", wartosc: 3, wysilek: 10, moscow: "could" },
  { id: "f8", nazwa: "Aplikacja mobilna", wartosc: 3, wysilek: 20, moscow: "wont" },
];

export function domyslnyStan(): Stan {
  return {
    funkcje: FUNKCJE_PRZYKLAD.map((f) => ({ ...f })),
    typ: "web",
    zalozenia: { ...TYPY[0].zalozenia },
    zespol: 2,
    dniWTygodniu: 4,
    stawka: 1000,
    budzet: 60000,
    limitWedlug: "gorna",
  };
}

export interface Koszt {
  /** Dni jednej osoby: fundament + funkcje, bez narzutów. */
  dniBazowe: number;
  dniNarzutow: number;
  dniRazem: number;
  dniZBuforem: number;
  kosztOd: number;
  kosztDo: number;
}

export function policzKoszt(dniFunkcji: number, st: Pick<Stan, "zalozenia" | "stawka">): Koszt {
  const z = st.zalozenia;
  const dniBazowe = dniFunkcji + z.fundament;
  const dniNarzutow = dniFunkcji * (z.qa + z.design) + dniBazowe * z.pm;
  const dniRazem = dniBazowe + dniNarzutow;
  const dniZBuforem = dniRazem * (1 + z.bufor);
  return {
    dniBazowe,
    dniNarzutow,
    dniRazem,
    dniZBuforem,
    kosztOd: dniRazem * st.stawka,
    kosztDo: dniZBuforem * st.stawka,
  };
}

export type PowodWykluczenia = "wont" | "budzet" | "zero";

export interface Wykluczona {
  funkcja: Funkcja;
  powod: PowodWykluczenia;
}

export type Pasek = {
  etykieta: string;
  rodzaj: "fundament" | "funkcja" | "qa" | "bufor";
  moscow?: Moscow;
  start: number;
  dlugosc: number;
  pas: number;
};

export interface Wynik {
  wlaczone: Funkcja[];
  wykluczone: Wykluczona[];
  koszt: Koszt;
  /** Koszt samych funkcji Must z fundamentem, bez dodatków. */
  kosztMust: Koszt;
  budzetPrzekroczony: boolean;
  tygodnie: number;
  tygodnieZBuforem: number;
  paski: Pasek[];
  ryzyka: string[];
  wartoscZakresu: number;
  wartoscWszystkich: number;
}

const poprawna = (f: Funkcja) => f.wysilek > 0 && f.nazwa.trim() !== "";

const wskaznik = (f: Funkcja) => f.wartosc / Math.max(f.wysilek, 0.5);

function kolejnosc(a: Funkcja, b: Funkcja) {
  return wskaznik(b) - wskaznik(a) || b.wartosc - a.wartosc || a.wysilek - b.wysilek;
}

export function policz(st: Stan): Wynik {
  const funkcje = st.funkcje.filter(poprawna);
  const wykluczone: Wykluczona[] = st.funkcje
    .filter((f) => f.moscow === "wont" && poprawna(f))
    .map((f) => ({ funkcja: f, powod: "wont" as const }));

  const must = funkcje.filter((f) => f.moscow === "must");
  const wlaczone: Funkcja[] = [...must].sort(kolejnosc);
  const dni = (l: Funkcja[]) => l.reduce((s, f) => s + f.wysilek, 0);
  const koszt = (l: Funkcja[]) => policzKoszt(dni(l), st);
  const limit = st.budzet > 0;
  const miesci = (l: Funkcja[]) => {
    const k = koszt(l);
    return (st.limitWedlug === "gorna" ? k.kosztDo : k.kosztOd) <= st.budzet;
  };

  const kosztMust = koszt(must);
  const budzetPrzekroczony = limit && !miesci(must);

  for (const grupa of ["should", "could"] as const) {
    const kand = funkcje.filter((f) => f.moscow === grupa).sort(kolejnosc);
    for (const f of kand) {
      if (!limit || (!budzetPrzekroczony && miesci([...wlaczone, f]))) wlaczone.push(f);
      else wykluczone.push({ funkcja: f, powod: "budzet" });
    }
  }

  const kosztZakresu = koszt(wlaczone);

  // Oś czasu: fundament wspólnie, potem funkcje na torach, na końcu testy.
  const n = Math.max(1, Math.round(st.zespol));
  const tydz = Math.max(1, st.dniWTygodniu) * n;
  const z = st.zalozenia;
  const tFund = z.fundament / tydz;
  const tory = new Array(n).fill(0) as number[];
  const paski: Pasek[] = [];
  paski.push({ etykieta: "Fundament i wdrożenie", rodzaj: "fundament", start: 0, dlugosc: tFund, pas: 0 });
  const wgPriorytetu = [...wlaczone].sort(
    (a, b) => ["must", "should", "could", "wont"].indexOf(a.moscow) - ["must", "should", "could", "wont"].indexOf(b.moscow) || kolejnosc(a, b),
  );
  const dniNaDev = Math.max(1, st.dniWTygodniu);
  let koniecFunkcji = tFund;
  for (const f of wgPriorytetu) {
    let t = 0;
    for (let i = 1; i < n; i++) if (tory[i] < tory[t]) t = i;
    const start = tFund + tory[t];
    const dl = f.wysilek / dniNaDev;
    tory[t] += dl;
    paski.push({ etykieta: f.nazwa, rodzaj: "funkcja", moscow: f.moscow, start, dlugosc: dl, pas: t });
    koniecFunkcji = Math.max(koniecFunkcji, start + dl);
  }
  const dniQa = dni(wlaczone) * z.qa;
  const tQa = dniQa / tydz;
  paski.push({ etykieta: "Testy i poprawki", rodzaj: "qa", start: koniecFunkcji, dlugosc: tQa, pas: 0 });
  const tygodnie = koniecFunkcji + tQa;
  const tBufor = tygodnie * z.bufor;
  paski.push({ etykieta: "Bufor na niepewność", rodzaj: "bufor", start: tygodnie, dlugosc: tBufor, pas: 0 });

  const ryzyka: string[] = [];
  const dniF = dni(wlaczone);
  const duze = wlaczone.filter((f) => f.wysilek >= 10);
  if (budzetPrzekroczony)
    ryzyka.push(`Same funkcje Must kosztują ${zl(st.limitWedlug === "gorna" ? kosztMust.kosztDo : kosztMust.kosztOd)}, czyli więcej niż budżet ${zl(st.budzet)}. Zmniejsz Must, podnieś budżet albo zmień zakres.`);
  if (must.length === 0) ryzyka.push("Żadna funkcja nie jest oznaczona jako Must. Bez rdzenia MVP nie ma czego sprawdzać u pierwszych użytkowników.");
  if (must.length > 0 && must.length > funkcje.length * 0.6 && funkcje.length >= 5)
    ryzyka.push("Ponad 60% funkcji to Must. To zwykle znak, że to pełny produkt, a nie MVP: sprawdź, które da się obejść ręcznie.");
  if (duze.length)
    ryzyka.push(`Funkcje po 10 dni lub więcej (${duze.slice(0, 3).map((f) => f.nazwa).join(", ")}${duze.length > 3 ? " i inne" : ""}) są szacowane najmniej dokładnie. Rozbij je na mniejsze części.`);
  if (n > 1 && dniF / n < 8) ryzyka.push("Zespół jest duży względem zakresu: koszt koordynacji rośnie szybciej niż tempo prac. Zwykle wystarczy jedna osoba mniej.");
  if (n === 1) ryzyka.push("Jedna osoba oznacza brak zastępstwa: choroba lub urlop przesuwa cały harmonogram.");
  const zewn = wlaczone.filter((f) => /płatno|platno|integrac|api|faktur|sms|kuri|mapy|logowanie przez|ksef/i.test(f.nazwa));
  if (zewn.length)
    ryzyka.push(`Integracje z zewnętrznymi usługami (${zewn.slice(0, 3).map((f) => f.nazwa).join(", ")}) zwykle wymagają kont, umów i akceptacji po stronie dostawcy, co bywa dłuższe niż samo programowanie.`);
  if (st.zalozenia.bufor < 0.15) ryzyka.push("Bufor poniżej 15% jest ryzykowny: szacunki MVP rzadko trafiają co do dnia.");
  if (!ryzyka.length) ryzyka.push("Nie wykryto czynników ryzyka z listy kontrolnej. To nie znaczy, że ich nie ma: szacunki dni to założenia, nie gwarancja.");

  return {
    wlaczone,
    wykluczone,
    koszt: kosztZakresu,
    kosztMust,
    budzetPrzekroczony,
    tygodnie,
    tygodnieZBuforem: tygodnie + tBufor,
    paski,
    ryzyka,
    wartoscZakresu: wlaczone.reduce((s, f) => s + f.wartosc, 0),
    wartoscWszystkich: funkcje.reduce((s, f) => s + f.wartosc, 0),
  };
}

export function zl(n: number): string {
  return `${Math.round(n).toLocaleString("pl-PL").replace(/ /g, " ")} zł`;
}

export function powodTekst(p: PowodWykluczenia): string {
  return p === "wont" ? "oznaczone Won't" : p === "budzet" ? "nie mieści się w budżecie" : "brak szacunku";
}

export function zakodujStan(s: Stan): string {
  const json = JSON.stringify(s);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

const liczba = (v: unknown, min: number, max: number, def: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def;

export function odczytajStan(s: string): Stan | null {
  try {
    const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    const d = domyslnyStan();
    if (!o || !Array.isArray(o.funkcje)) return null;
    const funkcje: Funkcja[] = o.funkcje.slice(0, 40).map((f: Partial<Funkcja>, i: number) => ({
      id: `f${i + 1}`,
      nazwa: typeof f.nazwa === "string" ? f.nazwa.slice(0, 80) : "",
      wartosc: Math.round(liczba(f.wartosc, 1, 5, 3)),
      wysilek: liczba(f.wysilek, 0, 200, 1),
      moscow: (["must", "should", "could", "wont"] as const).includes(f.moscow as Moscow) ? (f.moscow as Moscow) : "should",
    }));
    const zo = o.zalozenia ?? {};
    return {
      funkcje,
      typ: TYPY.some((t) => t.id === o.typ) ? o.typ : d.typ,
      zalozenia: {
        fundament: liczba(zo.fundament, 0, 100, d.zalozenia.fundament),
        qa: liczba(zo.qa, 0, 1, d.zalozenia.qa),
        pm: liczba(zo.pm, 0, 1, d.zalozenia.pm),
        design: liczba(zo.design, 0, 1, d.zalozenia.design),
        bufor: liczba(zo.bufor, 0, 1, d.zalozenia.bufor),
      },
      zespol: Math.round(liczba(o.zespol, 1, 10, d.zespol)),
      dniWTygodniu: liczba(o.dniWTygodniu, 1, 5, d.dniWTygodniu),
      stawka: liczba(o.stawka, 0, 10000, d.stawka),
      budzet: liczba(o.budzet, 0, 10000000, d.budzet),
      limitWedlug: o.limitWedlug === "dolna" ? "dolna" : "gorna",
    };
  } catch {
    return null;
  }
}

export interface Segment {
  etykieta: string;
  koszt: number;
  rodzaj: "fundament" | "funkcja";
  moscow?: Moscow;
  wZakresie: boolean;
}

/** Koszt każdego elementu na tej samej podstawie, według której dobierany jest zakres
 *  (górna widełka z buforem albo dolna bez). Suma segmentów zakresu równa się kosztowi zakresu. */
export function segmenty(st: Stan, w: Wynik): Segment[] {
  const z = st.zalozenia;
  const mnoznik = st.limitWedlug === "gorna" ? 1 + z.bufor : 1;
  const naDzien = st.stawka * mnoznik;
  const wspolny = 1 + z.qa + z.design + z.pm;
  const lista: Segment[] = [
    { etykieta: "Fundament i wdrożenie", koszt: z.fundament * (1 + z.pm) * naDzien, rodzaj: "fundament", wZakresie: true },
  ];
  for (const f of w.wlaczone)
    lista.push({ etykieta: f.nazwa, koszt: f.wysilek * wspolny * naDzien, rodzaj: "funkcja", moscow: f.moscow, wZakresie: true });
  for (const x of w.wykluczone)
    if (x.powod === "budzet")
      lista.push({ etykieta: x.funkcja.nazwa, koszt: x.funkcja.wysilek * wspolny * naDzien, rodzaj: "funkcja", moscow: x.funkcja.moscow, wZakresie: false });
  return lista;
}

export function podsumowanieTekst(st: Stan, w: Wynik): string {
  const typ = TYPY.find((t) => t.id === st.typ)?.nazwa ?? "";
  const z = st.zalozenia;
  const l = [
    `Plan MVP: ${typ}`,
    `Zakres: ${w.wlaczone.length} funkcji, wartość ${w.wartoscZakresu} z ${w.wartoscWszystkich} pkt`,
    `Koszt: ${zl(w.koszt.kosztOd)} do ${zl(w.koszt.kosztDo)} netto (stawka ${zl(st.stawka)} za dzień, bufor ${Math.round(z.bufor * 100)}%)`,
    `Czas: ${Math.ceil(w.tygodnie)} do ${Math.ceil(w.tygodnieZBuforem)} tygodni, ${st.zespol} os.`,
    st.budzet > 0 ? `Budżet: ${zl(st.budzet)}${w.budzetPrzekroczony ? " (przekroczony przez same funkcje Must)" : ""}` : "Budżet: bez limitu",
    "",
    "W MVP:",
    ...w.wlaczone.map((f) => `- ${f.nazwa} (${MOSCOW_NAZWY[f.moscow]}, wartość ${f.wartosc}, ${f.wysilek} dni)`),
    "",
    "Nie robimy teraz:",
    ...(w.wykluczone.length ? w.wykluczone.map((x) => `- ${x.funkcja.nazwa} (${powodTekst(x.powod)})`) : ["- nic"]),
    "",
    "Ryzyka:",
    ...w.ryzyka.map((r) => `- ${r}`),
    "",
    "Szacunek orientacyjny, oparty na założeniach z formularza.",
  ];
  return l.join("\n");
}
