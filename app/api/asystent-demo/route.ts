import { NextResponse } from "next/server";
import { pytaniaDoStrony, wiedzaZeStrony } from "@/lib/asystent-demo";
import { BladAdresu } from "@/lib/bezpieczny-fetch";
import { czystaHistoria, odpowiedzCzatu } from "@/lib/leady/czat";
import { originDozwolony, utworzLimit } from "@/lib/limit-ip";

export const runtime = "nodejs";
export const maxDuration = 60;

const limitStart = utworzLimit();
const limitPytan = utworzLimit();

// Wyłączone do czasu dodania dziennego limitu kosztu (PAW_wags 26.12).
const WYLACZONE = true;

export async function POST(req: Request) {
  if (WYLACZONE) {
    return NextResponse.json(
      { error: "Demo jest chwilowo wyłączone. Napisz do nas, przygotujemy próbkę dla Twojej strony." },
      { status: 503 },
    );
  }
  if (!originDozwolony(req.headers.get("origin"))) {
    return NextResponse.json(
      { error: "Niedozwolone źródło żądania." },
      { status: 403 },
    );
  }
  const wej = await req.json().catch(() => null);
  const adres =
    typeof wej?.adres === "string" ? wej.adres.trim().slice(0, 200) : "";
  if (!adres)
    return NextResponse.json({ error: "Wpisz adres strony." }, { status: 400 });
  const pytanie = wej?.historia !== undefined;
  if ((pytanie ? limitPytan : limitStart)(req)) {
    return NextResponse.json(
      { error: "Za dużo zapytań, spróbuj za minutę." },
      { status: 429 },
    );
  }
  try {
    const { host, sciezki, wiedza } = await wiedzaZeStrony(adres);
    if (pytanie) {
      const h = czystaHistoria(wej.historia);
      if (!h)
        return NextResponse.json(
          { error: "Nieprawidłowe dane." },
          { status: 400 },
        );
      return NextResponse.json({
        odpowiedz: await odpowiedzCzatu(host, wiedza, h),
      });
    }
    return NextResponse.json({
      host,
      sciezki,
      ...(await pytaniaDoStrony(wiedza)),
    });
  } catch (e) {
    if (e instanceof BladAdresu)
      return NextResponse.json(
        {
          error: e.message.startsWith("Strona zwróciła błąd")
            ? "Ta strona blokuje automatyczne odczytanie. Napisz do nas, przygotujemy próbkę ręcznie."
            : e.message,
        },
        { status: 422 },
      );
    console.error("asystent-demo", e);
    return NextResponse.json(
      { error: "Nie mogę teraz odpowiedzieć. Spróbuj za chwilę." },
      { status: 502 },
    );
  }
}
