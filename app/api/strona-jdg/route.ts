import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MALE = new Set(["i", "w", "z", "na", "do", "od", "oraz", "dla", "pod"]);

function ladnie(s: string) {
  return s
    .toLowerCase()
    .split(/(\s+|-)/)
    .map((w, i) =>
      i > 0 && MALE.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join("")
    .replace(/\bSp\. Z O\.o\./i, "sp. z o.o.")
    .replace(/\bS\.c\./i, "s.c.");
}

function okNip(nip: string) {
  if (nip.length !== 10) return false;
  const w = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const s = w.reduce((a, x, i) => a + x * Number(nip[i]), 0);
  return s % 11 === Number(nip[9]);
}

export async function GET(req: Request) {
  const nip = (new URL(req.url).searchParams.get("nip") ?? "").replace(
    /\D/g,
    "",
  );
  if (!okNip(nip))
    return NextResponse.json(
      { error: "To nie jest prawidłowy NIP. Sprawdź cyfry." },
      { status: 400 },
    );
  const data = new Date().toISOString().slice(0, 10);
  try {
    const r = await fetch(
      `https://wykazpodatnikowvat.mf.gov.pl/api/search/nip/${nip}?date=${data}`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      },
    );
    if (r.status === 404 || r.status === 400)
      return NextResponse.json({ nip, znaleziono: false });
    if (!r.ok) throw new Error(String(r.status));
    const s = (await r.json())?.result?.subject;
    if (!s) return NextResponse.json({ nip, znaleziono: false });
    const adres: string = s.workingAddress || s.residenceAddress || "";
    const m = adres.match(/(\d{2}-\d{3})\s+(.+)$/);
    return NextResponse.json({
      nip,
      znaleziono: true,
      nazwa: ladnie(String(s.name || "").trim()).slice(0, 140),
      vat: s.statusVat === "Czynny" ? "czynny" : "zwolniony",
      statusVat: s.statusVat || "",
      adres: adres ? ladnie(adres).replace(/\bUl\./g, "ul.") : "",
      miasto: m ? ladnie(m[2]) : "",
      od: s.registrationLegalDate || "",
      spolka: Boolean(s.krs),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Rejestr Ministerstwa Finansów nie odpowiedział. Wpisz nazwę firmy ręcznie albo spróbuj za chwilę.",
      },
      { status: 502 },
    );
  }
}
