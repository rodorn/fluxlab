"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PoleNipKontrahenta() {
  const [nip, setNip] = useState("");
  const router = useRouter();
  const cyfry = nip.replace(/\D/g, "");

  function idz(e: React.FormEvent) {
    e.preventDefault();
    if (cyfry.length !== 10) return;
    router.push(
      `/sprawdz-kontrahenta?nip=${cyfry}&utm_source=wiedza&utm_campaign=biala-lista-pole`,
    );
  }

  return (
    <form
      onSubmit={idz}
      className="mt-6 mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        value={nip}
        onChange={(e) => setNip(e.target.value)}
        inputMode="numeric"
        placeholder="NIP kontrahenta"
        aria-label="NIP kontrahenta do sprawdzenia na białej liście"
        className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
      />
      <button
        type="submit"
        disabled={cyfry.length !== 10}
        className="btn-primary disabled:opacity-50"
      >
        Sprawdź
      </button>
    </form>
  );
}
