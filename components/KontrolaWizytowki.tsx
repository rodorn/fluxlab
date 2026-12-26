"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import FormularzKrotki from "@/components/FormularzKrotki";
import type { WynikWizytowki } from "@/lib/kontrola-wizytowki";

const POLE =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent focus:ring-2 focus:ring-accent/30";

/** Darmowa kontrola wizytówki: trzy uwagi z publicznych danych Google, bez płatności i bez maila. */
export default function KontrolaWizytowki() {
  const [q, setQ] = useState("");
  const [stan, setStan] = useState<"cisza" | "laduje" | "ok" | "blad">("cisza");
  const [w, setW] = useState<WynikWizytowki | null>(null);
  const [blad, setBlad] = useState("");

  async function sprawdz(e: React.FormEvent) {
    e.preventDefault();
    setStan("laduje");
    setBlad("");
    zglosZdarzenie("kontrola_wizytowki");
    try {
      const r = await fetch(`/api/kontrola-wizytowki?q=${encodeURIComponent(q)}`);
      const d = await r.json();
      if (!r.ok || !d.wynik) throw new Error(d.error || "Nie udało się sprawdzić wizytówki.");
      setW(d.wynik);
      setStan("ok");
    } catch (er) {
      setBlad((er as Error).message);
      setStan("blad");
    }
  }

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5 sm:p-7 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sprawdź swoją wizytówkę za darmo</h2>
      <form onSubmit={sprawdz} className="mt-3">
        <label htmlFor="kw-q" className="block text-sm font-medium text-gray-900 dark:text-white">
          Nazwa firmy i miasto
        </label>
        <input
          id="kw-q"
          required
          minLength={3}
          maxLength={120}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
          placeholder="np. Warsztat Kowalski Poznań"
          className={`${POLE} mt-2`}
        />
        <button type="submit" disabled={stan === "laduje"} className="btn-primary mt-3 disabled:opacity-50">
          {stan === "laduje" ? "Sprawdzamy..." : "Pokaż trzy uwagi"}
        </button>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Sprawdzamy publiczne dane wizytówki z Google. Nic nie zapisujemy i nie prosimy o dostęp do konta.
        </p>
        {stan === "blad" && (
          <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">
            {blad}
          </p>
        )}
      </form>
      {stan === "ok" && w && (
        <div role="status" className="mt-5 border-t border-gray-200 dark:border-gray-700 pt-4">
          <p className="text-base font-semibold text-gray-900 dark:text-white">{w.nazwa}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{w.adres}</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-gray-800 dark:text-gray-200">
            {w.uwagi.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ol>
          <a href="#cennik" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
            Zobacz, co robimy co tydzień, 349 zł/mies.
          </a>
          <FormularzKrotki
            formId="wizytowka_uwagi"
            zawsze
            bezTelefonu
            naglowek="Poprawimy to za Ciebie i poprowadzimy wizytówkę, 349 zł netto/mies."
            opisPlaceholder="Pytanie albo uwaga"
            przycisk="Wyślij, odpiszemy, od czego zacząć"
            dolacz={() =>
              `Kontrola wizytówki: ${w.nazwa}, ${w.adres}. Uwagi: ${w.uwagi.join(" ")}`
            }
          />
          <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
            Do wiadomości dołączymy nazwę firmy i te uwagi.
          </p>
        </div>
      )}
    </div>
  );
}
