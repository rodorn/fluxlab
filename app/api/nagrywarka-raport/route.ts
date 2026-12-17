import { NextResponse } from "next/server";
import { utworzLimit } from "@/lib/limit-ip";

export const runtime = "nodejs";

// Raport z aplikacji Nagrywarka rozmów (przycisk „Wyślij raport”): model
// telefonu, Android i wynik ostatniego nagrania. Bez nagrań i numerów.
const KOLEKTOR = (
  process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta"
).replace(/\/wizyta$/, "/nagrywarka-raport");
const SEKRET = process.env.RUCH_SEKRET ?? "";
const OCENY = ["dziala", "mikrofon", "nie", ""];
const zaCzesto = utworzLimit();

export async function POST(request: Request) {
  if (zaCzesto(request)) return NextResponse.json({ ok: false }, { status: 429 });
  const tekst = await request.text().catch(() => "");
  if (tekst.length > 7000) return NextResponse.json({ ok: false }, { status: 413 });
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(tekst);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!d || typeof d !== "object" || !d.model)
    return NextResponse.json({ ok: false }, { status: 400 });
  if (!OCENY.includes(String(d.ocena ?? ""))) d.ocena = "";
  const r = await fetch(KOLEKTOR, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Sekret": SEKRET },
    body: JSON.stringify(d),
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  if (!r?.ok) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
