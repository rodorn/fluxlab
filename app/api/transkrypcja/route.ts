import { NextResponse } from "next/server";
import { limitAI } from "@/lib/limit-dobowy";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const OKNO_MS = 10 * 60_000;
const LIMIT = 40;
const log = new Map<string, number[]>();

function zaDuzo(ip: string) {
  const teraz = Date.now();
  const t = (log.get(ip) ?? []).filter((x) => teraz - x < OKNO_MS);
  t.push(teraz);
  log.set(ip, t);
  return t.length > LIMIT;
}

const SMIECI = /amara\.org|napisy (stworzone|wykonane)|subskrybuj/i;

export async function POST(req: Request) {
  if (!OPENAI_API_KEY) {
    return NextResponse.json({ error: "Brak klucza API" }, { status: 500 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (zaDuzo(ip)) {
    return NextResponse.json({ error: "Za dużo" }, { status: 429 });
  }
  let plik: File | null = null;
  try {
    const f = (await req.formData()).get("plik");
    if (f instanceof File) plik = f;
  } catch {}
  if (!plik || plik.size < 800 || plik.size > 4_000_000) {
    return NextResponse.json({ error: "Brak nagrania" }, { status: 400 });
  }
  const odmowa = await limitAI(req, "transkrypcja");
  if (odmowa) return odmowa;
  const fd = new FormData();
  fd.append("file", plik, plik.name || "nagranie.webm");
  fd.append("model", "gpt-4o-transcribe");
  fd.append("language", "pl");
  fd.append(
    "prompt",
    "Rozmowa z asystentem FluxLab: strony internetowe, sklep, CRM, automatyzacja, KSeF, audyt strony, ceny w złotych, terminy.",
  );
  const r = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    signal: AbortSignal.timeout(25_000),
    headers: { Authorization: `Bearer ${OPENAI_API_KEY}` },
    body: fd,
  });
  if (!r.ok) {
    console.error("transkrypcja", r.status, (await r.text()).slice(0, 300));
    return NextResponse.json({ error: "Transkrypcja" }, { status: 502 });
  }
  const j = (await r.json()) as { text?: string };
  const tekst = (j.text ?? "").trim();
  return NextResponse.json({ tekst: SMIECI.test(tekst) ? "" : tekst });
}
