"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import OddzwonTelefon from "@/components/OddzwonTelefon";
import OknoEmail from "@/components/OknoEmail";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const NUMER = "tel:+48665466565";
const WHATSAPP = "https://wa.me/48665466565";

type Tryb = "noc" | "telefon" | "whatsapp";

/** Odbieramy 11–24 czasu polskiego. */
const pozaGodzinami = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Warsaw",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date()),
  ) < 11;

/** Komputer z myszą: link tel: zwykle nic nie robi, więc pokazujemy numer. */
const komputer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Telefon: klik dzwoni od razu, a poza godzinami pracy otwiera pole na numer.
 *  Komputer: klik w telefon albo WhatsApp pokazuje numer i pole na e-mail,
 *  WhatsApp otwiera się przy tym w przeglądarce. */
export default function TelefonPozaGodzinami() {
  const okno = useRef<HTMLDialogElement>(null);
  const [otwarte, setOtwarte] = useState(false);
  const [tryb, setTryb] = useState<Tryb>("telefon");
  const [skopiowano, setSkopiowano] = useState(false);
  const sciezka = usePathname();

  useEffect(() => {
    const naKlik = (e: MouseEvent) => {
      const cel = e.target as HTMLElement | null;
      if (!cel?.closest || okno.current?.contains(cel)) return;
      const tel = cel.closest(`a[href="${NUMER}"]`);
      const wa = cel.closest<HTMLAnchorElement>(`a[href^="${WHATSAPP}"]`);
      const mysz = komputer();
      if (wa ? !mysz : !tel || (!mysz && !pozaGodzinami())) return;
      e.preventDefault();
      if (wa) {
        const tekst = new URL(wa.href).searchParams.get("text") ?? "";
        window.open(
          `https://web.whatsapp.com/send?phone=48665466565&text=${encodeURIComponent(tekst)}`,
          "_blank",
          "noopener",
        );
      }
      setTryb(wa ? "whatsapp" : mysz ? "telefon" : "noc");
      setSkopiowano(false);
      setOtwarte(true);
      zglosZdarzenie(
        wa
          ? "numer_pokazany_whatsapp"
          : mysz
            ? "numer_pokazany_telefon"
            : "telefon_poza_godzinami",
      );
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
            {tryb === "whatsapp"
              ? "WhatsApp otwiera się w nowej karcie"
              : "Telefon odbieramy w godz. 11–24"}
          </p>
          {tryb === "whatsapp" && (
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Możesz też napisać z telefonu na ten numer:
            </p>
          )}
          {tryb !== "noc" && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="select-all whitespace-nowrap text-3xl font-bold tabular-nums">
                665 466 565
              </span>
              <button
                type="button"
                className="btn-secondary !px-3 !py-2 text-sm"
                onClick={() =>
                  navigator.clipboard
                    ?.writeText("665466565")
                    .then(() => {
                      setSkopiowano(true);
                      zglosZdarzenie("numer_skopiowany");
                    })
                    .catch(() => undefined)
                }
              >
                {skopiowano ? "Skopiowano" : "Kopiuj"}
              </button>
            </div>
          )}
          {tryb === "noc" ? (
            <>
              <p className="mb-4 mt-1 text-gray-700 dark:text-gray-300">
                Zostaw numer, oddzwonimy.
              </p>
              <OddzwonTelefon formId="poza_godzinami" zawsze />
            </>
          ) : (
            <OknoEmail skad={tryb} />
          )}
          <div className="mt-2 flex items-center justify-between text-sm">
            <a href={NUMER} className="py-2 text-accent underline">
              {tryb === "noc" ? "Zadzwoń mimo to" : "Połącz z tego komputera"}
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
