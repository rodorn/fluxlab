"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import LiczbaNaZywo from "@/components/LiczbaNaZywo";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import {
  BRANZE,
  DANE_NIE,
  ESKALACJA,
  NIE_ROBI,
  PRZYKLAD,
  PUSTE,
  TONY,
  miary,
  ocena,
  odczytajStan,
  zakodujStan,
  zbudujPrompt,
  type Dane,
  type Jezyk,
  type Preset,
} from "@/lib/narzedzia-fl/generator-promptu-chatbota";

const POLE =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";
const ETYKIETA = "mb-1 block text-sm font-medium text-gray-900 dark:text-white";
const PODPOWIEDZ = "mt-1 text-xs text-gray-500 dark:text-gray-400";
const KARTA =
  "rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900/60 p-4 sm:p-5";

/** Warstwy promptu w ilustracji: nagłówek sekcji, skąd bierze stan i czego dotyczy. */
const WARSTWY = [
  { nazwa: "Rola", sekcja: "# Rola", kontrola: ["firma"] },
  { nazwa: "Zakres", sekcja: "# Zakres", kontrola: ["oferta"] },
  { nazwa: "Zasady", sekcja: "# Zasady", kontrola: [] },
  { nazwa: "Ton", sekcja: "# Ton", kontrola: [] },
  { nazwa: "Eskalacja", sekcja: "# Eskalacja", kontrola: ["eskalacja", "kontakt", "godziny"] },
  { nazwa: "Format", sekcja: "# Format", kontrola: [] },
  { nazwa: "Odmowy", sekcja: "# Odmowy", kontrola: ["granice"] },
  { nazwa: "Dane", sekcja: "# Ochrona", kontrola: ["dane"] },
  { nazwa: "Przykłady", sekcja: "# Przykłady", kontrola: [] },
];

type Sekcja = { naglowek: string; linie: string[] };

function podziel(prompt: string): Sekcja[] {
  const wynik: Sekcja[] = [];
  for (const l of prompt.split("\n")) {
    if (l.startsWith("# ")) wynik.push({ naglowek: l, linie: [] });
    else if (wynik.length) wynik[wynik.length - 1].linie.push(l);
  }
  return wynik;
}

function Linia({ t }: { t: string }) {
  const czesci = t.split(/(\[UZUPEŁNIJ:[^\]]*\]|\[WKLEJ TUTAJ:[^\]]*\])/);
  return (
    <>
      {czesci.map((c, i) =>
        c.startsWith("[UZUPEŁNIJ") || c.startsWith("[WKLEJ") ? (
          <mark key={i} className="rounded bg-amber-200 px-0.5 text-amber-950 dark:bg-amber-400/25 dark:text-amber-200">
            {c}
          </mark>
        ) : (
          <span key={i}>{c}</span>
        ),
      )}
    </>
  );
}

