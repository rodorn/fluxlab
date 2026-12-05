/** Narzędzia integratora: cron, JWT, JSON, HMAC SHA-256, znaczniki czasu. Czysta logika, bez zależności. */

/* ------------------------------------------------------------------ CRON */

export type PoleCron = {
  nazwa: string;
  wartosci: number[];
  gwiazdka: boolean;
  krok: number | null;
  surowe: string;
};
export type Cron = {
  minuta: PoleCron;
  godzina: PoleCron;
  dzienMiesiaca: PoleCron;
  miesiac: PoleCron;
  dzienTygodnia: PoleCron;
};
export type WynikCron = { ok: true; cron: Cron } | { ok: false; blad: string };

const MIESIACE_NAZWY = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
const DNI_NAZWY = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const MAKRA: Record<string, string> = {
  "@yearly": "0 0 1 1 *",
  "@annually": "0 0 1 1 *",
  "@monthly": "0 0 1 * *",
  "@weekly": "0 0 * * 0",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@hourly": "0 * * * *",
};

function parsujPole(
  tekst: string,
  nazwa: string,
  min: number,
  max: number,
  nazwy?: string[],
  nazwyOd = 0,
  dow = false,
): PoleCron | string {
  const t = tekst === "?" ? "*" : tekst;
  const zbior = new Set<number>();
  let krok: number | null = null;
  const wartosc = (s: string): number | null => {
    if (/^\d+$/.test(s)) return Number(s);
    if (nazwy) {
      const i = nazwy.indexOf(s.toUpperCase());
      if (i >= 0) return i + nazwyOd;
    }
    return null;
  };
  const gorna = dow ? 7 : max;
  for (const czesc of t.split(",")) {
    if (czesc === "")
      return `Pole „${nazwa}”: pusty element listy (dwa przecinki z rzędu lub przecinek na końcu).`;
    const [zakres, krokTxt, ...nadmiar] = czesc.split("/");
    if (nadmiar.length)
      return `Pole „${nazwa}”: za dużo ukośników w „${czesc}”.`;
    let k = 1;
    if (krokTxt !== undefined) {
      if (!/^\d+$/.test(krokTxt) || Number(krokTxt) < 1)
        return `Pole „${nazwa}”: krok po „/” musi być liczbą co najmniej 1, jest „${krokTxt}”.`;
      k = Number(krokTxt);
    }
    let od: number;
    let doo: number;
    if (zakres === "*") {
      od = min;
      doo = max;
      if (krokTxt !== undefined && t === czesc) krok = k;
    } else if (zakres.includes("-")) {
      const [a, b, ...r] = zakres.split("-");
      const va = wartosc(a);
      const vb = wartosc(b);
      if (r.length || va === null || vb === null)
        return `Pole „${nazwa}”: nie rozumiem zakresu „${zakres}”.`;
      od = va;
      doo = vb;
      if (od > doo)
        return `Pole „${nazwa}”: zakres „${zakres}” jest odwrócony (początek większy od końca).`;
    } else {
      const v = wartosc(zakres);
      if (v === null)
        return `Pole „${nazwa}”: nie rozumiem wartości „${zakres}”.`;
      od = v;
      doo = krokTxt !== undefined ? max : v;
    }
    if (od < min || od > gorna || doo < min || doo > gorna) {
      return `Pole „${nazwa}”: wartość poza zakresem ${min}-${max}${dow ? " (7 też oznacza niedzielę)" : ""}.`;
    }
    for (let x = od; x <= doo; x += k) zbior.add(dow && x === 7 ? 0 : x);
  }
  const wartosci = [...zbior].sort((a, b) => a - b);
  return {
    nazwa,
    wartosci,
    gwiazdka: t === "*" || krok === 1,
    krok,
    surowe: tekst,
  };
}

