import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ramkaMaila } from "@/lib/dokumenty-mail";
import { dane } from "@/lib/fl-dane";
import { automatDozwolony } from "@/lib/fl-produkty";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FROM =
  process.env.RESEND_FROM_FORMULARZ ?? "Fluxlab <formularz@fluxlab.pl>";
const db = () => dane("po-diagnozie-wlamania");

/** Opłacone diagnozy po włamaniu sprzed 7 dni: jeden mail z propozycją czyszczenia. */
export async function GET(req: Request) {
  if (!automatDozwolony(req))
    return NextResponse.json({ error: "x-automat" }, { status: 401 });
  const teraz = Math.floor(Date.now() / 1000);
  const sesje = await stripe(
    `checkout/sessions?limit=100&status=complete&created[gte]=${teraz - 9 * 86400}&created[lte]=${teraz - 6.5 * 86400}`,
  );
  const wyslane: string[] = [];
  for (const s of sesje.data as any[]) {
    const email: string | undefined =
      s.customer_details?.email ?? s.customer_email ?? undefined;
    const ids = String(s.metadata?.produkt ?? "").split(",");
    if (!email || !ids.includes("wlamanie-diagnoza") || s.metadata?.zrodlo === "test")
      continue;
    if (await db().pobierz("wyslane", s.id)) continue;
    const w = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: email,
      replyTo: "pawel@fluxlab.pl",
      subject: "Po diagnozie strony: czyszczenie od 299 zł",
      html: ramkaMaila(
        "Co dalej po diagnozie strony",
        `<p style="margin:0 0 12px">Tydzień temu zrobiliśmy diagnozę Twojej strony po włamaniu. Jeśli infekcja wymaga usunięcia, robimy czyszczenie od 299 zł netto: porównanie plików z oryginałami, skan bazy, usunięcie backdoorów, raport wejścia i zabezpieczenie.</p>` +
          `<p style="margin:0 0 16px"><a href="https://fluxlab.pl/strona-po-wlamaniu" style="display:inline-block;background:#6e2cff;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:600">Zamów czyszczenie</a></p>` +
          `<p style="margin:0">Cenę dla Twojej strony potwierdzimy mailem przed rozpoczęciem pracy. Odpowiedz na tę wiadomość, jeśli masz pytania.</p>`,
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
