"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import LiczbaNaZywo from "@/components/LiczbaNaZywo";
import FormularzKrotki from "@/components/FormularzKrotki";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import {
  MOSCOW_NAZWY,
  MOSCOW_OPIS,
  TYPY,
  domyslnyStan,
  odczytajStan,
  podsumowanieTekst,
  policz,
  powodTekst,
  segmenty,
  zakodujStan,
  zl,
  type Funkcja,
  type Moscow,
  type Stan,
  type TypProduktu,
  type Zalozenia,
} from "@/lib/narzedzia-fl/planer-mvp";

const POLE =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";
const ETYKIETA = "mb-1 block text-sm font-medium text-gray-900 dark:text-white";
const KARTA =
  "rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/60 p-4 sm:p-5";
const PODPOWIEDZ = "mt-1 text-xs text-gray-500 dark:text-gray-400";

const KOLOR: Record<Moscow, string> = {
  must: "#4f46e5",
  should: "#0284c7",
  could: "#059669",
  wont: "#6b7280",
};
const ORDER: Moscow[] = ["must", "should", "could", "wont"];

function useSzerokosc<T extends HTMLElement>(domyslna = 640) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(domyslna);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ustaw = () => setW(Math.max(280, Math.floor(el.getBoundingClientRect().width)));
    ustaw();
    const ro = new ResizeObserver(ustaw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

const bezRuchu = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function liczbaZPola(v: string): number {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

export default function PlanerMvp() {
  const [st, setSt] = useState<Stan>(domyslnyStan);
  const [wczytano, setWczytano] = useState(false);
  const [przykladowe, setPrzykladowe] = useState(true);
  const [info, setInfo] = useState("");
  const licznik = useRef(100);
  const [paskaRef, szer] = useSzerokosc<HTMLDivElement>();
  const [ganttRef, szerG] = useSzerokosc<HTMLDivElement>();

  const zmien = useCallback((f: (s: Stan) => Stan) => {
    setSt(f);
    setPrzykladowe(false);
  }, []);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("s");
    if (s) {
      const z = odczytajStan(s);
      if (z) {
        setSt(z);
        setPrzykladowe(false);
        licznik.current = 100;
      }
    }
    setWczytano(true);
  }, []);

  useEffect(() => {
    if (!wczytano || przykladowe) return;
    const t = setTimeout(() => {
      const u = new URL(window.location.href);
      u.searchParams.set("s", zakodujStan(st));
      window.history.replaceState(null, "", u.toString());
    }, 400);
    return () => clearTimeout(t);
  }, [st, wczytano, przykladowe]);

  const w = useMemo(() => policz(st), [st]);
  const seg = useMemo(() => segmenty(st, w), [st, w]);
  const niepoprawne = st.funkcje.filter((f) => f.nazwa.trim() === "" || !(f.wysilek > 0)).length;

  const komunikat = (t: string) => {
    setInfo(t);
    setTimeout(() => setInfo(""), 2500);
  };
  async function kopiuj(tekst: string, ok: string, zdarzenie: string) {
    zglosZdarzenie(zdarzenie);
    try {
      await navigator.clipboard.writeText(tekst);
      komunikat(ok);
    } catch {
      komunikat("Przeglądarka zablokowała kopiowanie.");
    }
  }

  const ustawFunkcje = (id: string, zm: Partial<Funkcja>) =>
    zmien((s) => ({ ...s, funkcje: s.funkcje.map((f) => (f.id === id ? { ...f, ...zm } : f)) }));
  const dodaj = () =>
    zmien((s) => ({
      ...s,
      funkcje: [...s.funkcje, { id: `n${licznik.current++}`, nazwa: "", wartosc: 3, wysilek: 3, moscow: "should" as Moscow }].slice(0, 40),
    }));
  const ustawZalozenie = (k: keyof Zalozenia, v: number) => zmien((s) => ({ ...s, zalozenia: { ...s.zalozenia, [k]: v } }));

  // Pasek budżetu.
  const wszystkieKoszty = seg.reduce((a, s) => a + s.koszt, 0);
  const maxSkali = Math.max(wszystkieKoszty * 1.15, st.budzet > 0 ? st.budzet * 1.05 : 0, 20000);
  const H = 120;
  const L = 6;
  const P = 6;
  const sz = Math.max(100, szer - L - P);
  const x = (zlote: number) => L + (Math.min(zlote, maxSkali) / maxSkali) * sz;
  let kum = 0;
  const bloki = seg.map((s) => {
    const od = kum;
    kum += s.koszt;
    return { ...s, od, doo: kum };
  });
  const znacznikX = st.budzet > 0 ? x(st.budzet) : null;

  const przeciagnij = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.buttons !== 1 && e.type !== "pointerdown") return;
    const r = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - r.left - L) / sz));
    const wart = Math.round((frac * maxSkali) / 1000) * 1000;
    zmien((s) => ({ ...s, budzet: Math.max(1000, wart) }));
  };
  const klawisz = (e: React.KeyboardEvent) => {
    const krok = e.shiftKey ? 10000 : 1000;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      zmien((s) => ({ ...s, budzet: s.budzet + krok }));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      zmien((s) => ({ ...s, budzet: Math.max(1000, s.budzet - krok) }));
    }
  };

  // Gantt.
  const wierszH = 38;
  const gL = 6;
  const gP = 10;
  const gSz = Math.max(100, szerG - gL - gP);
  const maxTyg = Math.max(1, w.tygodnieZBuforem);
  const gx = (t: number) => gL + (t / maxTyg) * gSz;
  const krokTyg = maxTyg > 30 ? 5 : maxTyg > 16 ? 2 : 1;
  const ticks: number[] = [];
  for (let t = 0; t <= maxTyg; t += krokTyg) ticks.push(t);
  const gH = 26 + w.paski.length * wierszH + 6;

  const z = st.zalozenia;
  const wartoscProc = w.wartoscWszystkich ? Math.round((w.wartoscZakresu / w.wartoscWszystkich) * 100) : 0;
  const rozbicie = [
    { n: "Funkcje w zakresie", d: w.wlaczone.reduce((a, f) => a + f.wysilek, 0) },
    { n: "Fundament i wdrożenie", d: z.fundament },
    { n: "Testy i poprawki", d: w.wlaczone.reduce((a, f) => a + f.wysilek, 0) * z.qa },
    { n: "Projekt interfejsu", d: w.wlaczone.reduce((a, f) => a + f.wysilek, 0) * z.design },
    { n: "Koordynacja projektu", d: w.koszt.dniBazowe * z.pm },
  ];

  return (
    <section aria-labelledby="mvp-naglowek">
      <h2 id="mvp-naglowek" className="sr-only">
        Planer MVP
      </h2>

      {/* Wynik w skrócie i pasek budżetu */}
      <div className={KARTA}>
        <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Zakres MVP</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              <LiczbaNaZywo wartosc={w.wlaczone.length} /> <span className="text-base font-medium text-gray-500 dark:text-gray-400">z {st.funkcje.filter((f) => f.wysilek > 0 && f.nazwa.trim()).length} funkcji</span>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{wartoscProc}% wartości z listy</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Koszt netto</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              <LiczbaNaZywo wartosc={w.koszt.kosztOd} format={(n) => zl(n)} />
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">do <LiczbaNaZywo wartosc={w.koszt.kosztDo} format={(n) => zl(n)} /> z buforem</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Czas</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              <LiczbaNaZywo wartosc={w.tygodnie} format={(n) => `${Math.ceil(n - 0.001)} tyg.`} />
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">do {Math.ceil(w.tygodnieZBuforem - 0.001)} tyg. z buforem, {st.zespol} os.</p>
          </div>
        </div>

        <div ref={paskaRef} className="mt-5">
          <svg
            width={szer}
            height={H}
            viewBox={`0 0 ${szer} ${H}`}
            className="block touch-pan-y select-none"
            role="group"
            aria-label="Koszt funkcji na tle budżetu. Przeciągnij znacznik, aby zmienić budżet."
            onPointerDown={(e) => {
              if (st.budzet <= 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              przeciagnij(e);
            }}
            onPointerMove={przeciagnij}
          >
            <text x={L} y="14" fontSize="12" className="fill-gray-500 dark:fill-gray-400">
              Koszt skumulowany ({st.limitWedlug === "gorna" ? "górna widełka" : "dolna widełka"}), od lewej: fundament, Must, Should, Could
            </text>
            {bloki.map((b, i) => {
              const bx = x(b.od);
              const bw = Math.max(0, x(b.doo) - x(b.od));
              const kol = b.rodzaj === "fundament" ? "#64748b" : KOLOR[b.moscow ?? "should"];
              return (
                <g key={`${b.etykieta}-${i}`}>
                  <rect
                    x={bx}
                    y="40"
                    width={bw}
                    height="34"
                    fill={b.wZakresie ? kol : "none"}
                    fillOpacity={b.wZakresie ? 1 : 0}
                    stroke={b.wZakresie ? "rgba(255,255,255,0.85)" : kol}
                    strokeWidth={b.wZakresie ? 1 : 1.5}
                    strokeDasharray={b.wZakresie ? undefined : "4 3"}
                    className="transition-all duration-500 motion-reduce:transition-none"
                  >
                    <title>{`${b.etykieta}: ${zl(b.koszt)}${b.wZakresie ? "" : " (poza budżetem)"}`}</title>
                  </rect>
                  {bw > 54 && (
                    <text x={bx + 5} y="61" fontSize="11" fill={b.wZakresie ? "#fff" : kol} className="pointer-events-none">
                      {b.etykieta.length > Math.floor(bw / 6.2) ? b.etykieta.slice(0, Math.max(1, Math.floor(bw / 6.2) - 1)) + "…" : b.etykieta}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={L} x2={L + sz} y1="80" y2="80" className="stroke-gray-300 dark:stroke-gray-600" />
            <text x={L} y="96" fontSize="11" className="fill-gray-500 dark:fill-gray-400">0</text>
            <text x={L + sz} y="96" fontSize="11" textAnchor="end" className="fill-gray-500 dark:fill-gray-400">{zl(maxSkali)}</text>
            {znacznikX !== null && (
              <g
                role="slider"
                tabIndex={0}
                aria-label="Budżet na MVP"
                aria-valuemin={1000}
                aria-valuemax={Math.round(maxSkali)}
                aria-valuenow={st.budzet}
                aria-valuetext={zl(st.budzet)}
                onKeyDown={klawisz}
                className="cursor-ew-resize outline-none [&:focus-visible>circle]:stroke-[rgb(var(--accent))] [&:focus-visible>circle]:stroke-[3]"
              >
                <line x1={znacznikX} x2={znacznikX} y1="26" y2="82" strokeWidth="2.5" className={w.budzetPrzekroczony ? "stroke-red-600" : "stroke-gray-900 dark:stroke-white"} />
                <circle cx={znacznikX} cy="26" r="9" className="fill-white stroke-gray-900 dark:fill-gray-900 dark:stroke-white" strokeWidth="2" />
                <text x={Math.min(Math.max(znacznikX, 60), szer - 60)} y="114" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-gray-900 dark:fill-white">
                  Budżet {zl(st.budzet)}
                </text>
              </g>
            )}
          </svg>
          <p className={PODPOWIEDZ}>
            {st.budzet > 0
              ? "Przeciągnij kółko albo użyj strzałek (Shift: co 10 000 zł), aby zobaczyć, co wchodzi do zakresu przy innym budżecie. Linie przerywane to funkcje, które się nie mieszczą."
              : "Budżet ustawiony na 0 oznacza brak limitu: do zakresu wchodzą wszystkie funkcje poza Won't."}
          </p>
          {w.budzetPrzekroczony && (
            <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-900 dark:bg-red-500/10 dark:text-red-200">
              Same funkcje Must przekraczają budżet. Wynik pokazuje koszt Must bez dodatków.
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] print:block">
        {/* Funkcje */}
        <div className={`${KARTA} print:hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Funkcje produktu</h3>
            <div className="flex gap-2">
              <button type="button" className="btn-secondary min-h-[40px]" onClick={() => { setSt(domyslnyStan()); setPrzykladowe(true); }}>
                Przykład
              </button>
              <button type="button" className="btn-secondary min-h-[40px]" onClick={() => zmien((s) => ({ ...s, funkcje: [] }))}>
                Wyczyść
              </button>
            </div>
          </div>
          {przykladowe && <p className={PODPOWIEDZ}>Lista jest przykładowa (platforma zleceń). Zmień nazwy, wartości i dni na swoje.</p>}
          <p className={PODPOWIEDZ}>Wartość: 1 do 5, jak bardzo funkcja przybliża cel MVP. Wysiłek: dni pracy jednego programisty.</p>

          <ul className="mt-3 space-y-3">
            {st.funkcje.map((f, i) => {
              const zleNazwa = f.nazwa.trim() === "";
              const zlyWysilek = !(f.wysilek > 0);
              return (
                <li key={f.id} className="rounded-xl border border-gray-200 p-3 dark:border-gray-800">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_72px_88px_44px]">
                    <div>
                      <label className="sr-only" htmlFor={`mvp-n-${f.id}`}>Nazwa funkcji {i + 1}</label>
                      <input id={`mvp-n-${f.id}`} className={`${POLE} ${zleNazwa ? "border-amber-500" : ""}`} maxLength={80} value={f.nazwa} placeholder="Nazwa funkcji" onChange={(e) => ustawFunkcje(f.id, { nazwa: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-0.5 block text-xs text-gray-500 dark:text-gray-400" htmlFor={`mvp-w-${f.id}`}>Wartość</label>
                      <select id={`mvp-w-${f.id}`} className={POLE} value={f.wartosc} onChange={(e) => ustawFunkcje(f.id, { wartosc: Number(e.target.value) })}>
                        {[1, 2, 3, 4, 5].map((n) => (<option key={n} value={n}>{n}</option>))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-0.5 block text-xs text-gray-500 dark:text-gray-400" htmlFor={`mvp-d-${f.id}`}>Dni</label>
                      <input id={`mvp-d-${f.id}`} className={`${POLE} ${zlyWysilek ? "border-amber-500" : ""}`} inputMode="decimal" value={f.wysilek ? String(f.wysilek) : ""} placeholder="dni" onChange={(e) => ustawFunkcje(f.id, { wysilek: Math.min(200, Math.max(0, liczbaZPola(e.target.value))) })} />
                    </div>
                    <div className="flex items-end">
                      <button type="button" aria-label={`Usuń funkcję ${f.nazwa || i + 1}`} className="flex h-[42px] w-full min-w-[44px] items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition-colors hover:border-red-500 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-accent/50 dark:border-gray-700 dark:text-gray-300 motion-reduce:transition-none" onClick={() => zmien((s) => ({ ...s, funkcje: s.funkcje.filter((x) => x.id !== f.id) }))}>
                        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M3 3l10 10M13 3L3 13" /></svg>
                      </button>
                    </div>
                  </div>
                  <div role="radiogroup" aria-label={`MoSCoW dla funkcji ${f.nazwa || i + 1}`} className="mt-2 grid grid-cols-4 gap-1.5">
                    {ORDER.map((m) => {
                      const on = f.moscow === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          title={MOSCOW_OPIS[m]}
                          onClick={() => ustawFunkcje(f.id, { moscow: m })}
                          className={`min-h-[40px] rounded-lg border px-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent/50 motion-reduce:transition-none sm:text-sm ${on ? "border-transparent text-white" : "border-gray-300 text-gray-700 hover:border-gray-400 dark:border-gray-700 dark:text-gray-300"}`}
                          style={on ? { background: KOLOR[m] } : undefined}
                        >
                          {MOSCOW_NAZWY[m]}
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
          {st.funkcje.length === 0 && (
            <p className="mt-3 rounded-lg bg-gray-100 px-3 py-4 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              Lista jest pusta. Dodaj pierwszą funkcję albo wczytaj przykład, a zakres, koszt i oś czasu pojawią się od razu.
            </p>
          )}
          {niepoprawne > 0 && st.funkcje.length > 0 && (
            <p className="mt-3 text-sm text-amber-700 dark:text-amber-300">
              {niepoprawne} {niepoprawne === 1 ? "funkcja pominięta" : "funkcji pominięto"} w obliczeniach: brak nazwy albo liczby dni.
            </p>
          )}
          <button type="button" className="btn-secondary mt-3 min-h-[44px]" onClick={dodaj} disabled={st.funkcje.length >= 40}>
            Dodaj funkcję
          </button>
        </div>

        {/* Parametry */}
        <div className={`${KARTA} space-y-4 print:hidden`}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Produkt, zespół, budżet</h3>
          <div>
            <label className={ETYKIETA} htmlFor="mvp-typ">Typ produktu</label>
            <select
              id="mvp-typ"
              className={POLE}
              value={st.typ}
              onChange={(e) => {
                const t = TYPY.find((x) => x.id === (e.target.value as TypProduktu))!;
                zmien((s) => ({ ...s, typ: t.id, zalozenia: { ...t.zalozenia } }));
              }}
            >
              {TYPY.map((t) => (<option key={t.id} value={t.id}>{t.nazwa}</option>))}
            </select>
            <p className={PODPOWIEDZ}>{TYPY.find((t) => t.id === st.typ)?.opis}. Wybór ustawia założenia poniżej, które możesz zmienić.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={ETYKIETA} htmlFor="mvp-zespol">Programiści</label>
              <input id="mvp-zespol" className={POLE} type="number" min={1} max={10} inputMode="numeric" value={st.zespol} onChange={(e) => zmien((s) => ({ ...s, zespol: Math.min(10, Math.max(1, Math.round(liczbaZPola(e.target.value)) || 1)) }))} />
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="mvp-dni">Dni pracy w tygodniu</label>
              <input id="mvp-dni" className={POLE} type="number" min={1} max={5} step={0.5} inputMode="decimal" value={st.dniWTygodniu} onChange={(e) => zmien((s) => ({ ...s, dniWTygodniu: Math.min(5, Math.max(1, liczbaZPola(e.target.value) || 1)) }))} />
            </div>
          </div>
          <p className={PODPOWIEDZ}>4 dni na osobę w tygodniu to rozsądne założenie: reszta idzie na spotkania i poprawki.</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={ETYKIETA} htmlFor="mvp-stawka">Stawka za dzień (zł netto)</label>
              <input id="mvp-stawka" className={POLE} inputMode="numeric" value={st.stawka ? String(st.stawka) : ""} placeholder="np. 1000" onChange={(e) => zmien((s) => ({ ...s, stawka: Math.min(10000, Math.max(0, Math.round(liczbaZPola(e.target.value)))) }))} />
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="mvp-budzet">Budżet (zł netto, 0 = bez limitu)</label>
              <input id="mvp-budzet" className={POLE} inputMode="numeric" value={st.budzet ? String(st.budzet) : "0"} onChange={(e) => zmien((s) => ({ ...s, budzet: Math.min(10000000, Math.max(0, Math.round(liczbaZPola(e.target.value)))) }))} />
            </div>
          </div>
          <p className={PODPOWIEDZ}>Stawka 1000 zł jest wartością startową, nie średnią rynkową. Wpisz stawkę swojego zespołu lub wykonawcy.</p>
          <div>
            <label className={ETYKIETA} htmlFor="mvp-limit">Dopasuj zakres do budżetu według</label>
            <select id="mvp-limit" className={POLE} value={st.limitWedlug} onChange={(e) => zmien((s) => ({ ...s, limitWedlug: e.target.value as "gorna" | "dolna" }))}>
              <option value="gorna">górnej widełki (z buforem), ostrożnie</option>
              <option value="dolna">dolnej widełki (bez bufora), optymistycznie</option>
            </select>
          </div>

          <fieldset className="rounded-xl border border-gray-200 p-3 dark:border-gray-800">
            <legend className="px-1 text-sm font-semibold text-gray-900 dark:text-white">Założenia kosztu</legend>
            <div className="grid grid-cols-2 gap-3">
              {([
                ["fundament", "Fundament (dni)", false],
                ["qa", "Testy i poprawki (%)", true],
                ["design", "Projekt interfejsu (%)", true],
                ["pm", "Koordynacja (%)", true],
                ["bufor", "Bufor niepewności (%)", true],
              ] as [keyof Zalozenia, string, boolean][]).map(([k, et, proc]) => (
                <div key={k}>
                  <label className="mb-0.5 block text-xs text-gray-600 dark:text-gray-400" htmlFor={`mvp-z-${k}`}>{et}</label>
                  <input
                    id={`mvp-z-${k}`}
                    className={POLE}
                    inputMode="decimal"
                    value={String(proc ? Math.round(z[k] * 100) : z[k])}
                    onChange={(e) => {
                      const v = liczbaZPola(e.target.value);
                      ustawZalozenie(k, proc ? Math.min(1, Math.max(0, v / 100)) : Math.min(100, Math.max(0, v)));
                    }}
                  />
                </div>
              ))}
            </div>
            <p className={PODPOWIEDZ}>Udziały liczone od dni funkcji (testy, projekt) lub od dni z fundamentem (koordynacja). To założenia orientacyjne, nie dane rynkowe.</p>
          </fieldset>
        </div>
      </div>

      {/* Wyniki */}
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2 print:block">
        <div className={`${KARTA} print:mb-4`}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">W zakresie MVP</h3>
          {w.wlaczone.length === 0 ? (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Nic nie wchodzi do zakresu. Oznacz co najmniej jedną funkcję jako Must i wpisz dla niej dni.</p>
          ) : (
            <ol className="mt-3 space-y-1.5">
              {w.wlaczone.map((f) => (
                <li key={f.id} className="flex items-center gap-2 text-sm">
                  <span className="inline-flex w-[58px] shrink-0 justify-center rounded-md px-1.5 py-0.5 text-xs font-semibold text-white" style={{ background: KOLOR[f.moscow] }}>{MOSCOW_NAZWY[f.moscow]}</span>
                  <span className="min-w-0 flex-1 break-words text-gray-900 dark:text-white">{f.nazwa}</span>
                  <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">{f.wysilek} dni</span>
                </li>
              ))}
            </ol>
          )}
          <p className={PODPOWIEDZ}>Kolejność: najpierw Must, potem Should i Could według stosunku wartości do dni. Mniejsza funkcja niższego priorytetu może wejść, jeśli większa wyższego się nie mieści.</p>

          <h3 className="mt-6 text-base font-semibold text-gray-900 dark:text-white">Nie robimy teraz</h3>
          {w.wykluczone.length === 0 ? (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Wszystko z listy mieści się w zakresie. Przy pierwszym MVP to zwykle znak, że lista jest za krótka albo szacunki za niskie.</p>
          ) : (
            <ul className="mt-3 space-y-1.5">
              {w.wykluczone.map((x) => (
                <li key={x.funkcja.id} className="flex items-center gap-2 text-sm">
                  <span className="inline-flex w-[58px] shrink-0 justify-center rounded-md border border-gray-400 px-1.5 py-0.5 text-xs font-semibold text-gray-700 dark:text-gray-300">{MOSCOW_NAZWY[x.funkcja.moscow]}</span>
                  <span className="min-w-0 flex-1 break-words text-gray-900 dark:text-white">{x.funkcja.nazwa}</span>
                  <span className="shrink-0 text-right text-xs text-gray-500 dark:text-gray-400">{powodTekst(x.powod)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={`${KARTA} print:mb-4`}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Widełki kosztu i założenia</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Rozbicie dni i kosztu</caption>
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400">
                  <th scope="col" className="pb-1 font-medium">Składnik</th>
                  <th scope="col" className="pb-1 text-right font-medium">Dni</th>
                </tr>
              </thead>
              <tbody className="text-gray-900 dark:text-white">
                {rozbicie.map((r) => (
                  <tr key={r.n} className="border-t border-gray-200 dark:border-gray-800">
                    <td className="py-1.5">{r.n}</td>
                    <td className="py-1.5 text-right tabular-nums">{r.d.toLocaleString("pl-PL", { maximumFractionDigits: 1 })}</td>
                  </tr>
                ))}
                <tr className="border-t border-gray-300 font-semibold dark:border-gray-700">
                  <td className="py-1.5">Razem (dolna widełka)</td>
                  <td className="py-1.5 text-right tabular-nums">{w.koszt.dniRazem.toLocaleString("pl-PL", { maximumFractionDigits: 1 })}</td>
                </tr>
                <tr>
                  <td className="py-1.5">Z buforem {Math.round(z.bufor * 100)}% (górna widełka)</td>
                  <td className="py-1.5 text-right tabular-nums">{w.koszt.dniZBuforem.toLocaleString("pl-PL", { maximumFractionDigits: 1 })}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-gray-900 dark:text-white">
            {w.koszt.dniRazem.toLocaleString("pl-PL", { maximumFractionDigits: 1 })} dni x {zl(st.stawka)} = <strong>{zl(w.koszt.kosztOd)}</strong>, z buforem <strong>{zl(w.koszt.kosztDo)}</strong> netto.
          </p>
          <p className={PODPOWIEDZ}>To szacunek na podstawie Twoich dni i założeń, nie wycena wykonawcy. Nie zawiera VAT, hostingu, licencji i opłat za usługi zewnętrzne.</p>

          <h3 className="mt-6 text-base font-semibold text-gray-900 dark:text-white">Ryzyka</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-gray-800 dark:text-gray-200">
            {w.ryzyka.map((r) => (<li key={r}>{r}</li>))}
          </ul>
        </div>
      </div>

      {/* Harmonogram */}
      <div className={`${KARTA} mt-5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Harmonogram w tygodniach</h3>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400" aria-label="Legenda">
            {([["Fundament", "#64748b"], ["Must", KOLOR.must], ["Should", KOLOR.should], ["Could", KOLOR.could], ["Testy", "#d97706"]] as [string, string][]).map(([n, k]) => (
              <li key={n} className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: k }} />{n}</li>
            ))}
            <li className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm border border-dashed border-gray-500" />Bufor</li>
          </ul>
        </div>
        <div ref={ganttRef} className="mt-2">
          <svg width={szerG} height={gH} viewBox={`0 0 ${szerG} ${gH}`} role="img" aria-label={`Oś czasu: ${Math.ceil(w.tygodnie - 0.001)} tygodni, z buforem ${Math.ceil(w.tygodnieZBuforem - 0.001)}. ${w.paski.map((p) => `${p.etykieta}: od tygodnia ${p.start.toFixed(1)}, ${p.dlugosc.toFixed(1)} tyg.`).join("; ")}`} className="block">
            <defs>
              <pattern id="mvp-bufor" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#9ca3af" strokeWidth="2" />
              </pattern>
            </defs>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={gx(t)} x2={gx(t)} y1="18" y2={gH - 4} className="stroke-gray-200 dark:stroke-gray-800" />
                <text x={gx(t)} y="12" fontSize="11" textAnchor={t === 0 ? "start" : "middle"} className="fill-gray-500 dark:fill-gray-400">{t === 0 ? "tydz. 0" : t}</text>
              </g>
            ))}
            {w.paski.map((p, i) => {
              const y = 26 + i * wierszH;
              const kol = p.rodzaj === "fundament" ? "#64748b" : p.rodzaj === "qa" ? "#d97706" : p.rodzaj === "bufor" ? "url(#mvp-bufor)" : KOLOR[p.moscow ?? "should"];
              const bw = Math.max(2, gx(p.start + p.dlugosc) - gx(p.start));
              return (
                <g key={`${p.etykieta}-${i}`}>
                  <text x={Math.min(gx(p.start), szerG - 140)} y={y + 10} fontSize="12" className="fill-gray-900 dark:fill-gray-100">
                    {p.etykieta.length > 38 ? p.etykieta.slice(0, 37) + "…" : p.etykieta}
                    {p.rodzaj === "funkcja" && w.paski.some((q) => q.rodzaj === "funkcja" && q.pas !== p.pas) ? ` (os. ${p.pas + 1})` : ""}
                  </text>
                  <rect x={gx(p.start)} y={y + 15} width={bw} height="12" rx="3" fill={kol} stroke={p.rodzaj === "bufor" ? "#9ca3af" : "none"} strokeDasharray={p.rodzaj === "bufor" ? "3 2" : undefined} className="transition-all duration-500 motion-reduce:transition-none">
                    <title>{`${p.etykieta}: tydzień ${p.start.toFixed(1)} do ${(p.start + p.dlugosc).toFixed(1)}`}</title>
                  </rect>
                </g>
              );
            })}
          </svg>
        </div>
        <p className={PODPOWIEDZ}>Fundament robi cały zespół naraz, funkcje rozkładają się na kolejne wolne osoby, testy idą na końcu. Projekt interfejsu i koordynacja liczą się w koszcie, ale nie wydłużają osi.</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 print:hidden">
        <button type="button" className="btn-primary min-h-[44px]" onClick={() => kopiuj(podsumowanieTekst(st, w), "Podsumowanie skopiowane.", "planer_mvp_kopiuj")}>Kopiuj podsumowanie</button>
        <button type="button" className="btn-secondary min-h-[44px]" onClick={() => kopiuj(window.location.href, "Link ze stanem planera skopiowany.", "planer_mvp_link")}>Kopiuj link do planu</button>
        <button type="button" className="btn-secondary min-h-[44px]" onClick={() => { zglosZdarzenie("planer_mvp_druk"); window.print(); }}>Drukuj / zapisz PDF</button>
      </div>
      <p role="status" className="mt-2 min-h-[1.25rem] text-sm text-emerald-700 dark:text-emerald-400 print:hidden">{info}</p>

      <div className="mt-6 print:hidden">
        <FormularzKrotki
          formId="planer_mvp"
          zawsze
          bezTelefonu
          naglowek="Zbudujemy to dla Ciebie. Wyślij plan, odpiszemy z ceną"
          opisPlaceholder="Co jeszcze powinniśmy wiedzieć?"
          przycisk="Wyślij plan do wyceny"
          dolacz={() => (przykladowe ? "" : podsumowanieTekst(st, w))}
        />
        <p className={PODPOWIEDZ}>
          {przykladowe
            ? "W planerze jest przykładowa lista. Gdy wpiszesz własne funkcje, dołączymy ją do wiadomości."
            : "Do wiadomości dołączymy Twój plan z planera. Bez wysłania formularza dane zostają w przeglądarce."}
        </p>
      </div>
    </section>
  );
}
