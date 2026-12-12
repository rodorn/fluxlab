"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import { OFERTA, brutto, poZaplacie, zlGr } from "@/lib/sprzedaz";
import { DNI_PROBY } from "@/lib/stripe-opcje";
import { zl } from "@/lib/wycena";

export default function KupOnline({
  id,
  className = "btn-primary",
  etykieta,
}: {
  id: string;
  className?: string;
  etykieta?: string;
}) {
  const o = OFERTA[id];
  const [kupuje, setKupuje] = useState(false);
  const [blad, setBlad] = useState("");

  async function kup() {
    zglosZdarzenie(`kup_${id}`);
    setKupuje(true);
    setBlad("");
    try {
      const r = await fetch("/api/zakup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const d = await r.json();
      if (!d.url) throw new Error(d.error);
      window.location.href = d.url;
    } catch (e) {
      setBlad(
        (e as Error).message || "Płatność chwilowo niedostępna. Napisz do nas.",
      );
      setKupuje(false);
    }
  }

  return (
    <span className="flex flex-col">
      <button
        type="button"
        onClick={kup}
        disabled={kupuje}
        className={`${className} disabled:opacity-60`}
      >
        {kupuje
          ? "Przechodzimy do płatności…"
          : (etykieta ??
            `Kup online za ${zl(o.netto)}${o.miesiecznie ? "/mies." : ""} netto`)}
      </button>
      <span className="mt-2 block text-center text-xs leading-snug text-gray-600 dark:text-gray-400">
        {o.miesiecznie && (
          <b className="block text-gray-900 dark:text-white">
            {DNI_PROBY} dni za darmo, płacisz dopiero po okresie próbnym
          </b>
        )}
        {zl(o.netto)} netto = {zlGr(brutto(o.netto))} z VAT 23%
        {o.miesiecznie ? " miesięcznie" : ""}. {poZaplacie(id, o)}
      </span>
      {blad && (
        <span
          role="alert"
          className="mt-2 text-sm text-red-600 dark:text-red-400"
        >
          {blad}
        </span>
      )}
    </span>
  );
}
