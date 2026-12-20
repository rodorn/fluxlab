import { tokenMaila, zapiszZdarzenieMaila } from "@/lib/mail-zdarzenie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Link z maila do firmy: zapisuje kliknięcie i przekierowuje na podstronę
// fluxlab.pl z utm, żeby źródło zostało zapamiętane (lib/zrodlo.ts).
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const token = tokenMaila((await params).id);
  const d = new URL(request.url).searchParams.get("d") ?? "/";
  const wybrany = /^\/[a-z0-9\-/]*$/.test(d) && !d.startsWith("//") ? d : "/";
  const cel = wybrany === "/" ? "/produkty" : wybrany;
  if (token) await zapiszZdarzenieMaila(token, "klik_maila", request, cel);
  const url = new URL(cel, "https://fluxlab.pl");
  const zapytanie = new URL(request.url).searchParams;
  for (const [k, wzor] of [["w", /^\d{1,3}$/], ["t", /^\d{1,2}([.,]\d)?$/], ["s", /^[a-z0-9.-]{3,80}$/]] as const) {
    const v = zapytanie.get(k);
    if (v && wzor.test(v)) url.searchParams.set(k, v);
  }
  url.searchParams.set("utm_source", "b2b");
  url.searchParams.set("utm_medium", "email");
  url.searchParams.set("utm_campaign", "b2b-firmy");
  if (token) url.searchParams.set("utm_content", token);
  return Response.redirect(url.toString(), 302);
}
