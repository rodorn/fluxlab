/** Plik XML FA(3) ze sprawdzonego arkusza, liczony w przeglądarce. Struktura i zaokrąglenia jak w automacie
 *  wystawiającym (fluxksef.drafts.build_xml); zgodność z nim i ze schematem MF sprawdza się na tych samych danych. */
import type { Faktura } from "./arkusz-ksef";

export type Sprzedawca = {
  nip: string;
  nazwa: string;
  adres1: string;
  adres2: string;
  konto: string;
};

/** Stawka z arkusza: numer pola sumy i wpis w pozycji. Pozostałe (np, oo) wymagają danych, których w arkuszu nie ma. */
const STAWKI: Record<
  string,
  { pole: string; vat: bigint | null; p12: string }
> = {
  "23": { pole: "1", vat: BigInt(23), p12: "23" },
  "8": { pole: "2", vat: BigInt(8), p12: "8" },
  "5": { pole: "3", vat: BigInt(5), p12: "5" },
  "0": { pole: "6_1", vat: BigInt(0), p12: "0 KR" },
  zw: { pole: "7", vat: null, p12: "zw" },
};
const KOLEJNOSC = ["23", "8", "5", "0", "zw"];

export const bezXml = (f: Faktura) =>
  f.szczegoly.pozycje.some((p) => !STAWKI[p.stawka]);

const SKALA = 8;
/** Liczba z arkusza na liczbę całkowitą w skali 10^8, bez błędów zmiennego przecinka. */
const doCalk = (n: number) => {
  const [c, u = ""] = n.toFixed(SKALA).split(".");
  return BigInt(c + u);
};
/** Dzielenie z zaokrągleniem połówek w górę (kwoty na fakturze są dodatnie). */
const podziel = (a: bigint, b: bigint) => (BigInt(2) * a + b) / (BigInt(2) * b);
const grosze = (g: bigint) => {
  const t = g.toString().padStart(3, "0");
  return `${t.slice(0, -2)}.${t.slice(-2)}`;
};
const ilosc = (n: number) => String(+n.toFixed(6));
const cena = (n: number) => {
  const t = String(+n.toFixed(SKALA));
  return (t.split(".")[1] ?? "").length > 2 ? t : n.toFixed(2);
};

const x = (s: string) =>
  s
    // Znaki sterujące są w XML niedozwolone, a Excel potrafi je przenieść z innych programów.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const t = (nazwa: string, wartosc: string) =>
  `<${nazwa}>${x(wartosc)}</${nazwa}>`;
const adres = (a1: string, a2: string) =>
  `<Adres>${t("KodKraju", "PL")}${t("AdresL1", a1)}${a2 ? t("AdresL2", a2) : ""}</Adres>`;

