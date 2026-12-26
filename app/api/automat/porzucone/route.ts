import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ramkaMaila } from "@/lib/dokumenty-mail";
import { dane } from "@/lib/fl-dane";
import { automatDozwolony } from "@/lib/fl-produkty";
import { OFERTA } from "@/lib/sprzedaz";
import { BEZ_PROBY } from "@/lib/stripe-opcje";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FROM =
  process.env.RESEND_FROM_FORMULARZ ?? "Fluxlab <formularz@fluxlab.pl>";
const db = () => dane("porzucone");

/** Wyłączone 26.12.2026 do zgody Pawła na treść maila (PAW_wags). Trasa podaje wtedy tylko, ilu by czekało. */
const WYSYLKA = false;

/** Sesje Checkout wygasłe bez płatności, z podanym adresem e-mail: jedno przypomnienie z linkiem do dokończenia. */
export async function GET(req: Request) {
  if (!automatDozwolony(req))
    return NextResponse.json({ error: "x-automat" }, { status: 401 });
  const od = Math.floor(Date.now() / 1000) - 3 * 86400;
  const sesje = await stripe(
    `checkout/sessions?limit=100&status=expired&created[gte]=${od}`,
  );
  const wyslane: string[] = [];
  let czeka = 0;
  for (const s of sesje.data as any[]) {
    const email: string | undefined =
      s.customer_details?.email ?? s.customer_email ?? undefined;
    const url: string | undefined = s.after_expiration?.recovery?.url;
    if (!email || !url || !s.metadata?.produkt || s.metadata?.zrodlo === "test" || s.metadata?.nasze)
      continue;
    if (await db().pobierz("wyslane", s.id)) continue;
    if (!WYSYLKA) {
      czeka++;
      continue;
    }
    const nazwy = String(s.metadata.produkt)
      .split(",")
      .map((k) => OFERTA[k]?.nazwa)
      .filter(Boolean)
      .join(", ");
    const abonament = s.mode === "subscription";
    const bezProby = String(s.metadata.produkt)
      .split(",")
      .some((k) => OFERTA[k]?.bezProby);
    const w = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: email,
      replyTo: "pawel@fluxlab.pl",
      subject: "Dokończ zamówienie we Fluxlab, link działa jeszcze 30 dni",
      html: ramkaMaila(
        "Zamówienie czeka na dokończenie",
        `<p style="margin:0 0 12px">Zamówienie w sklepie Fluxlab${nazwy ? ` (${nazwy})` : ""} nie zostało opłacone do końca.</p>` +
          (abonament
            ? `<p style="margin:0 0 12px">${bezProby ? BEZ_PROBY : "Abonament ma 14 dni za darmo. Kartę obciążymy dopiero po okresie próbnym, a rezygnujesz jednym mailem."}</p>`
            : "") +
          `<p style="margin:0 0 16px"><a href="${url}" style="display:inline-block;background:#6e2cff;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:600">Dokończ zamówienie</a></p>` +
          `<p style="margin:0">Jeśli czegoś zabrakło, odpowiedz na tę wiadomość, a pomożemy.</p>`,
      ),
    });
    if (w.error) continue;
    await db().ustaw("wyslane", s.id, {
      dane: { email, wyslano: new Date().toISOString() },
    });
    wyslane.push(s.id);
  }
  return NextResponse.json({ wyslano: wyslane, wysylka: WYSYLKA, czeka });
}
