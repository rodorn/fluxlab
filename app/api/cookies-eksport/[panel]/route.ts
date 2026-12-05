import { zgodyCookiesPanel } from "@/lib/leady/rdzen";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const pole = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

/** Pełne archiwum zgód klienta jako CSV (dowód zgody, art. 7 ust. 1 RODO). */
export async function GET(_: Request, ctx: { params: Promise<{ panel: string }> }) {
  const { panel } = await ctx.params;
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(panel)) return new Response("Nie znaleziono", { status: 404 });
  const z = await zgodyCookiesPanel(panel, 100000);
  if (!z) return new Response("Nie znaleziono", { status: 404 });
  const naglowek = "czas_utc,identyfikator_przegladarki,analityczne,marketingowe,akcja,wersja_banera,domena,podstrona";
  const wiersze = z.wiersze.map((w) => [w.czas, w.v, w.a, w.m, w.akcja, w.w, w.host, w.strona].map(pole).join(","));
  return new Response("﻿" + [naglowek, ...wiersze].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="archiwum-zgod-cookies.csv"', "Cache-Control": "no-store" },
  });
}
