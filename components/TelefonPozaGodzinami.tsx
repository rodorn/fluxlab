"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import OddzwonTelefon from "@/components/OddzwonTelefon";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const NUMER = "tel:+48665466565";

/** Odbieramy 11–24 czasu polskiego. */
const pozaGodzinami = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Warsaw",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date()),
  ) < 11;

/** Kliknięcie numeru poza godzinami pracy otwiera okno z polem na numer
 *  zamiast połączenia, którego nikt nie odbierze. */
export default function TelefonPozaGodzinami() {
  const okno = useRef<HTMLDialogElement>(null);
  const [otwarte, setOtwarte] = useState(false);
  const sciezka = usePathname();

  useEffect(() => {
    const naKlik = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.(`a[href="${NUMER}"]`);
      if (!a || okno.current?.contains(a) || !pozaGodzinami()) return;
      e.preventDefault();
      setOtwarte(true);
      zglosZdarzenie("telefon_poza_godzinami");
    };
    document.addEventListener("click", naKlik, true);
    return () => document.removeEventListener("click", naKlik, true);
  }, []);

  useEffect(() => {
    if (otwarte) okno.current?.showModal();
  }, [otwarte]);

  useEffect(() => {
    okno.current?.close();
  }, [sciezka]);

  return (
    <dialog
      ref={okno}
      aria-labelledby="poza-godzinami-tytul"
      onClose={() => setOtwarte(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) okno.current?.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/60 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    >
      {otwarte && (
        <div className="p-5">
          <p id="poza-godzinami-tytul" className="text-lg font-bold">
            Telefon odbieramy w godz. 11–24
          </p>
          <p className="mb-4 mt-1 text-gray-700 dark:text-gray-300">
            Zostaw numer, oddzwonimy.
          </p>
          <OddzwonTelefon formId="poza_godzinami" zawsze />
          <div className="flex items-center justify-between text-sm">
            <a href={NUMER} className="py-2 text-accent underline">
              Zadzwoń mimo to
            </a>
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
