import { NextResponse } from "next/server";
import { limitAI } from "@/lib/limit-dobowy";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const OKNO_MS = 10 * 60_000;
const LIMIT = 90;
const log = new Map<string, number[]>();

function zaDuzo(ip: string) {
  const teraz = Date.now();
  const t = (log.get(ip) ?? []).filter((x) => teraz - x < OKNO_MS);
  t.push(teraz);
  log.set(ip, t);
  return t.length > LIMIT;
}

async function mow(tekst: string) {
  return fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    signal: AbortSignal.timeout(20_000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini-tts",
      voice: "coral",
      input: tekst,
      instructions:
        "Mów po polsku, ciepło i naturalnie, w żywym, naturalnym tempie rozmowy, bez przeciągania, jak życzliwa konsultantka.",
      speed: 1.15,
      response_format: "mp3",
    }),
  });
}

function audio(r: Response) {
  return new NextResponse(r.body, {
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
  });
}

export async function POST(req: Request) {
  if (!OPENAI_API_KEY) {
    return NextResponse.json({ error: "Brak klucza API" }, { status: 500 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (zaDuzo(ip)) {
    return NextResponse.json({ error: "Za dużo" }, { status: 429 });
  }
  const odmowa = await limitAI(req, "glos");
  if (odmowa) return odmowa;
  let tekst = "";
  try {
    const b = await req.json();
    tekst = typeof b.tekst === "string" ? b.tekst.trim().slice(0, 600) : "";
  } catch {}
  if (!tekst)
    return NextResponse.json({ error: "Brak tekstu" }, { status: 400 });
  const r = await mow(tekst);
  if (!r.ok) return NextResponse.json({ error: "TTS" }, { status: 502 });
  return audio(r);
}