export function parsujCron(wejscie: string): WynikCron {
  let tekst = wejscie.trim().replace(/\s+/g, " ");
  if (tekst === "")
    return {
      ok: false,
      blad: "Wpisz wyrażenie cron, na przykład */5 * * * *.",
    };
  if (tekst.startsWith("@")) {
    const m = MAKRA[tekst.toLowerCase()];
    if (!m)
      return {
        ok: false,
        blad:
          tekst.toLowerCase() === "@reboot"
            ? "@reboot uruchamia zadanie po starcie systemu, nie ma harmonogramu do wyliczenia."
            : `Nieznany skrót „${tekst}”.`,
      };
    tekst = m;
  }
  const c = tekst.split(" ");
  if (c.length === 6 || c.length === 7) {
    return {
      ok: false,
      blad: `Wyrażenie ma ${c.length} pól. Standardowy cron ma 5: minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia. Pole sekund (Quartz, Spring) nie jest tu obsługiwane.`,
    };
  }
  if (c.length !== 5)
    return {
      ok: false,
      blad: `Wyrażenie ma ${c.length} ${c.length === 1 ? "pole" : c.length < 5 ? "pola" : "pól"}, a powinno mieć 5: minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia.`,
    };
  const pola = [
    parsujPole(c[0], "minuta", 0, 59),
    parsujPole(c[1], "godzina", 0, 23),
    parsujPole(c[2], "dzień miesiąca", 1, 31),
    parsujPole(c[3], "miesiąc", 1, 12, MIESIACE_NAZWY, 1),
    parsujPole(c[4], "dzień tygodnia", 0, 6, DNI_NAZWY, 0, true),
  ];
  for (const p of pola)
    if (typeof p === "string") return { ok: false, blad: p };
  const [minuta, godzina, dzienMiesiaca, miesiac, dzienTygodnia] =
    pola as PoleCron[];
  return {
    ok: true,
    cron: { minuta, godzina, dzienMiesiaca, miesiac, dzienTygodnia },
  };
}

const DNI_PL = [
  "niedziela",
  "poniedziałek",
  "wtorek",
  "środa",
  "czwartek",
  "piątek",
  "sobota",
];
const MIESIACE_PL = [
  "styczeń",
  "luty",
  "marzec",
  "kwiecień",
  "maj",
  "czerwiec",
  "lipiec",
  "sierpień",
  "wrzesień",
  "październik",
  "listopad",
  "grudzień",
];

function zwin(
  w: number[],
  f: (n: number) => string = String,
  polaczenie = "-",
): string {
  const out: string[] = [];
  let i = 0;
  while (i < w.length) {
    let j = i;
    while (j + 1 < w.length && w[j + 1] === w[j] + 1) j++;
    out.push(
      j - i >= 2
        ? `${f(w[i])}${polaczenie}${f(w[j])}`
        : w
            .slice(i, j + 1)
            .map(f)
            .join(", "),
    );
    i = j + 1;
  }
  return out.join(", ");
}

const DNI_BIERNIK = ["niedzielę", "poniedziałek", "wtorek", "środę", "czwartek", "piątek", "sobotę"];
const MIESIACE_MIEJSCOWNIK = ["styczniu", "lutym", "marcu", "kwietniu", "maju", "czerwcu", "lipcu", "sierpniu", "wrześniu", "październiku", "listopadzie", "grudniu"];

const dwie = (n: number) => String(n).padStart(2, "0");

export function opiszCron(c: Cron): string {
  const {
    minuta: m,
    godzina: h,
    dzienMiesiaca: dm,
    miesiac: mi,
    dzienTygodnia: dt,
  } = c;
  let czas: string;
  if (m.gwiazdka && h.gwiazdka) czas = "co minutę";
  else if (m.krok !== null && h.gwiazdka)
    czas = m.krok === 1 ? "co minutę" : `co ${m.krok} min`;
  else if (m.wartosci.length === 1 && h.gwiazdka)
    czas =
      m.wartosci[0] === 0
        ? "co godzinę, o pełnej godzinie"
        : `co godzinę, w ${m.wartosci[0]}. minucie`;
  else if (m.wartosci.length === 1 && h.krok !== null)
    czas = `co ${h.krok} godz., ${m.wartosci[0] === 0 ? "o pełnej godzinie" : `w ${m.wartosci[0]}. minucie`}`;
  else if (m.krok !== null && !h.gwiazdka)
    czas = `co ${m.krok} min, w godzinach ${zwin(h.wartosci, (n) => `${n}:00`)}`;
  else if (
    !h.gwiazdka &&
    m.wartosci.length * h.wartosci.length <= 8 &&
    m.wartosci.length > 0
  ) {
    const t: string[] = [];
    for (const hh of h.wartosci)
      for (const mm of m.wartosci) t.push(`${dwie(hh)}:${dwie(mm)}`);
    czas = `o ${t.join(", ")}`;
  } else if (h.gwiazdka) czas = `w minutach ${zwin(m.wartosci)} każdej godziny`;
  else if (m.wartosci.length === 1)
    czas = `w godzinach ${zwin(h.wartosci)}, ${m.wartosci[0] === 0 ? "o pełnej godzinie" : `w ${m.wartosci[0]}. minucie`}`;
  else czas = `w minutach ${zwin(m.wartosci)}, w godzinach ${zwin(h.wartosci)}`;

  const dniM = !dm.gwiazdka;
  const dniT = !dt.gwiazdka;
  let dzien = "codziennie";
  if (dniM && dniT) {
    dzien = `gdy jest ${zwin(dm.wartosci)}. dzień miesiąca LUB ${zwin(dt.wartosci, (n) => DNI_PL[n])} (cron łączy te dwa pola przez LUB)`;
  } else if (dniM) {
    dzien =
      dm.krok !== null
        ? `co ${dm.krok} dni miesiąca`
        : `${zwin(dm.wartosci)}. dnia miesiąca`;
  } else if (dniT) {
    const w = dt.wartosci;
    const roboczy = w.length === 5 && w.join() === "1,2,3,4,5";
    dzien = roboczy
      ? "w dni robocze (poniedziałek-piątek)"
      : w.length === 1
        ? `co tydzień w ${DNI_BIERNIK[w[0]]}`
        : `w dni tygodnia: ${zwin(w, (n) => DNI_PL[n])}`;
  }
  const miesiac = mi.gwiazdka
    ? ""
    : mi.krok !== null
      ? `, co ${mi.krok} miesięcy`
      : mi.wartosci.length === 1
        ? `, w ${MIESIACE_MIEJSCOWNIK[mi.wartosci[0] - 1]}`
        : `, w miesiącach: ${zwin(mi.wartosci, (n) => MIESIACE_PL[n - 1])}`;
  const okresowy = /^co /.test(czas) || /^w minutach/.test(czas);
  const dzienTxt = dzien === "codziennie" && okresowy ? "" : `, ${dzien}`;
  return `Uruchamia się ${czas}${dzienTxt}${miesiac}.`;
}

