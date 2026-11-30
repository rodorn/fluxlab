"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const UJECIA = [
  { od: "0,0 s", tekst: "Ujęcie z drona: powolny najazd i lekki obrót kamery" },
  {
    od: "1,6 s",
    tekst: "Przyciemnienie dołu kadru i błysk światła po przekątnej",
  },
  {
    od: "2,4 s",
    tekst: "Logo: odsłonięcie maską od środka, sprężyste dojście do skali 100%",
  },
  {
    od: "3,4 s",
    tekst:
      "Tytuł: litery wchodzą z rozstrzelenia, linia akcentu rośnie od środka",
  },
  { od: "5,2 s", tekst: "Kadr końcowy z logo i tytułem, wyjście cięciem do odcinka" },
];

const PLIKI = [
  "MP4 H.264, 3840×2160, 25 kl./s (do montażu i publikacji)",
  "ProRes 422 HQ, 3840×2160 (master do dalszej obróbki)",
  "Projekt After Effects .aep z folderem materiałów, warstwy nazwane po polsku",
  "Tekst i logo jako osobne kompozycje: podmiana bez znajomości animacji",
];

export default function DemoCzolowki() {
  const [klucz, setKlucz] = useState(0);

  function odtworz() {
    zglosZdarzenie("demo_czolowka_odtworz");
    setKlucz((k) => k + 1);
  }

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
      <style>{CSS}</style>
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: krajobraz i logo są przykładowe
      </p>

      <div key={klucz} className="cz-kadr mt-4" aria-label="Podgląd czołówki">
        <svg
          className="cz-dron"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="czNiebo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e3a5f" />
              <stop offset="0.55" stopColor="#f2a65a" />
              <stop offset="1" stopColor="#f7d59c" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#czNiebo)" />
          <circle cx="1120" cy="470" r="70" fill="#ffe7b0" opacity="0.9" />
          <path
            d="M0 560 L180 470 L330 520 L520 400 L700 500 L880 420 L1060 510 L1260 430 L1440 500 L1600 450 L1600 900 L0 900Z"
            fill="#4b5d73"
          />
          <path
            d="M0 640 L220 560 L420 610 L640 540 L860 620 L1080 560 L1300 630 L1600 570 L1600 900 L0 900Z"
            fill="#33445a"
          />
          <path
            d="M0 720 C300 660 520 760 800 700 C1080 640 1300 740 1600 690 L1600 900 L0 900Z"
            fill="#22303f"
          />
          <path
            d="M-50 860 C400 760 700 820 1650 740"
            stroke="#c9d7e6"
            strokeWidth="10"
            fill="none"
            opacity="0.55"
          />
        </svg>
        <div className="cz-cien" />
        <div className="cz-blysk" />
        <div className="cz-srodek">
          <svg className="cz-logo" viewBox="0 0 120 120" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#fff"
              strokeWidth="6"
            />
            <path d="M34 78 L60 34 L86 78 Z" fill="#fff" />
            <path d="M48 78 L60 58 L72 78 Z" fill="#f2a65a" />
          </svg>
          <p className="cz-tytul">TWÓJ KANAŁ</p>
          <span className="cz-linia" />
        </div>
        <span className="cz-znak">4K · 3840×2160</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button onClick={odtworz} className="btn-primary text-sm">
          Odtwórz ponownie
        </button>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Długość podglądu: 6 s
        </span>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Oś czasu ujęć
          </h3>
          <ol className="mt-2 space-y-2 text-sm">
            {UJECIA.map((u) => (
              <li key={u.od} className="flex gap-3">
                <span className="w-12 shrink-0 font-mono text-indigo-600 dark:text-indigo-400">
                  {u.od}
                </span>
                <span className="text-gray-700 dark:text-gray-300">
                  {u.tekst}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Co Pan dostaje
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 dark:text-gray-300 list-disc pl-5">
            {PLIKI.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const CSS = `
.cz-kadr { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 12px; background: #000; }
.cz-dron { position: absolute; inset: 0; width: 100%; height: 100%; animation: czNajazd 6s cubic-bezier(.25,.1,.25,1) both; transform-origin: 70% 55%; }
.cz-cien { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,0) 60%); opacity: 0; animation: czPojaw .8s 1.6s ease-out both; }
.cz-blysk { position: absolute; top: -50%; left: -60%; width: 40%; height: 200%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent); transform: rotate(20deg); opacity: 0; animation: czBlysk 1s 1.7s ease-in-out both; }
.cz-srodek { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.5%; }
.cz-logo { width: 16%; clip-path: circle(0% at 50% 50%); transform: scale(.8); animation: czLogo 1s 2.4s cubic-bezier(.34,1.56,.64,1) both; filter: drop-shadow(0 4px 12px rgba(0,0,0,.4)); }
.cz-tytul { color: #fff; font-weight: 800; font-size: clamp(14px, 4.2vw, 44px); letter-spacing: .6em; opacity: 0; animation: czTytul 1.2s 3.4s cubic-bezier(.16,1,.3,1) both; text-shadow: 0 2px 10px rgba(0,0,0,.5); margin: 0; }
.cz-linia { display: block; height: 3px; width: 0; background: #f2a65a; animation: czLinia .7s 3.9s ease-out both; }
.cz-znak { position: absolute; right: 10px; top: 8px; font: 600 10px/1 ui-monospace, monospace; color: rgba(255,255,255,.7); background: rgba(0,0,0,.35); padding: 4px 6px; border-radius: 4px; }
@keyframes czNajazd { from { transform: scale(1.25) rotate(-2deg) translateY(4%); } to { transform: scale(1.02) rotate(0deg) translateY(0); } }
@keyframes czPojaw { from { opacity: 0; } to { opacity: 1; } }
@keyframes czBlysk { 0% { left: -60%; opacity: 0; } 30% { opacity: 1; } 100% { left: 120%; opacity: 0; } }
@keyframes czLogo { to { clip-path: circle(75% at 50% 50%); transform: scale(1); } }
@keyframes czTytul { from { opacity: 0; letter-spacing: 1.4em; } to { opacity: 1; letter-spacing: .35em; } }
@keyframes czLinia { to { width: 22%; } }
@media (prefers-reduced-motion: reduce) { .cz-kadr * { animation-duration: .01s !important; animation-delay: 0s !important; } `;
