"use client";

import { useState } from "react";
import type { Faktura } from "@/lib/arkusz-ksef";
import { bezXml, xmlFaktury, zip } from "@/lib/ksef-xml";
import { nipPoprawny } from "@/lib/rejestry-publiczne";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const POLE =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white";

function zapisz(plik: Blob, nazwa: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(plik);
  a.download = nazwa;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

/** Darmowe pliki XML FA(3) ze sprawdzonego arkusza, bez wysyłania danych. */
export default function PobierzXmlKsef({ faktury }: { faktury: Faktura[] }) {
  const [blad, setBlad] = useState("");
  const [gotowe, setGotowe] = useState(false);
  const pomijane = faktury.filter(bezXml);
  const doPliku = faktury.filter((f) => !bezXml(f));

  function pobierz(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const nip = v("nip").replace(/\D/g, "");
    const konto = v("konto").replace(/^PL/i, "").replace(/\s/g, "");
    setGotowe(false);
    if (!nipPoprawny(nip)) return setBlad("Sprawdź swój NIP, nie zgadza się.");
    if (konto && !/^\d{26}$/.test(konto))
      return setBlad("Numer konta powinien mieć 26 cyfr.");
    setBlad("");
    const s = {
      nip,
      nazwa: v("nazwa"),
      adres1: v("ulica"),
      adres2: v("miasto"),
      konto,
    };
    const pliki = doPliku.map((f, i) => ({
      nazwa: `${String(i + 1).padStart(3, "0")}-${f.numer.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 60)}.xml`,
      tresc: xmlFaktury(f, s),
    }));
    zapisz(
      pliki.length === 1
        ? new Blob([pliki[0].tresc], { type: "application/xml" })
        : zip(pliki),
      pliki.length === 1 ? pliki[0].nazwa : "faktury-ksef-xml.zip",
    );
    zglosZdarzenie("arkusz_ksef_xml");
    setGotowe(true);
  }

  if (!doPliku.length) return null;
  return (
    <details className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
      <summary className="cursor-pointer font-semibold text-accent">
        Pobierz pliki XML do KSeF za darmo
      </summary>
      <form onSubmit={pobierz} className="mt-3 grid gap-3 sm:grid-cols-2">
        {(
          [
            ["nazwa", "Nazwa Twojej firmy", "organization", true],
            ["nip", "Twój NIP", "off", true],
            ["ulica", "Ulica i numer", "address-line1", true],
            ["miasto", "Kod i miasto", "off", true],
            ["konto", "Numer konta (opcjonalnie)", "off", false],
          ] as const
        ).map(([name, etykieta, auto, wymagane]) => (
          <label
            key={name}
            className="block text-sm font-medium text-gray-900 dark:text-white"
          >
            {etykieta}
            <input
              name={name}
              required={wymagane}
              autoComplete={auto}
              inputMode={name === "nip" ? "numeric" : undefined}
              maxLength={200}
              className={POLE}
            />
          </label>
        ))}
        <button
          type="submit"
          className="btn-secondary w-full self-end text-center"
        >
          {doPliku.length === 1 ? "Pobierz plik XML" : "Pobierz pliki XML"}
        </button>
      </form>
      <div aria-live="polite" className="mt-3 space-y-2 text-sm">
        {blad && (
          <p role="alert" className="text-red-700 dark:text-red-400">
            {blad}
          </p>
        )}
        {pomijane.length > 0 && (
          <p data-prywatne="" className="text-amber-800 dark:text-amber-200">
            Bez pliku XML, bo mają stawkę np albo oo:{" "}
            {pomijane.map((f) => f.numer).join(", ")}.
          </p>
        )}
        {gotowe && (
          <p className="text-gray-800 dark:text-gray-200">
            Gotowe. W Aplikacji Podatnika KSeF wybierz „Faktury”, „Wczytaj
            fakturę” i dodawaj pliki po jednym, najlepiej dzisiaj, bo data
            wystawienia jest już w pliku. Chcesz wysyłać wszystkie naraz?{" "}
            <a href="#cennik" className="font-semibold text-accent underline">
              Zrobimy to za Ciebie za 49 zł/mies.
            </a>
          </p>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
        Struktura FA(3). Pliki powstają w Twojej przeglądarce, danych nie
        wysyłamy.
      </p>
    </details>
  );
}