/** Najbliższe uruchomienia w czasie lokalnym przeglądarki. Zwraca mniej niż `ile`, gdy harmonogram nigdy się nie spełnia. */
export function nastepneUruchomienia(
  c: Cron,
  od: Date,
  ile = 5,
  maxLat = 8,
): Date[] {
  const wynik: Date[] = [];
  const start = new Date(od.getTime());
  start.setSeconds(0, 0);
  start.setMinutes(start.getMinutes() + 1);
  const mies = new Set(c.miesiac.wartosci);
  const dmies = new Set(c.dzienMiesiaca.wartosci);
  const dtyg = new Set(c.dzienTygodnia.wartosci);
  const dmOgr = !c.dzienMiesiaca.gwiazdka;
  const dtOgr = !c.dzienTygodnia.gwiazdka;
  const dzien = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
  );
  const limit = maxLat * 366;
  for (let i = 0; i < limit && wynik.length < ile; i++) {
    const d = new Date(
      dzien.getFullYear(),
      dzien.getMonth(),
      dzien.getDate() + i,
    );
    if (!mies.has(d.getMonth() + 1)) continue;
    const okM = dmies.has(d.getDate());
    const okT = dtyg.has(d.getDay());
    const okDnia =
      dmOgr && dtOgr ? okM || okT : (!dmOgr || okM) && (!dtOgr || okT);
    if (!okDnia) continue;
    for (const hh of c.godzina.wartosci) {
      for (const mm of c.minuta.wartosci) {
        const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm);
        if (t.getHours() !== hh) continue;
        if (t.getTime() >= start.getTime()) {
          wynik.push(t);
          if (wynik.length >= ile) return wynik;
        }
      }
    }
  }
  return wynik;
}

export type KreatorCron = {
  tryb:
    | "minuty"
    | "godziny"
    | "dziennie"
    | "robocze"
    | "tygodniowo"
    | "miesiecznie";
  co: number;
  godzina: number;
  minuta: number;
  dzienTygodnia: number;
  dzienMiesiaca: number;
};

export function zbudujCron(k: KreatorCron): string {
  const mm = Math.min(59, Math.max(0, Math.floor(k.minuta)));
  const hh = Math.min(23, Math.max(0, Math.floor(k.godzina)));
  const co = Math.max(1, Math.floor(k.co));
  switch (k.tryb) {
    case "minuty":
      return co === 1 ? "* * * * *" : `*/${Math.min(co, 59)} * * * *`;
    case "godziny":
      return co === 1 ? `${mm} * * * *` : `${mm} */${Math.min(co, 23)} * * *`;
    case "dziennie":
      return `${mm} ${hh} * * *`;
    case "robocze":
      return `${mm} ${hh} * * 1-5`;
    case "tygodniowo":
      return `${mm} ${hh} * * ${k.dzienTygodnia}`;
    case "miesiecznie":
      return `${mm} ${hh} ${Math.min(31, Math.max(1, Math.floor(k.dzienMiesiaca)))} * *`;
  }
}

