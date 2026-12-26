/** Odczyt pliku XML faktury z KSeF (FA(1), FA(2), FA(3)) i gotowa kartka do wydruku. Liczone w przeglądarce. */

import { qrSvg } from "./qr-svg";

export type Podglad = {
  numer: string;
  data: string;
  nipSprzedawcy: string;
  sprzedawca: string;
  nabywca: string;
  waluta: string;
  brutto: number;
  netto: number;
  vat: number;
  termin: string;
  pozycje: {
    nazwa: string;
    ilosc: string;
    jm: string;
    cena: string;
    stawka: string;
    netto: string;
    brutto: string;
  }[];
  /** Numer KSeF z nazwy pliku; w samym XML go nie ma. */
  numerKsef: string;
  /** Kartka z podanym numerem KSeF pod kodem QR. */
  html: (numerKsef: string) => string;
};

export const NUMER_KSEF = /\d{10}-\d{8}-[0-9A-F]{6}-?[0-9A-F]{6}-[0-9A-F]{2}/i;

const RODZAJE: Record<string, string> = {
  VAT: "Faktura VAT",
  KOR: "Faktura korygująca",
  ZAL: "Faktura zaliczkowa",
  ROZ: "Faktura rozliczeniowa",
  UPR: "Faktura uproszczona",
  KOR_ZAL: "Korekta faktury zaliczkowej",
  KOR_ROZ: "Korekta faktury rozliczeniowej",
};
/** Końcówki pól P_13 (netto) i P_14 (podatek). */
const STAWKI: [string, string][] = [
  ["1", "23% lub 22%"],
  ["2", "8% lub 7%"],
  ["3", "5%"],
  ["4", "ryczałt dla taksówek"],
  ["5", "procedura OSS"],
  ["6_1", "0%"],
  ["6_2", "0% WDT"],
  ["6_3", "0% eksport"],
  ["7", "zwolnione"],
  ["8", "poza krajem"],
  ["9", "usługi art. 100 ust. 1 pkt 4"],
  ["10", "odwrotne obciążenie"],
  ["11", "marża"],
];
const PLATNOSC: Record<string, string> = {
  "1": "gotówka",
  "2": "karta",
  "3": "bon",
  "4": "czek",
  "5": "kredyt",
  "6": "przelew",
  "7": "płatność mobilna",
};

const x = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const dzieci = (e: Element | null | undefined, nazwa: string) =>
  e ? [...e.children].filter((d) => d.localName === nazwa) : [];
/** Element po ścieżce, np. „Podmiot1/Adres/AdresL1”. */
const el = (e: Element | null | undefined, sciezka: string) =>
  sciezka
    .split("/")
    .reduce<Element | undefined>((o, n) => dzieci(o, n)[0], e ?? undefined);
const tx = (e: Element | null | undefined, sciezka: string) =>
  el(e, sciezka)?.textContent?.trim() ?? "";

const kwota = (v: string | number) => {
  if (v === "") return "";
  const n = Number(v);
  if (!Number.isFinite(n)) return x(String(v));
  const ulamek = String(v).split(".")[1]?.replace(/0+$/, "") ?? "";
  const [c, u] = Math.abs(n)
    .toFixed(Math.min(8, Math.max(2, ulamek.length)))
    .split(".");
  return `${n < 0 ? "-" : ""}${c.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")},${u}`;
};
const ilosc = (v: string) =>
  x(
    v
      .replace(/(\.\d*?)0+$/, "$1")
      .replace(/\.$/, "")
      .replace(".", ","),
  );
const stawka = (v: string) => (/^\d+$/.test(v) ? `${v}%` : x(v));

