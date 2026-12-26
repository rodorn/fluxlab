/** Sprawdzenie arkusza z fakturami w przeglądarce. Reguły jak w automacie wystawiającym
 *  (fluxlab-produkty/ksef/ksef-worker/wystawianie.py): te same kolumny, stawki i błędy.
 *  Plik nie opuszcza przeglądarki. */

export type Faktura = {
  numer: string;
  nabywca: string;
  pozycji: number;
  netto: number;
  brutto: number;
  szczegoly: SzczegolyFaktury;
};
/** Wszystko, czego potrzebuje plik XML FA(3) (lib/ksef-xml.ts). */
export type SzczegolyFaktury = {
  wystawiona: string;
  termin: string;
  nip: string;
  ulica: string;
  miasto: string;
  podstawa: string;
  /** Faktura do paragonu, w XML oznaczenie FP. */
  fp: boolean;
  pozycje: {
    opis: string;
    ilosc: number;
    jm: string;
    cena: number;
    stawka: string;
  }[];
};
export type WynikArkusza = {
  faktury: Faktura[];
  bledy: string[];
  /** Nagłówki z danymi, których automat nie rozpoznaje i pominie. */
  pominiete: string[];
};

type Komorka = string | number | Date | null;

const MAX_FAKTUR = 200;
const KOLUMNY = {
  numer: ["numer", "numerfaktury", "nrfaktury"],
  data: ["datawystawienia", "data"],
  nabywca: ["nabywca", "nazwanabywcy"],
  nip: ["nipnabywcy", "nip"],
  ulica: ["ulica", "adres"],
  miasto: ["kodmiasto", "kodimiasto", "miasto"],
  opis: ["opis", "pozycja", "nazwa"],
  ilosc: ["ilosc"],
  jm: ["jm", "jednostka"],
  cena: ["cenanetto", "cena"],
  vat: ["vat", "stawkavat"],
  termin: ["terminplatnosci", "termin"],
  zwolnienie: ["podstawazwolnienia", "zwolnienie"],
  fp: ["doparagonufp", "doparagonu", "fp"],
} as const;
type Pole = keyof typeof KOLUMNY;

const klucz = (s: Komorka) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFKD")
    .replace(/[^a-z0-9]/g, "");
const pusta = (v: Komorka | undefined) => v == null || String(v).trim() === "";

function liczba(v: Komorka): number {
  if (typeof v === "number") return v;
  const t = String(v)
    .replace(/[\s\u00a0]/g, "")
    .replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t))
    throw new Error("nieczytelna liczba");
  return Number(t);
}

function data(v: Komorka): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const t = String(v).trim();
  const a = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  const b = /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/.exec(t);
  const [r, m, d] = a
    ? [a[1], a[2], a[3]].map(Number)
    : b
      ? [b[3], b[2], b[1]].map(Number)
      : [0, 0, 0];
  const x = new Date(Date.UTC(r, m - 1, d));
  if (!r || x.getUTCMonth() !== m - 1 || x.getUTCDate() !== d)
    throw new Error(`data „${t}” (użyj RRRR-MM-DD)`);
  return x.toISOString().slice(0, 10);
}

function vat(v: Komorka): string {
  // Komórka w formacie procentowym: Excel trzyma 23% jako 0,23.
  const x =
    typeof v === "number" && v > 0 && v < 1 ? Math.round(v * 1e8) / 1e6 : v;
  const t = String(x).trim().toLowerCase().replace("%", "").replace(".0", "");
  const s = { np: "np i", "zw.": "zw" }[t] ?? t;
  if (!["23", "8", "5", "0", "zw", "np i", "np ii", "oo"].includes(s))
    throw new Error(`stawka VAT „${v}” (dozwolone: 23, 8, 5, 0, zw, np, oo)`);
  return s;
}

/** Wystarczy „tak” w jednym wierszu faktury. */
function doParagonu(v: Komorka): boolean {
  const t = String(v ?? "")
    .trim()
    .toLowerCase();
  if (["tak", "t", "1", "x", "fp"].includes(t)) return true;
  if (["", "nie", "n", "0"].includes(t)) return false;
  throw new Error(`pole FP „${v}” (wpisz tak albo zostaw puste)`);
}

