"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import KontaktBezAI from "@/components/KontaktBezAI";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Dane = { error: string; tresc: string };

/** Okno z polem kontaktu, gdy narzędzie z AI wyczerpało limit dobowy albo ma przerwę (lib/ai-fetch). */
export default function OknoLimituAI() {
  const okno = useRef<HTMLDialogElement>(null);
  const [d, setD] = useState<Dane | null>(null);
  const sciezka = usePathname();

  useEffect(() => {
    const h = (e: Event) => {
      setD((e as CustomEvent<Dane>).detail);
      zglosZdarzenie("limit_ai_okno");
    };
    window.addEventListener("fluxlab:limit-ai", h);
    return () => window.removeEventListener("fluxlab:limit-ai", h);
  }, []);

  useEffect(() => {
    if (d && !okno.current?.open) okno.current?.showModal();
  }, [d]);

  useEffect(() => {
    okno.current?.close();
  }, [sciezka]);

  return (
    <dialog
      ref={okno}
      aria-labelledby="limit-ai-tytul"
      onClose={() => setD(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) okno.current?.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    >
      {d && (
        <div className="py-5">
          <p id="limit-ai-tytul" className="px-4 pb-4 text-lg font-bold">
            {d.error}
          </p>
          <KontaktBezAI
            id="limit-ai-kontakt"
            naglowek="E-mail albo telefon"
            wiadomosc={`Narzędzie AI na stronie odmówiło (limit albo przerwa).${d.tresc ? ` Klient wpisał: ${d.tresc}` : ""}`}
            notka={d.tresc ? "Dołączymy to, co wpisujesz w narzędziu." : "Odpisujemy w godz. 11–24."}
            typ="limit_ai"
          />
          <div className="px-4 text-right text-sm">
            <button
              type="button"
              onClick={() => okno.current?.close()}
              className="py-2 text-gray-700 underline dark:text-gray-300"
            >
              Zamknij
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
