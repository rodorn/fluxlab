"use client";

import { useEffect, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Zakladka = "strona" | "reklamy" | "budzet";

const zl = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`;

const FRAZY = [
  ["doniczka z czujnikiem wilgotności", "1,10 zł"],
  ["inteligentna doniczka", "0,90 zł"],
  ["czujnik wilgotności gleby do kwiatów", "0,80 zł"],
  ["doniczka samonawadniająca", "1,20 zł"],
  ["prezent dla miłośnika roślin", "0,70 zł"],
  ["jak często podlewać monsterę", "0,40 zł"],
];

const PLAN = [
  [
    "Tydzień 1",
    "Strona produktu, pomiar sprzedaży, kampania w wyszukiwarce Google i na Instagramie. Test 3 reklam.",
  ],
  [
    "Tydzień 2",
    "Wyłączamy reklamy, które nie sprzedają. Kampania Zakupy Google ze zdjęciem i ceną.",
  ],
  [
    "Tydzień 3",
    "Ponowne docieranie do osób, które były na stronie i nie kupiły. Film z powiadomieniem na telefonie.",
  ],
  [
    "Tydzień 4",
    "Budżet przeniesiony na kanał z najniższym kosztem sprzedaży. Raport i plan na kolejny miesiąc.",
  ],
];

function Doniczka({ mala = false }: { mala?: boolean }) {
  const s = mala ? 56 : 120;
  return (
    <svg width={s} height={s} viewBox="0 0 120 120" aria-hidden>
      <path d="M60 58 C40 40 38 20 52 12 C58 26 62 40 60 58Z" fill="#4ade80" />
      <path d="M60 58 C78 38 92 30 100 36 C88 46 76 54 60 58Z" fill="#22c55e" />
      <path d="M60 58 C48 46 30 44 22 50 C34 58 48 60 60 58Z" fill="#16a34a" />
      <rect x="30" y="58" width="60" height="10" rx="3" fill="#e5e7eb" />
      <path d="M34 68 H86 L80 108 H40Z" fill="#f3f4f6" stroke="#d1d5db" />
      <circle cx="60" cy="86" r="6" fill="#38bdf8" />
      <circle
        cx="60"
        cy="86"
        r="10"
        fill="none"
        stroke="#38bdf8"
        strokeOpacity=".4"
      />
    </svg>
  );
}

export default function DemoKampanii() {
  const [zakladka, setZakladka] = useState<Zakladka>("strona");
  const [budzet, setBudzet] = useState(50);
  const [cena, setCena] = useState(149);
  const [konwersja, setKonwersja] = useState(0.02);
  const [marza, setMarza] = useState(60);

  useEffect(() => {
    zglosZdarzenie("demo_kampania_wejscie");
  }, []);

  const zmien = (z: Zakladka) => {
    setZakladka(z);
    zglosZdarzenie(`demo_kampania_${z}`);
  };

  const sredniCpc = 0.85;
  const miesiac = budzet * 30;
  const klikniecia = miesiac / sredniCpc;
  const sprzedaz = klikniecia * konwersja;
  const przychod = sprzedaz * cena;
  const kosztSprzedazy = sprzedaz > 0 ? miesiac / sprzedaz : 0;
  const zysk = sprzedaz * marza - miesiac;

  const przycisk = (aktywny: boolean) =>
    `px-4 py-2 rounded-full text-sm font-medium border transition ${
      aktywny
        ? "bg-emerald-700 text-white border-emerald-700"
        : "bg-white dark:bg-gray-900 border-emerald-200 dark:border-emerald-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
    }`;

  return (
    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-gray-950 p-4 sm:p-6">
      <div className="flex flex-wrap gap-2 mb-5" role="tablist">
        {(
          [
            ["strona", "Strona produktu"],
            ["reklamy", "Reklamy"],
            ["budzet", "Budżet i plan"],
          ] as [Zakladka, string][]
        ).map(([z, n]) => (
          <button
            key={z}
            type="button"
            role="tab"
            aria-selected={zakladka === z}
            onClick={() => zmien(z)}
            className={przycisk(zakladka === z)}
          >
            {n}
          </button>
        ))}
      </div>

      {zakladka === "strona" && (
        <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-100 dark:border-gray-800">
            twojadoniczka.pl
          </div>
          <div className="grid md:grid-cols-2 gap-6 p-6 items-center">
            <div className="flex justify-center bg-emerald-50 dark:bg-emerald-950/30 rounded-xl py-8">
              <Doniczka />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-emerald-700 font-semibold">
                Nowość
              </p>
              <h3 className="mt-1 text-2xl font-bold">
                Doniczka, która sama powie, kiedy podlać
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Czujnik mierzy wilgotność ziemi i wysyła powiadomienie na
                telefon, zanim roślina zacznie więdnąć.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>✓ Koniec z przelanymi i przesuszonymi roślinami</li>
                <li>✓ Bateria na 6 miesięcy, bez kabli</li>
                <li>✓ Działa z każdą rośliną doniczkową</li>
              </ul>
              <p className="mt-4 text-3xl font-bold">{zl(cena)}</p>
              <button
                type="button"
                className="btn-primary mt-3 w-full sm:w-auto"
                onClick={() => zglosZdarzenie("demo_kampania_kup")}
              >
                Kup z dostawą jutro
              </button>
              <p className="mt-2 text-xs text-gray-500">
                Zwrot do 30 dni · BLIK · darmowa dostawa od 199 zł
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 px-6 pb-6 text-sm">
            {[
              ["„Pierwszy raz monstera przeżyła mój urlop.”", "Kasia, Łódź"],
              ["„Prezent dla mamy, zachwycona.”", "Tomek, Warszawa"],
              ["„Aplikacja prosta, bez rejestracji.”", "Ola, Kraków"],
            ].map(([t, a]) => (
              <div
                key={a}
                className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3"
              >
                <p>{t}</p>
                <p className="mt-1 text-xs text-gray-500">{a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {zakladka === "reklamy" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <p className="text-sm font-semibold">Wyszukiwarka Google</p>
            {[
              [
                "Doniczka z Czujnikiem Wilgotności | Powiadomi, Kiedy Podlać",
                "Koniec z przelanymi roślinami. Bateria na 6 miesięcy. Dostawa jutro, zwrot do 30 dni.",
              ],
              [
                "Inteligentna Doniczka od 149 zł | Prezent dla Miłośnika Roślin",
                "Czujnik wilgotności i powiadomienia na telefon. Działa z każdą rośliną. Zamów dziś.",
              ],
            ].map(([t, o]) => (
              <div
                key={t}
                className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4"
              >
                <p className="text-xs text-gray-500">
                  <b className="text-gray-700 dark:text-gray-300">
                    Sponsorowane
                  </b>{" "}
                  · twojadoniczka.pl
                </p>
                <p className="mt-1 text-blue-700 dark:text-blue-400 text-lg leading-snug">
                  {t}
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {o}
                </p>
              </div>
            ))}
            <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
              <p className="text-sm font-semibold mb-2">
                Frazy i szacowany koszt kliknięcia
              </p>
              <ul className="text-sm space-y-1">
                {FRAZY.map(([f, c]) => (
                  <li key={f} className="flex justify-between gap-3">
                    <span>{f}</span>
                    <span className="text-gray-500 whitespace-nowrap">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold mb-3">Instagram i Facebook</p>
            <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 max-w-sm">
              <div className="flex items-center gap-2 p-3">
                <div className="w-8 h-8 rounded-full bg-emerald-600" />
                <div className="text-sm">
                  <b>twojadoniczka</b>
                  <p className="text-xs text-gray-500">Sponsorowane</p>
                </div>
              </div>
              <div className="relative aspect-square bg-gradient-to-br from-emerald-100 to-sky-100 dark:from-emerald-950 dark:to-sky-950 flex items-center justify-center">
                <Doniczka />
                <div className="absolute top-4 right-4 rounded-xl bg-white/95 dark:bg-gray-800/95 shadow px-3 py-2 text-xs max-w-[60%]">
                  <b>Monstera</b>
                  <p>Wilgotność 18%. Czas podlać.</p>
                </div>
              </div>
              <div className="p-3 text-sm">
                <p>
                  <b>twojadoniczka</b> Twoja roślina napisze, kiedy ma
                  pragnienie. 🌿
                </p>
                <button
                  type="button"
                  className="mt-3 w-full rounded-lg bg-blue-600 text-white py-2 font-medium"
                  onClick={() => zglosZdarzenie("demo_kampania_reklama_ig")}
                >
                  Kup teraz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {zakladka === "budzet" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 space-y-4 text-sm">
            <label className="block">
              <span className="flex justify-between">
                <span>Budżet reklamowy dziennie</span>
                <b>{zl(budzet)}</b>
              </span>
              <input
                type="range"
                min={20}
                max={300}
                step={10}
                value={budzet}
                onChange={(e) => setBudzet(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
            </label>
            <label className="block">
              <span className="flex justify-between">
                <span>Cena doniczki</span>
                <b>{zl(cena)}</b>
              </span>
              <input
                type="range"
                min={79}
                max={399}
                step={10}
                value={cena}
                onChange={(e) => setCena(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
            </label>
            <label className="block">
              <span className="flex justify-between">
                <span>Zarobek na jednej sztuce</span>
                <b>{zl(marza)}</b>
              </span>
              <input
                type="range"
                min={10}
                max={200}
                step={5}
                value={marza}
                onChange={(e) => setMarza(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
            </label>
            <div>
              <p className="mb-1">Ile osób na 100 odwiedzin kupuje</p>
              <div className="flex gap-2">
                {[
                  [0.01, "1 (ostrożnie)"],
                  [0.02, "2 (typowo)"],
                  [0.03, "3 (dobrze)"],
                ].map(([k, n]) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setKonwersja(k as number)}
                    className={`flex-1 px-2 py-1.5 rounded-lg border ${
                      konwersja === k
                        ? "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-600"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-sm">
            <p className="font-semibold mb-3">Szacunek na miesiąc</p>
            <dl className="grid grid-cols-2 gap-3">
              {[
                ["Wydatek na reklamy", zl(miesiac)],
                [
                  "Odwiedziny strony",
                  Math.round(klikniecia).toLocaleString("pl-PL"),
                ],
                [
                  "Sprzedane sztuki",
                  Math.round(sprzedaz).toLocaleString("pl-PL"),
                ],
                ["Przychód", zl(przychod)],
                ["Koszt jednej sprzedaży", zl(kosztSprzedazy)],
                ["Zysk po reklamach", zl(zysk)],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3"
                >
                  <dt className="text-xs text-gray-500">{k}</dt>
                  <dd
                    className={`text-lg font-semibold ${k === "Zysk po reklamach" ? (zysk >= 0 ? "text-emerald-700" : "text-rose-600") : ""}`}
                  >
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-gray-500">
              Średni koszt kliknięcia {sredniCpc.toFixed(2).replace(".", ",")}{" "}
              zł dla Google i Instagrama razem. Po pierwszym tygodniu
              podmieniamy szacunki na liczby z kampanii.
            </p>
          </div>
          <div className="md:col-span-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-sm">
            <p className="font-semibold mb-3">Plan na 4 tygodnie</p>
            <ol className="space-y-2">
              {PLAN.map(([t, o]) => (
                <li key={t} className="flex gap-3">
                  <b className="w-20 shrink-0 text-emerald-700">{t}</b>
                  <span>{o}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
