"use client";
import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Sekcja = { k: string; t: string; stala?: boolean; h: number };

const SEKCJE: Sekcja[] = [
  { k: "start", t: "Start z przyciskiem", stala: true, h: 150 },
  { k: "uslugi", t: "Usługi", h: 130 },
  { k: "onas", t: "O nas", h: 100 },
  { k: "cennik", t: "Cennik", h: 120 },
  { k: "galeria", t: "Realizacje", h: 110 },
  { k: "opinie", t: "Opinie", h: 100 },
  { k: "zespol", t: "Zespół", h: 100 },
  { k: "rezerwacja", t: "Rezerwacja terminu", h: 120 },
  { k: "faq", t: "Pytania", h: 110 },
  { k: "kontakt", t: "Kontakt i mapa", stala: true, h: 140 },
];

const LIMIT = 7;
const EKRAN = 560;

function Wnetrze({ k, nazwa }: { k: string; nazwa: string }) {
  const linia = "h-1.5 rounded-full bg-gray-200 dark:bg-gray-700";
  if (k === "start")
    return (
      <div className="bg-gradient-to-br from-accent/90 to-accent/60 px-4 py-6 text-white">
        <p className="truncate text-sm font-bold">{nazwa || "Twoja firma"}</p>
        <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/60" />
        <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-white/40" />
        <span className="mt-4 inline-block rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-accent">
          Umów się
        </span>
      </div>
    );
  if (k === "uslugi" || k === "cennik")
    return (
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-200 p-1.5 dark:border-gray-700"
          >
            <div className="h-5 w-5 rounded-md bg-accent/25" />
            <div className={`mt-1.5 ${linia}`} />
            {k === "cennik" && (
              <p className="mt-1 text-[9px] font-bold text-accent">
                {[150, 290, 490][i]} zł
              </p>
            )}
          </div>
        ))}
      </div>
    );
  if (k === "galeria")
    return (
      <div className="grid grid-cols-3 gap-1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="aspect-square rounded-md bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800"
          />
        ))}
      </div>
    );
  if (k === "opinie")
    return (
      <div className="rounded-lg border border-gray-200 p-2 dark:border-gray-700">
        <p className="text-[10px] tracking-widest text-amber-500">★★★★★</p>
        <div className={`mt-1.5 w-full ${linia}`} />
        <div className={`mt-1 w-2/3 ${linia}`} />
      </div>
    );
  if (k === "zespol")
    return (
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex-1 text-center">
            <div className="mx-auto h-8 w-8 rounded-full bg-accent/20" />
            <div className={`mt-1.5 ${linia}`} />
          </div>
        ))}
      </div>
    );
  if (k === "rezerwacja")
    return (
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 14 }, (_, i) => (
          <div
            key={i}
            className={`h-4 rounded ${i === 9 ? "bg-accent" : "bg-gray-100 dark:bg-gray-800"}`}
          />
        ))}
      </div>
    );
  if (k === "faq")
    return (
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-md border border-gray-200 px-2 py-1 dark:border-gray-700"
          >
            <div className={`w-3/4 ${linia}`} />
            <span className="text-[10px] text-gray-400">+</span>
          </div>
        ))}
      </div>
    );
  if (k === "kontakt")
    return (
      <div className="flex gap-2">
        <div className="relative h-16 flex-1 overflow-hidden rounded-lg bg-emerald-100 dark:bg-emerald-900/40">
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-red-500" />
        </div>
        <div className="flex-1 space-y-1">
          <div className="h-3 rounded bg-gray-100 dark:bg-gray-800" />
          <div className="h-3 rounded bg-gray-100 dark:bg-gray-800" />
          <div className="h-3 rounded bg-accent/80" />
        </div>
      </div>
    );
  return (
    <div className="space-y-1">
      <div className={`w-full ${linia}`} />
      <div className={`w-11/12 ${linia}`} />
      <div className={`w-3/4 ${linia}`} />
    </div>
  );
}

