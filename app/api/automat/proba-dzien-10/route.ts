import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ramkaMaila } from "@/lib/dokumenty-mail";
import { dane } from "@/lib/fl-dane";
import { automatDozwolony } from "@/lib/fl-produkty";
import { OFERTA, brutto, zlGr } from "@/lib/sprzedaz";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FROM =
  process.env.RESEND_FROM_FORMULARZ ?? "Fluxlab <formularz@fluxlab.pl>";
const db = () => dane("proba-dzien-10");
const dzien = (t: number) =>
  new Date(t * 1000).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Warsaw",
  });

/** Abonamenty w okresie próbnym, którym zostały około 4 dni: jeden mail z przypomnieniem o pierwszej płatności. */
export async function GET(req: Request) {
  if (!automatDozwolony(req))
    return NextResponse.json({ error: "x-automat" }, { status: 401 });
  const teraz = Math.floor(Date.now() / 1000);
  const sub = await stripe(
    "subscriptions?status=trialing&limit=100&expand[]=data.customer",
  );
  const wyslane: string[] = [];
  for (const s of sub.data as any[]) {
    const koniec: number | undefined = s.trial_end;
    const email: string | undefined = s.customer?.email ?? undefined;
    const klucze = String(s.metadata?.produkt ?? "")
      .split(",")
      .filter((k) => OFERTA[k]);
    if (!koniec || !email || !klucze.length || s.metadata?.zrodlo === "test")
      continue;
    const zostalo = koniec - teraz;
    if (zostalo > 4.5 * 86400 || zostalo < 3 * 86400) continue;
    if (await db().pobierz("wyslane", s.id)) continue;
    const netto = klucze.reduce((a, k) => a + OFERTA[k].netto, 0);
    const nazwy = klucze.map((k) => OFERTA[k].nazwa).join(", ");
    const w = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: email,
      replyTo: "pawel@fluxlab.pl",
      subject: "Dziesiąty dzień próby we Fluxlab: co dalej z abonamentem",
      html: ramkaMaila(
        "Okres próbny kończy się za kilka dni",
        `<p style="margin:0 0 12px">Korzystasz z usługi ${nazwy} od 10 dni. Okres próbny kończy się ${dzien(koniec)}.</p>` +
          `<p style="margin:0 0 12px">Pierwsza opłata to ${zlGr(brutto(netto))} z VAT miesięcznie, pobierana z karty podanej przy zamówieniu w dniu ${dzien(koniec)}.</p>` +
          `<p style="margin:0 0 12px">Jeśli usługa ci nie pasuje, odpowiedz na tę wiadomość słowem „rezygnuję”, a przed końcem okresu próbnego nic nie zapłacisz.</p>` +
          `<p style="margin:0">Jeśli czegoś brakuje albo coś nie działa, napisz, poprawimy to przed pierwszą opłatą.</p>`,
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
