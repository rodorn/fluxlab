"use client";

import { useEffect } from "react";
import { event as gaEvent } from "@/lib/gtag";

/** purchase w GA4 po powrocie ze Stripe; raz na sesję płatności. */
export default function PomiarZakupu({ wartosc, produkt }: { wartosc: number; produkt: string }) {
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("sesja");
    if (!id) return;
    const klucz = `fl_purchase_${id}`;
    try {
      if (localStorage.getItem(klucz)) return;
      localStorage.setItem(klucz, "1");
    } catch {}
    gaEvent("purchase", {
      transaction_id: id,
      value: wartosc,
      currency: "PLN",
      oferta: produkt,
    });
  }, [wartosc, produkt]);
  return null;
}
