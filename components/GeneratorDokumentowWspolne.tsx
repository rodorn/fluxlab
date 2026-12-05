"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { naHtml, naTekst, opakujDoc } from "@/lib/narzedzia-fl/generator-dokumentow-silnik";
import type { Blok, Run } from "@/lib/narzedzia-fl/generator-dokumentow-silnik";

export const POLE =
  "w-full min-h-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";
export const ETYKIETA = "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";
export const PRZYCISK =
  "inline-flex min-h-10 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 text-sm font-medium text-gray-800 dark:text-gray-100 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function useRedukcjaRuchu(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(q.matches);
    const f = () => setR(q.matches);
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return r;
}

/** Liczba płynnie dochodząca do wartości po każdej zmianie, bez animacji przy reduced-motion. */
export function useLiczbaPlynna(cel: number): number {
  const redukcja = useRedukcjaRuchu();
  const [v, setV] = useState(cel);
  const ref = useRef(cel);
  useEffect(() => {
    if (redukcja) {
      ref.current = cel;
      setV(cel);
      return;
    }
    const start = ref.current;
    const t0 = performance.now();
    let id = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const e = 1 - Math.pow(1 - p, 3);
      const w = start + (cel - start) * e;
      ref.current = w;
      setV(w);
      if (p < 1) id = requestAnimationFrame(krok);
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [cel, redukcja]);
  return Math.round(v);
}

const LINIE = [0.18, 0.3, 0.42, 0.54, 0.66, 0.78];

/** Kartka, której linie zapełniają się razem z postępem; przy 100% pojawia się pieczęć. */
export function Kartka({ proc, etykieta }: { proc: number; etykieta: string }) {
  const pokazane = useLiczbaPlynna(proc);
  const zapelnione = (pokazane / 100) * LINIE.length;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 120 150" className="h-24 w-[77px] shrink-0" role="img" aria-label={`${etykieta}: ${proc}%`}>
        <rect x="6" y="6" width="108" height="138" rx="4" className="fill-white stroke-gray-300 dark:fill-gray-100 dark:stroke-gray-500" strokeWidth="2" />
        <rect x="22" y="20" width="50" height="7" rx="2" className="fill-gray-800" />
        {LINIE.map((y, i) => {
          const czesc = Math.max(0, Math.min(1, zapelnione - i));
          return (
            <g key={y}>
              <rect x="22" y={y * 150} width="76" height="4" rx="2" className="fill-gray-200" />
              <rect x="22" y={y * 150} width={76 * czesc} height="4" rx="2" className="fill-accent" />
            </g>
          );
        })}
        {proc >= 100 && (
          <g transform="translate(84 118) rotate(-14)">
            <g className="gd-pieczec">
              <circle r="18" className="fill-none stroke-red-600" strokeWidth="2.5" />
              <circle r="14" className="fill-none stroke-red-600" strokeWidth="1" />
              <text textAnchor="middle" y="3" fontSize="8" fontWeight="700" className="fill-red-600">GOTOWE</text>
            </g>
          </g>
        )}
      </svg>
      <div aria-live="polite">
        <p className="text-3xl font-bold tabular-nums text-gray-900 dark:text-white">{pokazane}%</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{etykieta}</p>
      </div>
    </div>
  );
}

export const STYL_DRUKU = `
#gd-druk{display:none}
.gd-pieczec{transform-box:fill-box;transform-origin:center;animation:gd-stempel .35s cubic-bezier(.2,1.4,.4,1) both}
@keyframes gd-stempel{from{opacity:0;transform:scale(2.2)}to{opacity:1;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.gd-pieczec{animation:none}}
@media print{
  @page{size:A4;margin:20mm}
  body.gd-druk>*:not(#gd-druk){display:none!important}
  body.gd-druk #gd-druk{display:block!important;background:#fff;color:#000}
  body.gd-druk{background:#fff!important}
}`;

