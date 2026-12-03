import { NextResponse } from "next/server";
import { ipZadania, zSieciAutomatow } from "@/lib/ruch";

export const runtime = "nodejs";

const KOLEKTOR = (
  process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta"
).replace(/\/wizyta$/, "/opinia-wizytowki");
const SEKRET = process.env.RUCH_SEKRET ?? "";
const OCENY = ["podoba", "ok", "poprawic", ""];

export async function POST(request: Request) {
  if (zSieciAutomatow(ipZadania(request)))
    return NextResponse.json({ ok: true });
  const d = await request.json().catch(() => null);
  if (!d || typeof d !== "object")
    return NextResponse.json({ ok: false }, { status: 400 });
  const ocena = OCENY.includes(d.ocena) ? d.ocena : "";
  const komentarz = String(d.komentarz ?? "")
    .trim()
    .slice(0, 2000);
  if (!ocena && !komentarz)
    return NextResponse.json({ ok: false }, { status: 400 });
  const r = await fetch(KOLEKTOR, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Sekret": SEKRET },
    body: JSON.stringify({
      ocena,
      komentarz,
      imie: String(d.imie ?? "")
        .trim()
        .slice(0, 80),
      sesja: String(d.sesja ?? "").slice(0, 40),
      telefon: !!d.telefon,
    }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  if (!r?.ok) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
