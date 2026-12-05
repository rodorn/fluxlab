"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ChecklistaDef } from "@/lib/narzedzia-fl/generator-dokumentow-checklisty";
import type { Blok } from "@/lib/narzedzia-fl/generator-dokumentow-silnik";
import { naHtml } from "@/lib/narzedzia-fl/generator-dokumentow-silnik";
import {
  ETYKIETA,
  Kartka,
  PasekAkcji,
  POLE,
  PRZYCISK,
  Ramka,
  useDruk,
} from "@/components/GeneratorDokumentowWspolne";

interface Wlasny {
  id: string;
  t: string;
}
interface Stan {
  c: Record<string, boolean>;
  p: Record<string, string>;
  w: Record<string, Wlasny[]>;
}

const PUSTY: Stan = { c: {}, p: {}, w: {} };
const klucz = (id: string) => `fl-gd-check-v1-${id}`;

export default function GeneratorDokumentowCheck({
  def,
}: {
  def: ChecklistaDef;
}) {
  const [stan, setStan] = useState<Stan>(PUSTY);
  const [gotowe, setGotowe] = useState(false);
  const [nowe, setNowe] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(klucz(def.id));
      if (raw) {
        const j = JSON.parse(raw) as Partial<Stan>;
        setStan({ c: j.c ?? {}, p: j.p ?? {}, w: j.w ?? {} });
      }
    } catch {
      /* uszkodzony zapis: zaczynamy od pustej listy */
    }
    setGotowe(true);
  }, [def.id]);

  useEffect(() => {
    if (!gotowe) return;
    try {
      localStorage.setItem(klucz(def.id), JSON.stringify(stan));
    } catch {
      /* brak miejsca lub tryb prywatny */
    }
  }, [stan, gotowe, def.id]);

  const sekcje = useMemo(
    () =>
      def.sekcje.map((s) => ({
        id: s.id,
        tytul: s.tytul,
        punkty: [
          ...s.punkty.map((t, i) => ({ id: `${s.id}-${i}`, t, wlasny: false })),
          ...(stan.w[s.id] ?? []).map((x) => ({
            id: x.id,
            t: x.t,
            wlasny: true,
          })),
        ],
      })),
    [def, stan.w],
  );
  const razem = sekcje.reduce((a, s) => a + s.punkty.length, 0);
  const zrobione = sekcje.reduce(
    (a, s) => a + s.punkty.filter((p) => stan.c[p.id]).length,
    0,
  );
  const proc = razem ? Math.round((zrobione / razem) * 100) : 0;

  const bloki: Blok[] = useMemo(() => {
    const naglowek = def.naglowek
      .map((n) => `${n.etykieta}: ${stan.p[n.id]?.trim() || "______________"}`)
      .join("   ");
    const out: Blok[] = [
      { k: "tytul", r: [{ t: def.tytulDok }] },
      { k: "akapit", r: [{ t: naglowek }] },
      {
        k: "akapit",
        r: [{ t: `Wykonano: ${zrobione} z ${razem} (${proc}%)` }],
      },
    ];
    for (const s of sekcje) {
      out.push({ k: "podtytul", r: [{ t: s.tytul }] });
      out.push({
        k: "lista",
        items: s.punkty.map((p) => [{ t: p.t }]),
        znaczniki: s.punkty.map((p) => !!stan.c[p.id]),
      });
    }
    return out;
  }, [def, sekcje, stan, zrobione, razem, proc]);

  const drukuj = useDruk(() => naHtml(bloki));
  const przelacz = useCallback(
    (id: string) => setStan((s) => ({ ...s, c: { ...s.c, [id]: !s.c[id] } })),
    [],
  );
  const dodaj = (sekcja: string) => {
    const t = (nowe[sekcja] ?? "").trim();
    if (!t) return;
    setStan((s) => ({
      ...s,
      w: {
        ...s.w,
        [sekcja]: [
          ...(s.w[sekcja] ?? []),
          {
            id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            t: t.slice(0, 160),
          },
        ],
      },
    }));
    setNowe((n) => ({ ...n, [sekcja]: "" }));
  };
  const usun = (sekcja: string, id: string) =>
    setStan((s) => ({
      ...s,
      w: { ...s.w, [sekcja]: (s.w[sekcja] ?? []).filter((x) => x.id !== id) },
      c: Object.fromEntries(Object.entries(s.c).filter(([k]) => k !== id)),
    }));

  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="h2-sekcji !mt-0 text-left">Checklista: {def.nazwa}</h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {def.krotko}
          </p>
        </div>
        <Kartka proc={proc} etykieta={`${zrobione} z ${razem} punktów`} />
      </div>

      <Ramka className="mt-4 print:hidden">
        <div className="grid gap-3 sm:grid-cols-2">
          {def.naglowek.map((n) => (
            <div key={n.id}>
              <label htmlFor={`gd-c-${n.id}`} className={ETYKIETA}>
                {n.etykieta}
              </label>
              <input
                id={`gd-c-${n.id}`}
                className={POLE}
                maxLength={120}
                value={stan.p[n.id] ?? ""}
                onChange={(e) =>
                  setStan((s) => ({
                    ...s,
                    p: { ...s.p, [n.id]: e.target.value },
                  }))
                }
              />
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          {sekcje.map((s) => {
            const ile = s.punkty.filter((p) => stan.c[p.id]).length;
            return (
              <fieldset key={s.id}>
                <legend className="flex w-full items-baseline justify-between gap-3 text-sm font-semibold text-gray-900 dark:text-white">
                  <span>{s.tytul}</span>
                  <span
                    className="text-xs font-normal tabular-nums text-gray-500 dark:text-gray-400"
                    aria-live="polite"
                  >
                    {ile}/{s.punkty.length}
                  </span>
                </legend>
                <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                  {s.punkty.map((p) => (
                    <li key={p.id} className="flex items-center gap-1">
                      <label className="flex min-h-11 flex-1 cursor-pointer items-start gap-3 py-2 text-sm text-gray-800 dark:text-gray-200">
                        <input
                          type="checkbox"
                          className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent,#4f46e5)]"
                          checked={!!stan.c[p.id]}
                          onChange={() => przelacz(p.id)}
                        />
                        <span
                          className={
                            stan.c[p.id]
                              ? "text-gray-500 line-through dark:text-gray-500"
                              : ""
                          }
                        >
                          {p.t}
                        </span>
                      </label>
                      {p.wlasny ? (
                        <button
                          type="button"
                          aria-label={`Usuń punkt: ${p.t}`}
                          className="min-h-10 min-w-10 text-lg text-gray-400 hover:text-red-600"
                          onClick={() => usun(s.id, p.id)}
                        >
                          ×
                        </button>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <form
                  className="mt-2 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    dodaj(s.id);
                  }}
                >
                  <label htmlFor={`gd-n-${s.id}`} className="sr-only">
                    Własny punkt w sekcji {s.tytul}
                  </label>
                  <input
                    id={`gd-n-${s.id}`}
                    className={POLE}
                    placeholder="Własny punkt"
                    maxLength={160}
                    value={nowe[s.id] ?? ""}
                    onChange={(e) =>
                      setNowe((n) => ({ ...n, [s.id]: e.target.value }))
                    }
                  />
                  <button type="submit" className={PRZYCISK}>
                    Dodaj
                  </button>
                </form>
              </fieldset>
            );
          })}
        </div>
      </Ramka>

      <div className="mt-6 print:hidden">
        <PasekAkcji
          bloki={bloki}
          tytul={def.nazwa}
          plik={def.plik}
          onDruk={drukuj}
          onWyczysc={() => setStan((s) => ({ ...s, c: {} }))}
          wyczyscEtykieta="Wyczyść odhaczenia"
        />
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
          {def.uwaga} Odhaczenia zapisują się tylko w tej przeglądarce
          (localStorage) i nie są nigdzie wysyłane.
        </p>
      </div>
    </div>
  );
}
