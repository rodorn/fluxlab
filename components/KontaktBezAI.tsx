"use client";

import { useState } from "react";
import Link from "next/link";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz } from "@/lib/zdarzenie";

const KONTAKT = /[^\s@,;]+@[^\s@,;]+\.[a-z]{2,}|(?:\+?\d[\s-]?){9,12}/i;

/** Pole na e-mail albo telefon bez udziału AI. Zgłoszenie idzie zwykłym /api/contact. */
export default function KontaktBezAI({
  id,
  naglowek,
  wiadomosc,
  notka,
  typ,
}: {
  id: string;
  naglowek: string;
  /** Treść zgłoszenia; kontakt wpisany przez klienta w tej treści trafia do pola. */
  wiadomosc: string;
  notka: string;
  typ: string;
}) {
  const [wpisany, setKontakt] = useState<string | null>(null);
  const kontakt = wpisany ?? wiadomosc.match(KONTAKT)?.[0].trim() ?? "";
  const [stan, setStan] = useState<"pole" | "wysylka" | "gotowe">("pole");
  const [blad, setBlad] = useState("");

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = (
      e.currentTarget.elements.namedItem("website") as HTMLInputElement
    ).value;
    const k = kontakt.trim();
    const mail = k.includes("@");
    if (
      mail
        ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(k)
        : k.replace(/\D/g, "").length < 9
    ) {
      setBlad("Wpisz pełny e-mail albo numer telefonu.");
      return;
    }
    setBlad("");
    setStan("wysylka");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imie: "",
          email: mail ? k : "",
          phone: mail ? "" : k,
          company: "",
          problemType: document.title.split("|")[0].trim() || "Czat",
          problemScale: "nie-wiemy",
          message: wiadomosc.slice(0, 1500),
          contactPref: mail ? "email" : "phone",
          termin: "",
          website,
          krotki: true,
          skad: "",
          powod: "",
          ...readUtm(),
        }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => null))?.error);
      if (!website) zglosFormularz(typ);
      setStan("gotowe");
    } catch (err) {
      setBlad(
        (err instanceof Error && err.message) ||
          "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.",
      );
      setStan("pole");
    }
  }

  if (stan === "gotowe") {
    return (
      <p
        role="status"
        className="border-t border-gray-200 px-4 py-3 text-sm font-semibold dark:border-white/10"
      >
        Mamy Twoje zgłoszenie. Odezwiemy się w godz. 11–24.
      </p>
    );
  }
  return (
    <form
      onSubmit={wyslij}
      noValidate
      className="border-t border-gray-200 px-4 py-3 dark:border-white/10"
    >
      <label htmlFor={id} className="block text-sm font-semibold">
        {naglowek}
      </label>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          id={id}
          value={kontakt}
          onChange={(e) => setKontakt(e.target.value)}
          maxLength={200}
          placeholder="E-mail albo telefon"
          className="min-w-[11.5rem] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base outline-none focus:border-accent sm:text-sm dark:border-white/15 dark:bg-white/[0.04]"
        />
        <button
          type="submit"
          disabled={stan === "wysylka"}
          className="btn-primary flex-auto px-4 py-2 text-sm disabled:opacity-60 sm:flex-none"
        >
          {stan === "wysylka" ? "Wysyłam…" : "Wyślij"}
        </button>
      </div>
      {blad && (
        <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}
      <p className="mt-1 text-xs text-gray-600 dark:text-white/60">
        {notka}{" "}
        <Link
          href="/polityka-prywatnosci"
          className="underline hover:text-accent"
        >
          Dane
        </Link>
      </p>
    </form>
  );
}
