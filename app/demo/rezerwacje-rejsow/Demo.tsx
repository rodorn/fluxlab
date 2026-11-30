"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const DNI = ["pon", "wt", "śr", "czw", "pt", "sob", "ndz"];
const START_DZIEN = 14; // czerwiec 2027, poniedziałek

type Trasa = { nazwa: string; godz: string; pojemnosc: number; zajete: number[] };
const TRASY: Trasa[] = [
  { nazwa: "Rejs po Krakowie", godz: "11:00", pojemnosc: 60, zajete: [22, 31, 60, 18, 44, 57, 12] },
  { nazwa: "Rejs po Krakowie", godz: "14:00", pojemnosc: 60, zajete: [10, 25, 38, 60, 29, 33, 41] },
  { nazwa: "Rejs do Tyńca", godz: "10:00", pojemnosc: 60, zajete: [5, 14, 20, 9, 51, 60, 27] },
  { nazwa: "Wycieczka szkolna", godz: "09:00", pojemnosc: 60, zajete: [48, 53, 12, 36, 60, 0, 0] },
  { nazwa: "Wieczór panieński", godz: "19:00", pojemnosc: 30, zajete: [0, 8, 30, 12, 22, 30, 15] },
];

type Rez = { dzien: number; trasa: number; osoby: number; kontakt: string };

export default function Demo() {
  const [zajete, setZajete] = useState(TRASY.map((t) => [...t.zajete]));
  const [dzien, setDzien] = useState(0);
  const [wybor, setWybor] = useState<number | null>(null);
  const [osoby, setOsoby] = useState(12);
  const [kontakt, setKontakt] = useState("");
  const [baza, setBaza] = useState<Rez[]>([]);
  const [ostatnia, setOstatnia] = useState<Rez | null>(null);

  const wolne = (t: number, d: number) => TRASY[t].pojemnosc - zajete[t][d];
  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base";

  function rezerwuj(e: React.FormEvent) {
    e.preventDefault();
    if (wybor === null) return;
    const n = Math.min(osoby, wolne(wybor, dzien));
    if (n < 1) return;
    zglosZdarzenie("demo_rejs_rezerwacja");
    setZajete((z) => z.map((w, i) => (i === wybor ? w.map((x, j) => (j === dzien ? x + n : x)) : w)));
    const r = { dzien, trasa: wybor, osoby: n, kontakt: kontakt.trim() || "Szkoła Podstawowa nr 12 (przykład)" };
    setBaza((b) => [r, ...b]);
    setOstatnia(r);
    setWybor(null);
  }

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: trasy, godziny i dane są przykładowe
      </p>
      <p className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">Wybierz dzień: czerwiec 2027</p>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs">
        {DNI.map((d, i) => {
          const nr = START_DZIEN + i;
          const aktywny = i === dzien;
          const lacznie = TRASY.reduce((s, t, k) => s + (t.pojemnosc - zajete[k][i]), 0);
          return (
            <button
              key={d}
              type="button"
              aria-pressed={aktywny}
              onClick={() => {
                setDzien(i);
                setWybor(null);
              }}
              className={`rounded-lg border px-0.5 py-1.5 transition-colors ${
                aktywny
                  ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600 dark:bg-indigo-950"
                  : "border-gray-300 bg-white hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900"
              }`}
            >
              <span className="block text-gray-500 dark:text-gray-400">{d}</span>
              <span className="block text-sm font-bold text-gray-900 dark:text-white">{nr}</span>
              <span className="block text-[10px] text-gray-600 dark:text-gray-400">{lacznie} wolnych</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2" aria-live="polite">
        {TRASY.map((t, k) => {
          const w = wolne(k, dzien);
          const pelny = w === 0;
          const kol = pelny ? "bg-gray-400" : w <= t.pojemnosc * 0.2 ? "bg-amber-500" : "bg-emerald-500";
          const aktywny = wybor === k;
          return (
            <li key={`${t.nazwa}${t.godz}`}>
              <button
                type="button"
                disabled={pelny}
                aria-pressed={aktywny}
                onClick={() => {
                  setWybor(k);
                  setOstatnia(null);
                  setOsoby(Math.min(12, w));
                }}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${
                  pelny
                    ? "border-gray-200 bg-gray-100 text-gray-400 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-500"
                    : aktywny
                      ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600 dark:bg-indigo-950"
                      : "border-gray-300 bg-white hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-gray-900 dark:text-white">{t.nazwa}</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{t.godz}</span>
                </span>
                <span className="mt-2 block h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <span className={`block h-full ${kol}`} style={{ width: `${(w / t.pojemnosc) * 100}%` }} />
                </span>
                <span className="mt-1 block text-xs font-semibold text-gray-800 dark:text-gray-200">
                  {pelny ? "Statek pełny" : `${w} z ${t.pojemnosc} miejsc wolnych`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {wybor !== null && (
        <form onSubmit={rezerwuj} className="mt-6 grid gap-4 sm:grid-cols-2">
          <p className="sm:col-span-2 text-sm font-semibold text-gray-900 dark:text-white">
            Rezerwacja grupowa: {TRASY[wybor].nazwa}, {START_DZIEN + dzien} czerwca, {TRASY[wybor].godz}
          </p>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Liczba osób (do {wolne(wybor, dzien)})
            <input
              type="number"
              min={1}
              max={wolne(wybor, dzien)}
              value={osoby}
              onChange={(e) => setOsoby(Math.max(1, Math.min(wolne(wybor, dzien), Number(e.target.value) || 1)))}
              className={pole}
            />
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Grupa / kontakt
            <input value={kontakt} onChange={(e) => setKontakt(e.target.value)} placeholder="Klasa 5b, Anna Kowalska" className={pole} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Zarezerwuj dla {osoby} osób
            </button>
          </div>
        </form>
      )}

      {ostatnia && (
        <p className="mt-6 rounded-xl border border-emerald-300/60 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 text-sm font-semibold text-gray-900 dark:text-white">
          Trafiło do bazy: rezerwacja {ostatnia.osoby} osób, {TRASY[ostatnia.trasa].nazwa}, {START_DZIEN + ostatnia.dzien} czerwca. Licznik
          miejsc na statku zmniejszył się od razu.
        </p>
      )}

      <div className="mt-6">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">Baza rezerwacji (widok obsługi)</h3>
        {baza.length === 0 ? (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Pusto. Zarezerwuj rejs, a wpis pojawi się tutaj.</p>
        ) : (
          <ul className="mt-2 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
            {baza.map((r, i) => (
              <li key={i} className="rounded-lg bg-gray-100 dark:bg-gray-900 px-3 py-2">
                {START_DZIEN + r.dzien} czerwca {TRASY[r.trasa].godz}, {TRASY[r.trasa].nazwa}: {r.osoby} osób, {r.kontakt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
