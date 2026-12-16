"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Motyw =
  | "jasny"
  | "ciemny"
  | "matrix"
  | "oldmoney"
  | "performance"
  | "hightech"
  | "steampunk"
  | "natura";

const MOTYWY: {
  id: Motyw;
  nazwa: string;
  opis: string;
  ciemny: boolean;
  probka: string[];
}[] = [
  {
    id: "jasny",
    nazwa: "Jasny",
    opis: "biel i indygo",
    ciemny: false,
    probka: ["#ffffff", "#4f46e5", "#111827"],
  },
  {
    id: "ciemny",
    nazwa: "Ciemny",
    opis: "ciepła czerń",
    ciemny: true,
    probka: ["#0c0b10", "#818cf8", "#f4f2f8"],
  },
  {
    id: "matrix",
    nazwa: "Matrix",
    opis: "zielony kod",
    ciemny: true,
    probka: ["#000000", "#00ff41", "#0a2e12"],
  },
  {
    id: "oldmoney",
    nazwa: "Old money",
    opis: "kość słoniowa i butelkowa zieleń",
    ciemny: false,
    probka: ["#fbf8f0", "#1b4332", "#b08d57"],
  },
  {
    id: "performance",
    nazwa: "Performance",
    opis: "karbon i wyścigowa czerwień",
    ciemny: true,
    probka: ["#0a0a0a", "#ff3b30", "#f5f5f5"],
  },
  {
    id: "hightech",
    nazwa: "High tech",
    opis: "granat i neonowy cyjan",
    ciemny: true,
    probka: ["#02060f", "#22d3ee", "#a78bfa"],
  },
  {
    id: "steampunk",
    nazwa: "Steampunk",
    opis: "mosiądz, miedź i para",
    ciemny: true,
    probka: ["#1c130c", "#c8963e", "#b4613a"],
  },
  {
    id: "natura",
    nazwa: "Natura",
    opis: "góry, las i mgła",
    ciemny: false,
    probka: ["#eef2ea", "#2f5d3a", "#8aa39b"],
  },
];

function obecny(): Motyw {
  const h = document.documentElement;
  const m = h.dataset.motyw as Motyw | undefined;
  if (m && MOTYWY.some((x) => x.id === m)) return m;
  return h.classList.contains("dark") ? "ciemny" : "jasny";
}

function zastosuj(m: Motyw) {
  const h = document.documentElement;
  const def = MOTYWY.find((x) => x.id === m)!;
  h.classList.toggle("dark", def.ciemny);
  if (m === "jasny" || m === "ciemny") delete h.dataset.motyw;
  else h.dataset.motyw = m;
  try {
    localStorage.setItem("theme", def.ciemny ? "dark" : "light");
    if (m === "jasny" || m === "ciemny") localStorage.removeItem("motyw");
    else localStorage.setItem("motyw", m);
  } catch {}
  window.dispatchEvent(new CustomEvent("fl:motyw", { detail: m }));
}

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [motyw, setMotyw] = useState<Motyw>("jasny");
  const [otwarte, setOtwarte] = useState(false);
  const kontener = useRef<HTMLDivElement>(null);
  const przycisk = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMotyw(obecny());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!otwarte) return;
    const klik = (e: MouseEvent) => {
      if (!kontener.current?.contains(e.target as Node)) setOtwarte(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOtwarte(false);
        przycisk.current?.focus();
      }
    };
    document.addEventListener("mousedown", klik);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", klik);
      document.removeEventListener("keydown", esc);
    };
  }, [otwarte]);

  function wybierz(m: Motyw) {
    setOtwarte(false);
    if (m === motyw) return;
    zglosZdarzenie(`motyw_${m}`);
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const zmien = () => {
      setMotyw(m);
      zastosuj(m);
    };
    if (!doc.startViewTransition || reduce || !przycisk.current) {
      zmien();
      return;
    }
    const r = przycisk.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const t = doc.startViewTransition(() => flushSync(zmien));
    t.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: "ease-out",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  }

  const def = MOTYWY.find((x) => x.id === motyw)!;

  return (
    <div ref={kontener} className="relative">
      <style>{`::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}`}</style>
      <button
        ref={przycisk}
        type="button"
        onClick={() => setOtwarte((o) => !o)}
        aria-label={`Wygląd strony: ${def.nazwa}. Zmień`}
        aria-haspopup="menu"
        aria-expanded={otwarte}
        className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {!mounted ? (
          <span className="block w-[18px] h-[18px]" aria-hidden="true" />
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.2-4-7.7-9-7.7z" />
            <circle cx="7.5" cy="11" r="1.1" fill="currentColor" />
            <circle cx="10.5" cy="7.2" r="1.1" fill="currentColor" />
            <circle cx="15" cy="7.4" r="1.1" fill="currentColor" />
          </svg>
        )}
      </button>
      {otwarte && (
        <div
          role="menu"
          aria-label="Wygląd strony"
          className="motyw-menu absolute right-0 top-full z-[60] mt-2 w-64 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-xl dark:border-white/10 dark:bg-gray-900"
        >
          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Wygląd strony
          </p>
          {MOTYWY.map((m) => (
            <button
              key={m.id}
              type="button"
              role="menuitemradio"
              aria-checked={m.id === motyw}
              onClick={() => wybierz(m.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-gray-100 dark:hover:bg-white/5 ${m.id === motyw ? "bg-gray-100 dark:bg-white/5" : ""}`}
            >
              <span
                aria-hidden="true"
                className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-black/10 dark:border-white/15"
                style={{ background: m.probka[0] }}
              >
                <span
                  className="absolute bottom-0 right-0 h-4 w-4 rounded-tl-full"
                  style={{ background: m.probka[1] }}
                />
                <span
                  className="absolute left-1.5 top-1.5 h-2 w-2 rounded-full"
                  style={{ background: m.probka[2] }}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-gray-900 dark:text-white">
                  {m.nazwa}
                </span>
                <span className="block truncate text-xs text-gray-500">
                  {m.opis}
                </span>
              </span>
              {m.id === motyw && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-11" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
