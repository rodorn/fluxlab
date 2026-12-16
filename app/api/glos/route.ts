import { NextResponse } from "next/server";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const STALE: Record<string, string> = {
  pytanie:
    "Cześć! Chcesz ze mną porozmawiać? Kiwnij kursorem w górę i w dół, jeśli tak. W bok, jeśli nie.",
  tak: "Super. Słucham, o co chcesz zapytać?",
  nie: "Jasne, nie przeszkadzam. Gdyby co, jestem tutaj.",
};

const OKNO_MS = 10 * 60_000;
const LIMIT = 30;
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
        "Mów po polsku, ciepło i naturalnie, w spokojnym tempie, jak życzliwa konsultantka.",
      response_format: "mp3",
    }),
  });
}

function audio(r: Response, cache: string) {
  return new NextResponse(r.body, {
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": cache },
  });
}

export async function GET(req: Request) {
  const k = new URL(req.url).searchParams.get("k") ?? "";
  const tekst = STALE[k];
  if (!tekst || !OPENAI_API_KEY) {
    return NextResponse.json({ error: "Brak" }, { status: 404 });
  }
  const r = await mow(tekst);
  if (!r.ok) return NextResponse.json({ error: "TTS" }, { status: 502 });
  return audio(r, "public, max-age=86400, s-maxage=31536000, immutable");
}

export async function POST(req: Request) {
  if (!OPENAI_API_KEY) {
    return NextResponse.json({ error: "Brak klucza API" }, { status: 500 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (zaDuzo(ip)) {
    return NextResponse.json({ error: "Za dużo" }, { status: 429 });
  }
  let tekst = "";
  try {
    const b = await req.json();
    tekst = typeof b.tekst === "string" ? b.tekst.trim().slice(0, 600) : "";
  } catch {}
  if (!tekst)
    return NextResponse.json({ error: "Brak tekstu" }, { status: 400 });
  const r = await mow(tekst);
  if (!r.ok) return NextResponse.json({ error: "TTS" }, { status: 502 });
  return audio(r, "no-store");
}