/** CSV z cudzysłowami; separator jak w automacie: średnik, gdy jest go co najmniej tyle co przecinków. */
function csv(tekst: string): string[][] {
  const ile = (z: string) => tekst.split(z).length;
  const sep = ile(";") >= ile(",") ? ";" : ",";
  const out: string[][] = [];
  let w: string[] = [];
  let k = "";
  let cudz = false;
  for (let i = 0; i < tekst.length; i++) {
    const z = tekst[i];
    if (cudz) {
      if (z === '"' && tekst[i + 1] === '"') {
        k += '"';
        i++;
      } else if (z === '"') cudz = false;
      else k += z;
    } else if (z === '"') cudz = true;
    else if (z === sep) {
      w.push(k);
      k = "";
    } else if (z === "\n" || z === "\r") {
      if (z === "\r" && tekst[i + 1] === "\n") i++;
      w.push(k);
      out.push(w);
      w = [];
      k = "";
    } else k += z;
  }
  if (k || w.length) out.push([...w, k]);
  return out;
}

/** Pliki z archiwum zip, tylko te potrzebne. */
async function zZip(buf: ArrayBuffer) {
  const d = new DataView(buf);
  let e = buf.byteLength - 22;
  while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error("To nie jest plik .xlsx.");
  const wpisy = new Map<string, { m: number; r: number; o: number }>();
  let p = d.getUint32(e + 16, true);
  for (let i = d.getUint16(e + 10, true); i > 0; i--) {
    const n = d.getUint16(p + 28, true);
    wpisy.set(new TextDecoder().decode(new Uint8Array(buf, p + 46, n)), {
      m: d.getUint16(p + 10, true),
      r: d.getUint32(p + 20, true),
      o: d.getUint32(p + 42, true),
    });
    p += 46 + n + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
  }
  return async (nazwa: string): Promise<Document | null> => {
    const w = wpisy.get(nazwa);
    if (!w) return null;
    const od =
      w.o + 30 + d.getUint16(w.o + 26, true) + d.getUint16(w.o + 28, true);
    const bajty = new Uint8Array(buf, od, w.r);
    const xml =
      w.m === 0
        ? new TextDecoder().decode(bajty)
        : await new Response(
            new Blob([bajty])
              .stream()
              .pipeThrough(new DecompressionStream("deflate-raw")),
          ).text();
    return new DOMParser().parseFromString(xml, "application/xml");
  };
}

const tagi = (e: Document | Element, n: string) => [
  ...e.getElementsByTagNameNS("*", n),
];

