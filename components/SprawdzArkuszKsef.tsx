"use client";

import { useRef, useState } from "react";
import {
  sprawdzArkusz,
  wczytajArkusz,
  type WynikArkusza,
} from "@/lib/arkusz-ksef";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import PobierzXmlKsef from "./PobierzXmlKsef";

/** Przykład do pokazania na stronie. Do pobrania dajemy pusty arkusz, żeby przykładowe faktury nie trafiły do KSeF. */
const WZOR = "/pobierz/szablon-faktur-ksef.csv";
const SZABLON = "/pobierz/szablon-faktur-ksef.xlsx";

const zl = (n: number) => {
  const [c, g] = n.toFixed(2).split(".");
  return `${c.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")},${g}\u00a0zł`;
};
const faktur = (n: number) =>
  n === 1
    ? "1 faktura"
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
      ? `${n} faktury`
      : `${n} faktur`;

/** Darmowe sprawdzenie arkusza przed zapisem: klient widzi swoje faktury i błędy. */
export default function SprawdzArkuszKsef() {
  const [nazwa, setNazwa] = useState("");
  const [zPrzykladu, setZPrzykladu] = useState(false);
  const [wynik, setWynik] = useState<WynikArkusza | null>(null);
  const [blad, setBlad] = useState("");
  const [nad, setNad] = useState(false);
  const pole = useRef<HTMLInputElement>(null);

  async function wczytaj(plik: File, przyklad = false) {
    zglosZdarzenie(przyklad ? "arkusz_ksef_przyklad" : "arkusz_ksef_plik");
    setBlad("");
    setWynik(null);
    setZPrzykladu(przyklad);
    setNazwa(przyklad ? "Przykład z naszego wzoru" : plik.name);
    try {
      const w = sprawdzArkusz(await wczytajArkusz(plik), { przyklad });
      setWynik(w);
      if (!przyklad)
        zglosZdarzenie(w.bledy.length ? "arkusz_ksef_bledy" : "arkusz_ksef_ok");
    } catch (e) {
      setBlad(
        e instanceof Error && /^(To|Nie|Przyj)/.test(e.message)
          ? e.message
          : "Nie udało się odczytać pliku. Zapisz go jako .xlsx albo .csv i spróbuj ponownie.",
      );
    }
  }

  async function przyklad() {
    try {
      const r = await fetch(WZOR);
      if (!r.ok) throw new Error();
      await wczytaj(new File([await r.blob()], "wzor.csv"), true);
    } catch {
      setBlad("Nie udało się wczytać przykładu. Spróbuj ponownie za chwilę.");
    }
  }

  const razem = wynik?.faktury.reduce((s, f) => s + f.brutto, 0) ?? 0;
  const ok = wynik && !wynik.bledy.length;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź arkusz i pobierz XML do KSeF za darmo
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Zobaczysz, które wiersze trzeba poprawić, a z gotowego arkusza
        pobierzesz pliki XML FA(3). Plik zostaje w Twojej przeglądarce, niczego
        nie wysyłamy.
      </p>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setNad(true);
        }}
        onDragLeave={() => setNad(false)}
        onDrop={(e) => {
          e.preventDefault();
          setNad(false);
          const p = e.dataTransfer.files[0];
          if (p) wczytaj(p);
        }}
        className={`mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors focus-within:border-accent hover:border-accent ${
          nad
            ? "border-accent bg-accent/10"
            : "border-gray-300 dark:border-gray-600"
        }`}
      >
        <span className="font-semibold text-accent">
          Wybierz plik z fakturami
        </span>
        <span className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          Excel (.xlsx) albo CSV
        </span>
        <input
          ref={pole}
          type="file"
          accept=".xlsx,.csv"
          className="sr-only"
          onChange={(e) => {
            const p = e.target.files?.[0];
            if (p) wczytaj(p);
            e.target.value = "";
          }}
        />
      </label>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <button
          type="button"
          onClick={przyklad}
          className="font-semibold text-accent underline underline-offset-2"
        >
          Pokaż na przykładzie
        </button>
        <a
          href={SZABLON}
          download
          onClick={() => zglosZdarzenie("arkusz_ksef_wzor")}
          className="font-semibold text-accent underline underline-offset-2"
        >
          Pobierz szablon Excel
        </a>
      </p>

      <div aria-live="polite">
        {blad && (
          <p
            role="alert"
            className="mt-4 text-sm text-red-700 dark:text-red-400"
          >
            {blad}
          </p>
        )}
        {wynik && (
          <div className="mt-5 border-t border-gray-200 pt-4 dark:border-gray-700">
            <p
              data-prywatne=""
              className="text-xs text-gray-600 dark:text-gray-400"
            >
              {nazwa}
            </p>
            {wynik.pominiete.length > 0 && (
              <p
                data-prywatne=""
                className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
              >
                Tych kolumn nie rozpoznajemy i nie trafią na fakturę:{" "}
                {wynik.pominiete.map((k) => `„${k}”`).join(", ")}. Jeśli są
                potrzebne, nazwij je jak we wzorze, np. termin_platnosci.
              </p>
            )}
            {ok ? (
              <>
                <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                  Plik jest gotowy: {faktur(wynik.faktury.length)} na{" "}
                  {zl(razem)} brutto
                </p>
                <ul
                  data-prywatne=""
                  className="mt-3 divide-y divide-gray-200 text-sm dark:divide-gray-700"
                >
                  {wynik.faktury.slice(0, 8).map((f) => (
                    <li
                      key={f.numer}
                      className="flex items-baseline justify-between gap-3 py-2"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-gray-900 dark:text-white">
                          {f.numer}
                        </span>
                        <span className="block truncate text-gray-600 dark:text-gray-400">
                          {f.nabywca}, pozycji: {f.pozycji}
                          {f.szczegoly.fp && ", do paragonu (FP)"}
                        </span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-gray-900 dark:text-white">
                        {zl(f.brutto)}
                      </span>
                    </li>
                  ))}
                </ul>
                {wynik.faktury.length > 8 && (
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    i jeszcze {faktur(wynik.faktury.length - 8)}
                  </p>
                )}
                <a
                  href="#cennik"
                  data-cta="arkusz_ksef_start"
                  className="btn-primary mt-4 w-full text-center sm:w-auto"
                >
                  Wystawiaj tak w KSeF, 14 dni za darmo
                </a>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                  Sprawdzamy układ pliku, nie poprawność NIP w rejestrze. KSeF
                  kontroluje faktury jeszcze raz przy przyjęciu.
                </p>
                {!zPrzykladu && <PobierzXmlKsef faktury={wynik.faktury} />}
              </>
            ) : (
              <>
                <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                  Do poprawy: {wynik.bledy.length}
                </p>
                <ul
                  data-prywatne=""
                  className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-800 dark:text-gray-200"
                >
                  {wynik.bledy.slice(0, 12).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {wynik.bledy.length > 12 && (
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Pokazujemy pierwsze 12.
                  </p>
                )}
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                  Przy takim pliku automat nie wystawi żadnej faktury. Popraw
                  wiersze i wybierz plik jeszcze raz. Kolumny są we{" "}
                  <a href={SZABLON} download className="text-accent underline">
                    wzorze arkusza
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
