"use client";

import { useEffect, useState } from "react";

import { zglosZdarzenie } from "@/lib/zdarzenie";

const OCENY = [
  { id: "podoba", tekst: "Podoba mi się" },
  { id: "ok", tekst: "Może być" },
  { id: "poprawic", tekst: "Do poprawy" },
] as const;

export default function WizytowkaPodglad() {
  const [tyl, setTyl] = useState(false);
  const [ocena, setOcena] = useState("");
  const [komentarz, setKomentarz] = useState("");
  const [imie, setImie] = useState("");
  const [stan, setStan] = useState<"" | "wysylam" | "dziekuje" | "blad">("");

  useEffect(() => {
    const t = window.setTimeout(() => setTyl(true), 2200);
    const t2 = window.setTimeout(() => setTyl(false), 4400);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, []);

  async function wyslij(e: React.FormEvent) {
    e.preventDefault();
    if (!ocena && !komentarz.trim()) return;
    setStan("wysylam");
    let sesja = "";
    try {
      sesja = sessionStorage.getItem("fl_sesja") ?? "";
    } catch {}
    const r = await fetch("/api/wizytowka-opinia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ocena,
        komentarz,
        imie,
        sesja,
        telefon: window.matchMedia("(max-width: 640px)").matches,
      }),
    }).catch(() => null);
    if (r?.ok) {
      zglosZdarzenie("opinia_wizytowki");
      setStan("dziekuje");
    } else setStan("blad");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => setTyl((v) => !v)}
        aria-label={tyl ? "Pokaż przód wizytówki" : "Pokaż tył wizytówki"}
        className="group block w-full [perspective:1600px]"
      >
        <div
          className="relative aspect-[2100/1392] w-full transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{ transform: tyl ? "rotateY(180deg)" : "none" }}
        >
          <img
            src="/wizytowka/przod.webp"
            alt="Przód wizytówki: Paweł Iwanek, fluxlab, strony, aplikacje, CRM i automatyzacje dla firm"
            className="absolute inset-0 h-full w-full rounded-xl shadow-[0_30px_80px_-20px_rgba(79,70,229,0.55)] ring-1 ring-white/10 [backface-visibility:hidden]"
          />
          <img
            src="/wizytowka/tyl.webp"
            alt="Tył wizytówki: kod QR do darmowych narzędzi dla firm"
            className="absolute inset-0 h-full w-full rounded-xl shadow-[0_30px_80px_-20px_rgba(79,70,229,0.55)] ring-1 ring-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          />
        </div>
      </button>
      <div className="mt-4 flex justify-center gap-2 text-sm">
        {(["Przód", "Tył"] as const).map((n, i) => (
          <button
            key={n}
            type="button"
            onClick={() => setTyl(i === 1)}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              tyl === (i === 1)
                ? "bg-accent text-white"
                : "bg-gray-100 text-gray-700 dark:bg-white/[0.06] dark:text-white/70"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      {stan === "dziekuje" ? (
        <p className="mx-auto mt-10 max-w-xl rounded-xl border border-accent/30 bg-accent/10 px-5 py-4 text-center text-gray-900 dark:text-white">
          Dziękuję, opinia dotarła.
        </p>
      ) : (
        <form onSubmit={wyslij} className="mx-auto mt-10 max-w-xl">
          <fieldset>
            <legend className="mb-3 text-center text-sm font-medium text-gray-700 dark:text-white/80">
              Jak Ci się podoba?
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {OCENY.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={ocena === o.id}
                  onClick={() => setOcena(ocena === o.id ? "" : o.id)}
                  className={`rounded-lg border px-2 py-3 text-sm transition-colors ${
                    ocena === o.id
                      ? "border-accent bg-accent text-white"
                      : "border-gray-300 bg-white text-gray-800 hover:border-accent dark:border-white/15 dark:bg-white/[0.04] dark:text-white/85"
                  }`}
                >
                  {o.tekst}
                </button>
              ))}
            </div>
          </fieldset>
          <label
            htmlFor="wiz-komentarz"
            className="mt-5 block text-sm text-gray-700 dark:text-white/80"
          >
            Komentarz (nieobowiązkowy)
          </label>
          <textarea
            id="wiz-komentarz"
            name="komentarz"
            rows={3}
            value={komentarz}
            onChange={(e) => setKomentarz(e.target.value)}
            placeholder="Co byś zmienił, co zostawił?"
            className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-accent dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
          />
          <label
            htmlFor="wiz-imie"
            className="mt-3 block text-sm text-gray-700 dark:text-white/80"
          >
            Imię (nieobowiązkowe)
          </label>
          <input
            id="wiz-imie"
            name="imie"
            value={imie}
            onChange={(e) => setImie(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-accent dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
          />
          <button
            type="submit"
            disabled={stan === "wysylam" || (!ocena && !komentarz.trim())}
            className="btn-primary mt-5 w-full disabled:opacity-50"
          >
            {stan === "wysylam" ? "Wysyłam…" : "Wyślij opinię"}
          </button>
          {stan === "blad" && (
            <p className="mt-3 text-center text-sm text-red-600 dark:text-red-400">
              Nie udało się wysłać. Spróbuj jeszcze raz za chwilę.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