async function xlsx(buf: ArrayBuffer): Promise<Komorka[][]> {
  const plik = await zZip(buf);
  const skoroszyt = await plik("xl/workbook.xml");
  const rel = await plik("xl/_rels/workbook.xml.rels");
  const id = skoroszyt && tagi(skoroszyt, "sheet")[0]?.getAttribute("r:id");
  const cel =
    rel &&
    tagi(rel, "Relationship")
      .find((x) => x.getAttribute("Id") === id)
      ?.getAttribute("Target");
  const arkusz = await plik(
    cel
      ? cel.startsWith("/")
        ? cel.slice(1)
        : `xl/${cel}`
      : "xl/worksheets/sheet1.xml",
  );
  if (!arkusz) throw new Error("Nie znaleźliśmy arkusza w tym pliku.");
  const napisy = await plik("xl/sharedStrings.xml");
  const wspolne = napisy
    ? tagi(napisy, "si").map((s) =>
        tagi(s, "t")
          .map((t) => t.textContent)
          .join(""),
      )
    : [];
  // Data w Excelu to liczba dni od 30.12.1899 z formatem daty w stylach.
  const style = await plik("xl/styles.xml");
  const formaty = new Map(
    style
      ? tagi(style, "numFmt").map((f) => [
          f.getAttribute("numFmtId"),
          f.getAttribute("formatCode") ?? "",
        ])
      : [],
  );
  const xfs = style && tagi(style, "cellXfs")[0];
  const daty = xfs
    ? tagi(xfs, "xf").map((x) => {
        const id = x.getAttribute("numFmtId");
        const n = Number(id);
        const kod = (formaty.get(id) ?? "")
          .replace(/"[^"]*"|\[[^\]]*\]|\\./g, "")
          .toLowerCase();
        return (n >= 14 && n <= 22) || /[dy]/.test(kod);
      })
    : [];
  const wiersze: Komorka[][] = [];
  for (const r of tagi(arkusz, "row")) {
    const w: Komorka[] = [];
    for (const c of tagi(r, "c")) {
      const kol =
        [...(c.getAttribute("r") ?? "").replace(/\d/g, "")].reduce(
          (s, z) => s * 26 + z.charCodeAt(0) - 64,
          0,
        ) - 1;
      const t = c.getAttribute("t");
      const v = tagi(c, "v")[0]?.textContent ?? null;
      w[kol < 0 ? w.length : kol] =
        t === "inlineStr"
          ? tagi(c, "t")
              .map((x) => x.textContent)
              .join("")
          : v === null
            ? null
            : t === "s"
              ? (wspolne[Number(v)] ?? "")
              : t === "str" || t === "b" || t === "e" || t === "d"
                ? v
                : daty[Number(c.getAttribute("s") ?? 0)]
                  ? new Date(
                      Date.UTC(1899, 11, 30) + Math.floor(Number(v)) * 864e5,
                    )
                  : Number(v);
    }
    wiersze[Number(r.getAttribute("r") ?? wiersze.length + 1) - 1] = w;
  }
  return Array.from(wiersze, (w) => Array.from(w ?? [], (k) => k ?? null));
}

export async function wczytajArkusz(plik: File): Promise<Komorka[][]> {
  const buf = await plik.arrayBuffer();
  if (/\.xlsx$/i.test(plik.name)) return xlsx(buf);
  if (!/\.csv$/i.test(plik.name))
    throw new Error("Przyjmujemy pliki .xlsx i .csv.");
  try {
    return csv(new TextDecoder("utf-8", { fatal: true }).decode(buf));
  } catch {
    return csv(new TextDecoder("windows-1250").decode(buf));
  }
}

/** Faktury z naszego szablonu. Zostawione w pliku klienta poszłyby naprawdę do KSeF. */
const zSzablonu = (numer: string, nabywca: string) =>
  nabywca === "Przykładowa Firma Sp. z o.o." ||
  (nabywca === "Jan Kowalski" && numer === "FV/2/01/2027");

