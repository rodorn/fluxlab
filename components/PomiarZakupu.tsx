"use client";

import { useEffect } from "react";
import { event as gaEvent, konwersjaZakupuAds } from "@/lib/gtag";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import { wyczyscWyjscie } from "@/lib/powrot-platnosci";

/** purchase w GA4 po powrocie ze Stripe; raz na sesję płatności. */
export default function PomiarZakupu({ wartosc, produkt, nazwa }: { wartosc: number; produkt: string; nazwa?: string }) {
  useEffect(() => {
    wyczyscWyjscie();
    const id = new URLSearchParams(location.search).get("sesja");
    if (!id) return;
    const klucz = `fl_purchase_${id}`;
    try {
      if (localStorage.getItem(klucz)) return;
      localStorage.setItem(klucz, "1");
    } catch {}
    zglosZdarzenie(`zakup_ok_${produkt}`.slice(0, 40));
    gaEvent("purchase", {
      transaction_id: id,
      value: wartosc,
      currency: "PLN",
      oferta: produkt,
      items: [
        { item_id: produkt, item_name: nazwa ?? produkt, price: wartosc, quantity: 1 },
      ],
    });
    window.dispatchEvent(new Event("gtag-teraz"));
    konwersjaZakupuAds(wartosc, id);
    let proby = 0;
    const meta = () => {
      if (window.fbq) {
        window.fbq(
          "track",
          "Purchase",
          { value: wartosc, currency: "PLN", content_ids: [produkt], content_type: "product" },
          { eventID: id },
        );
      } else if (++proby < 20) {
        window.setTimeout(meta, 500);
      }
    };
    meta();
  }, [wartosc, produkt, nazwa]);
  return null;
}