export function xmlFaktury(
  f: Faktura,
  s: Sprzedawca,
  teraz = new Date(),
): string {
  const d = f.szczegoly;
  const sumy = new Map<string, { netto: bigint; vat: bigint }>();
  const wiersze = d.pozycje.map((p, i) => {
    const st = STAWKI[p.stawka];
    const netto = podziel(
      doCalk(p.ilosc) * doCalk(p.cena) * BigInt(100),
      BigInt("1" + "0".repeat(2 * SKALA)),
    );
    const vat =
      st.vat === null ? BigInt(0) : podziel(netto * st.vat, BigInt(100));
    const suma = sumy.get(p.stawka) ?? { netto: BigInt(0), vat: BigInt(0) };
    sumy.set(p.stawka, { netto: suma.netto + netto, vat: suma.vat + vat });
    return (
      `<FaWiersz>${t("NrWierszaFa", String(i + 1))}${t("P_7", p.opis)}${t("P_8A", p.jm)}` +
      `${t("P_8B", ilosc(p.ilosc))}${t("P_9A", cena(p.cena))}${t("P_11", grosze(netto))}` +
      `${t("P_11A", grosze(netto + vat))}${st.vat === null ? "" : t("P_11Vat", grosze(vat))}` +
      `${t("P_12", st.p12)}</FaWiersz>`
    );
  });
  let razem = BigInt(0);
  const podsumowanie = KOLEJNOSC.flatMap((k) => {
    const suma = sumy.get(k);
    if (!suma) return [];
    razem += suma.netto + suma.vat;
    const { pole, vat } = STAWKI[k];
    return [
      t(`P_13_${pole}`, grosze(suma.netto)) +
        (vat ? t(`P_14_${pole}`, grosze(suma.vat)) : ""),
    ];
  }).join("");
  const zw = sumy.has("zw");
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<Faktura xmlns="http://crd.gov.pl/wzor/2025/06/25/13775/">` +
    `<Naglowek><KodFormularza kodSystemowy="FA (3)" wersjaSchemy="1-0E">FA</KodFormularza>` +
    `${t("WariantFormularza", "3")}${t("DataWytworzeniaFa", teraz.toISOString())}${t("SystemInfo", "FluxLab")}</Naglowek>` +
    `<Podmiot1><DaneIdentyfikacyjne>${t("NIP", s.nip)}${t("Nazwa", s.nazwa)}</DaneIdentyfikacyjne>${adres(s.adres1, s.adres2)}</Podmiot1>` +
    `<Podmiot2><DaneIdentyfikacyjne>${d.nip ? t("NIP", d.nip) : t("BrakID", "1")}${t("Nazwa", f.nabywca)}</DaneIdentyfikacyjne>` +
    `${adres(d.ulica || d.miasto || "brak adresu", d.ulica ? d.miasto : "")}${t("JST", "2")}${t("GV", "2")}</Podmiot2>` +
    `<Fa>${t("KodWaluty", "PLN")}${t("P_1", d.wystawiona)}${t("P_2", f.numer)}${podsumowanie}${t("P_15", grosze(razem))}` +
    `<Adnotacje>${t("P_16", "2")}${t("P_17", "2")}${t("P_18", "2")}${t("P_18A", "2")}` +
    `<Zwolnienie>${zw ? t("P_19", "1") + t("P_19A", d.podstawa) : t("P_19N", "1")}</Zwolnienie>` +
    `<NoweSrodkiTransportu>${t("P_22N", "1")}</NoweSrodkiTransportu>${t("P_23", "2")}<PMarzy>${t("P_PMarzyN", "1")}</PMarzy></Adnotacje>` +
    `${t("RodzajFaktury", "VAT")}${d.fp ? t("FP", "1") : ""}${wiersze.join("")}<Platnosc>` +
    `${d.termin ? `<TerminPlatnosci>${t("Termin", d.termin)}</TerminPlatnosci>` : ""}${t("FormaPlatnosci", "6")}` +
    `${s.konto ? `<RachunekBankowy>${t("NrRB", s.konto)}</RachunekBankowy>` : ""}</Platnosc></Fa></Faktura>`
  );
}

const TABLICA = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (b: Uint8Array) => {
  let c = 0xffffffff;
  for (const v of b) c = TABLICA[(c ^ v) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

/** ZIP bez kompresji: pliki XML są małe, a KSeF i tak przyjmuje je po rozpakowaniu. */
export function zip(pliki: { nazwa: string; tresc: string }[]): Blob {
  const k = new TextEncoder();
  const czesci: Uint8Array[] = [];
  const katalog: Uint8Array[] = [];
  let poz = 0;
  const naglowek = (
    lokalny: boolean,
    n: Uint8Array,
    b: Uint8Array,
    od: number,
  ) => {
    const h = new DataView(new ArrayBuffer(lokalny ? 30 : 46));
    let i = 0;
    const u16 = (v: number) => (h.setUint16(i, v, true), (i += 2));
    const u32 = (v: number) => (h.setUint32(i, v, true), (i += 4));
    u32(lokalny ? 0x04034b50 : 0x02014b50);
    if (!lokalny) u16(20);
    (u16(20), u16(0x0800), u16(0), u16(0), u16(0x21));
    (u32(crc32(b)), u32(b.length), u32(b.length));
    (u16(n.length), u16(0));
    if (!lokalny) (u16(0), u16(0), u16(0), u32(0), u32(od));
    return new Uint8Array(h.buffer);
  };
  for (const p of pliki) {
    const n = k.encode(p.nazwa);
    const b = k.encode(p.tresc);
    katalog.push(naglowek(false, n, b, poz), n);
    const h = naglowek(true, n, b, 0);
    czesci.push(h, n, b);
    poz += h.length + n.length + b.length;
  }
  const rozmiar = katalog.reduce((a, b) => a + b.length, 0);
  const koniec = new DataView(new ArrayBuffer(22));
  koniec.setUint32(0, 0x06054b50, true);
  koniec.setUint16(8, pliki.length, true);
  koniec.setUint16(10, pliki.length, true);
  koniec.setUint32(12, rozmiar, true);
  koniec.setUint32(16, poz, true);
  return new Blob(
    [...czesci, ...katalog, new Uint8Array(koniec.buffer)] as BlobPart[],
    { type: "application/zip" },
  );
}
