"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  type GoogleOcena,
  type OpiniaW,
  type UstWidget,
  type Zrodlo,
  ZRODLA,
  linkWystaw,
  widoczne,
} from "@/lib/opinie-widget";

const ulamek = (n: number) =>
  n.toLocaleString("pl-PL", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
const odmiana = (n: number) =>
  n === 1
    ? "opinia"
    : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
      ? "opinie"
      : "opinii";
const KOLORY = [
  "#6E2CFF",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#EC4899",
  "#14B8A6",
  "#8B5CF6",
];
const kolorAutora = (s: string) =>
  KOLORY[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % KOLORY.length];
const dataPl = (d: string) =>
  d
    ? new Date(`${d}T12:00:00`).toLocaleDateString("pl-PL", {
        month: "short",
        year: "numeric",
      })
    : "";

function Gwiazdki({
  ocena,
  rozmiar = 16,
  kolor = "#FBBC04",
  opoznienie = 0,
}: {
  ocena: number;
  rozmiar?: number;
  kolor?: string;
  opoznienie?: number;
}) {
  const [wid, setWid] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setWid(true), 60);
    return () => clearTimeout(t);
  }, []);
  return (
    <span
      className="inline-flex gap-0.5"
      role="img"
      aria-label={`Ocena ${ulamek(ocena)} na 5`}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const pel = Math.max(0, Math.min(1, ocena - i));
        return (
          <span
            key={i}
            className="relative inline-block"
            style={{ width: rozmiar, height: rozmiar }}
          >
            <svg
              viewBox="0 0 20 20"
              width={rozmiar}
              height={rozmiar}
              className="absolute inset-0 opacity-25"
              aria-hidden
            >
              <path
                fill="currentColor"
                d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z"
              />
            </svg>
            <span
              className="absolute inset-0 overflow-hidden"
              style={{
                width: wid ? `${pel * 100}%` : 0,
                transition: `width .5s cubic-bezier(.2,.8,.2,1) ${opoznienie + i * 70}ms`,
              }}
            >
              <svg
                viewBox="0 0 20 20"
                width={rozmiar}
                height={rozmiar}
                aria-hidden
              >
                <path
                  fill={kolor}
                  d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z"
                />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

function ZnakZrodla({ z, duzy }: { z: Zrodlo; duzy?: boolean }) {
  const s = ZRODLA[z];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ${duzy ? "h-6 min-w-6 px-1 text-[11px]" : "h-[18px] min-w-[18px] px-0.5 text-[9px]"}`}
      style={{ background: s.kolor }}
      title={s.nazwa}
      aria-hidden
    >
      {s.znak}
    </span>
  );
}

function Karta({
  o,
  u,
  ciemny,
  przyklad,
  i,
}: {
  o: OpiniaW;
  u: UstWidget;
  ciemny: boolean;
  przyklad?: boolean;
  i: number;
}) {
  const [otwarta, setOtwarta] = useState(false);
  const dluga = o.tekst.length > 180;
  const zr = ZRODLA[o.zrodlo];
  return (
    <article
      className={`group relative flex h-full flex-col border p-4 text-left transition duration-300 hover:-translate-y-0.5 ${ciemny ? "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]" : "border-gray-200/80 bg-white hover:shadow-lg"}`}
      style={{
        borderRadius: u.zaokr,
        boxShadow: ciemny ? undefined : "0 1px 2px rgba(16,16,40,.04)",
        animation: `flOpWejscie .5s ${i * 60}ms both`,
      }}
    >
      <div className="flex items-center gap-3">
        <span className="relative">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ background: kolorAutora(o.autor) }}
          >
            {o.autor.trim().charAt(0).toUpperCase()}
          </span>
          <span
            className="absolute -right-1 -bottom-1 rounded-full ring-2"
            style={{
              ["--tw-ring-color" as string]: ciemny ? "#14142b" : "#fff",
            }}
          >
            <ZnakZrodla z={o.zrodlo} />
          </span>
        </span>
        <span className="min-w-0">
          <span
            className={`block truncate text-sm font-semibold ${ciemny ? "text-white" : "text-gray-900"}`}
          >
            {o.autor}
          </span>
          <span
            className={`block text-xs ${ciemny ? "text-gray-400" : "text-gray-500"}`}
          >
            {[
              zr.nazwa === "Klient" ? "Opinia klienta" : zr.nazwa,
              dataPl(o.data),
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </span>
      </div>
      <div className="mt-3">
        <Gwiazdki ocena={o.ocena} rozmiar={15} opoznienie={i * 60} />
      </div>
      <button
        type="button"
        onClick={() => setOtwarta(!otwarta)}
        aria-expanded={otwarta}
        className={`mt-2 flex-1 cursor-pointer text-left text-sm leading-relaxed ${ciemny ? "text-gray-200" : "text-gray-700"}`}
      >
        <span className={otwarta || !dluga ? "" : "line-clamp-4"}>
          „{o.tekst}”
        </span>
        {dluga && (
          <span
            className="mt-1 block text-xs font-semibold"
            style={{ color: u.akcent }}
          >
            {otwarta ? "Zwiń" : "Czytaj całość"}
          </span>
        )}
      </button>
      {o.link ? (
        <a
          href={o.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-3 inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-xs font-semibold transition ${ciemny ? "bg-white/10 text-white hover:bg-white/20" : "bg-gray-100 text-gray-800 hover:bg-gray-200"}`}
        >
          <ZnakZrodla z={o.zrodlo} /> Zobacz w{" "}
          {zr.nazwa === "Klient" ? "źródle" : zr.nazwa}
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden>
            <path
              d="M4 2h6v6M10 2 3 9"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            />
          </svg>
        </a>
      ) : (
        przyklad && (
          <span
            className={`mt-3 text-xs ${ciemny ? "text-gray-500" : "text-gray-400"}`}
          >
            Bez linku do źródła
          </span>
        )
      )}
    </article>
  );
}

