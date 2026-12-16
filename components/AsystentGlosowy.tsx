"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Stan = "spi" | "pyta" | "slucha" | "mysli" | "mowi" | "odmowa";
type Wiadomosc = { rola: "ja" | "bot"; tekst: string };
type Os = {
  ext: number;
  dir: number;
  ruchy: number;
  t: number;
  ten: number;
  inna: number;
  ini: boolean;
};

type Rozpoznanie = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: (e: {
    results: ArrayLike<
      ArrayLike<{ transcript: string }> & { isFinal: boolean }
    >;
  }) => void;
  onerror: (e: { error: string }) => void;
  onend: () => void;
  start: () => void;
  abort: () => void;
};

const PROG = 22;
const PRZERWA = 700;

const PYTANIE = "Cześć! Chcesz ze mną porozmawiać?";

function nowaOs(): Os {
  return { ext: 0, dir: 0, ruchy: 0, t: 0, ten: 0, inna: 0, ini: false };
}

function krok(o: Os, v: number, d: number, dInna: number, t: number) {
  if (!o.ini) {
    Object.assign(o, { ext: v, t, ini: true });
    return;
  }
  if (o.dir !== 0 && t - o.t > PRZERWA)
    Object.assign(o, { dir: 0, ruchy: 0, ext: v, t });
  o.ten += Math.abs(d);
  o.inna += Math.abs(dInna);
  const r = v - o.ext;
  if (o.dir === 0) {
    if (Math.abs(r) > PROG)
      Object.assign(o, {
        dir: Math.sign(r),
        ruchy: 1,
        ext: v,
        t,
        ten: Math.abs(r),
        inna: 0,
      });
    else if (t - o.t > PRZERWA) Object.assign(o, { ext: v, t });
  } else if (r * o.dir > 0) {
    o.ext = v;
  } else if (-r * o.dir > PROG) {
    Object.assign(o, { dir: -o.dir, ruchy: o.ruchy + 1, ext: v, t });
  }
}

function doMowy(t: string) {
  return t
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_#`]/g, "")
    .trim();
}