/* ------------------------------------------------------------------- JWT */

export type DataJwt = {
  klucz: string;
  opis: string;
  sek: number;
  iso: string;
  lokalnie: string;
  wzgledny: string;
};
export type WynikJwt =
  | { ok: false; blad: string }
  | {
      ok: true;
      naglowek: unknown;
      tresc: unknown;
      naglowekJson: string;
      trescJson: string;
      alg: string | null;
      podpisDlugosc: number;
      daty: DataJwt[];
      status: "wygasl" | "wazny" | "bez-exp" | "jeszcze-nie";
      statusOpis: string;
      ostrzezenia: string[];
      iat: number | null;
      exp: number | null;
      nbf: number | null;
    };

export function base64urlDoTekstu(s: string): string {
  const b = s.replace(/-/g, "+").replace(/_/g, "/");
  const dopelnienie = b.length % 4 === 0 ? "" : "=".repeat(4 - (b.length % 4));
  const bin = atob(b + dopelnienie);
  const bajty = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bajty);
}

export function czasWzgledny(deltaSek: number): string {
  const a = Math.abs(Math.round(deltaSek));
  let t: string;
  if (a < 60) t = `${a} s`;
  else if (a < 3600) t = `${Math.floor(a / 60)} min`;
  else if (a < 86400)
    t = `${Math.floor(a / 3600)} godz. ${Math.floor((a % 3600) / 60)} min`;
  else {
    const d = Math.floor(a / 86400);
    t = `${d} ${d === 1 ? "dzień" : "dni"}`;
  }
  return deltaSek >= 0 ? `za ${t}` : `${t} temu`;
}

const OPISY_DAT: Record<string, string> = {
  exp: "Wygasa (exp)",
  iat: "Wystawiony (iat)",
  nbf: "Ważny od (nbf)",
};

export function formatLokalny(d: Date, strefa?: string): string {
  return new Intl.DateTimeFormat("pl-PL", {
    dateStyle: "long",
    timeStyle: "medium",
    timeZone: strefa,
  }).format(d);
}

