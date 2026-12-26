"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FormularzKrotki from "@/components/FormularzKrotki";
import LiczbaPlynna from "@/components/LiczbaPlynna";
import PoleLiczbowe from "@/components/PoleLiczbowe";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import {
  NAZWY_CWIARTEK,
  OPIS_REGUL,
  PRZYKLADY,
  ZALOZENIA,
  doQuery,
  policz,
  zQuery,
  type Cwiartka,
  type Proces,
  type Regul,
  type Zalozenia,
} from "@/lib/narzedzia-fl/mapa-procesow";

const KARTA = "rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900";
const NAGLOWEK = "text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

const OPIS_CWIARTKI: Record<Cwiartka, string> = {
  start: "Duża oszczędność i prosta do zbudowania: zacznij od tego.",
  trudne: "Duży zysk, ale najpierw uprość: ustal reguły i ogranicz liczbę systemów.",
  drobiazgi: "Mała oszczędność, ale tanio: szybka wygrana, gdy będzie wolny dzień.",
  zostaw: "Zostaw ręcznie albo wróć, gdy proces urośnie.",
};

const KOLOR_CWIARTKI: Record<Cwiartka, string> = {
  start: "fill-accent-solid",
  trudne: "fill-amber-500",
  drobiazgi: "fill-sky-600",
  zostaw: "fill-gray-500",
};

const TLO_CWIARTKI: Record<Cwiartka, string> = {
  start: "bg-accent-solid",
  trudne: "bg-amber-500",
  drobiazgi: "bg-sky-600",
  zostaw: "bg-gray-500",
};

const zl = (x: number) => `${Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zł`;
const h1 = (x: number) => `${x.toFixed(1).replace(".", ",")} h`;

// Geometria macierzy
const S = 440, L = 46, T = 14, PW = 380, PH = 372;
const PX = (latwosc: number) => L + (latwosc / 100) * PW;
const PY = (oplacalnosc: number) => T + (1 - oplacalnosc / 100) * PH;

let licznik = 100;
const noweId = () => `n${++licznik}`;