function strona(p: Element | undefined, tytul: string) {
  if (!p) return "";
  const d = el(p, "DaneIdentyfikacyjne");
  const nazwa =
    tx(d, "Nazwa") || [tx(d, "ImiePierwsze"), tx(d, "Nazwisko")].join(" ");
  const ident = tx(d, "NIP")
    ? `NIP ${x(tx(d, "NIP"))}`
    : tx(d, "NrVatUE")
      ? `VAT UE ${x(tx(d, "KodUE") + tx(d, "NrVatUE"))}`
      : tx(d, "NrID")
        ? `Nr ${x(tx(d, "NrID"))}`
        : "";
  const kraj = tx(p, "Adres/KodKraju");
  const kontakt = dzieci(p, "DaneKontaktowe")
    .flatMap((k) => [tx(k, "Email"), tx(k, "Telefon")])
    .filter(Boolean);
  return `<section><h2>${tytul}</h2><p><b>${x(nazwa.trim())}</b></p>${[
    ident,
    x(tx(p, "Adres/AdresL1")),
    x(tx(p, "Adres/AdresL2")),
    kraj && kraj !== "PL" ? x(kraj) : "",
    x(kontakt.join(", ")),
  ]
    .filter(Boolean)
    .map((w) => `<p>${w}</p>`)
    .join("")}</section>`;
}

const STYL = `*{box-sizing:border-box;margin:0}body{font:13px/1.45 Arial,Helvetica,sans-serif;color:#111;background:#fff;padding:24px;overflow-wrap:anywhere}
h1{font-size:20px;line-height:1.25}h2{font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#555;margin-bottom:4px}
header{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:12px}
.dwa{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:16px 0}.t{overflow-x:auto;margin-top:12px}table{width:100%;border-collapse:collapse}
th,td{border-bottom:1px solid #ddd;padding:6px 4px;text-align:left;vertical-align:top}th{font-size:11px;color:#555;font-weight:600}
.k{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.przed td{color:#666;font-style:italic}.razem{margin-top:16px;text-align:right;font-size:20px;font-weight:700}
.u{margin-top:16px;border-top:1px solid #ddd;padding-top:10px}.u p{margin-top:3px}footer{margin-top:20px;font-size:10px;color:#555;break-inside:avoid}.qr{margin-bottom:8px}.qr svg{display:block;width:38mm;margin-left:-3mm}.qr p{color:#111}
@media(max-width:560px){body{padding:16px}.dwa{grid-template-columns:1fr;gap:12px}.poz thead{display:none}.poz tr{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #ddd;padding:8px 0}.poz td{border:0;padding:2px 0;text-align:left}.poz td:first-child{display:none}.poz td:nth-child(2){grid-column:1/-1;font-weight:600}.poz td[data-n]::before{content:attr(data-n) ": ";color:#555;font-weight:400}}
@page{size:A4;margin:14mm}@media print{body{padding:0}.t{overflow:visible}tr{break-inside:avoid}}`;