export default function UkladOnePage() {
  const [wl, setWl] = useState<string[]>([
    "start",
    "uslugi",
    "opinie",
    "kontakt",
  ]);
  const [nazwa, setNazwa] = useState("");
  const [nowa, setNowa] = useState<string | null>(null);
  const ekran = useRef<HTMLDivElement>(null);
  const ruszyl = useRef(false);

  const wybrane = SEKCJE.filter((s) => wl.includes(s.k));
  const wysokosc = wybrane.reduce((a, s) => a + s.h, 0);
  const ekrany = Math.max(1, Math.round((wysokosc / EKRAN) * 10) / 10);
  const zaDuzo = wybrane.length > LIMIT;

  useEffect(() => {
    if (!nowa || !ekran.current) return;
    const el = ekran.current.querySelector<HTMLElement>(`[data-s="${nowa}"]`);
    if (el)
      ekran.current.scrollTo({ top: el.offsetTop - 36, behavior: "smooth" });
  }, [nowa, wl]);

  const ruch = () => {
    if (ruszyl.current) return;
    ruszyl.current = true;
    zglosZdarzenie("onepage_uklad");
  };

  const przelacz = (s: Sekcja) => {
    if (s.stala) return;
    ruch();
    const jest = wl.includes(s.k);
    setWl(jest ? wl.filter((x) => x !== s.k) : [...wl, s.k]);
    setNowa(jest ? null : s.k);
  };

  return (
    <section className="container-wide pb-14 md:pb-20">
      <div className="rounded-3xl border border-accent/40 bg-accent/5 p-6 dark:bg-accent/10 md:p-10">
        <p className="section-label">Ułóż swoją stronę</p>
        <h2 className="h2-sekcji mt-3 text-balance">
          Wybierz sekcje i zobacz stronę one page na telefonie
        </h2>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
          Każda sekcja to osobny punkt w menu: kliknięcie przewija stronę do
          niej. Dodawaj i usuwaj, a podgląd od razu pokaże, jak długa będzie
          strona i czy jedna strona jeszcze wystarczy.
        </p>

        <div className="mt-8 grid items-start gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
              Nazwa firmy
              <input
                value={nazwa}
                onChange={(e) => {
                  ruch();
                  setNazwa(e.target.value.slice(0, 40));
                }}
                placeholder="np. Studio Paznokci Ola"
                className="mt-2 w-full max-w-sm rounded-xl border border-gray-300 bg-white px-4 py-3 text-base font-normal text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />
            </label>

            <ul className="mt-6 flex flex-wrap gap-2">
              {SEKCJE.map((s) => {
                const on = wl.includes(s.k);
                return (
                  <li key={s.k}>
                    <button
                      type="button"
                      onClick={() => przelacz(s)}
                      aria-pressed={on}
                      disabled={s.stala}
                      className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                        on
                          ? "border-accent bg-accent text-white"
                          : "border-gray-300 bg-white text-gray-700 hover:border-accent dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                      } ${s.stala ? "cursor-default opacity-90" : ""}`}
                    >
                      {on ? "✓ " : "+ "}
                      {s.t}
                    </button>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white p-4 dark:bg-gray-900">
                <dt className="text-xs text-gray-500">Sekcje</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                  {wybrane.length}
                </dd>
              </div>
              <div className="rounded-2xl bg-white p-4 dark:bg-gray-900">
                <dt className="text-xs text-gray-500">Długość</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                  {String(ekrany).replace(".", ",")}
                  <span className="text-sm font-semibold"> ekranu</span>
                </dd>
              </div>
              <div className="rounded-2xl bg-white p-4 dark:bg-gray-900">
                <dt className="text-xs text-gray-500">Cena netto</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums text-accent">
                  {zaDuzo ? "1 050 zł" : "490 zł"}
                </dd>
              </div>
            </dl>

            <p
              aria-live="polite"
              className="mt-4 max-w-lg text-sm text-gray-700 dark:text-gray-300"
            >
              {zaDuzo
                ? `${wybrane.length} sekcji to za dużo na jedną stronę: klient przewija ${String(ekrany).replace(".", ",")} ekranu, zanim dojdzie do kontaktu. Lepiej rozbić to na 5 podstron za 1 050 zł, wtedy każda usługa ma własny adres i własne frazy w Google.`
                : `One page do ${LIMIT} sekcji za 490 zł netto, gotowa w 2 dni robocze. Dodaj jeszcze ${LIMIT - wybrane.length} ${LIMIT - wybrane.length === 1 ? "sekcję" : "sekcje"} bez dopłaty.`}
            </p>
          </div>

          <div className="mx-auto w-[260px] shrink-0">
            <div className="overflow-hidden rounded-[2.4rem] border-[10px] border-gray-900 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-950">
              <div className="sticky top-0 z-10 flex items-center gap-1 overflow-hidden border-b border-gray-100 bg-white/95 px-3 py-2 dark:border-gray-800 dark:bg-gray-950/95">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span className="flex gap-1.5 overflow-hidden whitespace-nowrap text-[8px] text-gray-500">
                  {wybrane
                    .filter((s) => s.k !== "start")
                    .map((s) => (
                      <span
                        key={s.k}
                        className={s.k === nowa ? "font-bold text-accent" : ""}
                      >
                        {s.t.split(" ")[0]}
                      </span>
                    ))}
                </span>
              </div>
              <div
                ref={ekran}
                className="relative h-[440px] overflow-y-auto overscroll-contain"
              >
                {wybrane.map((s) => (
                  <div
                    key={s.k}
                    data-s={s.k}
                    className={`border-b border-gray-100 dark:border-gray-800 ${s.k === "start" ? "" : "px-3 py-3"} ${s.k === nowa ? "animate-[pojaw_.5s_ease-out]" : ""}`}
                  >
                    {s.k !== "start" && (
                      <p className="mb-2 text-[11px] font-bold text-gray-900 dark:text-white">
                        {s.t}
                      </p>
                    )}
                    <Wnetrze k={s.k} nazwa={nazwa} />
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-gray-500">
              Podgląd przewija się palcem
            </p>
          </div>
        </div>
      </div>
      <style>{`@keyframes pojaw{from{opacity:0;transform:translateY(12px);background:rgb(99 102 241/.12)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