function Wybor({
  idPola,
  tytul,
  podpowiedz,
  lista,
  wybrane,
  onZmiana,
  wlasne,
  onWlasne,
  placeholder,
}: {
  idPola: string;
  tytul: string;
  podpowiedz: string;
  lista: Preset[];
  wybrane: string[];
  onZmiana: (v: string[]) => void;
  wlasne: string;
  onWlasne: (v: string) => void;
  placeholder: string;
}) {
  return (
    <fieldset id={idPola} tabIndex={-1} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
      <legend className={ETYKIETA}>{tytul}</legend>
      <p className={`${PODPOWIEDZ} mb-2 mt-0`}>{podpowiedz}</p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {lista.map((p) => {
          const on = wybrane.includes(p.id);
          return (
            <label
              key={p.id}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors motion-reduce:transition-none ${
                on
                  ? "border-accent bg-accent/10 text-gray-900 dark:text-white"
                  : "border-gray-300 text-gray-700 hover:border-gray-400 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-500"
              }`}
            >
              <input
                type="checkbox"
                className="h-4 w-4 shrink-0 accent-[rgb(var(--accent-solid))]"
                checked={on}
                onChange={() => onZmiana(on ? wybrane.filter((x) => x !== p.id) : [...wybrane, p.id])}
              />
              <span>{p.etykieta}</span>
            </label>
          );
        })}
      </div>
      <label className="mt-2 block">
        <span className="sr-only">{tytul}: własne pozycje, każda w osobnej linii</span>
        <textarea
          className={`${POLE} min-h-[64px]`}
          rows={2}
          maxLength={600}
          value={wlasne}
          onChange={(e) => onWlasne(e.target.value)}
          placeholder={placeholder}
        />
      </label>
    </fieldset>
  );
}

export default function GeneratorPromptuChatbota() {
  const [d, setD] = useState<Dane>(PRZYKLAD);
  const [wczytano, setWczytano] = useState(false);
  const [info, setInfo] = useState("");
  const [przykladowe, setPrzykladowe] = useState(true);
  const podglad = useRef<HTMLDivElement>(null);

  const ustaw = useCallback(<K extends keyof Dane>(k: K, v: Dane[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    setPrzykladowe(false);
  }, []);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("s");
    if (s) {
      const z = odczytajStan(s);
      if (z) {
        setD(z);
        setPrzykladowe(false);
      }
    }
    setWczytano(true);
  }, []);

  useEffect(() => {
    if (!wczytano || przykladowe) return;
    const t = setTimeout(() => {
      const u = new URL(window.location.href);
      u.searchParams.set("s", zakodujStan(d));
      window.history.replaceState(null, "", u.toString());
    }, 400);
    return () => clearTimeout(t);
  }, [d, wczytano, przykladowe]);

  const prompt = useMemo(() => zbudujPrompt(d), [d]);
  const sekcje = useMemo(() => podziel(prompt), [prompt]);
  const m = useMemo(() => miary(prompt), [prompt]);
  const { kontrole, procent } = useMemo(() => ocena(d), [d]);
  const braki = kontrole.filter((k) => k.punkty < k.waga);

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
      komunikat("Przeglądarka zablokowała kopiowanie. Zaznacz tekst w podglądzie i skopiuj ręcznie.");
    }
  }

  function skocz(poleId: string) {
    const el = document.getElementById(poleId);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    (el as HTMLElement).focus({ preventScroll: true });
  }

  function doSekcji(naglowekPrefiks: string) {
    const box = podglad.current;
    const el = box?.querySelector<HTMLElement>(`[data-sekcja^="${naglowekPrefiks}"]`);
    if (!box || !el) return;
    box.scrollTo({
      top: el.offsetTop - box.offsetTop,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  const kolor = procent >= 85 ? "#059669" : procent >= 55 ? "#d97706" : "#dc2626";
  const ocenaOpis = procent >= 85 ? "Prompt gotowy do wklejenia" : procent >= 55 ? "Jest szkielet, brakuje ważnych zasad" : "Za wcześnie na wklejanie do bota";
  const okrag = 2 * Math.PI * 34;
  const stanWarstwy = (kl: string[]) => {
    if (!kl.length) return 2;
    const ks = kontrole.filter((k) => kl.includes(k.id));
    const sum = ks.reduce((a, k) => a + k.punkty, 0);
    const max = ks.reduce((a, k) => a + k.waga, 0);
    return sum >= max ? 2 : sum > 0 ? 1 : 0;
  };

  return (
    <section aria-labelledby="pg-naglowek" className="print:mt-0">
      <h2 id="pg-naglowek" className="sr-only">
        Generator promptu dla chatbota
      </h2>

      <div className={`${KARTA} print:hidden`}>
        <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_auto]">
          <svg
            viewBox="0 0 520 250"
            role="img"
            aria-label={`Schemat promptu: ${WARSTWY.length} warstw, kompletność ${procent} procent`}
            className="h-auto w-full max-w-[560px]"
          >
            <text x="8" y="16" className="fill-gray-500 dark:fill-gray-400" fontSize="11">
              Warstwy promptu (kliknij, by zobaczyć sekcję)
            </text>
            {WARSTWY.map((w, i) => {
              const st = stanWarstwy(w.kontrola);
              const y = 26 + i * 24;
              const fill = st === 2 ? "#059669" : st === 1 ? "#d97706" : "#dc2626";
              return (
                <g
                  key={w.nazwa}
                  role="button"
                  tabIndex={0}
                  aria-label={`${w.nazwa}: ${st === 2 ? "kompletna" : st === 1 ? "niepełna" : "pusta"}. Pokaż w podglądzie`}
                  className="cursor-pointer outline-none [&:focus-visible>rect:first-child]:stroke-[rgb(var(--accent))] [&:focus-visible>rect:first-child]:stroke-2"
                  onClick={() => doSekcji(w.sekcja)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      doSekcji(w.sekcja);
                    }
                  }}
                >
                  <rect x="8" y={y} width="250" height="20" rx="6" className="fill-gray-100 stroke-gray-300 dark:fill-gray-800 dark:stroke-gray-700" />
                  <rect
                    x="8"
                    y={y}
                    width={st === 2 ? 250 : st === 1 ? 140 : 24}
                    height="20"
                    rx="6"
                    fill={fill}
                    fillOpacity="0.22"
                    className="transition-[width] duration-500 motion-reduce:transition-none"
                  />
                  <rect x="8" y={y} width="5" height="20" rx="2" fill={fill} />
                  <text x="22" y={y + 14} fontSize="12" className="fill-gray-900 dark:fill-gray-100">
                    {w.nazwa}
                  </text>
                </g>
              );
            })}
            {/* bańki czatu po prawej, zmieniają się z tonem i eskalacją */}
            <g transform="translate(290 34)">
              <rect width="200" height="38" rx="10" className="fill-gray-100 dark:fill-gray-800" />
              <text x="12" y="23" fontSize="12" className="fill-gray-700 dark:fill-gray-200">
                Klient: pytanie o ofertę
              </text>
              <rect y="50" x="30" width="200" height="38" rx="10" fill="rgb(var(--accent-solid))" />
              <text x="42" y="73" fontSize="12" fill="#fff">
                Bot: odpowiedź z bazy wiedzy
              </text>
              <rect y="100" width="200" height="38" rx="10" className="fill-gray-100 dark:fill-gray-800" />
              <text x="12" y="123" fontSize="12" className="fill-gray-700 dark:fill-gray-200">
                Klient: chcę reklamację
              </text>
              <rect
                y="150"
                x="30"
                width="200"
                height="38"
                rx="10"
                fill={stanWarstwy(["eskalacja", "kontakt"]) === 2 ? "#059669" : "none"}
                stroke={stanWarstwy(["eskalacja", "kontakt"]) === 2 ? "#059669" : "#dc2626"}
                strokeDasharray={stanWarstwy(["eskalacja", "kontakt"]) === 2 ? "0" : "5 4"}
                className="transition-all duration-500 motion-reduce:transition-none"
              />
              <text x="42" y="173" fontSize="12" fill={stanWarstwy(["eskalacja", "kontakt"]) === 2 ? "#fff" : "#dc2626"}>
                {stanWarstwy(["eskalacja", "kontakt"]) === 2 ? "Bot: przekazuję człowiekowi" : "Bot: brak reguły, improwizuje"}
              </text>
            </g>
          </svg>

          <div className="flex items-center gap-4 md:flex-col md:text-center" aria-live="polite">
            <svg viewBox="0 0 80 80" className="h-24 w-24 shrink-0" role="img" aria-label={`Kompletność ${procent} procent`}>
              <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-gray-200 dark:stroke-gray-700" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                stroke={kolor}
                strokeDasharray={okrag}
                strokeDashoffset={okrag * (1 - procent / 100)}
                transform="rotate(-90 40 40)"
                className="transition-[stroke-dashoffset,stroke] duration-500 motion-reduce:transition-none"
              />
              <text x="40" y="46" textAnchor="middle" fontSize="18" fontWeight="700" className="fill-gray-900 dark:fill-white">
                {procent}%
              </text>
            </svg>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{ocenaOpis}</p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {braki.length ? `Do poprawy: ${braki.length} z ${kontrole.length}` : "Wszystkie kontrole zaliczone"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2 print:block">
        {/* Formularz */}
        <div className={`${KARTA} space-y-5 print:hidden`}>
          {przykladowe && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
              Formularz zawiera dane przykładowe salonu. Zastąp je swoimi albo{" "}
              <button
                type="button"
                className="font-semibold underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-accent/50"
                onClick={() => {
                  setD(PUSTE);
                  setPrzykladowe(false);
                }}
              >
                zacznij od pustego
              </button>
              .
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={ETYKIETA} htmlFor="pg-firma">Nazwa firmy</label>
              <input id="pg-firma" className={POLE} maxLength={80} value={d.firma} onChange={(e) => ustaw("firma", e.target.value)} placeholder="np. Salon Lila" />
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="pg-branza">Branża</label>
              <select id="pg-branza" className={POLE} value={d.branza} onChange={(e) => ustaw("branza", e.target.value)}>
                {BRANZE.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
          {d.branza === "inna" && (
            <div>
              <label className={ETYKIETA} htmlFor="pg-branza-inna">Jaka branża</label>
              <input id="pg-branza-inna" className={POLE} maxLength={80} value={d.branzaInna} onChange={(e) => ustaw("branzaInna", e.target.value)} />
            </div>
          )}

          <div>
            <label className={ETYKIETA} htmlFor="pg-oferta">Oferta i zakres: w czym bot ma pomagać</label>
            <textarea id="pg-oferta" className={`${POLE} min-h-[110px]`} rows={4} maxLength={1200} value={d.oferta} onChange={(e) => ustaw("oferta", e.target.value)} placeholder="Co sprzedajecie, komu, gdzie działacie, jakie sprawy bot ma załatwiać." />
            <p className={PODPOWIEDZ}>{d.oferta.trim().length} z 1200 znaków. Im konkretniej, tym mniej zgadywania.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={ETYKIETA} htmlFor="pg-ton">Ton</label>
              <select id="pg-ton" className={POLE} value={d.ton} onChange={(e) => ustaw("ton", e.target.value)}>
                {TONY.map((t) => (
                  <option key={t.id} value={t.id}>{t.nazwa}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="pg-jezyk">Język odpowiedzi</label>
              <select id="pg-jezyk" className={POLE} value={d.jezyk} onChange={(e) => ustaw("jezyk", e.target.value as Jezyk)}>
                <option value="pl">Polski</option>
                <option value="en">Angielski</option>
                <option value="auto">Język klienta</option>
              </select>
            </div>
          </div>

          <Wybor idPola="pg-nie" tytul="Czego bot nie robi" podpowiedz="Zaznacz granice. Własne pozycje wpisz w osobnych liniach, w formie „udzielać gwarancji”." lista={NIE_ROBI} wybrane={d.nieRobi} onZmiana={(v) => ustaw("nieRobi", v)} wlasne={d.nieRobiWlasne} onWlasne={(v) => ustaw("nieRobiWlasne", v)} placeholder="Własne, np. umawiać wizyt bez potwierdzenia recepcji" />
          <Wybor idPola="pg-eskalacja" tytul="Kiedy przekazuje człowiekowi" podpowiedz="Sytuacje, w których bot ma przestać odpowiadać i oddać rozmowę." lista={ESKALACJA} wybrane={d.eskalacja} onZmiana={(v) => ustaw("eskalacja", v)} wlasne={d.eskalacjaWlasne} onWlasne={(v) => ustaw("eskalacjaWlasne", v)} placeholder="Własne, np. pytanie o zamówienie powyżej 10 000 zł" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={ETYKIETA} htmlFor="pg-godziny">Godziny pracy człowieka</label>
              <input id="pg-godziny" className={POLE} maxLength={120} value={d.godziny} onChange={(e) => ustaw("godziny", e.target.value)} placeholder="np. pon.-pt. 9:00-17:00" />
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="pg-kontakt">Kontakt do człowieka</label>
              <input id="pg-kontakt" className={POLE} maxLength={160} value={d.kontakt} onChange={(e) => ustaw("kontakt", e.target.value)} placeholder="e-mail, telefon lub adres strony" />
            </div>
          </div>

          <Wybor idPola="pg-dane" tytul="Dane, których bot nie zbiera" podpowiedz="Co bot ma odrzucać, gdy klient wpisze to sam." lista={DANE_NIE} wybrane={d.daneNie} onZmiana={(v) => ustaw("daneNie", v)} wlasne={d.daneNieWlasne} onWlasne={(v) => ustaw("daneNieWlasne", v)} placeholder="Własne, np. numeru rachunku bankowego" />
        </div>

        {/* Wynik */}
        <div className="space-y-4 lg:sticky lg:top-4">
          <div className={KARTA}>
            <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Gotowy prompt systemowy</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400" aria-live="polite">
                <LiczbaNaZywo wartosc={m.znaki} format={(n) => Math.round(n).toLocaleString("pl-PL")} /> znaków,{" "}
                <LiczbaNaZywo wartosc={m.slowa} /> słów, ok. <LiczbaNaZywo wartosc={m.tokeny} format={(n) => Math.round(n).toLocaleString("pl-PL")} /> tokenów (orientacyjnie)
              </p>
            </div>
            {m.luki > 0 && (
              <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-400/10 dark:text-amber-200 print:hidden">
                W prompcie zostało {m.luki} {m.luki === 1 ? "oznaczone miejsce" : "oznaczonych miejsc"} do uzupełnienia (żółte pola). Bot z takimi lukami będzie je zgadywał.
              </p>
            )}
            <div
              ref={podglad}
              tabIndex={0}
              role="region"
              aria-label="Podgląd promptu"
              className="relative mt-3 max-h-[28rem] overflow-y-auto rounded-xl bg-gray-100 p-4 font-mono text-[13px] leading-relaxed text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/50 dark:bg-gray-950 dark:text-gray-100 print:max-h-none print:overflow-visible print:bg-white print:p-0"
            >
              {sekcje.map((s) => (
                <div key={s.naglowek} data-sekcja={s.naglowek} className="mb-3 whitespace-pre-wrap break-words">
                  <div className="font-bold text-accent">{s.naglowek}</div>
                  {s.linie.map((l, i) => (
                    <div key={i} className={l ? "" : "h-2"}>
                      <Linia t={l} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 print:hidden">
              <button type="button" className="btn-primary min-h-[44px]" onClick={() => kopiuj(prompt, "Prompt skopiowany do schowka.", "prompt_chatbota_kopiuj")}>
                Kopiuj prompt
              </button>
              <button type="button" className="btn-secondary min-h-[44px]" onClick={() => kopiuj(window.location.href, "Link ze stanem formularza skopiowany.", "prompt_chatbota_link")}>
                Kopiuj link do formularza
              </button>
              <button type="button" className="btn-secondary min-h-[44px]" onClick={() => { zglosZdarzenie("prompt_chatbota_druk"); window.print(); }}>
                Drukuj / zapisz PDF
              </button>
            </div>
            <p role="status" className="mt-2 min-h-[1.25rem] text-sm text-emerald-700 dark:text-emerald-400 print:hidden">{info}</p>
          </div>

          <div className={`${KARTA} print:hidden`}>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Lista kontrolna jakości</h3>
              <p className="text-sm font-semibold" style={{ color: kolor }}>
                <LiczbaNaZywo wartosc={procent} format={(n) => `${Math.round(n)}%`} />
              </p>
            </div>
            <ul className="mt-3 space-y-1.5">
              {kontrole.map((k) => {
                const ok = k.punkty >= k.waga;
                return (
                  <li key={k.id}>
                    <button
                      type="button"
                      onClick={() => skocz(k.pole)}
                      className="flex min-h-[44px] w-full items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-accent/50 dark:hover:bg-gray-800 motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${ok ? "bg-emerald-600" : k.punkty > 0 ? "bg-amber-600" : "bg-red-600"}`}
                      >
                        {ok ? (
                          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5l2.5 2.5 4.5-5.5" /></svg>
                        ) : k.punkty > 0 ? "~" : "!"}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-gray-900 dark:text-white">
                          {k.etykieta}
                          <span className="sr-only">{ok ? ": zaliczone" : k.punkty > 0 ? ": do poprawy" : ": brak"}</span>
                        </span>
                        <span className="block text-xs text-gray-600 dark:text-gray-400">{k.uwaga}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Lista sprawdza kompletność formularza i reguł, nie jakość odpowiedzi bota. Gotowy prompt przetestuj na kilkunastu trudnych pytaniach, zanim trafi do klientów.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