const base64url = (b: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(b)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

export async function czytajFakture(
  bajty: ArrayBuffer,
  nazwaPliku = "",
): Promise<Podglad> {
  // Plik z innego programu bywa w windows-1250; deklaracja jest w pierwszej linii.
  const poczatek = new TextDecoder("latin1").decode(bajty.slice(0, 200));
  const kod = /encoding=["']([\w-]+)["']/i.exec(poczatek)?.[1] ?? "utf-8";
  let tekst: string;
  try {
    tekst = new TextDecoder(kod).decode(bajty);
  } catch {
    tekst = new TextDecoder().decode(bajty);
  }
  const dok = new DOMParser().parseFromString(tekst, "application/xml");
  const f = dok.documentElement;
  if (dok.getElementsByTagName("parsererror").length)
    throw new Error("To nie jest poprawny plik XML.");
  const fa = el(f, "Fa");
  if (f.localName !== "Faktura" || !fa)
    throw new Error(
      f.localName === "UPO" || f.localName === "Potwierdzenie"
        ? "To jest UPO, czyli potwierdzenie z KSeF, a nie faktura."
        : "To nie jest faktura z KSeF. Wybierz plik XML ze strukturą FA.",
    );

  const waluta = tx(fa, "KodWaluty") || "PLN";
  const rodzaj = tx(fa, "RodzajFaktury");
  const numer = tx(fa, "P_2");
  const data = tx(fa, "P_1");
  const nip = tx(f, "Podmiot1/DaneIdentyfikacyjne/NIP");
  const nazwa = (p: string) =>
    tx(f, `${p}/DaneIdentyfikacyjne/Nazwa`) ||
    `${tx(f, `${p}/DaneIdentyfikacyjne/ImiePierwsze`)} ${tx(f, `${p}/DaneIdentyfikacyjne/Nazwisko`)}`.trim();

  let netto = 0;
  let vat = 0;
  const sumy = STAWKI.flatMap(([k, opis]) => {
    const n = tx(fa, `P_13_${k}`);
    const v = tx(fa, `P_14_${k}`);
    if (!n && !v) return [];
    netto += Number(n) || 0;
    vat += Number(v) || 0;
    return [
      `<tr><td>${opis}</td><td class="k">${kwota(n)}</td><td class="k">${kwota(v)}</td></tr>`,
    ];
  }).join("");

  const wiersz = (w: Element, i: number, z: "" | "Z") => {
    const p = (n: string) => tx(w, n + z);
    const nettoW = z ? tx(w, "P_11NettoZ") : tx(w, "P_11");
    const bruttoW = z ? "" : tx(w, "P_11A");
    const cenaN = p("P_9A");
    const przed = tx(w, z ? "StanPrzedZ" : "StanPrzed") === "1";
    const pole = (n: string, v: string) =>
      `<td class="k"${v ? ` data-n="${n}"` : ""}>${v}</td>`;
    return `<tr${przed ? ' class="przed"' : ""}><td>${i + 1}</td><td>${x(p("P_7"))}${przed ? " (przed korektą)" : ""}</td>${pole("Ilość", `${ilosc(p("P_8B"))} ${x(p("P_8A"))}`.trim())}${pole(cenaN || z ? "Cena netto" : "Cena brutto", kwota(cenaN || (z ? "" : tx(w, "P_9B"))))}${pole("VAT", stawka(p("P_12")))}${pole(nettoW || !bruttoW ? "Netto" : "Brutto", kwota(nettoW || bruttoW))}</tr>`;
  };
  const pozycje = dzieci(fa, "FaWiersz");
  const zamowienie = dzieci(el(fa, "Zamowienie"), "ZamowienieWiersz");
  const wBrutto =
    pozycje.length > 0 &&
    pozycje.every((w) => !tx(w, "P_11") && tx(w, "P_11A"));
  const tabela = (w: Element[], z: "" | "Z") =>
    w.length
      ? `<div class="t"><table class="poz"><thead><tr><th>Lp.</th><th>${z ? "Zamówienie" : "Nazwa"}</th><th class="k">Ilość</th><th class="k">Cena ${wBrutto && !z ? "brutto" : "netto"}</th><th class="k">VAT</th><th class="k">${wBrutto && !z ? "Brutto" : "Netto"}</th></tr></thead><tbody>${w.map((a, i) => wiersz(a, i, z)).join("")}</tbody></table></div>`
      : "";

  const pl = el(fa, "Platnosc");
  const termin = dzieci(pl, "TerminPlatnosci")
    .map((t) => tx(t, "Termin"))
    .filter(Boolean);
  const forma = tx(pl, "FormaPlatnosci");
  const uwagi: string[] = [];
  const u = (etykieta: string, v: string) =>
    v && uwagi.push(`<p>${etykieta}: <b>${x(v)}</b></p>`);
  u("Data sprzedaży", tx(fa, "P_6"));
  u(
    "Okres",
    [tx(fa, "OkresFa/P_6_Od"), tx(fa, "OkresFa/P_6_Do")]
      .filter(Boolean)
      .join(" do "),
  );
  for (const k of dzieci(fa, "DaneFaKorygowanej"))
    u(
      "Koryguje fakturę",
      [tx(k, "NrFaKorygowanej"), tx(k, "DataWystFaKorygowanej")]
        .filter(Boolean)
        .join(" z "),
    );
  u("Przyczyna korekty", tx(fa, "PrzyczynaKorekty"));
  u("Termin płatności", termin.join(", "));
  u("Forma płatności", PLATNOSC[forma] ?? tx(pl, "OpisPlatnosci"));
  if (tx(pl, "Zaplacono") === "1")
    u("Zapłacono", tx(pl, "DataZaplaty") || "tak");
  for (const r of dzieci(pl, "RachunekBankowy"))
    u(
      "Rachunek",
      [
        tx(r, "NrRB").replace(/^(\d{2})(\d{24})$/, (_, a, b) =>
          [a, ...b.match(/.{4}/g)].join(" "),
        ),
        tx(r, "NazwaBanku"),
      ]
        .filter(Boolean)
        .join(", "),
    );
  u(
    "Do zapłaty",
    (() => {
      const d = tx(fa, "Rozliczenie/DoZaplaty");
      return d ? `${kwota(d)} ${waluta}` : "";
    })(),
  );
  const vatPln = ["1", "2", "3", "4"].reduce(
    (w, k) => w + (Number(tx(fa, `P_14_${k}W`)) || 0),
    0,
  );
  if (vatPln) u("VAT w złotych", `${kwota(vatPln.toFixed(2))} PLN`);
  const a = el(fa, "Adnotacje");
  const znak = (warunek: boolean, opis: string) =>
    warunek && uwagi.push(`<p><b>${opis}</b></p>`);
  znak(tx(a, "P_18A") === "1", "Mechanizm podzielonej płatności");
  znak(tx(a, "P_16") === "1", "Metoda kasowa");
  znak(tx(a, "P_17") === "1", "Samofakturowanie");
  znak(tx(a, "P_18") === "1", "Odwrotne obciążenie");
  znak(tx(fa, "FP") === "1", "Faktura do paragonu (FP)");
  u(
    "Podstawa zwolnienia z VAT",
    ["P_19A", "P_19B", "P_19C"]
      .map((k) => tx(a, `Zwolnienie/${k}`))
      .filter(Boolean)
      .join(", "),
  );
  for (const o of dzieci(fa, "DodatkowyOpis"))
    u(x(tx(o, "Klucz")), tx(o, "Wartosc"));
  for (const o of dzieci(el(f, "Stopka"), "Informacje"))
    u("Informacja", tx(o, "StopkaFaktury"));
  znak(
    Boolean(el(f, "Zalacznik") || el(fa, "WarunkiTransakcji")),
    "Plik ma też załącznik albo warunki transakcji, których ten podgląd nie pokazuje.",
  );

  const p3 = dzieci(f, "Podmiot3");
  // Adres sprawdzenia: NIP sprzedawcy, data wystawienia i skrót SHA-256 całego pliku.
  const skrot = base64url(await crypto.subtle.digest("SHA-256", bajty));
  const [r, m, d] = data.split("-");
  const link = `https://qr.ksef.mf.gov.pl/invoice/${encodeURIComponent(nip)}/${d}-${m}-${r}/${skrot}`;
  const brutto = Number(tx(fa, "P_15")) || 0;

  const kodQr = nip && data ? qrSvg(link) : "";
  const html = (
    numerKsef: string,
  ) => `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${x(numer.replace(/[\\/:*?"<>|]+/g, "-"))}</title><style>${STYL}</style></head><body>
<header><div><h1>${RODZAJE[rodzaj] ?? "Faktura"}<br>${x(numer)}</h1></div><div><p>Data wystawienia: <b>${x(data)}</b></p>${tx(fa, "P_1M") ? `<p>Miejsce: ${x(tx(fa, "P_1M"))}</p>` : ""}</div></header>
<div class="dwa">${strona(el(f, "Podmiot1"), "Sprzedawca")}${strona(el(f, "Podmiot2"), "Nabywca")}${p3.map((p) => strona(p, "Inny podmiot")).join("")}</div>
${tabela(pozycje, "")}${tabela(zamowienie, "Z")}
${sumy ? `<div class="t"><table><thead><tr><th>Stawka</th><th class="k">Netto</th><th class="k">VAT</th></tr></thead><tbody>${sumy}</tbody></table></div>` : ""}
<p class="razem">Razem brutto: ${kwota(tx(fa, "P_15"))} ${x(waluta)}</p>
${uwagi.length ? `<div class="u">${uwagi.join("")}</div>` : ""}
<footer>${kodQr ? `<div class="qr">${kodQr}<p>${x(numerKsef)}</p></div>` : ""}<p>Podgląd pliku XML faktury z KSeF. Sprawdzenie w KSeF: ${x(link)}</p></footer></body></html>`;

  return {
    numer,
    data,
    nipSprzedawcy: nip,
    sprzedawca: nazwa("Podmiot1"),
    nabywca: nazwa("Podmiot2"),
    waluta,
    brutto,
    netto,
    vat,
    termin: termin[0] ?? "",
    pozycje: pozycje
      .filter((w) => tx(w, "StanPrzed") !== "1")
      .map((w) => ({
        nazwa: tx(w, "P_7"),
        ilosc: tx(w, "P_8B"),
        jm: tx(w, "P_8A"),
        cena: tx(w, "P_9A") || tx(w, "P_9B"),
        stawka: tx(w, "P_12"),
        netto: tx(w, "P_11"),
        brutto: tx(w, "P_11A"),
      })),
    numerKsef: NUMER_KSEF.exec(nazwaPliku)?.[0].toUpperCase() ?? "",
    html,
  };
}

/** Liczba z XML bez utraty miejsc po przecinku (cena 0.0375). */
class Liczba {
  constructor(readonly v: string) {}
}
const LICZBA = (v: string) => new Liczba(v);

/** Plik do Excela: średnik, przecinek dziesiętny, BOM. */
function csv(wiersze: (string | number | Liczba)[][]): Blob {
  const pole = (v: string | number | Liczba) => {
    if (v instanceof Liczba) return v.v.replace(".", ",");
    const t =
      typeof v === "number"
        ? v.toFixed(2).replace(".", ",")
        : // Tekst zaczynający się od znaku formuły Excel by wykonał.
          v.replace(/^[=+\-@]/, "'$&");
    return /[;"\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  return new Blob(
    ["\ufeff" + wiersze.map((r) => r.map(pole).join(";")).join("\r\n")],
    { type: "text/csv;charset=utf-8" },
  );
}

/** Jeden wiersz na fakturę. */
export const csvFaktur = (f: Podglad[]) =>
  csv([
    [
      "Numer",
      "Data wystawienia",
      "Sprzedawca",
      "NIP sprzedawcy",
      "Nabywca",
      "Netto",
      "VAT",
      "Brutto",
      "Waluta",
      "Termin płatności",
      "Numer KSeF",
    ],
    ...f.map((a) => [
      a.numer,
      a.data,
      a.sprzedawca,
      a.nipSprzedawcy,
      a.nabywca,
      a.netto,
      a.vat,
      a.brutto,
      a.waluta,
      a.termin,
      a.numerKsef,
    ]),
  ]);

/** Jeden wiersz na pozycję; przy korekcie stan po zmianie. */
export const csvPozycji = (f: Podglad[]) => {
  return csv([
    [
      "Numer faktury",
      "Data",
      "Sprzedawca",
      "NIP sprzedawcy",
      "Nazwa",
      "Ilość",
      "Jm",
      "Cena",
      "VAT",
      "Netto",
      "Brutto",
      "Waluta",
    ],
    ...f.flatMap((a) =>
      a.pozycje.map((p) => [
        a.numer,
        a.data,
        a.sprzedawca,
        a.nipSprzedawcy,
        p.nazwa,
        LICZBA(p.ilosc),
        p.jm,
        LICZBA(p.cena),
        p.stawka,
        LICZBA(p.netto),
        LICZBA(p.brutto),
        a.waluta,
      ]),
    ),
  ]);
};
