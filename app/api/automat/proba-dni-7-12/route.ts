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
const db = () => dane("proba-dni-7-12");
const dzien = (t: number) =>
  new Date(t * 1000).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Warsaw",
  });

/** Abonamenty w okresie próbnym: mail w 7. dniu (zostało ok. 7 dni) i w 12. dniu (zostały ok. 2 dni). Dzień 10. obsługuje /api/automat/proba-dzien-10. */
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
    const zostalo = (koniec - teraz) / 86400;
    const etap =
      zostalo >= 6.5 && zostalo <= 7.5
        ? "dzien-7"
        : zostalo >= 1.5 && zostalo <= 2.5
          ? "dzien-12"
          : null;
    if (!etap) continue;
    const klucz = `${s.id}:${etap}`;
    if (await db().pobierz("wyslane", klucz)) continue;
    const netto = klucze.reduce((a, k) => a + OFERTA[k].netto, 0);
    const nazwy = klucze.map((k) => OFERTA[k].nazwa).join(", ");
    const pierwsza = `Pierwsza opłata to ${zlGr(brutto(netto))} z VAT miesięcznie, pobierana z karty podanej przy zamówieniu w dniu ${dzien(koniec)}.`;
    const rezygnacja = `Jak zrezygnować: odpowiedz na tę wiadomość słowem „rezygnuję”. Przed końcem okresu próbnego nic nie zapłacisz.`;
    const [temat, tytul, tresc] =
      etap === "dzien-7"
        ? [
            "Połowa okresu próbnego we Fluxlab",
            "Połowa okresu próbnego za Tobą",
            `<p style="margin:0 0 12px">Korzystasz z usługi ${nazwy} od tygodnia. Okres próbny kończy się ${dzien(koniec)}.</p><p style="margin:0 0 12px">${pierwsza}</p><p style="margin:0">${rezygnacja}</p>`,
          ]
        : [
            "Za 2 dni pierwsza płatność za abonament we Fluxlab",
            "Za 2 dni pierwsza płatność",
            `<p style="margin:0 0 12px">Okres próbny usługi ${nazwy} kończy się ${dzien(koniec)}.</p><p style="margin:0 0 12px">${pierwsza}</p><p style="margin:0">${rezygnacja}</p>`,
          ];
    const w = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM,
      to: email,
      replyTo: "pawel@fluxlab.pl",
      subject: temat,
      html: ramkaMaila(tytul, tresc),
    });
    if (w.error) continue;
    await db().ustaw("wyslane", klucz, {
      dane: { email, wyslano: new Date().toISOString() },
    });
    wyslane.push(klucz);
  }
  return NextResponse.json({ wyslano: wyslane });
}