export default function MapaProcesow() {
  const [procesy, setProcesy] = useState<Proces[]>(PRZYKLADY);
  const [z, setZ] = useState<Zalozenia>(ZALOZENIA);
  const [gotowe, setGotowe] = useState(false);
  const [wybrany, setWybrany] = useState<string | null>(PRZYKLADY[0].id);
  const [przeciaga, setPrzeciaga] = useState(false);
  const [skopiowano, setSkopiowano] = useState("");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uzyte = useRef(false);

  useEffect(() => {
    if (location.search) {
      const q = zQuery(location.search);
      if (q) {
        setProcesy(q.procesy);
        setZ(q.z);
        setWybrany(q.procesy[0]?.id ?? null);
      }
    }
    setGotowe(true);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    const q = doQuery(procesy, z);
    history.replaceState(null, "", q === doQuery(PRZYKLADY, ZALOZENIA) ? location.pathname : `${location.pathname}?${q}`);
  }, [procesy, z, gotowe]);

  const uzycie = () => {
    if (!uzyte.current) {
      uzyte.current = true;
      zglosZdarzenie("mapa_procesow_uzycie");
    }
  };

  const zmien = (id: string, patch: Partial<Proces>) => {
    uzycie();
    setProcesy((s) => s.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const wynik = useMemo(() => policz(procesy, z), [procesy, z]);
  const indeks = (id: string) => procesy.findIndex((p) => p.id === id) + 1;
  const oceniony = wynik.oceny.find((o) => o.p.id === wybrany) ?? null;

  function dodaj() {
    uzycie();
    const id = noweId();
    setProcesy((s) => [...s, { id, nazwa: "", wykonan: 0, minut: 0, osob: 1, bledyProc: 0, systemow: 1, reguly: "jasne" }]);
    setWybrany(id);
  }
  function usun(id: string) {
    uzycie();
    setProcesy((s) => s.filter((p) => p.id !== id));
    if (wybrany === id) setWybrany(null);
  }

  function zPunktu(e: React.PointerEvent) {
    const svg = svgRef.current;
    if (!svg || !wybrany) return;
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * S;
    const y = ((e.clientY - r.top) / r.height) * S;
    const lat = Math.round(Math.min(100, Math.max(0, ((x - L) / PW) * 100)));
    const opl = Math.round(Math.min(100, Math.max(0, (1 - (y - T) / PH) * 100)));
    zmien(wybrany, { ovLatwosc: lat, ovOplacalnosc: opl });
  }

  function klawisz(e: React.KeyboardEvent, id: string, lat: number, opl: number) {
    const d: Record<string, [number, number]> = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] };
    const krok = d[e.key];
    if (!krok) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setWybrany(id);
      }
      return;
    }
    e.preventDefault();
    setWybrany(id);
    zmien(id, {
      ovLatwosc: Math.min(100, Math.max(0, Math.round(lat + krok[0]))),
      ovOplacalnosc: Math.min(100, Math.max(0, Math.round(opl + krok[1]))),
    });
  }

  const tekst = [
    "Kolejność wdrożeń (od najbardziej opłacalnej i łatwej):",
    ...wynik.oceny.map(
      (o, i) => `${i + 1}. ${o.p.nazwa || "Proces bez nazwy"}: ${NAZWY_CWIARTEK[o.cwiartka]}, oszczędność ok. ${h1(o.godzinOszczedzone)} i ${zl(o.zlOszczedzone)} miesięcznie.`,
    ),
    `Pierwsza fala (${wynik.pierwszaFala.length}): ok. ${h1(wynik.suma.godzin)} i ${zl(wynik.suma.zl)} miesięcznie, ${zl(wynik.suma.zl * 12)} rocznie.`,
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

  const POLE_TEKST =
    "min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white";

  return (
    <section aria-label="Mapa procesów do automatyzacji" className="mx-auto w-full max-w-5xl">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* MACIERZ I WYNIK */}
        <div className="order-1 min-w-0 space-y-4 lg:order-2">
          <div className={KARTA}>
            <p className={NAGLOWEK}>Macierz: opłacalność i łatwość</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 print:hidden">
              Kliknij punkt albo przeciągnij go, żeby sprawdzić „co jeśli”. Z klawiatury: Tab do punktu i strzałki.
            </p>
            <svg
              ref={svgRef}
              viewBox={`0 0 ${S} ${S}`}
              className="mt-2 h-auto w-full select-none"
              role="group"
              aria-label="Macierz procesów: oś pozioma łatwość wdrożenia, oś pionowa opłacalność"
              onPointerMove={(e) => przeciaga && zPunktu(e)}
              onPointerUp={() => setPrzeciaga(false)}
              onPointerCancel={() => setPrzeciaga(false)}
            >
              <rect x={PX(50)} y={T} width={PW / 2} height={PH / 2} className="fill-accent/10" />
              <rect x={L} y={T} width={PW / 2} height={PH / 2} className="fill-amber-500/10" />
              <rect x={PX(50)} y={PY(50)} width={PW / 2} height={PH / 2} className="fill-sky-500/10" />
              <rect x={L} y={PY(50)} width={PW / 2} height={PH / 2} className="fill-gray-500/10" />
              <rect x={L} y={T} width={PW} height={PH} fill="none" className="stroke-gray-300 dark:stroke-gray-700" />
              <line x1={PX(50)} x2={PX(50)} y1={T} y2={T + PH} strokeDasharray="4 3" className="stroke-gray-400 dark:stroke-gray-600" />
              <line x1={L} x2={L + PW} y1={PY(50)} y2={PY(50)} strokeDasharray="4 3" className="stroke-gray-400 dark:stroke-gray-600" />
              <text x={L + PW - 6} y={T + 16} textAnchor="end" className="fill-accent text-[13px] font-semibold">Zacznij tu</text>
              <text x={L + 6} y={T + 16} className="fill-amber-700 text-[13px] font-semibold dark:fill-amber-400">Duże, ale trudne</text>
              <text x={L + PW - 6} y={T + PH - 8} textAnchor="end" className="fill-sky-700 text-[13px] font-semibold dark:fill-sky-400">Drobiazgi</text>
              <text x={L + 6} y={T + PH - 8} className="fill-gray-600 text-[13px] font-semibold dark:fill-gray-400">Zostaw</text>
              <text x={L + PW / 2} y={S - 6} textAnchor="middle" className="fill-gray-600 text-[13px] dark:fill-gray-400">łatwość wdrożenia, 0 do 100 pkt →</text>
              <text transform={`translate(12 ${T + PH / 2}) rotate(-90)`} textAnchor="middle" className="fill-gray-600 text-[13px] dark:fill-gray-400">opłacalność, 0 do 100 pkt →</text>

              {wynik.oceny.map((o) => {
                const r = 10 + Math.min(7, o.godzinOszczedzone / 3);
                const akt = o.p.id === wybrany;
                return (
                  <g
                    key={o.p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${indeks(o.p.id)}. ${o.p.nazwa || "Proces bez nazwy"}: łatwość ${Math.round(o.latwosc)}, opłacalność ${Math.round(o.oplacalnosc)}, ${NAZWY_CWIARTEK[o.cwiartka]}. Strzałkami przesuniesz punkt.`}
                    aria-pressed={akt}
                    onKeyDown={(e) => klawisz(e, o.p.id, o.latwosc, o.oplacalnosc)}
                    onPointerDown={(e) => {
                      (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
                      setWybrany(o.p.id);
                      setPrzeciaga(true);
                    }}
                    style={{ transform: `translate(${PX(o.latwosc)}px, ${PY(o.oplacalnosc)}px)`, touchAction: "none", cursor: przeciaga && akt ? "grabbing" : "grab" }}
                    className={`outline-none [&:focus-visible>circle.fok]:stroke-accent [&:focus-visible>circle.fok]:opacity-100 ${przeciaga ? "" : "motion-safe:transition-transform motion-safe:duration-300"}`}
                  >
                    <circle r="24" fill="transparent" />
                    <circle className="fok fill-none opacity-0" r={r + 5} strokeWidth="3" />
                    {akt && <circle r={r + 4} fill="none" strokeWidth="2" className="stroke-gray-900 dark:stroke-white" />}
                    <circle r={r} className={`${KOLOR_CWIARTKI[o.cwiartka]} stroke-white dark:stroke-gray-900`} strokeWidth="2" />
                    <text y="4" textAnchor="middle" className="pointer-events-none fill-white text-[12px] font-bold">{indeks(o.p.id)}</text>
                    {o.reczne && <circle cx={r - 2} cy={-r + 2} r="3.5" className="fill-white stroke-gray-900 dark:stroke-gray-900" strokeWidth="1.5" />}
                  </g>
                );
              })}
              {wynik.oceny.length === 0 && (
                <text x={L + PW / 2} y={T + PH / 2} textAnchor="middle" className="fill-gray-500 text-[13px] dark:fill-gray-400">Uzupełnij wykonania i minuty, a punkty się pojawią.</text>
              )}
            </svg>
            <div className="min-h-[88px] text-sm" aria-live="polite">
              {oceniony ? (
                <div className="mt-2 rounded-lg bg-gray-50 p-3 dark:bg-gray-800/60">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {indeks(oceniony.p.id)}. {oceniony.p.nazwa || "Proces bez nazwy"}: {NAZWY_CWIARTEK[oceniony.cwiartka]}
                  </p>
                  <p className="mt-0.5 text-gray-700 dark:text-gray-300">{OPIS_CWIARTKI[oceniony.cwiartka]}</p>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    Opłacalność {Math.round(oceniony.oplacalnosc)}, łatwość {Math.round(oceniony.latwosc)}, oszczędność ok. {h1(oceniony.godzinOszczedzone)} i {zl(oceniony.zlOszczedzone)} miesięcznie.
                  </p>
                  {oceniony.reczne && (
                    <button type="button" className="mt-1 min-h-[40px] text-xs font-medium text-accent underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent print:hidden"
                      onClick={() => zmien(oceniony.p.id, { ovLatwosc: undefined, ovOplacalnosc: undefined })}>
                      Przywróć wyliczone położenie
                    </button>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-gray-500 dark:text-gray-400">Wybierz punkt, żeby zobaczyć szczegóły.</p>
              )}
            </div>
          </div>

          <div className={KARTA} aria-live="polite">
            <p className={NAGLOWEK}>{wynik.pierwszaFalaToStart ? "Pierwsza fala: procesy z ćwiartki „Zacznij tu”" : "Pierwsza fala: trzy najlepsze z listy"}</p>
            {wynik.oceny.length === 0 ? (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Dodaj choć jeden proces z liczbą wykonań i minut, a ułożymy kolejność wdrożeń.</p>
            ) : (
              <>
                <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                  <LiczbaPlynna value={wynik.suma.zl * 12} format={zl} /> <span className="text-base font-medium text-gray-500 dark:text-gray-400">rocznie</span>
                </p>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                  <LiczbaPlynna value={wynik.suma.godzin} format={h1} /> i <LiczbaPlynna value={wynik.suma.zl} format={zl} /> miesięcznie z {wynik.pierwszaFala.length}{" "}
                  {wynik.pierwszaFala.length === 1 ? "procesu" : "procesów"}, przy założeniu, że automat zdejmie {z.skutecznosc}% czasu.
                </p>
                {!wynik.pierwszaFalaToStart && (
                  <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    Żaden proces nie jest jednocześnie opłacalny i prosty. Zacznij od najlepszego z listy albo uprość reguły w największych.
                  </p>
                )}
              </>
            )}
          </div>

          {wynik.oceny.length > 0 && (
            <div className={KARTA}>
              <p className={NAGLOWEK}>Kolejność wdrożeń</p>
              <ol className="mt-2 divide-y divide-gray-200 dark:divide-gray-800">
                {wynik.oceny.map((o, i) => (
                  <li key={o.p.id}>
                    <button
                      type="button"
                      onClick={() => setWybrany(o.p.id)}
                      className={`flex min-h-[48px] w-full items-center gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent print:min-h-0 ${o.p.id === wybrany ? "font-semibold" : ""}`}
                    >
                      <span className="w-5 shrink-0 text-sm tabular-nums text-gray-500 dark:text-gray-400">{i + 1}.</span>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${TLO_CWIARTKI[o.cwiartka]}`}>{indeks(o.p.id)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-gray-900 dark:text-white">{o.p.nazwa || "Proces bez nazwy"}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{NAZWY_CWIARTEK[o.cwiartka]}</span>
                      </span>
                      <span className="shrink-0 text-right text-xs text-gray-700 dark:text-gray-300">
                        {h1(o.godzinOszczedzone)}
                        <br />
                        {zl(o.zlOszczedzone)}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Kolejność wg pierwiastka z iloczynu opłacalności i łatwości. Kwoty to oszczędność miesięczna.</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2 print:hidden">
            <button type="button" className="btn-primary !px-4 !py-2 text-sm" onClick={() => { zglosZdarzenie("mapa_procesow_druk"); window.print(); }}>Drukuj / zapisz PDF</button>
            <button type="button" className="btn-secondary !px-4 !py-2 text-sm" onClick={() => kopiuj("wynik")}>{skopiowano === "wynik" ? "Skopiowano" : "Kopiuj wynik"}</button>
            <button type="button" className="btn-secondary !px-4 !py-2 text-sm" onClick={() => kopiuj("link")}>{skopiowano === "link" ? "Skopiowano" : "Kopiuj link z danymi"}</button>
            {skopiowano === "blad" && <span className="self-center text-sm text-rose-600">Przeglądarka nie pozwoliła skopiować.</span>}
          </div>
          {wynik.oceny.length > 0 && (
            <div className="print:hidden">
              <FormularzKrotki
                formId="mapa_procesow"
                zawsze
                bezTelefonu
                naglowek="Wyślij mapę, podamy cenę pierwszego procesu"
                opisPlaceholder="Z jakich programów korzystasz?"
                przycisk="Wyślij, odpiszemy z ceną"
                dolacz={() =>
                  procesy === PRZYKLADY
                    ? ""
                    : `Mapa procesów: ${wynik.oceny
                        .slice(0, 5)
                        .map((o, i) => `${i + 1}. ${o.p.nazwa || "bez nazwy"}, ${h1(o.godzinOszczedzone)}, ${zl(o.zlOszczedzone)} mies.`)
                        .join(" ")}`
                }
              />
            </div>
          )}
        </div>

        {/* PROCESY */}
        <div className="order-2 min-w-0 space-y-4 print:hidden lg:order-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Twoje procesy ({procesy.length})</h2>
            <div className="flex gap-2">
              <button type="button" className="btn-secondary !px-3 !py-2 text-sm" onClick={() => { uzycie(); setProcesy([]); setWybrany(null); }} disabled={procesy.length === 0}>Wyczyść</button>
              <button type="button" className="btn-primary !px-3 !py-2 text-sm" onClick={dodaj}>Dodaj proces</button>
            </div>
          </div>

          {procesy.length === 0 && (
            <div className={`${KARTA} text-sm text-gray-600 dark:text-gray-400`}>
              Nie ma jeszcze żadnego procesu. Dodaj pierwszy: czynność, którą ktoś w firmie powtarza co tydzień, na przykład wystawianie faktur albo przepisywanie zapytań.
              <button type="button" className="mt-2 block min-h-[40px] font-medium text-accent underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={() => { setProcesy(PRZYKLADY); setWybrany(PRZYKLADY[0].id); }}>Wstaw przykładowe procesy</button>
            </div>
          )}

          {procesy.map((p) => {
            const o = wynik.oceny.find((x) => x.p.id === p.id);
            const niepelny = !(p.wykonan > 0 && p.minut > 0);
            return (
              <fieldset
                key={p.id}
                onFocus={() => setWybrany(p.id)}
                className={`${KARTA} ${p.id === wybrany ? "!border-accent" : ""}`}
              >
                <legend className="flex items-center gap-2 px-1 text-sm font-bold text-gray-900 dark:text-white">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs text-white ${o ? TLO_CWIARTKI[o.cwiartka] : "bg-gray-400"}`}>{indeks(p.id)}</span>
                  Proces {indeks(p.id)}
                </legend>
                <label htmlFor={`${p.id}-n`} className="block text-sm font-medium text-gray-900 dark:text-white">Nazwa</label>
                <input id={`${p.id}-n`} type="text" maxLength={80} value={p.nazwa} placeholder="np. Wystawianie faktur po zamówieniu" onChange={(e) => zmien(p.id, { nazwa: e.target.value })} className={`mt-1 ${POLE_TEKST}`} />
                <div className="mt-3 grid grid-cols-2 gap-x-3 sm:grid-cols-3">
                  <PoleLiczbowe label="Wykonań w miesiącu" value={p.wykonan} onChange={(v) => zmien(p.id, { wykonan: v })} min={0} max={10000000} />
                  <PoleLiczbowe label="Minut na wykonanie" unit="min" value={p.minut} onChange={(v) => zmien(p.id, { minut: v })} min={0} max={100000} />
                  <PoleLiczbowe label="Ile osób to robi" value={p.osob} onChange={(v) => zmien(p.id, { osob: Math.round(v) })} min={1} max={1000} />
                  <PoleLiczbowe label="Błędy" unit="%" value={p.bledyProc} onChange={(v) => zmien(p.id, { bledyProc: v })} min={0} max={100} />
                  <PoleLiczbowe label="Liczba systemów" value={p.systemow} onChange={(v) => zmien(p.id, { systemow: Math.round(v) })} min={1} max={50} />
                  <div>
                    <label htmlFor={`${p.id}-r`} className="block text-sm font-medium text-gray-900 dark:text-white">Reguły</label>
                    <select id={`${p.id}-r`} value={p.reguly} onChange={(e) => zmien(p.id, { reguly: e.target.value as Regul })} className={`mt-1 ${POLE_TEKST}`}>
                      {(Object.keys(OPIS_REGUL) as Regul[]).map((k) => <option key={k} value={k}>{OPIS_REGUL[k]}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {niepelny ? "Wpisz wykonania i minuty, żeby proces trafił na macierz." : o ? `Opłacalność ${Math.round(o.oplacalnosc)}, łatwość ${Math.round(o.latwosc)}.` : ""}
                  </p>
                  <button type="button" onClick={() => usun(p.id)} className="min-h-[40px] shrink-0 rounded px-2 text-sm text-rose-600 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-rose-400">Usuń</button>
                </div>
              </fieldset>
            );
          })}

          <fieldset className={KARTA}>
            <legend className="px-1 text-sm font-bold text-gray-900 dark:text-white">Założenia rachunku</legend>
            <div className="mt-1 grid grid-cols-2 gap-x-3">
              <PoleLiczbowe label="Koszt godziny" unit="zł/h" value={z.stawka} onChange={(v) => { uzycie(); setZ((s) => ({ ...s, stawka: v })); }} min={0} max={5000} hint="Z narzutami." />
              <PoleLiczbowe label="Ile czasu zdejmie automat" unit="%" value={z.skutecznosc} onChange={(v) => { uzycie(); setZ((s) => ({ ...s, skutecznosc: v })); }} min={0} max={100} />
              <PoleLiczbowe label="Poprawa błędu to tyle wykonań" value={z.mnoznikBledu} onChange={(v) => { uzycie(); setZ((s) => ({ ...s, mnoznikBledu: v })); }} min={0} max={50} hint="Mnożnik czasu jednego wykonania." />
              <PoleLiczbowe label="Godzin dla 100 pkt opłacalności" unit="h" value={z.godzinDo100} onChange={(v) => { uzycie(); setZ((s) => ({ ...s, godzinDo100: v })); }} min={1} max={10000} hint="Oszczędność miesięczna." />
            </div>
          </fieldset>
        </div>
      </div>

      <details className="mt-6 rounded-xl border border-gray-200 p-4 text-sm text-gray-700 open:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:open:bg-gray-900 print:open">
        <summary className="min-h-[40px] cursor-pointer font-semibold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-white">Jak liczymy punkty</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Godziny miesięcznie = wykonania × minuty ÷ 60 × (1 + odsetek błędów × mnożnik poprawy). Oszczędność = godziny × część czasu, którą zdejmuje automat.</li>
          <li>Opłacalność = oszczędność w godzinach ÷ próg „100 pkt”, maksymalnie 100. Próg ustawiasz w założeniach, bo dla firmy z jednym pracownikiem 20 godzin to dużo, a dla większej mało.</li>
          <li>Łatwość startuje od 100 pkt. Odejmujemy 10 pkt za każdy system ponad jeden (maks. 50), 4 pkt za każdą osobę ponad jedną (maks. 20) oraz 15 pkt za wyjątki w regułach albo 35 pkt, gdy decyduje człowiek. Dolna granica to 5 pkt.</li>
          <li>Ćwiartki dzieli próg 50 pkt na obu osiach. Kolejność to pierwiastek z iloczynu obu ocen, więc proces opłacalny, ale beznadziejnie trudny, nie wyprzedzi prostego i sensownego.</li>
          <li>To ocena wstępna do rozmowy o priorytetach, nie wycena. Przesunięcie punktu ręcznie zaznacza go białą kropką i nie zmienia danych procesu.</li>
        </ul>
      </details>
    </section>
  );
}