export function dekodujJwt(
  wejscie: string,
  teraz: Date = new Date(),
): WynikJwt {
  const t = wejscie
    .trim()
    .replace(/^bearer\s+/i, "")
    .replace(/\s+/g, "");
  if (t === "")
    return {
      ok: false,
      blad: "Wklej token JWT, trzy części oddzielone kropkami.",
    };
  const czesci = t.split(".");
  if (czesci.length === 5)
    return {
      ok: false,
      blad: "To token z pięcioma częściami (JWE), czyli zaszyfrowany. Jego treści nie da się odczytać bez klucza.",
    };
  if (czesci.length !== 3)
    return {
      ok: false,
      blad: `Token ma ${czesci.length} ${czesci.length === 1 ? "część" : "części"}, a JWT ma trzy oddzielone kropkami: nagłówek.treść.podpis.`,
    };
  const [h, p, s] = czesci;
  if (!/^[A-Za-z0-9_-]+$/.test(h) || !/^[A-Za-z0-9_-]+$/.test(p))
    return {
      ok: false,
      blad: "Nagłówek lub treść zawiera znaki spoza base64url. Sprawdź, czy nie wkleiłeś tokenu z cudzysłowem lub ucięciem.",
    };
  let naglowek: unknown;
  let tresc: unknown;
  try {
    naglowek = JSON.parse(base64urlDoTekstu(h));
  } catch {
    return {
      ok: false,
      blad: "Nagłówek nie jest poprawnym JSON po zdekodowaniu base64url.",
    };
  }
  try {
    tresc = JSON.parse(base64urlDoTekstu(p));
  } catch {
    return {
      ok: false,
      blad: "Treść (payload) nie jest poprawnym JSON po zdekodowaniu base64url. Niektóre tokeny mają nieczytelną, nieJSON-ową treść.",
    };
  }
  const obiekt = (x: unknown): Record<string, unknown> =>
    x && typeof x === "object" && !Array.isArray(x)
      ? (x as Record<string, unknown>)
      : {};
  const nag = obiekt(naglowek);
  const tr = obiekt(tresc);
  const alg = typeof nag.alg === "string" ? nag.alg : null;
  const nowSek = teraz.getTime() / 1000;
  const liczbaSek = (x: unknown): number | null =>
    typeof x === "number" && Number.isFinite(x) ? x : null;
  const exp = liczbaSek(tr.exp);
  const iat = liczbaSek(tr.iat);
  const nbf = liczbaSek(tr.nbf);
  const daty: DataJwt[] = [];
  for (const klucz of ["iat", "nbf", "exp"] as const) {
    const sek = liczbaSek(tr[klucz]);
    if (sek === null) continue;
    const d = new Date(sek * 1000);
    if (Number.isNaN(d.getTime())) continue;
    daty.push({
      klucz,
      opis: OPISY_DAT[klucz],
      sek,
      iso: d.toISOString(),
      lokalnie: formatLokalny(d),
      wzgledny: czasWzgledny(sek - nowSek),
    });
  }
  let status: "wygasl" | "wazny" | "bez-exp" | "jeszcze-nie" = "wazny";
  let statusOpis = "";
  if (nbf !== null && nbf > nowSek) {
    status = "jeszcze-nie";
    statusOpis = `Token zacznie obowiązywać ${czasWzgledny(nbf - nowSek)} (nbf).`;
  } else if (exp === null) {
    status = "bez-exp";
    statusOpis =
      "Token nie ma pola exp, więc z samej treści nie wynika, że kiedykolwiek wygaśnie.";
  } else if (exp <= nowSek) {
    status = "wygasl";
    statusOpis = `Token wygasł ${czasWzgledny(exp - nowSek)}.`;
  } else {
    statusOpis = `Token jest ważny jeszcze ${czasWzgledny(exp - nowSek).replace(/^za /, "")}.`;
  }
  const ostrzezenia = [
    "Narzędzie tylko odczytuje token. Nie weryfikuje podpisu, więc zawartość może być sfałszowana. Nigdy nie ufaj treści tokenu bez sprawdzenia podpisu po stronie serwera.",
  ];
  if (alg !== null && alg.toLowerCase() === "none")
    ostrzezenia.push(
      "Algorytm „none” oznacza token bez podpisu. Serwer nie powinien go akceptować.",
    );
  if (s === "" && !(alg !== null && alg.toLowerCase() === "none"))
    ostrzezenia.push("Token ma pustą część podpisu.");
  return {
    ok: true,
    naglowek,
    tresc,
    naglowekJson: JSON.stringify(naglowek, null, 2),
    trescJson: JSON.stringify(tresc, null, 2),
    alg,
    podpisDlugosc: s.length,
    daty,
    status,
    statusOpis,
    ostrzezenia,
    iat,
    exp,
    nbf,
  };
}

/* ------------------------------------------------------------------ JSON */

export type WezelJson =
  | { t: "o"; pary: { k: string; w: WezelJson }[] }
  | { t: "a"; el: WezelJson[] }
  | { t: "s"; w: string }
  | { t: "n"; surowe: string }
  | { t: "b"; w: boolean }
  | { t: "z" };

export type BladJson = {
  komunikat: string;
  wskazowka?: string;
  pozycja: number;
  linia: number;
  kolumna: number;
  fragment: string;
};
export type WynikJson =
  | { ok: true; wezel: WezelJson; klucze: number; glebokosc: number }
  | { ok: false; blad: BladJson };

class BladParsowania extends Error {
  komunikat: string;
  pozycja: number;
  wskazowka?: string;
  constructor(komunikat: string, pozycja: number, wskazowka?: string) {
    super(komunikat);
    this.komunikat = komunikat;
    this.pozycja = pozycja;
    this.wskazowka = wskazowka;
  }
}

function znak(c: string | undefined): string {
  return c === undefined
    ? "koniec tekstu"
    : c === "\n"
      ? "koniec wiersza"
      : `„${c}”`;
}

