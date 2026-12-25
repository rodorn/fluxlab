"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz } from "@/lib/zdarzenie";

const pole =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400";

export default function FormularzNaprawaStrony({ adres: adresStart = "" }: { adres?: string }) {
  const router = useRouter();
  const [wysylka, setWysylka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const w = (n: string) => String(f.get(n) ?? "").trim();
    const adres = w("adres");
    const telefon = w("telefon");
    if (!adres) return setBlad("Podaj adres strony.");
    const email = w("email");
    if (telefon.replace(/\D/g, "").length < 9 && !/^\S+@\S+\.\S+$/.test(email))
      return setBlad("Podaj telefon albo e-mail, żebyśmy mogli odesłać wycenę.");
    setWysylka(true);
    setBlad(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          phone: telefon,
          contactPref: email ? "email" : "phone",
          problemType: "naprawa-strony",
          problemScale: "audyt",
          message: `Oferta: naprawa-strony (${adresStart ? "z maila z audytem" : "kampania Google"}, bezpłatny audyt strony, poprawki od 150 zł netto).\nAdres strony do sprawdzenia: ${adres}`,
          website: w("website"),
          krotki: true,
          skad: "",
          powod: "",
          ...readUtm(),
        }),
      });
      if (res.ok) {
        if (!w("website")) zglosFormularz("naprawa_strony");
        router.push(
          `/dziekuje?${new URLSearchParams({ type: "naprawa-strony", scale: "audyt" })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.");
    } catch {
      setBlad("Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.");
    }
    setWysylka(false);
  }

  return (
    <form
      id="sprawdz"
      onSubmit={wyslij}
      noValidate
      className="mx-auto w-full max-w-xl space-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="ns-website">Strona</label>
        <input id="ns-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="ns-adres" className="mb-1 block text-sm font-medium">
          Adres Twojej strony
        </label>
        <input
          id="ns-adres"
          name="adres"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="np. mojafirma.pl"
          defaultValue={adresStart}
          className={pole}
          required
        />
      </div>
      <div>
        <label htmlFor="ns-tel" className="mb-1 block text-sm font-medium">
          Telefon
        </label>
        <input
          id="ns-tel"
          name="telefon"
          type="tel"
          autoComplete="tel"
          placeholder="np. 600 123 456"
          className={pole}
        />
      </div>
      <div>
        <label htmlFor="ns-email" className="mb-1 block text-sm font-medium">
          E-mail <span className="font-normal text-gray-600 dark:text-gray-400">(wystarczy telefon albo e-mail)</span>
        </label>
        <input
          id="ns-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="np. biuro@mojafirma.pl"
          className={pole}
        />
      </div>
      {blad && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}
      <button type="submit" disabled={wysylka} className="btn-primary w-full">
        {wysylka ? "Wysyłanie..." : adresStart ? "Chcę wycenę naprawy" : "Sprawdź moją stronę"}
      </button>
      <p className="text-xs text-gray-600 dark:text-gray-400">
        Sprawdzenie jest bezpłatne i do niczego nie zobowiązuje. Zadzwonimy lub napiszemy z wynikiem.
      </p>
    </form>
  );
}
