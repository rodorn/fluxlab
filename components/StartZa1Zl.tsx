"use client";

import { useState } from "react";
import { event as gaEvent } from "@/lib/gtag";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const WARIANTY = {
  crm: {
    cena: "Dziś płacisz 1 zł za wdrożenie. 14 dni za darmo, potem 499 zł netto miesięcznie za 3 osoby.",
    przycisk: "Zacznij za 1 zł",
    endpoint: "/api/crm-zakup",
    body: { wariant: "pilotaz", osoby: 3, moduly: [] },
    oferta: "crm_pilotaz",
  },
  ksef: {
    cena: "Faktury kosztowe z KSeF na maila: 14 dni za darmo, potem 29 zł netto miesięcznie.",
    przycisk: "Zacznij za 0 zł",
    endpoint: "/api/zakup",
    body: { id: "faktury-kosztowe" },
    oferta: "faktury_kosztowe",
  },
} as const;

export default function StartZa1Zl({ wariant }: { wariant: keyof typeof WARIANTY }) {
  const w = WARIANTY[wariant];
  const [laduje, setLaduje] = useState(false);
  const [blad, setBlad] = useState("");

  async function start() {
    setLaduje(true);
    setBlad("");
    gaEvent("klik_start_1zl", { oferta: w.oferta, location: location.pathname });
    zglosZdarzenie("klik_start_1zl");
    try {
      const r = await fetch(w.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(w.body),
      });
      const d = await r.json();
      if (!d.url) throw new Error(d.error);
      window.location.href = d.url;
    } catch (e) {
      setBlad((e as Error).message || "Płatność chwilowo niedostępna. Zadzwoń: 665 466 565.");
      setLaduje(false);
    }
  }

  return (
    <div className="mx-auto mt-3 w-full max-w-xl text-center">
      <p className="text-sm text-gray-700 dark:text-gray-300">{w.cena}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={start}
          disabled={laduje}
          data-cta="start_1zl"
          className="btn-primary !px-3 !py-3 text-sm"
        >
          {laduje ? "Przechodzimy…" : w.przycisk}
        </button>
        <a
          href="tel:+48665466565"
          data-cta="telefon_start_1zl"
          className="btn-secondary !px-3 !py-3 text-sm"
        >
          Zadzwoń teraz
        </a>
      </div>
      {blad && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {blad}
        </p>
      )}
    </div>
  );
}
