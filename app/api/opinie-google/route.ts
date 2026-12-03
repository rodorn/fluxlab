import { NextResponse } from "next/server";
import { utworzLimit } from "@/lib/limit-ip";
import { szukajGoogle } from "@/lib/opinie-widget";

const limit = utworzLimit();

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 120);
  if (q.length < 3)
    return NextResponse.json(
      { error: "Wpisz nazwę firmy i miasto." },
      { status: 400 },
    );
  if (limit(req))
    return NextResponse.json(
      { error: "Za dużo wyszukiwań, spróbuj za minutę." },
      { status: 429 },
    );
  try {
    return NextResponse.json({ miejsca: await szukajGoogle(q) });
  } catch (e) {
    console.error("opinie-google", e);
    return NextResponse.json(
      { error: "Wyszukiwarka Google chwilowo nie odpowiada." },
      { status: 502 },
    );
  }
}
