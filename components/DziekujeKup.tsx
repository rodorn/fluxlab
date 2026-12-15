"use client";

import { useSearchParams } from "next/navigation";
import KupOnline from "@/components/KupOnline";
import { OFERTA } from "@/lib/sprzedaz";

const DOPASOWANIA: [RegExp, string][] = [
  [/włamani|zhakowan|wirus|spam/i, "wlamanie-diagnoza"],
  [/chatbot|czat/i, "chatbot-audyt"],
  [/marż|marz/i, "marze-audyt"],
  [/automatyzacj|integracj|crm|n8n|lead/i, "pogotowie-diagnoza"],
];

/** Po wysłaniu formularza: produkt ze stałą ceną pasujący do tematu strony,
 *  dla kogoś, kto woli zapłacić od razu zamiast czekać na wycenę. */
export default function DziekujeKup() {
  const temat = useSearchParams().get("type") ?? "";
  const id = DOPASOWANIA.find(([rx]) => rx.test(temat))?.[1];
  const o = id ? OFERTA[id] : undefined;
  if (!id || !o) return null;
  return (
    <div className="mb-8 rounded-xl border border-gray-200 p-5 dark:border-gray-700">
      <p className="text-sm font-semibold text-gray-900 dark:text-white">
        Jeśli wolisz zapłacić od razu
      </p>
      <p className="mt-1 mb-3 text-sm text-gray-700 dark:text-gray-300">
        {o.nazwa}: stała cena, bez czekania na wycenę.
      </p>
      <KupOnline id={id} />
    </div>
  );
}
