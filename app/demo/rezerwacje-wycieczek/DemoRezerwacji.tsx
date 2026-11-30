"use client";

import { useEffect, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const MIEJSCA_START = 12;
const MIESIAC = "maj 2027";
const PRZESUNIECIE = 5;
const DNI_MIESIACA = 31;
const NAZWA_KROTKA = "Lizbona";
const DNI_TYG = ["pon", "wt", "śr", "czw", "pt", "sob", "ndz"];
const TERMINY_START: Record<number, number> = { 8: 12, 15: 4, 22: 0, 29: 9 };
const CENA_OSOBY = 4290;
const ZALICZKA_PROC = 30;
const PLN = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

type Rezerwowy = { id: number; imie: string; tel: string; osoby: number; status: "czeka" | "powiadomiony" };
const LISTA_START: Record<number, Rezerwowy[]> = {
  8: [],
  15: [],
  22: [
    { id: 1, imie: "Anna Wiśniewska", tel: "600 111 222", osoby: 2, status: "czeka" },
    { id: 2, imie: "Marek Zieliński", tel: "601 333 444", osoby: 1, status: "czeka" },
    { id: 3, imie: "Ewa Lis", tel: "602 555 666", osoby: 2, status: "czeka" },
  ],
  29: [],
};
const ZAKRYJ = (t: string) => {
  const c = t.replace(/\D/g, "");
  return c.length >= 6 ? `${c.slice(0, 3)} *** ${c.slice(-3)}` : "*** ***";
};
const LICZBA_OSOB = (l: Rezerwowy[]) => l.reduce((a, r) => a + r.osoby, 0);

const KLUCZ_TRYB = "demo_rez_tryb";
const KLUCZ_WIDOK = "demo_rez_widok";

type Krok = "wybor" | "potwierdzenie" | "dokumenty" | "wyslane";

export default function DemoRezerwacji() {
  const [terminy, setTerminy] = useState<Record<number, number>>(TERMINY_START);
  const [dzien, setDzien] = useState(8);
  const wolne = terminy[dzien];
  const [osoby, setOsoby] = useState(2);
  const [imie, setImie] = useState("");
  const [mail, setMail] = useState("");
  const [krok, setKrok] = useState<Krok>("wybor");
  const [numer, setNumer] = useState("");
  const [rez, setRez] = useState({ osoby: 0, imie: "", dzien: 8 });
  const [lista, setLista] = useState<Record<number, Rezerwowy[]>>(LISTA_START);
  const [rImie, setRImie] = useState("");
  const [rTel, setRTel] = useState("");
  const [rOsoby, setROsoby] = useState(2);
  const [rPotw, setRPotw] = useState("");
  const [biuroKomunikat, setBiuroKomunikat] = useState("");
  const [ciemny, setCiemny] = useState(false);
  const [widok, setWidok] = useState<"klient" | "biuro">("klient");

  useEffect(() => {
    let t = "jasny";
    try {
      t = localStorage.getItem(KLUCZ_TRYB) === "ciemny" ? "ciemny" : "jasny";
      if (localStorage.getItem(KLUCZ_WIDOK) === "biuro") setWidok("biuro");
    } catch {}
    setCiemny(t === "ciemny");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", ciemny);
  }, [ciemny]);

  function ustawTryb(c: boolean) {
    setCiemny(c);
    try {
      localStorage.setItem(KLUCZ_TRYB, c ? "ciemny" : "jasny");
    } catch {}
  }

  function ustawWidok(w: "klient" | "biuro") {
    setWidok(w);
    try {
      localStorage.setItem(KLUCZ_WIDOK, w);
    } catch {}
  }

  const kwota = rez.osoby * CENA_OSOBY;
  const zaliczka = Math.round((kwota * ZALICZKA_PROC) / 100);
  const maxOsob = Math.min(4, wolne);

  function zarezerwuj(e: React.FormEvent) {
    e.preventDefault();
    if (osoby > wolne) return;
    zglosZdarzenie("demo_rezerwacja");
    setTerminy((t) => ({ ...t, [dzien]: t[dzien] - osoby }));
    setRez({ osoby, imie: imie.trim() || "Jan Kowalski", dzien });
    setNumer(`DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
    setKrok("potwierdzenie");
  }

  function naListe(e: React.FormEvent) {
    e.preventDefault();
    zglosZdarzenie("demo_lista_rezerwowa");
    const nowy: Rezerwowy = {
      id: Date.now(),
      imie: rImie.trim() || "Jan Kowalski",
      tel: rTel.trim() || "600 000 000",
      osoby: rOsoby,
      status: "czeka",
    };
    const poz = lista[dzien].length + 1;
    setLista((l) => ({ ...l, [dzien]: [...l[dzien], nowy] }));
    setRPotw(`Jesteś ${poz}. na liście rezerwowej wyjazdu ${dzien} maja, damy znać SMS-em.`);
    setRImie("");
    setRTel("");
  }

  function rezygnacja(d: number, ile: number) {
    zglosZdarzenie("demo_rezygnacja");
    const nowe = Math.min(MIEJSCA_START, terminy[d] + ile);
    setTerminy((t) => ({ ...t, [d]: nowe }));
    const l = lista[d];
    const pierwszy = l[0];
    if (pierwszy && pierwszy.status === "czeka" && pierwszy.osoby <= nowe) {
      setLista((x) => ({ ...x, [d]: x[d].map((r, i) => (i === 0 ? { ...r, status: "powiadomiony" } : r)) }));
      setBiuroKomunikat(`Wyjazd ${d} maja: klient zrezygnował z ${ile} miejsc. System wysłał SMS do ${pierwszy.imie} (${ZAKRYJ(pierwszy.tel)}): „Zwolniło się ${pierwszy.osoby} ${pierwszy.osoby === 1 ? "miejsce" : "miejsca"} na wyjazd ${d} maja, Lizbona i Sintra. Potwierdź w ciągu 24 godzin: link do rezerwacji.”`);
    } else {
      setBiuroKomunikat(`Wyjazd ${d} maja: klient zrezygnował z ${ile} miejsc, wolnych jest teraz ${nowe}.${l.length ? " Pierwsza osoba z listy potrzebuje więcej miejsc, czeka dalej." : ""}`);
    }
  }

  function przenies(d: number, r: Rezerwowy) {
    zglosZdarzenie("demo_przeniesienie");
    setTerminy((t) => ({ ...t, [d]: Math.max(0, t[d] - r.osoby) }));
    setLista((x) => ({ ...x, [d]: x[d].filter((z) => z.id !== r.id) }));
    setBiuroKomunikat(`Przeniesiono: ${r.imie}, ${r.osoby} ${r.osoby === 1 ? "osoba" : "osoby"}, na listę uczestników wyjazdu ${d} maja. Klient dostaje mail z kwotą zaliczki i prośbą o dokumenty.`);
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
      <div className="mt-3 flex flex-wrap gap-2">
        {([
          ["Jasny", "Ciemny", !ciemny, (v: boolean) => ustawTryb(!v), "Tryb"],
          ["Widok klienta", "Widok biura", widok === "klient", (v: boolean) => ustawWidok(v ? "klient" : "biuro"), "Widok"],
        ] as const).map(([a, b, lewy, zmien, nazwa]) => (
          <div key={nazwa} role="group" aria-label={nazwa} className="inline-flex overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600 text-xs font-semibold">
            <button type="button" aria-pressed={lewy} onClick={() => zmien(true)} className={`px-3 py-1.5 ${lewy ? "bg-indigo-600 text-white" : "bg-white text-gray-900 dark:bg-gray-900 dark:text-white"}`}>{a}</button>
            <button type="button" aria-pressed={!lewy} onClick={() => zmien(false)} className={`px-3 py-1.5 ${!lewy ? "bg-indigo-600 text-white" : "bg-white text-gray-900 dark:bg-gray-900 dark:text-white"}`}>{b}</button>
          </div>
        ))}
      </div>

      {widok === "klient" && (
      <>
      <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
        Przykładowa wycieczka: Lizbona i Sintra, 7 dni
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {PLN(CENA_OSOBY)} od osoby, zaliczka {ZALICZKA_PROC}% po rezerwacji.
      </p>

      <div className="mt-5">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">Wybierz termin: {MIESIAC}</p>
        <p className="text-xs text-gray-600 dark:text-gray-400">Pod datą: nazwa wycieczki i wolne miejsca z {MIEJSCA_START}.</p>
        <p className="mt-1 flex flex-wrap gap-x-3 text-[11px] text-gray-600 dark:text-gray-400"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />dużo</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-500" />ostatnie miejsca</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-gray-400" />brak miejsc</span><span><i className="mr-1 inline-block rounded bg-indigo-600 px-1 text-[8px] font-bold text-white">+3 rez.</i>osoby na liście rezerwowej</span><span>szare liczby: tego dnia nie ma wyjazdu</span></p>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs sm:gap-1.5">
          {DNI_TYG.map((d) => (
            <div key={d} className="py-1 text-gray-500 dark:text-gray-400">{d}</div>
          ))}
          {Array.from({ length: PRZESUNIECIE }, (_, i) => (
            <div key={`p${i}`} />
          ))}
          {Array.from({ length: DNI_MIESIACA }, (_, i) => i + 1).map((d) => {
            const w = terminy[d];
            if (w === undefined) {
              return (
                <div key={d} className="rounded-lg py-2 text-gray-400 dark:text-gray-600">{d}</div>
              );
            }
            const pelny = w === 0;
            const rez_os = LICZBA_OSOB(lista[d] ?? []);
            const wybrany = d === dzien;
            const kol = pelny ? "bg-gray-400" : w <= 4 ? "bg-amber-500" : "bg-emerald-500";
            return (
              <button
                key={d}
                type="button"
                disabled={krok !== "wybor"}
                aria-pressed={wybrany}
                aria-label={`${d} maja, ${NAZWA_KROTKA}, ${pelny ? `brak miejsc, na liście rezerwowej ${rez_os}` : `${w} z ${MIEJSCA_START} wolnych`}`}
                onClick={() => setDzien(d)}
                className={`rounded-lg border px-0.5 py-1 leading-tight transition-colors ${
                  wybrany
                    ? "border-indigo-600 bg-indigo-50 text-gray-900 ring-2 ring-indigo-600 dark:bg-indigo-950 dark:text-white"
                    : pelny
                      ? "border-gray-300 bg-gray-100 text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400"
                      : "border-gray-300 bg-white text-gray-900 hover:bg-indigo-50 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                } ${krok !== "wybor" && !wybrany ? "opacity-60" : ""}`}
              >
                <span className="block text-sm font-bold">{d}</span>
                <span className="block truncate text-[8px] text-gray-600 dark:text-gray-400">{NAZWA_KROTKA}</span>
                <span className="mx-auto mt-0.5 block h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <span className={`block h-full ${kol}`} style={{ width: `${(w / MIEJSCA_START) * 100}%` }} />
                </span>
                <span className="block text-[10px] font-semibold">{pelny ? "brak" : `${w}/${MIEJSCA_START}`}</span>
                {pelny && rez_os > 0 && (
                  <span className="mt-0.5 block rounded bg-indigo-600 px-0.5 text-[9px] font-bold text-white">+{rez_os} rez.</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5" aria-live="polite">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold text-gray-900 dark:text-white">
            {wolne > 0 ? `Termin ${dzien} maja: wolne miejsca ${wolne} z ${MIEJSCA_START}` : `Termin ${dzien} maja: brak wolnych miejsc, na liście rezerwowej ${LICZBA_OSOB(lista[dzien])} os.`}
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
        <div className="mt-6 rounded-xl border border-indigo-300/60 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-5">
          <h3 className="font-bold text-gray-900 dark:text-white">Ten termin jest wyprzedany</h3>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            Zapisz się na listę rezerwową. Gdy ktoś zrezygnuje, pierwsza osoba z listy dostaje SMS z propozycją miejsca.
          </p>
          {rPotw ? (
            <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300/60 dark:border-emerald-800 p-3 text-sm text-gray-900 dark:text-white" role="status">
              {rPotw}
            </div>
          ) : null}
          <form onSubmit={naListe} className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-gray-900 dark:text-white">
              Imię i nazwisko
              <input
                value={rImie}
                onChange={(e) => setRImie(e.target.value)}
                placeholder="Jan Kowalski"
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
              />
            </label>
            <label className="text-sm font-medium text-gray-900 dark:text-white">
              Telefon
              <input
                type="tel"
                value={rTel}
                onChange={(e) => setRTel(e.target.value)}
                placeholder="600 100 200"
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
              />
            </label>
            <label className="text-sm font-medium text-gray-900 dark:text-white">
              Liczba osób
              <select
                value={rOsoby}
                onChange={(e) => setROsoby(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-base"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Zapisz na listę rezerwową
              </button>
            </div>
          </form>
          <button
            type="button"
            onClick={() => {
              setTerminy(TERMINY_START);
              setLista(LISTA_START);
              setRPotw("");
              setBiuroKomunikat("");
              setDzien(8);
              od_nowa();
            }}
            className="mt-4 text-sm font-semibold text-indigo-600 dark:text-indigo-400 underline"
          >
            Zacznij demo od nowa (przywróć wszystkie terminy)
          </button>
        </div>
      )}

      {krok === "potwierdzenie" && (
        <div className="mt-6 rounded-xl border border-emerald-300/60 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Rezerwacja przyjęta, numer {numer}
          </h3>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            {rez.imie}, zarezerwowano {rez.osoby} {rez.osoby === 1 ? "miejsce" : "miejsca"} na termin {rez.dzien} maja 2027. Zostało {terminy[rez.dzien]} z {MIEJSCA_START}.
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
      </>
      )}

      {widok === "biuro" && (
      <div className="mt-5 rounded-xl border border-gray-300 dark:border-gray-700 p-5">
        <p className="mb-3 flex items-start gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white dark:bg-gray-100 dark:text-gray-900">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span>Panel biura, dostęp po zalogowaniu. Klienci tego nie widzą.</span>
        </p>
        <h3 className="font-bold text-gray-900 dark:text-white">Widok biura: wyjazdy i listy rezerwowe</h3>
        <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          Tak widzi to pracownik biura. Przycisk „Klient rezygnuje” pokazuje, co dzieje się, gdy ktoś odwoła wyjazd.
        </p>
        {biuroKomunikat && (
          <p className="mt-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-300/60 dark:border-amber-800 p-3 text-sm text-gray-900 dark:text-white" role="status">
            {biuroKomunikat}
          </p>
        )}
        <ul className="mt-3 space-y-3">
          {Object.keys(TERMINY_START)
            .map(Number)
            .map((d) => {
              const l = lista[d] ?? [];
              const zajete = MIEJSCA_START - terminy[d];
              return (
                <li key={d} className="rounded-lg bg-gray-100 dark:bg-gray-900 p-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Wyjazd {d} maja: zajęte {zajete}/{MIEJSCA_START}
                    </span>
                    <button
                      type="button"
                      disabled={zajete < 2}
                      onClick={() => rezygnacja(d, 2)}
                      className="rounded-lg border border-gray-400 dark:border-gray-600 px-3 py-1 text-xs font-semibold text-gray-900 dark:text-white disabled:opacity-40"
                    >
                      Klient rezygnuje (2 os.)
                    </button>
                  </div>
                  {l.length === 0 ? (
                    <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">Lista rezerwowa pusta.</p>
                  ) : (
                    <ol className="mt-2 space-y-1.5">
                      {l.map((r, i) => (
                        <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-white dark:bg-gray-800 px-2 py-1.5">
                          <span className="text-gray-900 dark:text-white">
                            {i + 1}. {r.imie}, {r.osoby} os., {ZAKRYJ(r.tel)}
                            {r.status === "powiadomiony" && (
                              <span className="ml-2 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">SMS wysłany</span>
                            )}
                          </span>
                          {r.status === "powiadomiony" && (
                            <button
                              type="button"
                              onClick={() => przenies(d, r)}
                              className="btn-primary !px-3 !py-1 text-xs"
                            >
                              Przenieś na listę uczestników
                            </button>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              );
            })}
        </ul>
      </div>
      )}
    </div>
  );
}