export default function WidgetOpinii({
  u,
  google,
  osadzony,
  przyklad,
}: {
  u: UstWidget;
  google: GoogleOcena | null;
  osadzony?: boolean;
  przyklad?: boolean;
}) {
  const ciemny = u.motyw === "ciemny";
  const [filtr, setFiltr] = useState<Zrodlo | "">("");
  const [otwarta, setOtwarta] = useState(u.uklad !== "plakietka");
  const [szer, setSzer] = useState(800);
  const [nad, setNad] = useState(false);
  const korzen = useRef<HTMLDivElement>(null);
  const tor = useRef<HTMLDivElement>(null);

  useEffect(() => setOtwarta(u.uklad !== "plakietka"), [u.uklad]);

  const wszystkie = useMemo(() => widoczne(u), [u]);
  const lista = filtr ? wszystkie.filter((o) => o.zrodlo === filtr) : wszystkie;
  const zrodla = useMemo(() => {
    const m = new Map<Zrodlo, { n: number; suma: number }>();
    for (const o of u.opinie) {
      const x = m.get(o.zrodlo) ?? { n: 0, suma: 0 };
      m.set(o.zrodlo, { n: x.n + 1, suma: x.suma + o.ocena });
    }
    return [...m.entries()].filter(([z]) =>
      wszystkie.some((o) => o.zrodlo === z),
    );
  }, [u.opinie, wszystkie]);
  const sredniaWlasna = u.opinie.length
    ? u.opinie.reduce((a, o) => a + o.ocena, 0) / u.opinie.length
    : 0;
  const ocena = google?.ocena || sredniaWlasna;
  const liczba = google
    ? google.liczba + u.opinie.filter((o) => o.zrodlo !== "google").length
    : u.opinie.length;

  useEffect(() => {
    const el = korzen.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSzer(el.offsetWidth);
      if (osadzony)
        window.parent.postMessage(
          {
            flOpinie: {
              h: Math.ceil(el.offsetHeight),
              w: Math.ceil(el.offsetWidth),
              plywa: u.uklad === "plakietka",
              otwarta,
            },
          },
          "*",
        );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [osadzony, u.uklad, otwarta]);

  const naWidok = szer < 520 ? 1 : szer < 820 ? 2 : 3;
  function przewin(k: number) {
    const t = tor.current;
    if (!t) return;
    const krok = t.clientWidth / naWidok;
    const koniec = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8;
    if (k > 0 && koniec) t.scrollTo({ left: 0, behavior: "smooth" });
    else t.scrollBy({ left: k * krok, behavior: "smooth" });
  }

  useEffect(() => {
    if (u.uklad !== "karuzela" || !u.auto || nad || lista.length <= naWidok)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => przewin(1), 5500);
    return () => clearInterval(t);
  });

  const tlo = ciemny ? "#14142b" : "#ffffff";
  const tekstGl = ciemny ? "text-white" : "text-gray-900";
  const tekstDr = ciemny ? "text-gray-400" : "text-gray-500";

  const naglowek = (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {u.tytul && (
          <h2
            className={`text-lg font-bold tracking-tight sm:text-xl ${tekstGl}`}
          >
            {u.tytul}
          </h2>
        )}
        {u.srednia && ocena > 0 && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className={`text-3xl font-extrabold tabular-nums ${tekstGl}`}>
              {ulamek(ocena)}
            </span>
            <span className="flex flex-col">
              <Gwiazdki ocena={ocena} rozmiar={18} />
              <span className={`mt-0.5 text-xs ${tekstDr}`}>
                {liczba} {odmiana(liczba)}
                {google ? (
                  <>
                    {" "}
                    · średnia z{" "}
                    <a
                      href={google.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-dotted underline-offset-2"
                    >
                      Google
                    </a>
                  </>
                ) : (
                  ""
                )}
              </span>
            </span>
          </div>
        )}
      </div>
      {u.googleId && (
        <a
          href={linkWystaw(u.googleId)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          style={{ background: u.akcent }}
        >
          <ZnakZrodla z="google" /> Wystaw opinię
        </a>
      )}
    </div>
  );

  const filtry = u.filtr && zrodla.length > 1 && (
    <div
      className="mt-4 flex flex-wrap gap-2"
      role="group"
      aria-label="Filtr źródeł opinii"
    >
      {[
        ["", "Wszystkie", wszystkie.length] as const,
        ...zrodla.map(
          ([z, s]) => [z, ZRODLA[z].nazwa, s.n, s.suma / s.n] as const,
        ),
      ].map(([z, nazwa, n, sr]) => {
        const akt = filtr === z;
        return (
          <button
            key={z || "wszystkie"}
            type="button"
            aria-pressed={akt}
            onClick={() => setFiltr(z as Zrodlo | "")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${akt ? "text-white" : ciemny ? "border-white/15 text-gray-200 hover:bg-white/10" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
            style={
              akt ? { background: u.akcent, borderColor: u.akcent } : undefined
            }
          >
            {z && <ZnakZrodla z={z as Zrodlo} />}
            {nazwa}
            {sr !== undefined && (
              <span className="opacity-80">★ {ulamek(sr)}</span>
            )}
            <span className="opacity-60">{n}</span>
          </button>
        );
      })}
    </div>
  );

  const karty = (
    <>
      {lista.length === 0 && (
        <p className={`mt-6 text-sm ${tekstDr}`}>
          Brak opinii do pokazania. Dodaj je w panelu albo obniż minimalną
          ocenę.
        </p>
      )}
      {u.uklad === "karuzela" && lista.length > 0 && (
        <div
          className="relative mt-5"
          onMouseEnter={() => setNad(true)}
          onMouseLeave={() => setNad(false)}
          onFocus={() => setNad(true)}
          onBlur={() => setNad(false)}
        >
          <div
            ref={tor}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {lista.map((o, i) => (
              <div
                key={o.id}
                className="shrink-0 snap-start"
                style={{
                  width: `calc((100% - ${(naWidok - 1) * 16}px) / ${naWidok})`,
                }}
              >
                <Karta o={o} u={u} ciemny={ciemny} przyklad={przyklad} i={i} />
              </div>
            ))}
          </div>
          {lista.length > naWidok && (
            <div className="mt-3 flex justify-end gap-2">
              {[-1, 1].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => przewin(k)}
                  aria-label={k < 0 ? "Poprzednie opinie" : "Następne opinie"}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${ciemny ? "border-white/15 text-white hover:bg-white/10" : "border-gray-200 text-gray-800 hover:bg-gray-50"}`}
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                    <path
                      d={k < 0 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"}
                      stroke="currentColor"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {(u.uklad === "siatka" ||
        u.uklad === "lista" ||
        u.uklad === "plakietka") &&
        lista.length > 0 && (
          <div
            className="mt-5 grid gap-4"
            style={{
              gridTemplateColumns:
                u.uklad === "siatka"
                  ? `repeat(${naWidok}, minmax(0, 1fr))`
                  : "1fr",
            }}
          >
            {lista.map((o, i) => (
              <Karta
                key={o.id}
                o={o}
                u={u}
                ciemny={ciemny}
                przyklad={przyklad}
                i={i}
              />
            ))}
          </div>
        )}
    </>
  );

  const styl = (
    <style>{`@keyframes flOpWejscie{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){[style*=flOpWejscie]{animation:none!important}}`}</style>
  );

  if (u.uklad === "plakietka")
    return (
      <div
        ref={korzen}
        className={osadzony ? "inline-block p-2" : "relative"}
        style={{ colorScheme: ciemny ? "dark" : "light" }}
      >
        {styl}
        {otwarta && (
          <div
            className="mb-3 max-h-[460px] w-[min(380px,calc(100vw-16px))] overflow-y-auto border p-4 shadow-2xl"
            style={{
              background: tlo,
              borderRadius: u.zaokr,
              borderColor: ciemny ? "rgba(255,255,255,.1)" : "#e5e7eb",
              animation: "flOpWejscie .3s both",
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">{naglowek}</div>
              <button
                type="button"
                onClick={() => setOtwarta(false)}
                aria-label="Zamknij opinie"
                className={`rounded-full p-1 ${tekstDr} hover:opacity-70`}
              >
                ✕
              </button>
            </div>
            {filtry}
            {karty}
          </div>
        )}
        <button
          type="button"
          onClick={() => setOtwarta(!otwarta)}
          aria-expanded={otwarta}
          className={`inline-flex items-center gap-2.5 border px-3.5 py-2 shadow-lg transition hover:-translate-y-0.5 ${ciemny ? "border-white/10 text-white" : "border-gray-200 text-gray-900"}`}
          style={{ background: tlo, borderRadius: 999 }}
        >
          {google ? (
            <ZnakZrodla z="google" duzy />
          ) : (
            <span
              className="h-6 w-6 rounded-full"
              style={{ background: u.akcent }}
            />
          )}
          <span className="text-lg font-extrabold tabular-nums">
            {ocena ? ulamek(ocena) : "–"}
          </span>
          <span className="flex flex-col items-start leading-tight">
            <Gwiazdki ocena={ocena} rozmiar={13} />
            <span className={`text-[11px] ${tekstDr}`}>
              {liczba} {odmiana(liczba)}
            </span>
          </span>
        </button>
      </div>
    );

  return (
    <div
      ref={korzen}
      className="p-4 sm:p-5"
      style={{
        background: tlo,
        borderRadius: osadzony ? 0 : u.zaokr,
        colorScheme: ciemny ? "dark" : "light",
      }}
    >
      {styl}
      {naglowek}
      {filtry}
      {karty}
      {!osadzony && przyklad && (
        <p className={`mt-4 text-[11px] ${tekstDr}`}>
          Przykładowe opinie do podglądu. W widgecie pokażesz własne.
        </p>
      )}
    </div>
  );
}
