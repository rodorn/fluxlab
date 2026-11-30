"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const ETAPY = ["Nowe", "Telefon", "Rozmowa", "Skierowany"] as const;
const STANOWISKA = ["Magazynier", "Operator wózka widłowego", "Pracownik produkcji", "Kierowca kat. B", "Pakowacz"];
const DOSTEPNOSC = ["od zaraz", "od przyszłego tygodnia", "za 2 tygodnie", "za miesiąc"];

type Kand = {
  id: number;
  imie: string;
  stanowisko: string;
  dostepnosc: string;
  etap: number;
  oddzwon?: string;
  koniec?: number; // dni do końca umowy lub zezwolenia na pracę
};

const START: Kand[] = [
  { id: 1, imie: "Marek N.", stanowisko: "Magazynier", dostepnosc: "od zaraz", etap: 0, oddzwon: "dziś do 16:00" },
  { id: 2, imie: "Olena K.", stanowisko: "Pakowacz", dostepnosc: "od przyszłego tygodnia", etap: 1, oddzwon: "jutro 10:00", koniec: 11 },
  { id: 3, imie: "Piotr W.", stanowisko: "Operator wózka widłowego", dostepnosc: "za 2 tygodnie", etap: 2 },
  { id: 4, imie: "Anna S.", stanowisko: "Pracownik produkcji", dostepnosc: "od zaraz", etap: 3, koniec: 14 },
  { id: 5, imie: "Jan T.", stanowisko: "Kierowca kat. B", dostepnosc: "za miesiąc", etap: 1, oddzwon: "za 2 dni" },
];

export default function Demo() {
  const [widok, setWidok] = useState<"kandydat" | "rekruter">("kandydat");
  const [lista, setLista] = useState<Kand[]>(START);
  const [imie, setImie] = useState("");
  const [tel, setTel] = useState("");
  const [stan, setStan] = useState(STANOWISKA[0]);
  const [dost, setDost] = useState(DOSTEPNOSC[0]);
  const [wyslano, setWyslano] = useState(false);

  const alerty = lista.filter((k) => k.koniec !== undefined && k.koniec <= 14);

  function wyslij(e: React.FormEvent) {
    e.preventDefault();
    zglosZdarzenie("demo_kandydat_zgloszenie");
    setLista((l) => [
      {
        id: Date.now(),
        imie: imie.trim() || "Nowy kandydat",
        stanowisko: stan,
        dostepnosc: dost,
        etap: 0,
        oddzwon: "dziś (nowe zgłoszenie)",
      },
      ...l,
    ]);
    setWyslano(true);
  }

  function dalej(id: number) {
    setLista((l) => l.map((k) => (k.id === id && k.etap < ETAPY.length - 1 ? { ...k, etap: k.etap + 1, oddzwon: undefined } : k)));
  }

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base";

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: kandydaci i oferty są przykładowi
      </p>
      <div role="tablist" className="mt-4 inline-flex rounded-xl border border-gray-300 dark:border-gray-700 p-1 text-sm font-semibold">
        {(["kandydat", "rekruter"] as const).map((w) => (
          <button
            key={w}
            type="button"
            role="tab"
            aria-selected={widok === w}
            onClick={() => setWidok(w)}
            className={`rounded-lg px-4 py-2 ${
              widok === w ? "bg-indigo-600 text-white" : "text-gray-700 dark:text-gray-300"
            }`}
          >
            {w === "kandydat" ? "Widok kandydata" : `Widok rekrutera (${lista.length})`}
          </button>
        ))}
      </div>

      {widok === "kandydat" && (
        <div className="mt-5">
          {wyslano ? (
            <div className="rounded-xl border border-emerald-300/60 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5">
              <h3 className="font-bold text-gray-900 dark:text-white">Zgłoszenie wysłane</h3>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Rekruter zadzwoni do Ciebie najbliższego dnia roboczego. Zgłoszenie jest już na jego tablicy.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setWidok("rekruter")}
                  className="btn-primary"
                >
                  Zobacz je na tablicy rekrutera
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWyslano(false);
                    setImie("");
                    setTel("");
                  }}
                  className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 underline"
                >
                  Wyślij kolejne
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={wyslij} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                Imię i nazwisko
                <input value={imie} onChange={(e) => setImie(e.target.value)} placeholder="Jan Kowalski" className={pole} />
              </label>
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                Telefon
                <input type="tel" value={tel} onChange={(e) => setTel(e.target.value)} placeholder="500 000 000" className={pole} />
              </label>
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                Stanowisko
                <select value={stan} onChange={(e) => setStan(e.target.value)} className={pole}>
                  {STANOWISKA.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                Dostępność
                <select value={dost} onChange={(e) => setDost(e.target.value)} className={pole}>
                  {DOSTEPNOSC.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Wyślij zgłoszenie
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {widok === "rekruter" && (
        <div className="mt-5">
          {alerty.length > 0 && (
            <div className="rounded-xl border border-red-300/70 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-4 text-sm text-gray-900 dark:text-white">
              <p className="font-bold">Koniec umowy lub zezwolenia na pracę w ciągu 14 dni</p>
              <ul className="mt-1 list-disc pl-5">
                {alerty.map((k) => (
                  <li key={k.id}>
                    {k.imie}: za {k.koniec} dni ({k.stanowisko})
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {ETAPY.map((e, i) => (
              <div key={e} className="rounded-xl bg-gray-100 dark:bg-gray-900 p-2.5">
                <p className="px-1 pb-2 text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                  {e} ({lista.filter((k) => k.etap === i).length})
                </p>
                <ul className="space-y-2">
                  {lista
                    .filter((k) => k.etap === i)
                    .map((k) => (
                      <li key={k.id} className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm">
                        <p className="font-bold text-gray-900 dark:text-white">{k.imie}</p>
                        <p className="text-gray-600 dark:text-gray-400">{k.stanowisko}, {k.dostepnosc}</p>
                        {k.oddzwon && (
                          <p className="mt-1 font-semibold text-amber-700 dark:text-amber-300">Oddzwoń: {k.oddzwon}</p>
                        )}
                        {k.koniec !== undefined && k.koniec <= 14 && (
                          <p className="mt-1 font-semibold text-red-700 dark:text-red-400">Dokument ważny jeszcze {k.koniec} dni</p>
                        )}
                        {i < ETAPY.length - 1 && (
                          <button
                            type="button"
                            onClick={() => dalej(k.id)}
                            className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 underline"
                          >
                            Przenieś do: {ETAPY[i + 1]}
                          </button>
                        )}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