/** Wstawia treść do druku przed oknem druku, także przy Ctrl+P, i sprząta po nim. */
export function useDruk(pobierz: () => string) {
  const ref = useRef(pobierz);
  ref.current = pobierz;
  useEffect(() => {
    const wstaw = () => {
      let el = document.getElementById("gd-druk");
      if (!el) {
        el = document.createElement("div");
        el.id = "gd-druk";
        document.body.appendChild(el);
      }
      el.innerHTML = ref.current();
      document.body.classList.add("gd-druk");
    };
    const sprzatnij = () => {
      document.body.classList.remove("gd-druk");
      document.getElementById("gd-druk")?.remove();
    };
    window.addEventListener("beforeprint", wstaw);
    window.addEventListener("afterprint", sprzatnij);
    return () => {
      window.removeEventListener("beforeprint", wstaw);
      window.removeEventListener("afterprint", sprzatnij);
      sprzatnij();
    };
  }, []);
  return () => window.print();
}

function pobierzPlik(nazwa: string, tresc: string, mime: string) {
  const url = URL.createObjectURL(new Blob(["﻿", tresc], { type: `${mime};charset=utf-8` }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nazwa;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function PasekAkcji({
  bloki,
  tytul,
  plik,
  onDruk,
  onWyczysc,
  wyczyscEtykieta = "Wyczyść",
}: {
  bloki: Blok[];
  tytul: string;
  plik: string;
  onDruk: () => void;
  onWyczysc: () => void;
  wyczyscEtykieta?: string;
}) {
  const [info, setInfo] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const komunikat = (t: string) => {
    setInfo(t);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setInfo(""), 2200);
  };
  const kopiuj = async () => {
    try {
      await navigator.clipboard.writeText(naTekst(bloki));
      komunikat("Skopiowano tekst");
    } catch {
      komunikat("Przeglądarka nie pozwoliła skopiować");
    }
  };
  return (
    <div className="print:hidden">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={PRZYCISK} onClick={onDruk}>Drukuj / zapisz PDF</button>
        <button type="button" className={PRZYCISK} onClick={kopiuj}>Kopiuj tekst</button>
        <button type="button" className={PRZYCISK} onClick={() => pobierzPlik(`${plik}.doc`, opakujDoc(tytul, naHtml(bloki)), "application/msword")}>Pobierz .doc</button>
        <button type="button" className={PRZYCISK} onClick={() => pobierzPlik(`${plik}.txt`, naTekst(bloki), "text/plain")}>Pobierz .txt</button>
        <button type="button" className={PRZYCISK} onClick={onWyczysc}>{wyczyscEtykieta}</button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-emerald-700 dark:text-emerald-400">{info}</p>
    </div>
  );
}

function Biegi({ r, onPole }: { r: Run[]; onPole?: (id: string) => void }) {
  return (
    <>
      {r.map((x, i) => {
        const tresc = x.b ? <strong key={i}>{x.t}</strong> : x.t;
        if (x.s === "puste" && x.pole && onPole)
          return (
            <button
              key={i}
              type="button"
              onClick={() => onPole(x.pole!)}
              className="rounded bg-amber-200/80 px-0.5 text-amber-950 underline decoration-dotted hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700"
              style={{ font: "inherit" }}
              title="Przejdź do pola"
            >
              {x.t}
            </button>
          );
        return x.b ? tresc : <span key={i}>{x.t}</span>;
      })}
    </>
  );
}

const LITERY = "abcdefghijklmnopqrstuvwxyz";

/** Kartka A4: wszystkie wymiary w cqw, więc skaluje się z szerokością bez JS i bez skoku układu. */
export function PodgladKartki({ bloki, onPole, szerokosc }: { bloki: Blok[]; onPole?: (id: string) => void; szerokosc?: string }) {
  const akap = { margin: "0 0 1.2cqw 0" } as const;
  return (
    <div style={{ containerType: "inline-size", width: szerokosc ?? "100%" }} className="max-w-none">
      <div
        className="bg-white text-gray-900 shadow-lg ring-1 ring-black/10"
        style={{
          fontFamily: "'Times New Roman', Times, serif",
          fontSize: "1.85cqw",
          lineHeight: 1.45,
          padding: "9.5cqw 9.5cqw 9.5cqw",
          minHeight: "141.43cqw",
          backgroundImage: "linear-gradient(to bottom, transparent calc(141.43cqw - 1px), rgba(0,0,0,.14) calc(141.43cqw - 1px))",
          backgroundSize: "100% 141.43cqw",
        }}
      >
        {bloki.map((b, i) => {
          switch (b.k) {
            case "tytul":
              return <h3 key={i} style={{ fontSize: "2.5cqw", textAlign: "center", fontWeight: 700, margin: "0 0 2.4cqw" }}><Biegi r={b.r} onPole={onPole} /></h3>;
            case "podtytul":
              return <h4 key={i} style={{ fontWeight: 700, margin: "2.4cqw 0 1cqw" }}><Biegi r={b.r} onPole={onPole} /></h4>;
            case "srodek":
              return <p key={i} style={{ ...akap, textAlign: "center" }}><Biegi r={b.r} onPole={onPole} /></p>;
            case "prawo":
              return <p key={i} style={{ ...akap, textAlign: "right", whiteSpace: "pre-line" }}><Biegi r={b.r} onPole={onPole} /></p>;
            case "akapit":
              return <p key={i} style={{ ...akap, textAlign: "justify", whiteSpace: "pre-line", minHeight: "1em" }}><Biegi r={b.r} onPole={onPole} /></p>;
            case "sekcja":
              return <h4 key={i} style={{ fontWeight: 700, margin: "2cqw 0 0.6cqw" }}>{b.n}. <Biegi r={b.r} onPole={onPole} /></h4>;
            case "par":
              return (
                <div key={i} style={{ margin: "2cqw 0 0" }}>
                  <p style={{ textAlign: "center", fontWeight: 700, margin: "0 0 0.8cqw" }}>§&nbsp;{b.n}.<br />{b.tytul}</p>
                  {b.ust.map((u, j) => (
                    <div key={j}>
                      <p style={{ ...akap, textAlign: "justify" }}>{u.n ? <>{u.n}.&nbsp;</> : null}<Biegi r={u.r} onPole={onPole} /></p>
                      {u.pod?.map((p, k) => (
                        <p key={k} style={{ ...akap, textAlign: "justify", marginLeft: "4cqw" }}>{LITERY[k]})&nbsp;<Biegi r={p} onPole={onPole} /></p>
                      ))}
                    </div>
                  ))}
                </div>
              );
            case "lista":
              return (
                <ul key={i} style={{ ...akap, paddingLeft: b.znaczniki ? 0 : "3cqw", listStyle: b.znaczniki ? "none" : "disc" }}>
                  {b.items.map((it, j) => (
                    <li key={j}>{b.znaczniki ? (b.znaczniki[j] ? "☒ " : "☐ ") : null}<Biegi r={it} onPole={onPole} /></li>
                  ))}
                </ul>
              );
            case "numerowana":
              return (
                <ol key={i} style={{ ...akap, paddingLeft: "3.5cqw", listStyle: "decimal" }}>
                  {b.items.map((it, j) => <li key={j}><Biegi r={it} onPole={onPole} /></li>)}
                </ol>
              );
            case "tabela":
              return (
                <table key={i} style={{ ...akap, width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>{b.kol.map((c) => <th key={c} style={{ border: "1px solid #000", padding: "0.5cqw 1cqw", textAlign: "left" }}>{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.wiersze.map((r, j) => (
                      <tr key={j}>{r.map((c, k) => <td key={k} style={{ border: "1px solid #000", padding: "0.5cqw 1cqw", height: "3.4cqw", verticalAlign: "top" }}>{c}</td>)}</tr>
                    ))}
                    {b.suma && (
                      <tr>
                        <td colSpan={Math.max(1, b.kol.length - 1)} style={{ border: "1px solid #000", padding: "0.5cqw 1cqw", textAlign: "right", fontWeight: 700 }}>Razem</td>
                        <td style={{ border: "1px solid #000", padding: "0.5cqw 1cqw", fontWeight: 700 }}>{b.suma}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              );
            case "podpisy":
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-around", gap: "3cqw", margin: "7cqw 0 2cqw", textAlign: "center" }}>
                  {b.et.map((e, j) => (
                    <div key={j} style={{ flex: 1, borderTop: "1px solid #000", paddingTop: "0.6cqw", fontSize: "1.6cqw" }}><Biegi r={e} onPole={onPole} /></div>
                  ))}
                </div>
              );
          }
        })}
      </div>
    </div>
  );
}

export function Ramka({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-gray-200/80 bg-white/60 p-4 sm:p-5 dark:border-gray-800/80 dark:bg-gray-900/40 ${className}`}>{children}</div>;
}