export function parsujJson(tekst: string): WynikJson {
  let i = 0;
  let klucze = 0;
  let maxGl = 0;
  const pomin = () => {
    while (i < tekst.length) {
      const c = tekst[i];
      if (c === " " || c === "\t" || c === "\n" || c === "\r") i++;
      else break;
    }
  };
  const wartosc = (gl: number): WezelJson => {
    maxGl = Math.max(maxGl, gl);
    if (gl > 500)
      throw new BladParsowania("Zagnieżdżenie głębsze niż 500 poziomów.", i);
    pomin();
    const c = tekst[i];
    if (c === "{") return obiekt(gl);
    if (c === "[") return tablica(gl);
    if (c === '"') return { t: "s", w: napis() };
    if (c === "-" || (c !== undefined && c >= "0" && c <= "9")) return liczba();
    if (tekst.startsWith("true", i)) return ((i += 4), { t: "b", w: true });
    if (tekst.startsWith("false", i)) return ((i += 5), { t: "b", w: false });
    if (tekst.startsWith("null", i)) return ((i += 4), { t: "z" });
    if (c === "'")
      throw new BladParsowania(
        "Pojedynczy cudzysłów jest niedozwolony.",
        i,
        'JSON wymaga podwójnych cudzysłowów, na przykład "tekst".',
      );
    if (c === "/")
      throw new BladParsowania(
        "Komentarze nie są dozwolone w JSON.",
        i,
        "Usuń komentarz // lub /* */.",
      );
    if (c === undefined)
      throw new BladParsowania(
        "Dokument kończy się w połowie, brakuje wartości.",
        i,
      );
    if (c === "]" || c === "}" || c === ",")
      throw new BladParsowania(
        `Oczekiwano wartości, a jest ${znak(c)}.`,
        i,
        c === ","
          ? "Dwa przecinki z rzędu albo brakująca wartość."
          : "Przecinek na końcu listy lub obiektu nie jest dozwolony.",
      );
    if (/[A-Za-z_$]/.test(c)) {
      let j = i;
      while (j < tekst.length && /[A-Za-z0-9_$]/.test(tekst[j])) j++;
      const slowo = tekst.slice(i, j);
      throw new BladParsowania(
        `Nieznane słowo „${slowo}”.`,
        i,
        ["undefined", "NaN", "Infinity"].includes(slowo)
          ? "JSON nie ma takiej wartości. Użyj null albo liczby."
          : "Tekst musi być w cudzysłowie, a dozwolone słowa to true, false i null.",
      );
    }
    throw new BladParsowania(`Nieoczekiwany znak ${znak(c)}.`, i);
  };
  const napis = (): string => {
    const start = i;
    i++;
    let wynik = "";
    for (;;) {
      const c = tekst[i];
      if (c === undefined)
        throw new BladParsowania(
          "Napis nie ma zamykającego cudzysłowu.",
          start,
          'Dodaj " na końcu napisu.',
        );
      if (c === '"') {
        i++;
        return wynik;
      }
      if (c === "\n" || c === "\r" || c < " ")
        throw new BladParsowania(
          c === "\n" || c === "\r"
            ? "Napis nie może zawierać nowego wiersza."
            : "Napis zawiera niedozwolony znak sterujący.",
          i,
          c === "\n" || c === "\r"
            ? "W JSON nowy wiersz w napisie zapisuje się jako \\n."
            : undefined,
        );
      if (c === "\\") {
        const n = tekst[i + 1];
        const proste: Record<string, string> = {
          '"': '"',
          "\\": "\\",
          "/": "/",
          b: "\b",
          f: "\f",
          n: "\n",
          r: "\r",
          t: "\t",
        };
        if (n !== undefined && n in proste) {
          wynik += proste[n];
          i += 2;
        } else if (n === "u") {
          const hex = tekst.slice(i + 2, i + 6);
          if (!/^[0-9a-fA-F]{4}$/.test(hex))
            throw new BladParsowania(
              "Po \\u muszą następować cztery cyfry szesnastkowe.",
              i,
            );
          wynik += String.fromCharCode(parseInt(hex, 16));
          i += 6;
        } else
          throw new BladParsowania(
            `Niedozwolona sekwencja ucieczki \\${n ?? ""}.`,
            i,
            'Dozwolone są: \\" \\\\ \\/ \\b \\f \\n \\r \\t \\uXXXX.',
          );
      } else {
        wynik += c;
        i++;
      }
    }
  };
  const liczba = (): WezelJson => {
    const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(tekst.slice(i));
    if (!m) {
      const dalej = /^-?\d*\.?\d*/.exec(tekst.slice(i))?.[0] ?? "";
      throw new BladParsowania(
        `Niepoprawna liczba „${dalej || tekst[i]}”.`,
        i,
        "Liczba nie może zaczynać się od kropki ani mieć zer wiodących, a po kropce potrzebna jest cyfra.",
      );
    }
    if (
      /^-?0\d/.test(tekst.slice(i, i + m[0].length + 1)) &&
      /\d/.test(tekst[i + m[0].length] ?? "")
    ) {
      throw new BladParsowania(
        "Liczba ma zero wiodące.",
        i,
        "W JSON nie pisze się 007, tylko 7.",
      );
    }
    i += m[0].length;
    return { t: "n", surowe: m[0] };
  };
  const obiekt = (gl: number): WezelJson => {
    i++;
    const pary: { k: string; w: WezelJson }[] = [];
    pomin();
    if (tekst[i] === "}") return (i++, { t: "o", pary });
    for (;;) {
      pomin();
      const c = tekst[i];
      if (c !== '"') {
        if (c === "}")
          throw new BladParsowania(
            "Przecinek na końcu obiektu przed „}”.",
            i,
            "Usuń ostatni przecinek.",
          );
        if (c === "'")
          throw new BladParsowania(
            "Nazwa pola w pojedynczym cudzysłowie.",
            i,
            "JSON wymaga podwójnych cudzysłowów.",
          );
        if (c !== undefined && /[A-Za-z_$0-9]/.test(c))
          throw new BladParsowania(
            "Nazwa pola musi być w podwójnym cudzysłowie.",
            i,
            'Zamiast nazwa: 1 napisz "nazwa": 1.',
          );
        throw new BladParsowania(
          `Oczekiwano nazwy pola w cudzysłowie, a jest ${znak(c)}.`,
          i,
        );
      }
      const k = napis();
      klucze++;
      pomin();
      if (tekst[i] !== ":")
        throw new BladParsowania(
          `Po nazwie pola „${k}” oczekiwano dwukropka, a jest ${znak(tekst[i])}.`,
          i,
        );
      i++;
      pary.push({ k, w: wartosc(gl + 1) });
      pomin();
      if (tekst[i] === ",") {
        i++;
        continue;
      }
      if (tekst[i] === "}") return (i++, { t: "o", pary });
      throw new BladParsowania(
        `Po wartości pola „${k}” oczekiwano przecinka lub „}”, a jest ${znak(tekst[i])}.`,
        i,
        tekst[i] === undefined
          ? "Brakuje zamykającej „}”."
          : "Czy brakuje przecinka między polami?",
      );
    }
  };
  const tablica = (gl: number): WezelJson => {
    i++;
    const el: WezelJson[] = [];
    pomin();
    if (tekst[i] === "]") return (i++, { t: "a", el });
    for (;;) {
      pomin();
      if (tekst[i] === "]")
        throw new BladParsowania(
          "Przecinek na końcu listy przed „]”.",
          i,
          "Usuń ostatni przecinek.",
        );
      el.push(wartosc(gl + 1));
      pomin();
      if (tekst[i] === ",") {
        i++;
        continue;
      }
      if (tekst[i] === "]") return (i++, { t: "a", el });
      throw new BladParsowania(
        `Po elemencie listy oczekiwano przecinka lub „]”, a jest ${znak(tekst[i])}.`,
        i,
        tekst[i] === undefined
          ? "Brakuje zamykającego „]”."
          : "Czy brakuje przecinka między elementami?",
      );
    }
  };
  try {
    if (tekst.trim() === "")
      throw new BladParsowania(
        "Pole jest puste. Wklej JSON do sprawdzenia.",
        0,
      );
    const w = wartosc(0);
    pomin();
    if (i < tekst.length)
      throw new BladParsowania(
        `Po zakończeniu dokumentu są jeszcze znaki, zaczynające się od ${znak(tekst[i])}.`,
        i,
        "Czy wkleiłeś dwa dokumenty JSON jeden po drugim albo został zbędny nawias?",
      );
    return { ok: true, wezel: w, klucze, glebokosc: maxGl };
  } catch (e) {
    if (!(e instanceof BladParsowania)) throw e;
    const przed = tekst.slice(0, e.pozycja);
    const linia = przed.split("\n").length;
    const kolumna = e.pozycja - (przed.lastIndexOf("\n") + 1) + 1;
    const wiersz = tekst.split("\n")[linia - 1] ?? "";
    return {
      ok: false,
      blad: {
        komunikat: e.komunikat,
        wskazowka: e.wskazowka,
        pozycja: e.pozycja,
        linia,
        kolumna,
        fragment: wiersz.replace(/\r$/, ""),
      },
    };
  }
}

