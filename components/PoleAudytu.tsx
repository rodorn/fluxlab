"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { zglosZdarzenie } from "@/lib/zdarzenie";

/**
 * Pole audytu tuż pod hasłem na stronie głównej.
 *
 * Stały wcześniej w tym miejscu trzy kafelki z własnymi badaniami, a pierwszy
 * z nich mówił, jaki odsetek salonów samochodowych da się podszyć mailowo.
 * Liczba jest prawdziwa i sam ją zmierzyłem, ale jako pierwsza treść po
 * nagłówku odpowiadała na pytanie, którego nikt nie zadał. Ktoś, kto prowadzi
 * biuro rachunkowe albo sklep, dowiadywał się z niej najpierw, że zajmuję się
 * salonami samochodowymi. Badania zeszły niżej, na miejsce dowodu, a tu jest
 * jedyna rzecz, która dotyczy każdego, kto tu trafił: jego własna strona.
 */
export default function PoleAudytu({
  zdarzenie = "audyt_ze_strony_glownej",
  cel = "/audyt-strony",
  poczatek = "",
  placeholder = "twojafirma.pl",
  przycisk = "Zrób darmowy audyt",
  opis = "Szybkość, certyfikat, widoczność w Google i u asystentów AI, poczta. Wynik w kilkanaście sekund, bez rejestracji i bez adresu e-mail.",
}: {
  zdarzenie?: string;
  cel?: string;
  poczatek?: string;
  placeholder?: string;
  przycisk?: string;
  opis?: string;
}) {
  const router = useRouter();
  const [domena, setDomena] = useState(poczatek);
  const pole = useRef<HTMLInputElement>(null);

  // Link z maila do firmy niesie jej domenę (?s=), więc audyt to jedno kliknięcie.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("s") ?? "";
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(s) && s.length <= 80) setDomena(s);
  }, []);

  function wyslij(e: React.FormEvent) {
    e.preventDefault();
    const czysta = domena.trim();
    if (!czysta) {
      pole.current?.focus();
      return;
    }
    zglosZdarzenie(zdarzenie);
    const adres = `${cel}?domena=${encodeURIComponent(czysta)}`;
    if (window.location.pathname === cel) window.location.assign(`${adres}#narzedzie`);
    else router.push(adres);
  }

  return (
    <div className="mx-auto mt-9 max-w-xl text-left">
      <form onSubmit={wyslij} className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="domena-glowna" className="sr-only">
          Adres Twojej strony
        </label>
        <input
          id="domena-glowna"
          ref={pole}
          type="text"
          inputMode="url"
          autoCapitalize="none"
          autoComplete="url"
          autoCorrect="off"
          spellCheck={false}
          value={domena}
          onChange={(e) => setDomena(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none transition-colors focus:border-accent dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
        />
        <button type="submit" className="btn-primary">
          {przycisk}
        </button>
      </form>
      <p className="mt-2.5 text-center text-xs text-gray-500 dark:text-white/50">
        {opis}
      </p>
    </div>
  );
}