export default function AsystentGlosowy() {
  const [wlaczony, setWlaczony] = useState(false);
  const [stan, setStan] = useState<Stan>("spi");
  const [napis, setNapis] = useState("");
  const [ja, setJa] = useState("");
  const [postep, setPostep] = useState({ y: 0, x: 0 });
  const [bezMowy, setBezMowy] = useState(false);
  const [nasluch, setNasluch] = useState(false);
  const [cisza, setCisza] = useState(false);
  const [pole, setPole] = useState("");
  const kula = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const analizator = useRef<AnalyserNode | null>(null);
  const rozp = useRef<Rozpoznanie | null>(null);
  const historia = useRef<Wiadomosc[]>([]);
  const stanRef = useRef<Stan>("spi");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function ustaw(s: Stan) {
    stanRef.current = s;
    setStan(s);
  }

  useEffect(() => {
    setWlaczony(matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Oczy kuli patrzą na kursor, kula pulsuje w rytm głosu.
  useEffect(() => {
    if (!wlaczony) return;
    let mx = 0;
    let my = 0;
    let raf = 0;
    const ruch = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const buf = new Uint8Array(256);
    const petla = () => {
      const el = kula.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2);
        const dy = my - (r.top + r.height / 2);
        const dl = Math.hypot(dx, dy) || 1;
        const s = Math.min(1, dl / 300);
        el.style.setProperty("--ox", `${((dx / dl) * 9 * s).toFixed(1)}px`);
        el.style.setProperty("--oy", `${((dy / dl) * 7 * s).toFixed(1)}px`);
        let poziom = 0;
        const a = analizator.current;
        if (a && stanRef.current === "mowi") {
          a.getByteTimeDomainData(buf);
          let suma = 0;
          for (let i = 0; i < buf.length; i++) suma += Math.abs(buf[i] - 128);
          poziom = Math.min(1, suma / buf.length / 18);
        }
        el.style.setProperty("--poziom", poziom.toFixed(2));
      }
      raf = requestAnimationFrame(petla);
    };
    window.addEventListener("mousemove", ruch, { passive: true });
    raf = requestAnimationFrame(petla);
    return () => {
      window.removeEventListener("mousemove", ruch);
      cancelAnimationFrame(raf);
    };
  }, [wlaczony]);

  // Kiwnięcie kursorem: pionowo to tak, poziomo to nie.
  useEffect(() => {
    if (stan !== "pyta") return;
    const y = nowaOs();
    const x = nowaOs();
    let px = NaN;
    let py = NaN;
    const ruch = (e: MouseEvent) => {
      const t = performance.now();
      const dx = Number.isNaN(px) ? 0 : e.clientX - px;
      const dy = Number.isNaN(py) ? 0 : e.clientY - py;
      px = e.clientX;
      py = e.clientY;
      krok(y, e.clientY, dy, dx, t);
      krok(x, e.clientX, dx, dy, t);
      kula.current?.style.setProperty(
        "--ky",
        `${Math.max(-10, Math.min(10, (e.clientY - y.ext) * 0.25)).toFixed(1)}px`,
      );
      setPostep({ y: y.ruchy, x: x.ruchy });
      if (y.ruchy >= 3 && y.ten > 1.8 * y.inna) odpowiedz(true, "kursor");
      else if (x.ruchy >= 3 && x.ten > 1.8 * x.inna) odpowiedz(false, "kursor");
    };
    window.addEventListener("mousemove", ruch, { passive: true });
    const koniec = setTimeout(() => {
      if (stanRef.current === "pyta") ustaw("spi");
    }, 20_000);
    return () => {
      window.removeEventListener("mousemove", ruch);
      clearTimeout(koniec);
      kula.current?.style.setProperty("--ky", "0px");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stan]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && stanRef.current !== "spi") zakoncz();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function podlacz(a: HTMLAudioElement) {
    if (analizator.current) return;
    try {
      const Ctx = window.AudioContext;
      const ctx = new Ctx();
      await ctx.resume().catch(() => {});
      if (ctx.state !== "running") {
        ctx.close();
        return;
      }
      const zr = ctx.createMediaElementSource(a);
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      zr.connect(an);
      an.connect(ctx.destination);
      analizator.current = an;
    } catch {}
  }

  async function graj(src: string, tekst?: string) {
    try {
      let url = src;
      if (tekst) {
        const r = await fetch(src, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tekst }),
        });
        if (!r.ok) return;
        url = URL.createObjectURL(await r.blob());
      }
      const a = audio.current ?? new Audio();
      audio.current = a;
      a.src = url;
      await podlacz(a);
      await new Promise<void>((ok) => {
        a.onended = () => ok();
        a.onerror = () => ok();
        a.play().catch(() => ok());
      });
    } catch {}
  }

  function zapytajCzyRozmawiac(skad: string) {
    if (stanRef.current !== "spi") return;
    historia.current = [];
    setNapis(PYTANIE);
    setJa("");
    setPostep({ y: 0, x: 0 });
    ustaw("pyta");
    zglosZdarzenie(`asystent_pytanie_${skad}`);
    graj("/api/glos?k=pytanie");
  }

  async function odpowiedz(tak: boolean, skad: string) {
    if (stanRef.current !== "pyta") return;
    zglosZdarzenie(`asystent_${tak ? "tak" : "nie"}_${skad}`);
    audio.current?.pause();
    if (!tak) {
      setNapis("Jasne, nie przeszkadzam. Gdyby co, jestem tutaj.");
      ustaw("odmowa");
      await graj("/api/glos?k=nie");
      setTimeout(() => {
        if (stanRef.current === "odmowa") ustaw("spi");
      }, 2500);
      return;
    }
    setNapis("Super. Słucham, o co chcesz zapytać?");
    ustaw("mowi");
    await graj("/api/glos?k=tak");
    if ((stanRef.current as Stan) === "mowi") sluchaj();
  }

  function sluchaj() {
    ustaw("slucha");
    setCisza(false);
    const w = window as unknown as {
      SpeechRecognition?: new () => Rozpoznanie;
      webkitSpeechRecognition?: new () => Rozpoznanie;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setBezMowy(true);
      return;
    }
    const r = new SR();
    r.lang = "pl-PL";
    r.interimResults = true;
    r.continuous = false;
    let wynik = "";
    r.onresult = (e) => {
      let t = "";
      for (let i = 0; i < e.results.length; i++)
        t += e.results[i][0].transcript;
      setJa(t);
      if (e.results[e.results.length - 1].isFinal) wynik = t;
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed")
        setBezMowy(true);
    };
    r.onend = () => {
      rozp.current = null;
      setNasluch(false);
      if (stanRef.current !== "slucha") return;
      if (wynik.trim()) zadaj(wynik.trim());
      else setCisza(true);
    };
    rozp.current = r;
    setJa("");
    setNasluch(true);
    try {
      r.start();
    } catch {
      setNasluch(false);
      setBezMowy(true);
    }
  }

  async function zadaj(pytanie: string) {
    historia.current.push({ rola: "ja", tekst: pytanie });
    setJa(pytanie);
    ustaw("mysli");
    zglosZdarzenie("asystent_pytanie_glosowe");
    let odp = "Coś mi przerwało. Spróbuj zapytać jeszcze raz.";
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
      if (typeof j.tekst === "string" && j.tekst) odp = j.tekst;
      else if (typeof j.error === "string") odp = j.error;
    } catch {}
    if (stanRef.current !== "mysli") return;
    historia.current.push({ rola: "bot", tekst: odp });
    setNapis(odp);
    ustaw("mowi");
    await graj("/api/glos", doMowy(odp));
    if ((stanRef.current as Stan) === "mowi") sluchaj();
  }

  function zakoncz() {
    rozp.current?.abort();
    rozp.current = null;
    audio.current?.pause();
    setNasluch(false);
    ustaw("spi");
  }

  function wejscie() {
    if (stanRef.current !== "spi") return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => zapytajCzyRozmawiac("najechanie"), 350);
  }

  function wyjscie() {
    if (timer.current) clearTimeout(timer.current);
  }

  function klikKuli() {
    const s = stanRef.current;
    if (s === "spi") zapytajCzyRozmawiac("klik");
    else if (s === "pyta") odpowiedz(true, "klik");
    else if (s === "slucha" && !nasluch && !bezMowy) sluchaj();
    else if (s === "mowi") {
      audio.current?.pause();
      sluchaj();
    }
  }

  if (!wlaczony) return null;

  const rozmowa = stan === "slucha" || stan === "mysli" || stan === "mowi";

  return (
    <div className="asy absolute right-2 top-28 z-20 hidden lg:block xl:right-0">
      <div className="relative flex flex-col items-center">
        <div className="asy-halo" data-stan={stan} aria-hidden="true" />
        <div
          ref={kula}
          role="button"
          tabIndex={0}
          aria-label="Asystent głosowy FluxLab"
          data-stan={stan}
          onMouseEnter={wejscie}
          onMouseLeave={wyjscie}
          onClick={klikKuli}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              klikKuli();
            }
          }}
          className="asy-kula"
        >
          <span className="asy-oko" />
          <span className="asy-oko" />
        </div>
        <span className="mt-3 text-xs font-medium text-gray-500 dark:text-white/50">
          {stan === "spi"
            ? "Porozmawiaj ze mną"
            : stan === "slucha" && nasluch
              ? "Słucham…"
              : stan === "mysli"
                ? "Myślę…"
                : " "}
        </span>

        {stan !== "spi" && (
          <div
            role="dialog"
            aria-live="polite"
            className="asy-dymek absolute right-full top-0 mr-5 w-80 rounded-2xl border border-gray-200 bg-white/90 p-4 text-left shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-gray-900/90"
          >
            <button
              type="button"
              onClick={zakoncz}
              aria-label="Zakończ rozmowę"
              className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-gray-400 hover:text-gray-700 dark:hover:text-white"
            >
              ×
            </button>
            <p className="pr-6 text-[15px] leading-snug text-gray-900 dark:text-white">
              {napis}
            </p>

            {stan === "pyta" && (
              <>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-white/60">
                  <div className="flex items-center gap-2">
                    <span className="asy-gest asy-gest-y" aria-hidden="true">
                      ↕
                    </span>
                    <span>
                      kiwnij = tak
                      <span className="ml-1 inline-flex gap-0.5 align-middle">
                        {[1, 2, 3].map((i) => (
                          <span
                            key={i}
                            className={`h-1.5 w-1.5 rounded-full ${postep.y >= i ? "bg-accent" : "bg-gray-300 dark:bg-white/20"}`}
                          />
                        ))}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="asy-gest asy-gest-x" aria-hidden="true">
                      ↔
                    </span>
                    <span>pokręć = nie</span>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => odpowiedz(true, "przycisk")}
                    className="btn-primary h-9 flex-1 px-3 text-sm"
                  >
                    Tak, porozmawiajmy
                  </button>
                  <button
                    type="button"
                    onClick={() => odpowiedz(false, "przycisk")}
                    className="h-9 rounded-full border border-gray-300 px-3 text-sm dark:border-white/15"
                  >
                    Nie
                  </button>
                </div>
              </>
            )}

            {rozmowa && ja && (
              <p className="mt-3 rounded-xl bg-accent/10 px-3 py-2 text-sm text-gray-800 dark:text-white/85">
                <span className="mr-1 text-xs font-semibold text-accent">
                  Ty:
                </span>
                {ja}
              </p>
            )}

            {stan === "slucha" && bezMowy && (
              <form
                className="mt-3 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (pole.trim()) {
                    zadaj(pole.trim());
                    setPole("");
                  }
                }}
              >
                <input
                  value={pole}
                  onChange={(e) => setPole(e.target.value)}
                  autoFocus
                  maxLength={500}
                  placeholder="Ta przeglądarka nie słyszy, napisz"
                  className="min-w-0 flex-1 rounded-full border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-accent dark:border-white/15 dark:bg-white/5"
                />
                <button type="submit" className="btn-primary h-9 px-3 text-sm">
                  Wyślij
                </button>
              </form>
            )}

            {stan === "slucha" && !bezMowy && cisza && (
              <p className="mt-3 text-xs text-gray-500 dark:text-white/50">
                Nic nie usłyszałam. Kliknij kulę i mów.
              </p>
            )}
            {stan === "mowi" && (
              <p className="mt-3 text-xs text-gray-500 dark:text-white/50">
                Kliknij kulę, żeby mi przerwać.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