export function drukujJson(
  w: WezelJson,
  wciecie: number | "tab" | 0,
  sortuj = false,
): string {
  const jednostka = wciecie === "tab" ? "\t" : " ".repeat(wciecie);
  const zwarty = wciecie === 0;
  const nl = (gl: number) => (zwarty ? "" : "\n" + jednostka.repeat(gl));
  const f = (n: WezelJson, gl: number): string => {
    switch (n.t) {
      case "s":
        return JSON.stringify(n.w);
      case "n":
        return n.surowe;
      case "b":
        return String(n.w);
      case "z":
        return "null";
      case "a":
        return n.el.length === 0
          ? "[]"
          : "[" +
              n.el.map((x) => nl(gl + 1) + f(x, gl + 1)).join(",") +
              nl(gl) +
              "]";
      case "o": {
        if (n.pary.length === 0) return "{}";
        const pary = sortuj
          ? [...n.pary].sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : 0))
          : n.pary;
        return (
          "{" +
          pary
            .map(
              (p) =>
                nl(gl + 1) +
                JSON.stringify(p.k) +
                (zwarty ? ":" : ": ") +
                f(p.w, gl + 1),
            )
            .join(",") +
          nl(gl) +
          "}"
        );
      }
    }
  };
  return f(w, 0);
}

