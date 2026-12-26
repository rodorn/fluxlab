import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { dane } from "@/lib/fl-dane";

/** Wywołania modelu na dobę: jedna osoba i razem. Ustalone 26.12.2026: wszystkie narzędzia
 *  miały wtedy najwyżej 11 uruchomień dziennie, więc zwykły klient progu nie dotknie. */
const PROGI = {
  czat: { osoba: 50, razem: 400 },
  transkrypcja: { osoba: 30, razem: 150 },
  // Osobne wywołanie na każde zdanie odpowiedzi głosowej.
  glos: { osoba: 200, razem: 900 },
  "asystent-demo": { osoba: 30, razem: 200 },
  "audyt-www": { osoba: 20, razem: 150 },
  "audyt-sklepu": { osoba: 10, razem: 80 },
  "car-parse": { osoba: 20, razem: 150 },
  "car-recommend": { osoba: 20, razem: 150 },
  "czat-demo": { osoba: 30, razem: 150 },
  "demo-lead": { osoba: 15, razem: 150 },
  diagnose: { osoba: 15, razem: 100 },
  "generator-hasla": { osoba: 15, razem: 100 },
  handlowiec: { osoba: 10, razem: 100 },
  "handlowiec-pakiet": { osoba: 10, razem: 100 },
  "ocena-leada": { osoba: 15, razem: 100 },
  "opisy-csv": { osoba: 5, razem: 40 },
  makieta: { osoba: 10, razem: 100 },
  naglowek: { osoba: 15, razem: 100 },
  streszczenie: { osoba: 30, razem: 300 },
  "tax-ai": { osoba: 60, razem: 300 },
  wycena: { osoba: 15, razem: 150 },
} as const;

export type NarzedzieAI = keyof typeof PROGI;

const CZAS_LICZNIKA_MS = 2_500;
const PRZERWA_PO_AWARII_MS = 60_000;
const baza = dane("limity");
const zgloszone = new Set<string>();
let awariaDo = 0;

/** Sygnał dla sesji FL_strona: zdarzenie w kolektorze ruchu, stamtąd czyta je limity-ai-alert. */
async function sygnal(zdarzenie: "ai_awaria_licznika" | "ai_limit80" | "ai_limit100", narzedzie: string, dzien: string) {
  const klucz = `${dzien}|${zdarzenie}|${narzedzie}`;
  if (zgloszone.has(klucz)) return;
  zgloszone.add(klucz);
  try {
    await fetch(process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Sekret": process.env.RUCH_SEKRET ?? "" },
      body: JSON.stringify({ sciezka: `/api/${narzedzie}`, zrodlo: "limit-ai", sesja: "limit-ai", zdarzenie }),
      signal: AbortSignal.timeout(2_000),
    });
  } catch {}
}

async function policz(narzedzie: NarzedzieAI, klucz: string, od: string, wywolan: number) {
  const id = await Promise.all(
    Array.from({ length: wywolan }, () => baza.dodaj(narzedzie, { klucz, dane: {} })),
  );
  const [osoba, razem] = await Promise.all([
    baza.licz(narzedzie, { od, klucz }),
    baza.licz(narzedzie, { od }),
  ]);
  const prog = PROGI[narzedzie];
  const odmowa = osoba > prog.osoba ? "osoba" : razem > prog.razem ? "razem" : null;
  // Odmowa nie zużywa limitu łącznego, inaczej jedna osoba wyczerpałaby go wszystkim.
  if (odmowa) await Promise.all(id.map((i) => baza.usun(narzedzie, i)));
  return { odmowa, razem };
}

const odpowiedz = (error: string, status: number) =>
  NextResponse.json({ error, kontakt: true }, { status });

/** Dobowy limit wywołań AI. Zwraca gotową odmowę z `kontakt: true` (ekran pokazuje wtedy pole
 *  na e-mail albo telefon) albo null. `gdyAwaria` mówi, co robić, gdy licznik nie odpowiada. */
export async function limitAI(
  req: Request,
  narzedzie: NarzedzieAI,
  { wywolan = 1, gdyAwaria = "odmow" }: { wywolan?: number; gdyAwaria?: "odmow" | "przepusc" } = {},
): Promise<NextResponse | null> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "nieznany";
  const dzien = new Date().toISOString().slice(0, 10);
  const klucz = createHash("sha256")
    .update(`${dzien}|${ip}|${process.env.DANE_SEKRET ?? ""}`)
    .digest("hex")
    .slice(0, 32);
  const awaria = () =>
    gdyAwaria === "przepusc"
      ? null
      : odpowiedz("To narzędzie ma teraz przerwę. Zostaw kontakt, zrobimy to dla Ciebie ręcznie.", 503);

  if (Date.now() < awariaDo) return awaria();
  try {
    const { odmowa, razem } = await Promise.race([
      policz(narzedzie, klucz, dzien, wywolan),
      new Promise<never>((_, zle) =>
        setTimeout(() => zle(new Error("licznik nie odpowiada")), CZAS_LICZNIKA_MS),
      ),
    ]);
    if (razem >= PROGI[narzedzie].razem * 0.8) await sygnal("ai_limit80", narzedzie, dzien);
    if (odmowa === "razem") await sygnal("ai_limit100", narzedzie, dzien);
    if (!odmowa) return null;
    return odpowiedz(
      odmowa === "osoba"
        ? "To już dzisiejszy limit dla jednej osoby. Zostaw kontakt, dokończymy to z Tobą."
        : "Na dziś mamy komplet. Zostaw kontakt, zrobimy to dla Ciebie ręcznie.",
      429,
    );
  } catch (e) {
    console.error("limit-dobowy", narzedzie, e);
    awariaDo = Date.now() + PRZERWA_PO_AWARII_MS;
    await sygnal("ai_awaria_licznika", narzedzie, dzien);
    return awaria();
  }
}
