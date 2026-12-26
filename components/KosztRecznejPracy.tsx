"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LiczbaPlynna from "@/components/LiczbaPlynna";
import FormularzKrotki from "@/components/FormularzKrotki";
import PoleLiczbowe from "@/components/PoleLiczbowe";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import {
  DOMYSLNE,
  doQuery,
  miesiace,
  oblicz,
  stawkaGodziny,
  zQuery,
  zl,
  type Wejscie,
} from "@/lib/narzedzia-fl/koszt-recznej-pracy";

const KARTA = "rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900";
const NAGLOWEK = "text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

function ladnaSkala(min: number, max: number, ile = 4): number[] {
  const zakres = Math.max(1, max - min);
  const surowy = zakres / ile;
  const p = Math.pow(10, Math.floor(Math.log10(surowy)));
  const k = surowy / p;
  const krok = (k <= 1 ? 1 : k <= 2 ? 2 : k <= 5 ? 5 : 10) * p;
  const out: number[] = [];
  for (let v = Math.ceil(min / krok) * krok; v <= max + 1e-9; v += krok) out.push(Math.round(v));
  return out;
}

const skrot = (x: number) => (Math.abs(x) >= 1000 ? `${Math.round(x / 100) / 10}k`.replace(".", ",") : String(x));

export default function KosztRecznejPracy() {
  const [w, setW] = useState<Wejscie>(DOMYSLNE);
  const [gotowe, setGotowe] = useState(false);
  const [kursor, setKursor] = useState(12);
  const [skopiowano, setSkopiowano] = useState("");
  const uzyte = useRef(false);

  useEffect(() => {
    if (location.search) setW(zQuery(location.search));
    setGotowe(true);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    const q = doQuery(w);
    history.replaceState(null, "", q ? `${location.pathname}?${q}` : location.pathname);
  }, [w, gotowe]);

  const ustaw = <K extends keyof Wejscie>(k: K, v: Wejscie[K]) => {
    if (!uzyte.current) {
      uzyte.current = true;
      zglosZdarzenie("koszt_recznej_pracy_uzycie");
    }
    setW((s) => ({ ...s, [k]: v }));
  };

  const r = useMemo(() => oblicz(w), [w]);
  const stawka = stawkaGodziny(w);
  const m = Math.min(kursor, r.horyzont);
  const wynikM = -Math.max(0, w.wdrozenie) + r.oszczednoscNettoMies * m;

  // Wykres
  const W = 480, H = 280, L = 56, R = 16, T = 20, B = 40;
  const ys = r.seria;
  const yMin = Math.min(0, ...ys), yMax = Math.max(0, ...ys);
  const pad = (yMax - yMin) * 0.06 || 1;
  const lo = yMin - (yMin < 0 ? pad : 0), hi = yMax + (yMax > 0 ? pad : 0);
  const X = (mm: number) => L + (mm / r.horyzont) * (W - L - R);
  const Y = (v: number) => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B);
  const linia = `M${X(0)},${Y(ys[0])} L${X(r.horyzont)},${Y(ys[r.horyzont])}`;
  const y0 = Y(0);
  const ticksY = ladnaSkala(lo, hi);
  const krokX = r.horyzont <= 12 ? 1 : r.horyzont <= 36 ? 6 : 12;
  const ticksX: number[] = [];
  for (let i = 0; i <= r.horyzont; i += krokX) ticksX.push(i);
  const zwrotWidoczny = r.zwrot !== null && r.zwrot <= r.horyzont && w.wdrozenie > 0;

  // Słupki przed/po
  const poAut = Math.max(0, r.kosztMies - r.oszczednoscBruttoMies);
  const utrz = Math.max(0, w.utrzymanie);
  const maxS = Math.max(r.kosztMies, poAut + utrz, 1);
  const BH = 120;
  const hP = (r.kosztMies / maxS) * BH;
  const hRest = (poAut / maxS) * BH;
  const hUtrz = (utrz / maxS) * BH;

  const tekst = [
    `Koszt ręcznej pracy: ${zl(r.kosztMies)} miesięcznie, ${zl(r.kosztRok)} rocznie (${r.godzinMies.toFixed(1).replace(".", ",")} h miesięcznie po ${zl(stawka)}/h).`,
    `Oszczędność po automatyzacji: ${zl(r.oszczednoscNettoMies)} miesięcznie netto, ${zl(r.oszczednoscRok)} rocznie.`,
    `Wdrożenie ${zl(w.wdrozenie)}, utrzymanie ${zl(w.utrzymanie)} miesięcznie. ROI po 12 miesiącach: ${r.roi12 === null ? "brak kosztu wdrożenia" : `${Math.round(r.roi12)}%`}. Zwrot: ${miesiace(r.zwrot)}.`,
    typeof location !== "undefined" ? location.href : "",
  ].join("\n");

  async function kopiuj(co: "wynik" | "link") {
    try {
      await navigator.clipboard.writeText(co === "wynik" ? tekst : location.href);
      setSkopiowano(co);
      setTimeout(() => setSkopiowano(""), 1800);
    } catch {
      setSkopiowano("blad");
    }
  }

  const przelacznik = (aktywny: boolean) =>
    `min-h-[44px] flex-1 rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      aktywny ? "bg-accent-solid text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    }`;

  return (
    <section aria-label="Kalkulator kosztu ręcznej pracy i zwrotu z automatyzacji" className="mx-auto w-full max-w-5xl">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* WYNIK */}
        <div className="order-1 min-w-0 space-y-4 lg:order-2">
          <div className={KARTA} aria-live="polite">
            <p className={NAGLOWEK}>Ręczna praca kosztuje Cię rocznie</p>
            <p className="mt-1 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
              <LiczbaPlynna value={r.kosztRok} format={zl} />
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {r.kosztMies > 0 ? (
                <>
                  <LiczbaPlynna value={r.godzinMies} format={(x) => `${x.toFixed(1).replace(".", ",")} h`} /> miesięcznie po {zl(stawka)} za
                  godzinę, razem z poprawianiem błędów.
                </>
              ) : (
                "Wpisz liczbę wykonań i czas jednego wykonania."
              )}
            </p>
            {r.ostrzezenia.map((o) => (
              <p key={o} className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                {o}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className={KARTA}>
              <p className={NAGLOWEK}>Oszczędność rocznie</p>
              <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white"><LiczbaPlynna value={r.oszczednoscRok} format={zl} /></p>
              <p className="text-xs text-gray-500 dark:text-gray-400">po kosztach utrzymania</p>
            </div>
            <div className={KARTA}>
              <p className={NAGLOWEK}>ROI po 12 mies.</p>
              <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                {r.roi12 === null ? "brak" : <LiczbaPlynna value={r.roi12} format={(x) => `${Math.round(x)}%`} />}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{r.roi12 === null ? "wdrożenie za 0 zł" : "zysk wobec kosztu wdrożenia"}</p>
            </div>
            <div className={KARTA}>
              <p className={NAGLOWEK}>Czas zwrotu</p>
              <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                {r.zwrot === null ? "brak" : r.zwrot < 1 ? "< 1 mies." : <LiczbaPlynna value={r.zwrot} format={(x) => `${x.toFixed(1).replace(".", ",")} mies.`} />}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{r.zwrot === null ? "oszczędność ≤ utrzymanie" : "wdrożenie ÷ oszczędność netto"}</p>
            </div>
            <div className={KARTA}>
              <p className={NAGLOWEK}>Godziny odzyskane</p>
              <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white"><LiczbaPlynna value={r.godzinOszczednoscRok} format={(x) => `${Math.round(x)} h`} /></p>
              <p className="text-xs text-gray-500 dark:text-gray-400">rocznie</p>
            </div>
          </div>

          <div className={KARTA}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={NAGLOWEK}>Miesięcznie: ręcznie i po automatyzacji</p>
            </div>
            <svg viewBox="0 0 320 170" className="mt-2 h-auto w-full" role="img"
              aria-label={`Miesięczny koszt ręcznie ${zl(r.kosztMies)}, po automatyzacji ${zl(poAut + utrz)} razem z utrzymaniem.`}>
              <line x1="10" y1="140" x2="310" y2="140" className="stroke-gray-300 dark:stroke-gray-700" />
              <rect x="50" width="90" rx="3" className="fill-rose-400 dark:fill-rose-500 motion-safe:transition-all motion-safe:duration-500"
                style={{ y: 140 - hP, height: hP }} />
              <rect x="180" width="90" rx="0" className="fill-accent-solid motion-safe:transition-all motion-safe:duration-500"
                style={{ y: 140 - hRest, height: hRest }} />
              <rect x="180" width="90" rx="0" className="fill-amber-400 motion-safe:transition-all motion-safe:duration-500"
                style={{ y: 140 - hRest - hUtrz, height: hUtrz }} />
              <text x="95" y="158" textAnchor="middle" className="fill-gray-600 text-[11px] dark:fill-gray-400">ręcznie</text>
              <text x="225" y="158" textAnchor="middle" className="fill-gray-600 text-[11px] dark:fill-gray-400">z automatyzacją</text>
              <text x="95" y={Math.max(12, 140 - hP - 6)} textAnchor="middle" className="fill-gray-900 text-[12px] font-semibold dark:fill-white">{zl(r.kosztMies)}</text>
              <text x="225" y={Math.max(12, 140 - hRest - hUtrz - 6)} textAnchor="middle" className="fill-gray-900 text-[12px] font-semibold dark:fill-white">{zl(poAut + utrz)}</text>
            </svg>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Żółty pasek to utrzymanie automatu ({zl(utrz)} miesięcznie), niebieski to praca, która zostaje ręcznie.
            </p>
          </div>

          <div className={KARTA}>
            <p className={NAGLOWEK}>Skumulowany zysk po wdrożeniu</p>
            <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full" role="img"
              aria-label={`Wykres skumulowanego wyniku w ${r.horyzont} miesiącach. Po ${m} miesiącach: ${zl(wynikM)}. Zwrot: ${miesiace(r.zwrot)}.`}>
              <defs>
                <clipPath id="kw-nad"><rect x="0" y="0" width={W} height={Math.max(0, y0)} /></clipPath>
                <clipPath id="kw-pod"><rect x="0" y={y0} width={W} height={Math.max(0, H - y0)} /></clipPath>
              </defs>
              {ticksY.map((t) => (
                <g key={t}>
                  <line x1={L} x2={W - R} y1={Y(t)} y2={Y(t)} className="stroke-gray-200 dark:stroke-gray-800" />
                  <text x={L - 6} y={Y(t) + 4} textAnchor="end" className="fill-gray-500 text-[14px] dark:fill-gray-400">{skrot(t)}</text>
                </g>
              ))}
              {ticksX.map((t) => (
                <text key={t} x={X(t)} y={H - 16} textAnchor="middle" className="fill-gray-500 text-[14px] dark:fill-gray-400">{t}</text>
              ))}
              <text x={W - R} y={H - 1} textAnchor="end" className="fill-gray-500 text-[12px] dark:fill-gray-400">miesiące po starcie, zł narastająco</text>
              <line x1={L} x2={W - R} y1={y0} y2={y0} strokeDasharray="4 3" className="stroke-gray-500 dark:stroke-gray-400" />
              <path d={`${linia} L${X(r.horyzont)},${y0} L${X(0)},${y0} Z`} clipPath="url(#kw-nad)" className="fill-emerald-500/20" />
              <path d={`${linia} L${X(r.horyzont)},${y0} L${X(0)},${y0} Z`} clipPath="url(#kw-pod)" className="fill-rose-500/20" />
              <path d={linia} fill="none" strokeWidth="2.5" clipPath="url(#kw-nad)" className="stroke-emerald-600 dark:stroke-emerald-400" />
              <path d={linia} fill="none" strokeWidth="2.5" clipPath="url(#kw-pod)" className="stroke-rose-500" />
              {zwrotWidoczny && r.zwrot !== null && (
                <g>
                  <circle cx={X(r.zwrot)} cy={y0} r="5" className="fill-white stroke-emerald-600 dark:fill-gray-900 dark:stroke-emerald-400" strokeWidth="2" />
                  <text x={Math.min(Math.max(X(r.zwrot), L + 60), W - 70)} y={y0 - 10} textAnchor="middle" className="fill-gray-900 text-[14px] font-semibold dark:fill-white">
                    zwrot: {miesiace(r.zwrot)}
                  </text>
                </g>
              )}
              <g style={{ transform: `translateX(${X(m)}px)` }} className="motion-safe:transition-transform motion-safe:duration-150">
                <line x1="0" x2="0" y1={T} y2={H - B} className="stroke-accent" strokeWidth="1.5" />
              </g>
              <circle cx={X(m)} cy={Y(ys[m] ?? ys[ys.length - 1])} r="6" className="fill-accent-solid stroke-white dark:stroke-gray-900" strokeWidth="2" />
            </svg>

            <div className="mt-2 flex items-center gap-3 print:hidden">
              <label htmlFor="kw-kursor" className="whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">Miesiąc</label>
              <input id="kw-kursor" type="range" min={0} max={r.horyzont} step={1} value={m}
                onChange={(e) => setKursor(Number(e.target.value))}
                aria-valuetext={`Miesiąc ${m}: ${zl(wynikM)}`}
                className="h-11 w-full cursor-pointer accent-[rgb(var(--accent-solid))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" />
            </div>
            <p className="mt-1 text-sm text-gray-900 dark:text-white">
              Po {m} {m === 1 ? "miesiącu" : "miesiącach"}:{" "}
              <strong className={wynikM >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                {wynikM >= 0 ? "+" : ""}{zl(wynikM)}
              </strong>
              <span className="text-gray-500 dark:text-gray-400"> {wynikM >= 0 ? "ponad koszt wdrożenia" : "do odrobienia"}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 print:hidden">
            <button type="button" className="btn-primary !px-4 !py-2 text-sm" onClick={() => { zglosZdarzenie("koszt_recznej_pracy_druk"); window.print(); }}>Drukuj / zapisz PDF</button>
            <button type="button" className="btn-secondary !px-4 !py-2 text-sm" onClick={() => kopiuj("wynik")}>
              {skopiowano === "wynik" ? "Skopiowano" : "Kopiuj wynik"}
            </button>
            <button type="button" className="btn-secondary !px-4 !py-2 text-sm" onClick={() => kopiuj("link")}>
              {skopiowano === "link" ? "Skopiowano" : "Kopiuj link z danymi"}
            </button>
            {skopiowano === "blad" && <span className="self-center text-sm text-rose-600">Przeglądarka nie pozwoliła skopiować.</span>}
          </div>
          <div className="print:hidden">
            <FormularzKrotki
              formId="koszt_recznej"
              zawsze
              bezTelefonu
              naglowek="Podamy prawdziwą cenę automatu dla tej pracy"
              opisPlaceholder="Co robicie ręcznie?"
              przycisk="Wyślij, odpiszemy z ceną"
              dolacz={() => (uzyte.current ? tekst : "")}
            />
            <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
              Do wiadomości dołączymy Twój wynik z kalkulatora.
            </p>
          </div>
        </div>

        {/* POLA */}
        <div className="order-2 min-w-0 space-y-5 print:hidden lg:order-1">
          <fieldset className={KARTA}>
            <legend className="px-1 text-sm font-bold text-gray-900 dark:text-white">1. Koszt godziny pracy</legend>
            <div className="mt-1 flex gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800" role="group" aria-label="Sposób podania kosztu godziny">
              <button type="button" aria-pressed={w.zPensji} className={przelacznik(w.zPensji)} onClick={() => ustaw("zPensji", true)}>Policz z pensji</button>
              <button type="button" aria-pressed={!w.zPensji} className={przelacznik(!w.zPensji)} onClick={() => ustaw("zPensji", false)}>Znam stawkę</button>
            </div>
            <div className="mt-3 grid gap-x-3 sm:grid-cols-2">
              {w.zPensji ? (
                <>
                  <PoleLiczbowe label="Pensja brutto miesięcznie" unit="zł" value={w.brutto} onChange={(v) => ustaw("brutto", v)} min={0} max={500000} />
                  <PoleLiczbowe label="Narzuty pracodawcy" unit="%" value={w.narzut} onChange={(v) => ustaw("narzut", v)} min={0} max={100}
                    hint="Orientacyjnie 20,48% (2026, bez PPK). Zobacz założenia." />
                  <PoleLiczbowe label="Płatne godziny w miesiącu" unit="h" value={w.godzinWMiesiacu} onChange={(v) => ustaw("godzinWMiesiacu", v)} min={1} max={744}
                    hint="168 godzin to pełny etat bez urlopu." className="sm:col-span-2" />
                </>
              ) : (
                <PoleLiczbowe label="Pełny koszt godziny pracownika" unit="zł/h" value={w.stawkaReczna} onChange={(v) => ustaw("stawkaReczna", v)} min={0} max={5000}
                  className="sm:col-span-2" hint="Razem z narzutami, nie sama pensja brutto." />
              )}
            </div>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">Wychodzi: <strong>{zl(stawka)}</strong> za godzinę.</p>
          </fieldset>

          <fieldset className={KARTA}>
            <legend className="px-1 text-sm font-bold text-gray-900 dark:text-white">2. Ręczna praca</legend>
            <div className="mt-1 grid gap-x-3 sm:grid-cols-2">
              <PoleLiczbowe label="Wykonań w miesiącu" value={w.wykonan} onChange={(v) => ustaw("wykonan", v)} min={0} max={10000000} hint="Faktur, zapytań, przepisań." />
              <PoleLiczbowe label="Minut na jedno wykonanie" unit="min" value={w.minut} onChange={(v) => ustaw("minut", v)} min={0} max={100000} />
              <PoleLiczbowe label="Wykonań z błędem" unit="%" value={w.bledyProc} onChange={(v) => ustaw("bledyProc", v)} min={0} max={100} />
              <PoleLiczbowe label="Koszt poprawy jednego błędu" unit="zł" value={w.kosztBledu} onChange={(v) => ustaw("kosztBledu", v)} min={0} max={1000000}
                hint="Czas, korekta, reklamacja." />
            </div>
          </fieldset>

          <fieldset className={KARTA}>
            <legend className="px-1 text-sm font-bold text-gray-900 dark:text-white">3. Automatyzacja</legend>
            <div className="mt-1 grid gap-x-3 sm:grid-cols-2">
              <PoleLiczbowe label="Ile czasu zdejmie" unit="%" value={w.redukcjaCzasu} onChange={(v) => ustaw("redukcjaCzasu", v)} min={0} max={100}
                hint="Rzadko 100%: wyjątki zostają człowiekowi." />
              <PoleLiczbowe label="Ile błędów zniknie" unit="%" value={w.redukcjaBledow} onChange={(v) => ustaw("redukcjaBledow", v)} min={0} max={100} />
              <PoleLiczbowe label="Koszt wdrożenia (jednorazowo)" unit="zł" value={w.wdrozenie} onChange={(v) => ustaw("wdrozenie", v)} min={0} max={100000000} />
              <PoleLiczbowe label="Utrzymanie i licencje" unit="zł/mies." value={w.utrzymanie} onChange={(v) => ustaw("utrzymanie", v)} min={0} max={10000000} />
              <PoleLiczbowe label="Horyzont wykresu" unit="mies." value={w.horyzont} onChange={(v) => ustaw("horyzont", v)} min={6} max={120} className="sm:col-span-2" />
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-secondary !px-4 !py-2 text-sm" onClick={() => { setW(DOMYSLNE); setKursor(12); }}>Przywróć przykład</button>
            <p className="text-xs text-gray-500 dark:text-gray-400">Dane zostają w przeglądarce i w adresie strony. Dostajemy je tylko wtedy, gdy wyślesz formularz.</p>
          </div>
        </div>
      </div>

      <details className="mt-6 rounded-xl border border-gray-200 p-4 text-sm text-gray-700 open:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:open:bg-gray-900 print:open">
        <summary className="min-h-[40px] cursor-pointer font-semibold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-white">Założenia i wzory</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Koszt godziny = pensja brutto × (1 + narzuty) ÷ płatne godziny w miesiącu. Przykład z pól: {zl(DOMYSLNE.brutto)} × 1,2048 ÷ 168 = {zl(stawkaGodziny(DOMYSLNE))} za godzinę.</li>
          <li>Narzuty 20,48% to orientacyjnie składki pracodawcy w 2026: emerytalna 9,76%, rentowa 6,50%, wypadkowa 1,67% (stawka zależy od branży), Fundusz Pracy 2,45%, FGŚP 0,10%. Bez PPK, bez kosztów miejsca pracy. Zweryfikuj z kadrami.</li>
          <li>Koszt ręcznie na miesiąc = wykonania × minuty ÷ 60 × koszt godziny + wykonania × odsetek błędów × koszt poprawy.</li>
          <li>Oszczędność brutto = koszt czasu × redukcja czasu + koszt błędów × redukcja błędów. Netto = brutto minus utrzymanie.</li>
          <li>Czas zwrotu = koszt wdrożenia ÷ oszczędność netto miesięcznie. ROI po 12 miesiącach = (12 × netto minus wdrożenie) ÷ wdrożenie.</li>
          <li>Nie liczymy podatku, amortyzacji, wzrostu płac ani wartości odzyskanego czasu poza kosztem godziny. To rachunek orientacyjny, nie obietnica wyniku.</li>
        </ul>
      </details>
    </section>
  );
}
