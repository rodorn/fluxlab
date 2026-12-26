"use client";

import { useEffect, useState } from "react";
import { event as gaEvent } from "@/lib/gtag";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import ZgodaRegulamin from "@/components/ZgodaRegulamin";
import { naszeUrzadzenie, usePowrotZPlatnosci, zapiszWyjscie } from "@/lib/powrot-platnosci";

/** Checkout CRM: 14 dni próby, potem 499 zł netto miesięcznie (wdrożenie 1 zł). */
export default function StartZa1Zl() {
  const [laduje, setLaduje] = useState(false);
  const [blad, setBlad] = useState("");
  const [regulamin, setRegulamin] = useState(false);
  const powrot = usePowrotZPlatnosci("crm");

  useEffect(() => {
    if (powrot) setLaduje(false);
  }, [powrot]);

  async function start() {
    if (!regulamin) {
      setBlad("Zaakceptuj regulamin.");
      return;
    }
    setLaduje(true);
    setBlad("");
    gaEvent("klik_start_1zl", { oferta: "crm_pilotaz", location: location.pathname });
    zglosZdarzenie("klik_start_1zl");
    try {
      const r = await fetch("/api/crm-zakup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wariant: "pilotaz", osoby: 3, regulamin, nasze: naszeUrzadzenie() }),
      });
      const d = await r.json();
      if (!d.url) throw new Error(d.error);
      zapiszWyjscie("crm", d.url, { wariant: "pilotaz", osoby: 3 });
      window.location.href = d.url;
    } catch (e) {
      setBlad((e as Error).message || "Płatność chwilowo niedostępna. Zadzwoń: 665 466 565.");
      setLaduje(false);
    }
  }

  return (
    <div className="mt-6 text-center">
      <div className="mb-2 flex justify-center">
        <ZgodaRegulamin zaznaczona={regulamin} onZmiana={setRegulamin} className="" />
      </div>
      <button
        type="button"
        onClick={start}
        disabled={laduje}
        data-cta="start_1zl"
        className="text-sm font-semibold text-accent underline underline-offset-2 disabled:opacity-60"
      >
        {laduje ? "Przechodzimy…" : "Testuj 14 dni, potem 499 zł/mies."}
      </button>
      <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
        Ceny netto, wdrożenie 1 zł. Dostęp w ciągu 1 dnia roboczego od zamówienia, rezygnujesz jednym mailem.
      </p>
      {blad && (
        <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}
    </div>
  );
}
