import { NextResponse } from "next/server";
import { ipZadania, zSieciAutomatow } from "@/lib/ruch";

export const runtime = "nodejs";

const KOLEKTOR = (
  process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta"
).replace(/\/wizyta$/, "/ruchy");
const SEKRET = process.env.RUCH_SEKRET ?? "";

export async function POST(request: Request) {
  if (!SEKRET || zSieciAutomatow(ipZadania(request)))
    return new NextResponse(null, { status: 204 });
  const tekst = await request.text().catch(() => "");
  if (!tekst || tekst.length > 110000)
    return new NextResponse(null, { status: 204 });
  try {
    JSON.parse(tekst);
    await fetch(KOLEKTOR, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Sekret": SEKRET },
      body: tekst,
      signal: AbortSignal.timeout(3000),
    });
  } catch {}
  return new NextResponse(null, { status: 204 });
}
