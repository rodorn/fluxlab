"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Stan = "nic" | "slucha" | "rozpoznaje" | "mysli" | "mowi" | "blad";
type Wiadomosc = { rola: "ja" | "bot"; tekst: string };

const CISZA_WAV =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
const KONIEC_CISZY_MS = 1300;
const BEZ_MOWY_MS = 9000;
const MAX_NAGRANIA_MS = 30000;

function doMowy(t: string) {
  return t
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_#`]/g, "")
    .trim();
}

const OPIS: Record<Stan, string> = {
  nic: "Kliknij mikrofon, żeby porozmawiać.",
  slucha: "Słucham. Mów śmiało, skończę nagrywać, gdy przestaniesz.",
  rozpoznaje: "Rozpoznaję, co mówisz…",
  mysli: "Szukam odpowiedzi…",
  mowi: "Odpowiadam. Kliknij mikrofon, żeby przerwać.",
  blad: "",
};

/** Rozmowa głosowa obok czatu: nagranie, transkrypcja OpenAI, odpowiedź czatu i synteza mowy. */
export default function GlosCzat() {
  const [stan, setStan] = useState<Stan>("nic");
  const [otwarte, setOtwarte] = useState(false);
  const [wiadomosci, setWiadomosci] = useState<Wiadomosc[]>([]);
  const [blad, setBlad] = useState("");
  const [poz, setPoz] = useState<{ right: number; bottom: number } | null>(
    null,
  );
  const przycisk = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const stanRef = useRef<Stan>("nic");
  const strumien = useRef<MediaStream | null>(null);
  const ctx = useRef<AudioContext | null>(null);
  const nagrywarka = useRef<MediaRecorder | null>(null);
  const raf = useRef(0);
  const glosnik = useRef<HTMLAudioElement | null>(null);
  const historia = useRef<Wiadomosc[]>([]);

  function ustaw(s: Stan) {
    stanRef.current = s;
    setStan(s);
  }

  // Miejsce obok przycisku czatu, którego szerokość zależy od motywu i ekranu.
  useEffect(() => {
    let r = 0;
    const licz = () => {
      cancelAnimationFrame(r);
      r = requestAnimationFrame(() => {
        const c = document.querySelector<HTMLElement>(".przycisk-czatu");
        if (!c) return setPoz(null);
        const b = c.getBoundingClientRect();
        if (!b.width) return setPoz(null);
        const s = 48;
        setPoz({
          right: Math.round(innerWidth - b.left + 10),
          bottom: Math.round(innerHeight - b.bottom + (b.height - s) / 2),
        });
      });
    };
    licz();
    const c = document.querySelector(".przycisk-czatu");
    const ro = new ResizeObserver(licz);
    if (c) ro.observe(c);
    addEventListener("resize", licz);
    addEventListener("scroll", licz, { passive: true });
    const t = setInterval(licz, 2000);
    return () => {
      ro.disconnect();
      removeEventListener("resize", licz);
      removeEventListener("scroll", licz);
      clearInterval(t);
      cancelAnimationFrame(r);
    };
  }, []);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight });
  }, [wiadomosci, stan]);

  useEffect(() => () => zakoncz(), []);

  function dodaj(w: Wiadomosc) {
    historia.current.push(w);
    setWiadomosci([...historia.current]);
  }

  function pokazBlad(t: string) {
    setBlad(t);
    ustaw("blad");
  }

  /** Limit rozmów głosowych albo przerwa: dalej w czacie, z polem kontaktu. */
  function doCzatu() {
    if (stanRef.current === "nic") return;
    zakoncz();
    setOtwarte(false);
    window.dispatchEvent(new CustomEvent("fluxlab:czat", { detail: { bezGlosu: true } }));
  }

  async function sluchaj(komunikat = "") {
    setBlad(komunikat);
    try {
      if (!strumien.current) {
        strumien.current = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      }
    } catch {
      return pokazBlad(
        "Brak dostępu do mikrofonu. Zezwól na mikrofon w przeglądarce albo napisz w czacie.",
      );
    }
    if (typeof MediaRecorder === "undefined") {
      return pokazBlad("Ta przeglądarka nie nagrywa dźwięku. Napisz w czacie.");
    }
    const s = strumien.current;
    if (!ctx.current) ctx.current = new AudioContext();
    await ctx.current.resume().catch(() => {});
    const an = ctx.current.createAnalyser();
    an.fftSize = 1024;
    const zrodlo = ctx.current.createMediaStreamSource(s);
    zrodlo.connect(an);

    const typ = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(
      (t) => MediaRecorder.isTypeSupported(t),
    );
    const rec = new MediaRecorder(s, typ ? { mimeType: typ } : undefined);
    nagrywarka.current = rec;
    const kawalki: Blob[] = [];
    let mowil = false;
    rec.ondataavailable = (e) => {
      if (e.data.size) kawalki.push(e.data);
    };
    rec.onstop = () => {
      cancelAnimationFrame(raf.current);
      zrodlo.disconnect();
      przycisk.current?.style.setProperty("--poziom", "0");
      if (nagrywarka.current !== rec) return;
      nagrywarka.current = null;
      if (stanRef.current !== "slucha") return;
      if (!mowil) {
        ustaw("nic");
        setBlad("Nic nie słyszę, więc kończę. Kliknij mikrofon, żeby wrócić.");
        return;
      }
      const mime = rec.mimeType || typ || "audio/webm";
      rozpoznaj(new Blob(kawalki, { type: mime }), mime);
    };
    rec.start(250);
    ustaw("slucha");

    const dane = new Float32Array(an.fftSize);
    const start = performance.now();
    let szum = 0.01;
    let mowaMs = 0;
    let ostatniGlos = start;
    let poprz = start;
    const krok = (t: number) => {
      an.getFloatTimeDomainData(dane);
      let suma = 0;
      for (const v of dane) suma += v * v;
      const rms = Math.sqrt(suma / dane.length);
      const dt = t - poprz;
      poprz = t;
      if (t - start < 400) szum = Math.max(szum, rms);
      const prog = Math.max(0.018, szum * 2.5);
      if (rms > prog) {
        mowaMs += dt;
        ostatniGlos = t;
        if (mowaMs > 280) mowil = true;
      }
      przycisk.current?.style.setProperty(
        "--poziom",
        Math.min(1, rms / 0.12).toFixed(2),
      );
      const koniec =
        (mowil && t - ostatniGlos > KONIEC_CISZY_MS) ||
        (!mowil && t - start > BEZ_MOWY_MS) ||
        t - start > MAX_NAGRANIA_MS;
      if (koniec) {
        if (rec.state === "recording") rec.stop();
        return;
      }
      raf.current = requestAnimationFrame(krok);
    };
    raf.current = requestAnimationFrame(krok);
  }

  async function rozpoznaj(nagranie: Blob, mime: string) {
    ustaw("rozpoznaje");
    const fd = new FormData();
    fd.append(
      "plik",
      nagranie,
      mime.includes("mp4") ? "nagranie.mp4" : "nagranie.webm",
    );
    let tekst = "";
    try {
      const r = await fetch("/api/transkrypcja", { method: "POST", body: fd });
      const j = await r.json();
      if (j?.kontakt) return doCzatu();
      if (!r.ok) {
        return pokazBlad(
          r.status === 429
            ? "Za dużo pytań naraz. Napisz w czacie albo spróbuj za kilka minut."
            : "Nie udało się rozpoznać mowy. Spróbuj jeszcze raz.",
        );
      }
      tekst = typeof j.tekst === "string" ? j.tekst.trim() : "";
    } catch {
      return pokazBlad("Brak połączenia. Spróbuj jeszcze raz.");
    }
    if (stanRef.current !== "rozpoznaje") return;
    if (!tekst) {
      return sluchaj("Nie udało się dosłyszeć. Powtórz, proszę.");
    }
    zapytaj(tekst);
  }

  async function zapytaj(pytanie: string) {
    dodaj({ rola: "ja", tekst: pytanie });
    ustaw("mysli");
    zglosZdarzenie("glos_pytanie");
    let odp = "Coś mi przerwało. Zapytaj jeszcze raz.";
    try {
      const r = await fetch("/api/czat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          historia: historia.current,
          pathname: location.pathname,
          tytul: document.title,
          glos: true,
        }),
      });
      const j = await r.json();
      if (j?.kontakt) return doCzatu();
      if (typeof j.tekst === "string" && j.tekst) odp = j.tekst;
      else if (typeof j.error === "string") odp = j.error;
    } catch {}
    if (stanRef.current !== "mysli") return;
    dodaj({ rola: "bot", tekst: odp });
    ustaw("mowi");
    await mow(doMowy(odp));
    if ((stanRef.current as Stan) === "mowi") sluchaj();
  }

  // Każde zdanie syntezowane osobno i równolegle: pierwsze gra od razu,
  // kolejne dociągają się w trakcie.
  async function mow(tekst: string) {
    const czesci: string[] = [];
    for (const z of tekst.match(/[^.!?…]+[.!?…]*/g) ?? []) {
      const o = czesci.length - 1;
      if (!z.trim()) continue;
      if (o > 0 && czesci[o].length < 60) czesci[o] += " " + z.trim();
      else czesci.push(z.trim());
    }
    const pobrania = czesci.map((c) =>
      fetch("/api/glos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tekst: c }),
      })
        .then((r) => {
          if (r.status === 429 || r.status === 503) doCzatu();
          return r.ok ? r.blob() : null;
        })
        .catch(() => null),
    );
    for (const p of pobrania) {
      const blob = await p;
      if (stanRef.current !== "mowi") return;
      if (!blob) continue;
      const url = URL.createObjectURL(blob);
      const a = glosnik.current ?? new Audio();
      glosnik.current = a;
      a.src = url;
      a.defaultPlaybackRate = 1.15;
      a.playbackRate = 1.15;
      await new Promise<void>((ok) => {
        a.onended = () => ok();
        a.onerror = () => ok();
        a.onpause = () => ok();
        a.play().catch(() => ok());
      });
      URL.revokeObjectURL(url);
    }
  }

  function zatrzymajNagrywanie() {
    const rec = nagrywarka.current;
    nagrywarka.current = null;
    cancelAnimationFrame(raf.current);
    if (rec && rec.state === "recording") rec.stop();
  }

  function zakoncz() {
    stanRef.current = "nic";
    zatrzymajNagrywanie();
    glosnik.current?.pause();
    strumien.current?.getTracks().forEach((t) => t.stop());
    strumien.current = null;
    ctx.current?.close().catch(() => {});
    ctx.current = null;
    setStan("nic");
  }

  function klik() {
    // Odblokowanie dźwięku w Safari: odtworzenie musi zacząć się od dotknięcia.
    if (!glosnik.current) {
      const a = new Audio(CISZA_WAV);
      a.play().catch(() => {});
      glosnik.current = a;
    }
    setOtwarte(true);
    const s = stanRef.current;
    if (s === "slucha") {
      // Drugie kliknięcie w trakcie mówienia: wyślij od razu.
      const rec = nagrywarka.current;
      if (rec && rec.state === "recording") rec.stop();
      return;
    }
    if (s === "mowi") {
      glosnik.current?.pause();
      ustaw("nic");
      sluchaj();
      return;
    }
    if (s === "rozpoznaje" || s === "mysli") return;
    if (!historia.current.length) zglosZdarzenie("glos_start");
    sluchaj();
  }

  function zamknij() {
    zakoncz();
    setOtwarte(false);
    setBlad("");
  }

  if (!poz) return null;

  const aktywny = stan !== "nic" && stan !== "blad";
  return (
    <>
      <button
        ref={przycisk}
        type="button"
        onClick={klik}
        aria-label={
          stan === "slucha"
            ? "Zakończ mówienie i wyślij"
            : "Porozmawiaj głosowo z asystentem"
        }
        title="Porozmawiaj głosowo"
        data-stan={stan}
        className="glos-przycisk fixed z-50 flex h-12 w-12 items-center justify-center rounded-full"
        style={{ right: poz.right, bottom: poz.bottom }}
      >
        <span className="glos-fala" aria-hidden="true" />
        {stan === "rozpoznaje" || stan === "mysli" ? (
          <span className="glos-kropki" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        ) : stan === "mowi" ? (
          <span className="glos-slupki" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        )}
      </button>

      {otwarte && (
        <div
          role="dialog"
          aria-label="Rozmowa głosowa"
          className="asy-dymek glos-okno fixed z-50 flex w-[min(20rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-sm shadow-2xl dark:border-white/10 dark:bg-gray-900"
          style={{
            right: Math.max(
              12,
              Math.min(poz.right - 48, innerWidth - 12 - 320),
            ),
            bottom: poz.bottom + 60,
          }}
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5 dark:border-white/10">
            <p className="font-semibold text-gray-900 dark:text-white">
              Rozmowa głosowa
            </p>
            <button
              type="button"
              onClick={zamknij}
              aria-label="Zakończ rozmowę"
              className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div
            ref={lista}
            className="flex max-h-[45vh] flex-col gap-2 overflow-y-auto px-4 py-3"
            aria-live="polite"
          >
            {wiadomosci.map((w, i) => (
              <p
                key={i}
                className={
                  w.rola === "ja"
                    ? "glos-ja ml-auto max-w-[85%] rounded-2xl rounded-br-md px-3 py-2"
                    : "max-w-[90%] rounded-2xl rounded-bl-md bg-gray-100 px-3 py-2 text-gray-800 dark:bg-white/10 dark:text-white/90"
                }
              >
                {w.tekst}
              </p>
            ))}
            <p
              className={`text-xs ${stan === "blad" ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-white/60"}`}
            >
              {blad || OPIS[stan]}
            </p>
          </div>
          {aktywny && stan === "slucha" && (
            <button
              type="button"
              onClick={klik}
              className="border-t border-gray-100 px-4 py-2.5 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:text-white/80 dark:hover:bg-white/5"
            >
              Gotowe, wyślij teraz
            </button>
          )}
        </div>
      )}
    </>
  );
}
