import { NextResponse } from "next/server";
import { adresTozsamosci } from "@/lib/google";
import { oczekujeWeryfikacji } from "@/lib/leady/rdzen";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ t: string }> }) {
  const { t } = await ctx.params;
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(t) || !(await oczekujeWeryfikacji(t)))
    return NextResponse.redirect("https://fluxlab.pl/leady/weryfikacja?blad=wygaslo");
  return NextResponse.redirect(adresTozsamosci(t));
}
