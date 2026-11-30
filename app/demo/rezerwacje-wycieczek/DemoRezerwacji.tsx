"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const MIEJSCA_START = 12;
const CENA_OSOBY = 4290;
const ZALICZKA_PROC = 30;
const PLN = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

type Krok = "wybor" | "potwierdzenie" | "dokumenty" | "wyslane";

export default function DemoRezerwacji() {
  const [wolne, setWolne] = useState(MIEJSCA_START);
  const [osoby, setOsoby] = useState(2);
  const [imie, setImie] = useState("");
  const [mail, setMail] = useState("");
  const [krok, setKrok] = useState<Krok>("wybor");
  const [numer, setNumer] = useState("");
  const [rez, setRez] = useState({ osoby: 0, imie: "" });

  const kwota = rez.osoby * CENA_OSOBY;
  const zaliczka = Math.round((kwota * ZALICZKA_PROC) / 100);
  const maxOsob = Math.min(4, wolne);

  function zarezerwuj(e: React.FormEvent) {
    e.preventDefault();
    if (osoby > wolne) return;
    zglosZdarzenie("demo_rezerwacja");
    setWolne((w) => w - osoby);
    setRez({ osoby, imie: imie.trim() || "Jan Kowalski" });
    setNumer(`DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
    setKrok("potwierdzenie");
  }

  function dalej(nast: Krok, zdarzenie: string) {
    zglosZdarzenie(zdarzenie);
    setKrok(nast);
  }

  function od_nowa() {
    setKrok("wybor");
    setOsoby(Math.min(2, Math.max(1, wolne)));
  }

  const procent = Math.round((wolne / MIEJSCA_START) * 100);

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: wycieczka, ceny i dane są przykładowe
      </p>
      <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
        Przykładowa wycieczka: Lizbona i Sintra, 7 dni
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {PLN(CENA_OSOBY)} od osoby, zaliczka {ZALICZKA_PROC}% po rezerwacji.
      </p>

      <div className="mt-5" aria-live="polite">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold text-gray-900 dark:text-white">
            {wolne > 0 ? `Wolne miejsca: ${wolne} z ${MIEJSCA_START}` : "Brak wolnych miejsc"}
          </span>
          {wolne > 0 && wolne <= 4 && (
            <span className="text-amber-700 dark:text-amber-300">Ostatnie miejsca</span>
          )}
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${procent}%` }}
          />
        </div>
      </div>

      {krok === "wybor" && wolne > 0 && (
        <form onSubmit={zarezerwuj} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Imię i nazwisko
            <input
              value={imie}
              onChange={(e) => setImie(e.target.value)}
              placeholder="Jan Kowalski"
              className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
            />
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            E-mail
            <input
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              placeholder="jan@example.com"
              className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
            />
          </label>
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            Liczba osób
            <select
              value={Math.min(osoby, maxOsob)}
              onChange={(e) => setOsoby(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
            >
              {Array.from({ length: maxOsob }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Zarezerwuj, {PLN(Math.min(osoby, maxOsob) * CENA_OSOBY)}
            </button>
          </div>
        </form>
      )}

      {krok === "wybor" && wolne === 0 && (
        <div className="mt-6">
          <p className="text-gray-700 dark:text-gray-300">Wycieczka wyprzedana.</p>
          <button
            type="button"
            onClick={() => {
              setWolne(MIEJSCA_START);
              od_nowa();
            }}
            className="mt-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400 underline"
          >
            Zacznij demo od nowa
          </button>
        </div>
      )}

      {krok === "potwierdzenie" && (
        <div className="mt-6 rounded-xl border border-emerald-300/60 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Rezerwacja przyjęta, numer {numer}
          </h3>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            {rez.imie}, zarezerwowano {rez.osoby} {rez.osoby === 1 ? "miejsce" : "miejsca"}. Zostało {wolne} z {MIEJSCA_START}.
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-gray-600 dark:text-gray-400">Cena łącznie</dt>
            <dd className="font-semibold text-gray-900 dark:text-white">{PLN(kwota)}</dd>
            <dt className="text-gray-600 dark:text-gray-400">Zaliczka ({ZALICZKA_PROC}%) do wpłaty</dt>
            <dd className="font-semibold text-gray-900 dark:text-white">{PLN(zaliczka)}</dd>
          </dl>
          <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
            W tej chwili system wysyła klientowi mail z prośbą o dokumenty i kwotą zaliczki.
          </p>
          <button type="button" onClick={() => dalej("dokumenty", "demo_mail")} className="btn-primary mt-4">
            Zobacz ten mail
          </button>
        </div>
      )}

      {krok === "dokumenty" && (
        <div className="mt-6">
          <div className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 p-5 text-sm">
            <p className="text-xs text-gray-500">Od: biuro@twoje-biuro.pl (przykład)</p>
            <p className="text-xs text-gray-500">Temat: Rezerwacja {numer}: dokumenty i zaliczka</p>
            <p className="mt-3 text-gray-800 dark:text-gray-200">Dzień dobry, {rez.imie},</p>
            <p className="mt-2 text-gray-800 dark:text-gray-200">
              dziękujemy za rezerwację wycieczki Lizbona i Sintra ({rez.osoby} os.). Do potwierdzenia
              miejsc potrzebujemy zaliczki {PLN(zaliczka)} oraz danych z paszportów lub dowodów.
            </p>
            <button
              type="button"
              onClick={() => dalej("wyslane", "demo_link_dokumentow")}
              className="mt-3 font-semibold text-indigo-600 dark:text-indigo-400 underline"
            >
              Prześlij dokumenty (link z maila)
            </button>
          </div>
        </div>
      )}

      {krok === "wyslane" && (
        <div className="mt-6 rounded-xl border border-gray-300 dark:border-gray-700 p-5">
          <h3 className="font-bold text-gray-900 dark:text-white">Dokumenty dla rezerwacji {numer}</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-700 dark:text-gray-300">
            {Array.from({ length: rez.osoby }, (_, i) => (
              <li key={i} className="flex items-center justify-between rounded-lg bg-gray-100 dark:bg-gray-900 px-3 py-2">
                <span>Uczestnik {i + 1}: paszport lub dowód</span>
                <span className="text-xs text-gray-500">wybierz plik (demo)</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
            Biuro widzi, kto przesłał dokumenty, a kto jeszcze nie, i samo wysyła przypomnienie przed terminem zaliczki. Zaliczka: {PLN(zaliczka)}.
          </p>
          <button
            type="button"
            onClick={od_nowa}
            className="mt-4 text-sm font-semibold text-indigo-600 dark:text-indigo-400 underline"
          >
            Zarezerwuj kolejne miejsca
          </button>
        </div>
      )}
    </div>
  );
}