export function sprawdzArkusz(
  wiersze: Komorka[][],
  { przyklad = false }: { przyklad?: boolean } = {},
): WynikArkusza {
  if (!wiersze.length)
    return { faktury: [], bledy: ["Plik jest pusty."], pominiete: [] };
  const naglowek = wiersze[0].map(klucz);
  const idx = {} as Partial<Record<Pole, number>>;
  for (const p of Object.keys(KOLUMNY) as Pole[]) {
    const i = naglowek.findIndex((h) =>
      (KOLUMNY[p] as readonly string[]).includes(h),
    );
    if (i >= 0) idx[p] = i;
  }
  const NAZWY = {
    numer: "numer",
    nabywca: "nabywca",
    opis: "opis",
    cena: "cena_netto",
  };
  const bledy = (["numer", "nabywca", "opis", "cena"] as const)
    .filter((p) => idx[p] === undefined)
    .map((p) => `Brak kolumny „${NAZWY[p]}” w pierwszym wierszu.`);
  const uzyte = new Set(Object.values(idx));
  const szerokosc = Math.max(...wiersze.map((w) => w.length));
  const pominiete = Array.from({ length: szerokosc }, (_, i) => i).flatMap(
    (i) => {
      const h = wiersze[0][i] ?? null;
      return !uzyte.has(i) && wiersze.slice(1).some((w) => !pusta(w[i]))
        ? [pusta(h) ? `kolumna ${i + 1} bez nagłówka` : String(h).trim()]
        : [];
    },
  );
  if (bledy.length) return { faktury: [], bledy, pominiete };

  const dzis = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Europe/Warsaw",
  });
  const grupy = new Map<
    string,
    { naglowek: string; zw: boolean; podstawa: string; f: Faktura }
  >();
  wiersze.slice(1).forEach((w, i) => {
    if (w.every(pusta)) return;
    const pole = (p: Pole): Komorka => {
      const k = idx[p];
      return k === undefined ? null : (w[k] ?? null);
    };
    const tekst = (p: Pole) => String(pole(p) ?? "").trim();
    try {
      const numer = tekst("numer");
      if (!numer || numer.length > 256) throw new Error("brak numeru faktury");
      const nabywca = tekst("nabywca");
      if (!nabywca) throw new Error("brak nazwy nabywcy");
      if (!przyklad && zSzablonu(numer, nabywca))
        throw new Error("to przykładowa faktura z szablonu, usuń ten wiersz");
      const nip = tekst("nip").replace(/\D/g, "");
      if (nip && nip.length !== 10)
        throw new Error(`NIP nabywcy „${tekst("nip")}” (10 cyfr)`);
      if (!tekst("opis")) throw new Error("brak opisu pozycji");
      if (pusta(pole("cena"))) throw new Error("brak ceny netto");
      const ilosc = pusta(pole("ilosc")) ? 1 : liczba(pole("ilosc"));
      const cena = liczba(pole("cena"));
      const stawka = pusta(pole("vat")) ? "23" : vat(pole("vat"));
      if (ilosc <= 0) throw new Error("ilość musi być dodatnia");
      const wyst = pusta(pole("data")) ? "" : data(pole("data"));
      if (wyst > dzis)
        throw new Error(
          `data wystawienia ${wyst} jest z przyszłości, KSeF jej nie przyjmie (zostaw puste, żeby użyć dzisiejszej)`,
        );
      const termin = pusta(pole("termin")) ? "" : data(pole("termin"));
      const podstawa = tekst("zwolnienie");
      const fp = doParagonu(pole("fp"));
      const wspolny = JSON.stringify([wyst, termin, nabywca, nip, podstawa]);
      const g = grupy.get(numer) ?? {
        naglowek: wspolny,
        zw: false,
        podstawa,
        f: {
          numer,
          nabywca,
          pozycji: 0,
          netto: 0,
          brutto: 0,
          szczegoly: {
            wystawiona: wyst || dzis,
            termin,
            nip,
            ulica: tekst("ulica"),
            miasto: tekst("miasto"),
            podstawa,
            fp: false,
            pozycje: [],
          },
        },
      };
      if (g.naglowek !== wspolny)
        throw new Error(
          `data, termin, nabywca, NIP albo podstawa zwolnienia różni się od pierwszego wiersza faktury ${numer}`,
        );
      const netto = ilosc * cena;
      g.f.pozycji++;
      g.f.szczegoly.fp ||= fp;
      g.f.szczegoly.pozycje.push({
        opis: tekst("opis"),
        ilosc,
        jm: tekst("jm") || "szt",
        cena,
        stawka,
      });
      g.f.netto += netto;
      g.f.brutto += netto * (1 + (/^\d+$/.test(stawka) ? +stawka : 0) / 100);
      g.zw ||= stawka === "zw";
      grupy.set(numer, g);
    } catch (e) {
      bledy.push(`Wiersz ${i + 2}: ${(e as Error).message}`);
    }
  });
  if (!grupy.size && !bledy.length) bledy.push("Plik nie zawiera pozycji.");
  if (grupy.size > MAX_FAKTUR)
    bledy.push(
      `W jednym pliku może być najwyżej ${MAX_FAKTUR} faktur, jest ${grupy.size}.`,
    );
  for (const g of grupy.values())
    if (g.zw && !g.podstawa)
      bledy.push(
        `Faktura ${g.f.numer}: stawka zw wymaga podstawy zwolnienia w kolumnie podstawa_zwolnienia`,
      );
  return { faktury: [...grupy.values()].map((g) => g.f), bledy, pominiete };
}
