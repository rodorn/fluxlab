import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ramkaMaila } from "@/lib/dokumenty-mail";
import { dane } from "@/lib/fl-dane";
import { automatDozwolony } from "@/lib/fl-produkty";
import { OFERTA } from "@/lib/sprzedaz";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FROM =
  process.env.RESEND_FROM_FORMULARZ ?? "Fluxlab <formularz@fluxlab.pl>";
const db = () => dane("porzucone-godzina");

/** Otwarte sesje Checkout sprzed 1 do 3 godzin z podanym adresem e-mail: jedno przypomnienie z linkiem do płatności. Po dobie wysyła /api/automat/porzucone. */
export async function GET(req: Request) {
  if (!automatDozwolony(req))
    return NextResponse.json({ error: "x-automat" }, { status: 401 });
  const teraz = Math.floor(Date.now() / 1000);
  const sesje = await stripe(
    `checkout/sessions?limit=100&status=open&created[gte]=${teraz - 3 * 3600}&created[lte]=${teraz - 3600}`,
  );
  const wyslane: string[] = [];
  for (const s of sesje.data as any[]) {
    const email: string | undefined =
      s.customer_details?.email ?? s.customer_email ?? undefined;
    if (!email || !s.url || !s.metadata?.produkt || s.metadata?.zrodlo === "test")
      continue;
    if (await db().pobierz("wyslane", s.id)) continue;
    const nazwy = String(s.metadata.produkt)
      .split(",")
      .map((k) => OFERTA[k]?.nazwa)
      .filter(Boolean)
      .join(", ");
    const w = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: email,
      replyTo: "pawel@fluxlab.pl",
      subject: "Zamówienie we Fluxlab czeka na płatność",
      html: ramkaMaila(
        "Zamówienie czeka na płatność",
        `<p style="margin:0 0 12px">Zaczęto zamówienie w sklepie Fluxlab${nazwy ? ` (${nazwy})` : ""}, ale płatność nie została dokończona. Link działa jeszcze około dobę.</p>` +
          `<p style="margin:0 0 16px"><a href="${s.url}" style="display:inline-block;background:#6e2cff;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:600">Dokończ płatność</a></p>` +
          `<p style="margin:0">Jeśli czegoś zabrakło, odpowiedz na tę wiadomość, a pomożemy.</p>`,
      ),
    });
    if (w.error) continue;
    await db().ustaw("wyslane", s.id, {
      dane: { email, wyslano: new Date().toISOString() },
    });
    wyslane.push(s.id);
  }
  return NextResponse.json({ wyslano: wyslane });
}
