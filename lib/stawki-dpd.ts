import { inflateRawSync } from "node:zlib";
import { unstable_cache } from "next/cache";
import zapisane from "@/lib/stawki-dpd.json";

/** Okres rozliczeniowy: od, do, stawka do 20 kg, 20-31,5 kg, powyżej 31,5 kg. */
export type OkresDpd = [string, string, number, number, number];

const STRONA =
  "https://www.dpd.com/pl/pl/oferta-dla-firm/warunki-wysylki/archiwalne-ceny-paliw-i-doplata-paliwowa/";
const MIESIACE =
  "stycznia lutego marca kwietnia maja czerwca lipca sierpnia września października listopada grudnia".split(" ");

function plikiZip(b: Buffer): Map<string, string> {
  const pliki = new Map<string, string>();
  let p = b.readUInt32LE(b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6])) + 16);
  while (b.readUInt32LE(p) === 0x02014b50) {
    const metoda = b.readUInt16LE(p + 10);
    const rozmiar = b.readUInt32LE(p + 20);
    const nazwa = b.readUInt16LE(p + 28);
    const lokalny = b.readUInt32LE(p + 42);
    const start = lokalny + 30 + b.readUInt16LE(lokalny + 26) + b.readUInt16LE(lokalny + 28);
    const dane = b.subarray(start, start + rozmiar);
    pliki.set(
      b.toString("utf8", p + 46, p + 46 + nazwa),
      (metoda === 8 ? inflateRawSync(dane, { maxOutputLength: 5_000_000 }) : dane).toString("utf8"),
    );
    p += 46 + nazwa + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  return pliki;
}

/** Arkusz DPD ma trzy zakładki, po jednej na przedział wagi, w kolejności rosnącej. */
export function okresyZArkusza(b: Buffer): OkresDpd[] {
  const pliki = plikiZip(b);
  const tekst = (x: string) => [...x.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join("");
  const wspolne = [...(pliki.get("xl/sharedStrings.xml") ?? "").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => tekst(m[1]));
  const okresy = new Map<string, number[]>();
  for (const nr of [1, 2, 3]) {
    const arkusz = pliki.get(`xl/worksheets/sheet${nr}.xml`) ?? "";
    for (const [, wiersz] of arkusz.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
      const komorka = (kol: string) => {
        const m = new RegExp(`<c r="${kol}\\d+"([^>]*)>([\\s\\S]*?)</c>`).exec(wiersz);
        const v = m && /<v>([^<]*)<\/v>/.exec(m[2])?.[1];
        return m && v != null ? (/t="s"/.test(m[1]) ? wspolne[Number(v)] : v) : "";
      };
      const o = /od (\d+) do (\d+) (\S+) (\d{4})/.exec(komorka("B").replace(/\s+/g, " "));
      const mies = o ? MIESIACE.indexOf(o[3].toLowerCase()) + 1 : 0;
      if (!o || !mies || Number(o[4]) < 2025) continue;
      const d = komorka("D");
      const liczba = Number(d.replace("%", "").replace(",", "."));
      const stawka = Math.round((d.includes("%") ? liczba : liczba * 100) * 10) / 10;
      const data = (dzien: string) => `${o[4]}-${String(mies).padStart(2, "0")}-${dzien.padStart(2, "0")}`;
      // Okresy to zawsze 1-15 i 16-koniec miesiąca, a DPD myli się w dniu końcowym.
      const koniec = o[1] === "1" ? 15 : new Date(Date.UTC(Number(o[4]), mies, 0)).getUTCDate();
      const klucz = `${data(o[1])}|${data(String(koniec))}`;
      const stawki = okresy.get(klucz) ?? [];
      stawki[nr - 1] = stawka;
      okresy.set(klucz, stawki);
    }
  }
  return [...okresy]
    .filter(([, s]) => [0, 1, 2].every((i) => s[i] > 5 && s[i] < 90))
    .map(([k, s]) => [...k.split("|"), s[0], s[1], s[2]] as OkresDpd)
    .sort((a, b) => a[0].localeCompare(b[0]));
}

const zeStronyDpd = unstable_cache(
  async () => {
    const opcje = () => ({ signal: AbortSignal.timeout(8000), headers: { "User-Agent": "Mozilla/5.0" } });
    const html = await (await fetch(STRONA, opcje())).text();
    const adres = /https:\/\/www\.dpd\.com\/wp-content\/uploads\/[^"\s]*\.xlsx/.exec(html)?.[0];
    if (!adres) throw new Error("Brak arkusza stawek na stronie DPD");
    const okresy = okresyZArkusza(Buffer.from(await (await fetch(adres, opcje())).arrayBuffer()));
    if (okresy.length < zapisane.length) throw new Error("Arkusz stawek DPD ma inny układ");
    return okresy;
  },
  ["stawki-dpd"],
  { revalidate: 43200 },
);

/** Stawki z arkusza DPD, a gdy strona nie odpowiada, z ostatniego zapisu w repo. */
export async function stawkiDpd(): Promise<OkresDpd[]> {
  try {
    return await zeStronyDpd();
  } catch (e) {
    console.error("stawki DPD:", e);
    return zapisane as OkresDpd[];
  }
}
