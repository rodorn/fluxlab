import { NextResponse } from "next/server";

import {
  TRESC_ZGODY_EMAIL,
  TRESC_ZGODY_TELEFON,
} from "@/lib/zgoda-marketingowa";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function telefon(v: unknown): string {
  const cyfry = String(v ?? "").replace(/[^\d]/g, "");
  const k = cyfry.length === 11 && cyfry.startsWith("48") ? cyfry.slice(2) : cyfry;
  return k.length === 9 ? `+48${k}` : "";
}

/**
 * Zgoda marketingowa z checkboxa przy formularzu. Treść zgody składa serwer
 * z tych samych stałych, które widzi użytkownik, więc zapis zawsze zgadza się
 * z tym, co było na ekranie. Zapis idzie do kolektora (POST /zgoda).
 */
export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const kanal = b.kanal === "telefon" ? "telefon" : b.kanal === "email" ? "email" : "";
  if (!kanal) return NextResponse.json({ ok: false }, { status: 400 });

  const email = String(b.email ?? "").trim().toLowerCase();
  const tel = telefon(b.telefon);
  const klucz = kanal === "email" ? email : tel ? `tel:${tel}` : "";
  if (kanal === "email" && !EMAIL.test(email)) return NextResponse.json({ ok: false }, { status: 400 });
  if (!klucz) return NextResponse.json({ ok: false }, { status: 400 });

  const adres = process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta";
  const sekret = process.env.RUCH_SEKRET;
  const tresc = kanal === "email" ? TRESC_ZGODY_EMAIL : TRESC_ZGODY_TELEFON;
  const wpis =
    b.wycofaj === true
      ? { email: klucz, wycofaj: true }
      : {
          email: klucz,
          czas: Math.floor(Date.now() / 1000),
          okazja: String(b.okazja ?? "formularz").slice(0, 60),
          szczegol: `marketing ${kanal}: ${String(b.szczegol ?? "")}`.slice(0, 200),
          tresc_zgody: tresc,
          zrodlo: String(b.zrodlo ?? "").slice(0, 200),
        };
  try {
    const odp = await fetch(adres.replace(/\/wizyta$/, "/zgoda"), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(sekret ? { "X-Sekret": sekret } : {}) },
      body: JSON.stringify(wpis),
      signal: AbortSignal.timeout(6000),
    });
    return NextResponse.json({ ok: odp.ok }, { status: odp.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
