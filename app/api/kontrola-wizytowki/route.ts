import { NextResponse } from "next/server";
import { utworzLimit } from "@/lib/limit-ip";
import { kontrolaWizytowki } from "@/lib/kontrola-wizytowki";

const limit = utworzLimit();

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 120);
  if (q.length < 3)
    return NextResponse.json({ error: "Wpisz nazwę firmy i miasto." }, { status: 400 });
  if (limit(req))
    return NextResponse.json({ error: "Za dużo sprawdzeń, spróbuj za minutę." }, { status: 429 });
  try {
    const wynik = await kontrolaWizytowki(q);
    if (!wynik)
      return NextResponse.json({ error: "Nie znaleźliśmy takiej wizytówki. Dopisz miasto." }, { status: 404 });
    return NextResponse.json({ wynik });
  } catch (e) {
    console.error("kontrola-wizytowki", e);
    return NextResponse.json({ error: "Sprawdzenie chwilowo nie działa." }, { status: 502 });
  }
}
