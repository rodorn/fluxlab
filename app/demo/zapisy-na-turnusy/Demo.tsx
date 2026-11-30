"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const POJEMNOSC = 40;
const CENA = 2490;
const ZALICZKA_PROC = 30;
const PLN = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

const TURNUSY = [
  { id: 1, termin: "17–24 stycznia 2027", wolne: 14 },
  { id: 2, termin: "24–31 stycznia 2027", wolne: 6 },
  { id: 3, termin: "31 stycznia–7 lutego 2027", wolne: 23 },
  { id: 4, termin: "7–14 lutego 2027", wolne: 0 },
  { id: 5, termin: "14–21 lutego 2027", wolne: 31 },
];

type Zapis = { dziecko: string; rodzic: string; mail: string; turnus: number };

export default function Demo() {
  const [wolne, setWolne] = useState<Record<number, number>>(
    Object.fromEntries(TURNUSY.map((t) => [t.id, t.wolne])),
  );
  const [wybrany, setWybrany] = useState(1);
  const [dziecko, setDziecko] = useState("");
  const [wiek, setWiek] = useState(11);
  const [rodzic, setRodzic] = useState("");
  const [mail, setMail] = useState("");
  const [zapis, setZapis] = useState<Zapis | null>(null);

  const turnus = TURNUSY.find((t) => t.id === wybrany)!;
  const zaliczka = Math.round((CENA * ZALICZKA_PROC) / 100);

  function wyslij(e: React.FormEvent) {
    e.preventDefault();
    if (wolne[wybrany] < 1) return;
    zglosZdarzenie("demo_zapis_turnus");
    setWolne((w) => ({ ...w, [wybrany]: w[wybrany] - 1 }));
    setZapis({
      dziecko: dziecko.trim() || "Ola",
      rodzic: rodzic.trim() || "Anna Kowalska",
      mail: mail.trim() || "anna@example.com",
      turnus: wybrany,
    });
  }

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base";

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: turnusy, ceny i dane są przykładowe
      </p>
      <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">Wyjazd narciarski, ferie 2027</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {PLN(CENA)} od osoby, zaliczka {ZALICZKA_PROC}% po zapisie.
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {TURNUSY.map((t) => {
          const w = wolne[t.id];
          const pelny = w === 0;
          const aktywny = t.id === wybrany;
          const kol = pelny ? "bg-gray-400" : w <= 8 ? "bg-amber-500" : "bg-emerald-500";
          return (
            <button
              key={t.id}
              type="button"
              disabled={pelny || !!zapis}
              aria-pressed={aktywny}
              onClick={() => setWybrany(t.id)}
              className={`rounded-xl border p-3 text-left transition-colors ${
                pelny
                  ? "border-gray-200 bg-gray-100 text-gray-400 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-500"
                  : aktywny
                    ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600 dark:bg-indigo-950"
                    : "border-gray-300 bg-white hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900"
              } ${zapis && !aktywny ? "opacity-60" : ""}`}
            >
              <span className="block text-sm font-bold text-gray-900 dark:text-white">Turnus {t.id}</span>
              <span className="block text-sm text-gray-600 dark:text-gray-400">{t.termin}</span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <span className={`block h-full ${kol}`} style={{ width: `${(w / POJEMNOSC) * 100}%` }} />
              </span>
              <span className="mt-1 block text-xs font-semibold text-gray-800 dark:text-gray-200">
                {pelny ? "Brak wolnych miejsc" : `${w} z ${POJEMNOSC} wolnych`}
              </span>
            </button>
          );
        })}
      </div>

      {!zapis && (
        <form onSubmit={wyslij} className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
          <p className="sm:col-span-2 text-sm font-semibold text-gray-900 dark:text-white">
            Zapis na turnus {turnus.id}: {turnus.termin}
          </p>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Imię dziecka
            <input value={dziecko} onChange={(e) => setDziecko(e.target.value)} placeholder="Ola" className={pole} />
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Wiek dziecka
            <select value={wiek} onChange={(e) => setWiek(Number(e.target.value))} className={pole}>
              {Array.from({ length: 11 }, (_, i) => i + 7).map((n) => (
                <option key={n} value={n}>
                  {n} lat
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Imię i nazwisko rodzica
            <input value={rodzic} onChange={(e) => setRodzic(e.target.value)} placeholder="Anna Kowalska" className={pole} />
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            E-mail rodzica
            <input type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="anna@example.com" className={pole} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Zapisz dziecko, zaliczka {PLN(zaliczka)}
            </button>
          </div>
        </form>
      )}

      {zapis && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-300/60 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5">
            <h3 className="font-bold text-gray-900 dark:text-white">Zapis przyjęty</h3>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {zapis.dziecko} jest zapisana(y) na turnus {zapis.turnus}. Zostało{" "}
              {wolne[zapis.turnus]} z {POJEMNOSC} miejsc.
            </p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">Zaliczka {ZALICZKA_PROC}% do zapłaty</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{PLN(zaliczka)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">z {PLN(CENA)}, reszta do dnia wyjazdu</p>
            <button
              type="button"
              onClick={() => {
                setZapis(null);
                setDziecko("");
                setRodzic("");
                setMail("");
                const nast = TURNUSY.find((t) => wolne[t.id] > 0);
                if (nast && wolne[wybrany] < 1) setWybrany(nast.id);
              }}
              className="mt-4 text-sm font-semibold text-indigo-600 dark:text-indigo-400 underline"
            >
              Zapisz kolejne dziecko
            </button>
          </div>
          <div className="rounded-xl border border-gray-300 dark:border-gray-700 p-5 text-sm text-gray-700 dark:text-gray-300">
            <p className="text-xs uppercase tracking-wide text-gray-500">Mail wysłany automatycznie do rodzica</p>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Do: {zapis.mail}</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              Temat: Zapis na turnus {zapis.turnus}, zaliczka {PLN(zaliczka)}
            </p>
            <p className="mt-3">Dzień dobry, {zapis.rodzic},</p>
            <p className="mt-2">
              zapisaliśmy {zapis.dziecko} ({wiek} lat) na turnus {zapis.turnus}, {TURNUSY[zapis.turnus - 1].termin}.
              Aby potwierdzić miejsce, wpłać zaliczkę {PLN(zaliczka)} ({ZALICZKA_PROC}% z {PLN(CENA)}).
            </p>
            <p className="mt-2">Karta uczestnika i zgoda rodzica: link do uzupełnienia przed wyjazdem.</p>
          </div>
        </div>
      )}
    </div>
  );
}