/* ------------------------------------------------------------------ HMAC */

export function bajtyDoHex(b: ArrayBuffer): string {
  return [...new Uint8Array(b)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}
export function bajtyDoBase64(b: ArrayBuffer): string {
  let s = "";
  for (const x of new Uint8Array(b)) s += String.fromCharCode(x);
  return btoa(s);
}

export async function hmacSha256(
  sekret: string,
  tresc: string,
): Promise<{ hex: string; base64: string; base64url: string }> {
  const enc = new TextEncoder();
  const klucz = await crypto.subtle.importKey(
    "raw",
    enc.encode(sekret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const podpis = await crypto.subtle.sign("HMAC", klucz, enc.encode(tresc));
  const base64 = bajtyDoBase64(podpis);
  return {
    hex: bajtyDoHex(podpis),
    base64,
    base64url: base64
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, ""),
  };
}

/** Porównanie w stałym czasie względem długości (dla porządku; narzędzie działa lokalnie). */
export function rowneStalo(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function oczyscPodpis(s: string): { podpis: string; prefiks: string } {
  const t = s.trim();
  const m = /^(sha256=|v1=|v0=)/i.exec(t);
  return { podpis: m ? t.slice(m[0].length) : t, prefiks: m ? m[0] : "" };
}

export type ZgodnoscPodpisu = "hex" | "base64" | "base64url" | null;
export function porownajPodpis(
  otrzymany: string,
  wyliczony: { hex: string; base64: string; base64url: string },
): ZgodnoscPodpisu {
  const { podpis } = oczyscPodpis(otrzymany);
  if (rowneStalo(podpis.toLowerCase(), wyliczony.hex)) return "hex";
  if (rowneStalo(podpis, wyliczony.base64)) return "base64";
  if (rowneStalo(podpis, wyliczony.base64url)) return "base64url";
  return null;
}

/* ------------------------------------------------------------------ CZAS */

export type WynikCzasu =
  | { ok: false; blad: string }
  | {
      ok: true;
      sek: number;
      ms: number;
      jednostka: "sekundy" | "milisekundy" | "data";
      iso: string;
      utc: string;
      warszawa: string;
      lokalnie: string;
      wzgledny: string;
    };

export function interpretujCzas(
  wejscie: string,
  teraz: Date = new Date(),
): WynikCzasu {
  const t = wejscie.trim();
  if (t === "")
    return {
      ok: false,
      blad: "Wpisz znacznik czasu w sekundach lub milisekundach albo datę, na przykład 2026-12-05 14:30.",
    };
  let ms: number;
  let jednostka: "sekundy" | "milisekundy" | "data";
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    const n = Number(t);
    if (Math.abs(n) >= 1e11) {
      ms = n;
      jednostka = "milisekundy";
    } else {
      ms = n * 1000;
      jednostka = "sekundy";
    }
  } else {
    const norm = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(t)
      ? t.replace(" ", "T")
      : t;
    ms = Date.parse(norm);
    jednostka = "data";
    if (Number.isNaN(ms))
      return {
        ok: false,
        blad: `Nie rozumiem „${t}”. Użyj liczby (sekundy lub milisekundy od 1970) albo daty w formacie 2026-12-05T14:30:00Z.`,
      };
  }
  const d = new Date(ms);
  if (Number.isNaN(d.getTime()))
    return {
      ok: false,
      blad: "Ta liczba jest poza zakresem dat obsługiwanych przez przeglądarkę.",
    };
  return {
    ok: true,
    sek: Math.floor(ms / 1000),
    ms: Math.round(ms),
    jednostka,
    iso: d.toISOString(),
    utc: formatLokalny(d, "UTC"),
    warszawa: formatLokalny(d, "Europe/Warsaw"),
    lokalnie: formatLokalny(d),
    wzgledny: czasWzgledny((ms - teraz.getTime()) / 1000),
  };
}
