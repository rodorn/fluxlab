"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz } from "@/lib/zdarzenie";

/** Jedno pole na e-mail w oknie z numerem telefonu (komputer). */
export default function OknoEmail({ skad }: { skad: "telefon" | "whatsapp" }) {
  const router = useRouter();
  const [wysylka, setWysylka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const pole = f.elements.namedItem("kontakt") as HTMLInputElement;
    const email = pole.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      pole.setAttribute("aria-invalid", "true");
      pole.focus();
      setBlad("Wpisz adres e-mail, np. jan@firma.pl.");
      return;
    }
    const dane = {
      imie: "",
      email,
      company: "",
      problemType: document.title.split("|")[0].trim() || "okno_email",
      problemScale: "nie-wiemy",
      message: `Klient kliknął ${skad === "telefon" ? "telefon" : "WhatsApp"} na komputerze i zostawił e-mail. Strona: ${location.pathname}`,
      contactPref: "email",
      phone: "",
      website: (f.elements.namedItem("website") as HTMLInputElement).value,
      krotki: true,
      skad: "",
      powod: "",
      ...readUtm(),
    };
    setWysylka(true);
    setBlad(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dane),
      });
      if (res.ok) {
        if (!dane.website) zglosFormularz("okno_email");
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.");
    } catch {
      setBlad("Problem z połączeniem. Napisz na pawel@fluxlab.pl.");
    }
    setWysylka(false);
  }

  return (
    <form
      id="okno-email"
      data-kontaktowy=""
      noValidate
      onSubmit={wyslij}
      onInput={(e) => {
        (e.target as HTMLElement).removeAttribute("aria-invalid");
        setBlad(null);
      }}
      className="relative mt-5 overflow-hidden border-t border-gray-200 pt-4 dark:border-gray-700"
    >
      <label htmlFor="okno-email-pole" className="block font-semibold">
        Wolisz, żebyśmy odpisali? Zostaw e-mail
      </label>
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        readOnly
        onFocus={(e) => (e.currentTarget.readOnly = false)}
        defaultValue=""
        className="absolute -left-[9999px] h-px w-px"
      />
      <input
        id="okno-email-pole"
        name="kontakt"
        type="email"
        autoComplete="email"
        required
        placeholder="jan@firma.pl"
        aria-invalid={blad ? "true" : undefined}
        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400"
      />
      {blad && (
        <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}
      <button
        type="submit"
        disabled={wysylka}
        className="btn-primary mt-3 w-full disabled:opacity-60"
      >
        {wysylka ? "Wysyłanie..." : "Wyślij"}
      </button>
      <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
        <Link
          href="/polityka-prywatnosci"
          className="underline hover:text-accent"
        >
          Jak przetwarzamy dane
        </Link>
      </p>
    </form>
  );
}
