import { NextResponse } from "next/server";
import { automatDozwolony } from "@/lib/fl-produkty";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

type Wynik = { pozycja: number; url: string; tytul: string };

const tekst = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

type Organiczny = { displayedUrlText?: string; name?: string };

/** Jedna strona wyników (10 pozycji) z ekstrakcji serp. google.com, bo google.pl od grudnia 2026 daje Zyte blokadę 520. */
async function strona(q: string, start: number, klucz: string): Promise<Organiczny[]> {
  let ostatni = "";
  for (let proba = 0; proba < 2; proba++) {
    const odp = await fetch("https://api.zyte.com/v1/extract", {
      method: "POST",
      signal: AbortSignal.timeout(50_000),
      headers: {
        authorization: `Basic ${Buffer.from(`${klucz}:`).toString("base64")}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        url: `https://www.google.com/search?q=${q}&hl=pl&gl=pl&pws=0&start=${start}`,
        serp: true,
        geolocation: "PL",
      }),
    }).catch(() => null);
    if (odp?.ok) {
      const d = (await odp.json()) as { serp?: { organicResults?: Organiczny[] } };
      return d.serp?.organicResults ?? [];
    }
    ostatni = `zyte ${odp?.status ?? "brak odpowiedzi"}`;
  }
  throw new Error(ostatni);
}

export function zSerp(lista: Organiczny[]): Wynik[] {
  const out: Wynik[] = [];
  for (const [i, x] of lista.entries()) {
    // Filmy i profile nie mają domeny w wyświetlanym adresie, ale zajmują pozycję.
    const adres = (x.displayedUrlText ?? "").split("›")[0].trim().replace(/\s.*$/, "");
    if (!adres.includes(".")) continue;
    const url = /^https?:/.test(adres) ? adres : `https://${adres}`;
    out.push({ pozycja: i + 1, url, tytul: tekst(x.name ?? "").slice(0, 160) });
  }
  return out;
}

async function serper(fraza: string, klucz: string): Promise<Wynik[]> {
  const odp = await fetch("https://google.serper.dev/search", {
    method: "POST",
    signal: AbortSignal.timeout(30_000),
    headers: { "X-API-KEY": klucz, "content-type": "application/json" },
    body: JSON.stringify({ q: fraza, gl: "pl", hl: "pl", num: 20 }),
  });
  if (!odp.ok) throw new Error(`serper ${odp.status}`);
  const d = (await odp.json()) as { organic?: { title?: string; link?: string }[] };
  return (d.organic ?? [])
    .filter((x) => x.link)
    .map((x, i) => ({ pozycja: i + 1, url: x.link!, tytul: tekst(x.title ?? "").slice(0, 160) }));
}

export async function POST(req: Request) {
  if (!automatDozwolony(req))
    return NextResponse.json({ error: "brak dostępu" }, { status: 401 });
  const kluczSerper = process.env.SERPER_API_KEY;
  const klucz = process.env.ZYTE_API_KEY;
  if (!klucz && !kluczSerper) return NextResponse.json({ error: "brak klucza" }, { status: 500 });
  const dane = (await req.json().catch(() => null)) as { fraza?: string } | null;
  const fraza = String(dane?.fraza ?? "").trim().slice(0, 100);
  if (fraza.length < 2) return NextResponse.json({ error: "fraza" }, { status: 400 });
  if (kluczSerper) {
    try {
      const w = await serper(fraza, kluczSerper);
      if (w.length >= 3) return NextResponse.json({ fraza, wyniki: w.slice(0, 20) });
    } catch {
      if (!klucz) return NextResponse.json({ error: "serper" }, { status: 502 });
    }
    if (!klucz) return NextResponse.json({ error: "za mało wyników" }, { status: 502 });
  }
  const q = encodeURIComponent(fraza);
  try {
    const [pierwsza, druga] = await Promise.all([strona(q, 0, klucz!), strona(q, 10, klucz!)]);
    const w = zSerp([...pierwsza, ...druga]);
    if (w.length >= 3) return NextResponse.json({ fraza, wyniki: w.slice(0, 20) });
    return NextResponse.json({ error: `za mało wyników (${w.length})` }, { status: 502 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "błąd" }, { status: 502 });
  }
}
