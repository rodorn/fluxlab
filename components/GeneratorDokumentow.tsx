"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DOKUMENTY, NOTA } from "@/lib/narzedzia-fl/generator-dokumentow";
import type {
  DokumentDef,
  Pole,
} from "@/lib/narzedzia-fl/generator-dokumentow";
import { CHECKLISTY } from "@/lib/narzedzia-fl/generator-dokumentow-checklisty";
import {
  bladKwoty,
  dzisIso,
  naHtml,
  ostrzezenia,
  parsujKwote,
  kwotaSlownie,
  poczatkowe,
  procentWypelnienia,
  widoczne,
  zbuduj,
} from "@/lib/narzedzia-fl/generator-dokumentow-silnik";
import type { Wart } from "@/lib/narzedzia-fl/generator-dokumentow-silnik";
import GeneratorDokumentowCheck from "@/components/GeneratorDokumentowCheck";
import {
  ETYKIETA,
  Kartka,
  PasekAkcji,
  PodgladKartki,
  POLE,
  PRZYCISK,
  Ramka,
  STYL_DRUKU,
  useDruk,
} from "@/components/GeneratorDokumentowWspolne";

const WSZYSTKIE_ID = [
  ...DOKUMENTY.map((d) => d.id),
  ...CHECKLISTY.map((c) => c.id),
];

function PoleFormularza({
  f,
  w,
  ustaw,
}: {
  f: Pole;
  w: Wart;
  ustaw: (fn: (x: Wart) => Wart) => void;
}) {
  const id = `gd-p-${f.id}`;
  const v = w.p[f.id] ?? "";
  const zmien = (nowa: string) =>
    ustaw((x) => ({ ...x, p: { ...x.p, [f.id]: nowa } }));
  if (f.typ === "tabela") return <TabelaEdytor f={f} w={w} ustaw={ustaw} />;
  const kwotaBlad = f.typ === "kwota" ? bladKwoty(v) : null;
  const cents = f.typ === "kwota" ? parsujKwote(v) : null;
  return (
    <div>
      <label htmlFor={id} className={ETYKIETA}>
        {f.etykieta}
        {f.opcjonalne ? (
          <span className="ml-1 font-normal normal-case tracking-normal">
            (opcjonalnie)
          </span>
        ) : null}
      </label>
      {f.typ === "dlugi" || f.typ === "lista" ? (
        <textarea
          id={id}
          className={POLE}
          rows={f.typ === "lista" ? 4 : 3}
          value={v}
          onChange={(e) => zmien(e.target.value)}
          aria-describedby={f.podpowiedz ? `${id}-h` : undefined}
        />
      ) : f.typ === "wybor" ? (
        <select
          id={id}
          className={POLE}
          value={v}
          onChange={(e) => zmien(e.target.value)}
        >
          {f.opcje?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className={POLE}
          type={
            f.typ === "data"
              ? "date"
              : f.typ === "datagodz"
                ? "datetime-local"
                : "text"
          }
          inputMode={
            f.typ === "kwota"
              ? "decimal"
              : f.typ === "liczba"
                ? "numeric"
                : undefined
          }
          value={v}
          maxLength={f.typ === "tekst" ? 160 : 24}
          onChange={(e) =>
            zmien(
              f.typ === "liczba"
                ? e.target.value.replace(/\D/g, "").slice(0, 4)
                : e.target.value,
            )
          }
          aria-invalid={kwotaBlad ? true : undefined}
          aria-describedby={
            f.typ === "kwota" ? `${id}-s` : f.podpowiedz ? `${id}-h` : undefined
          }
        />
      )}
      {f.podpowiedz ? (
        <p
          id={`${id}-h`}
          className="mt-1 text-xs text-gray-500 dark:text-gray-400"
        >
          {f.podpowiedz}
        </p>
      ) : null}
      {f.typ === "kwota" ? (
        <p
          id={`${id}-s`}
          aria-live="polite"
          className={`mt-1 min-h-4 text-xs ${kwotaBlad ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}`}
        >
          {kwotaBlad ??
            (cents !== null ? `słownie: ${kwotaSlownie(cents)}` : "")}
        </p>
      ) : null}
    </div>
  );
}

function TabelaEdytor({
  f,
  w,
  ustaw,
}: {
  f: Pole;
  w: Wart;
  ustaw: (fn: (x: Wart) => Wart) => void;
}) {
  const wiersze = w.t[f.id] ?? [];
  const kol = f.kolumny ?? [];
  const zapisz = (nowe: string[][]) =>
    ustaw((x) => ({ ...x, t: { ...x.t, [f.id]: nowe } }));
  const suma = f.suma
    ? wiersze.reduce(
        (a, r) =>
          a +
          (parsujKwote(r[kol.findIndex((c) => c.id === f.suma)] ?? "") ?? 0),
        0,
      )
    : null;
  return (
    <fieldset>
      <legend className={ETYKIETA}>{f.etykieta}</legend>
      <div className="space-y-2">
        {wiersze.map((r, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-200 p-2 dark:border-gray-800"
          >
            <div className="grid gap-2 sm:grid-cols-3">
              {kol.map((c, j) => (
                <div key={c.id}>
                  <label
                    htmlFor={`gd-t-${f.id}-${i}-${j}`}
                    className="mb-0.5 block text-[11px] text-gray-500 dark:text-gray-400"
                  >
                    {c.etykieta}
                  </label>
                  <input
                    id={`gd-t-${f.id}-${i}-${j}`}
                    className={POLE}
                    inputMode={c.typ === "kwota" ? "decimal" : undefined}
                    value={r[j] ?? ""}
                    maxLength={120}
                    onChange={(e) =>
                      zapisz(
                        wiersze.map((x, k) =>
                          k === i
                            ? x.map((y, l) => (l === j ? e.target.value : y))
                            : x,
                        ),
                      )
                    }
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-2 min-h-10 text-xs text-gray-500 underline hover:text-red-600 dark:text-gray-400"
              onClick={() => zapisz(wiersze.filter((_, k) => k !== i))}
            >
              Usuń wiersz {i + 1}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={PRZYCISK}
          onClick={() => zapisz([...wiersze, kol.map(() => "")])}
        >
          Dodaj wiersz
        </button>
        {suma !== null ? (
          <p
            aria-live="polite"
            className="text-sm text-gray-700 dark:text-gray-300"
          >
            Suma:{" "}
            <strong className="tabular-nums">
              {(suma / 100).toLocaleString("pl-PL", {
                minimumFractionDigits: 2,
              })}{" "}
              zł
            </strong>
          </p>
        ) : null}
      </div>
    </fieldset>
  );
}

function Formularz({
  def,
  w,
  ustaw,
}: {
  def: DokumentDef;
  w: Wart;
  ustaw: (fn: (x: Wart) => Wart) => void;
}) {
  const grupy = useMemo(() => {
    const m = new Map<string, Pole[]>();
    for (const f of def.pola)
      if (widoczne(f, w)) m.set(f.grupa, [...(m.get(f.grupa) ?? []), f]);
    return [...m.entries()];
  }, [def, w]);
  return (
    <div className="space-y-6">
      {def.klauzule.length ? (
        <fieldset>
          <legend className={ETYKIETA}>Klauzule i dodatki</legend>
          <div className="space-y-1">
            {def.klauzule.map((k) => (
              <label
                key={k.id}
                className="flex min-h-10 cursor-pointer items-start gap-3 rounded-lg px-1 py-2 text-sm text-gray-800 dark:text-gray-200"
              >
                <input
                  type="checkbox"
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent,#4f46e5)]"
                  checked={!!w.k[k.id]}
                  onChange={(e) =>
                    ustaw((x) => ({
                      ...x,
                      k: { ...x.k, [k.id]: e.target.checked },
                    }))
                  }
                />
                <span>
                  {k.etykieta}
                  {k.opis ? (
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      {k.opis}
                    </span>
                  ) : null}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      {grupy.map(([nazwa, pola]) => (
        <fieldset key={nazwa}>
          <legend className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">
            {nazwa}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {pola.map((f) => (
              <div
                key={f.id}
                className={
                  f.typ === "dlugi" ||
                  f.typ === "lista" ||
                  f.typ === "tabela" ||
                  (f.typ === "tekst" &&
                    (f.etykieta.includes("Nazwa") ||
                      f.etykieta.includes("Adres") ||
                      f.etykieta.includes("Cel")))
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <PoleFormularza f={f} w={w} ustaw={ustaw} />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

function Dokument({ def, start, zapisz }: { def: DokumentDef; start?: Wart; zapisz: (id: string, w: Wart) => void }) {
  const [wart, setWart] = useState<Wart>(() => start ?? poczatkowe(def));
  useEffect(() => zapisz(def.id, wart), [def.id, wart, zapisz]);
  const [widok, setWidok] = useState<"pola" | "podglad">("pola");
  const [powieksz, setPowieksz] = useState(false);

  useEffect(() => {
    const dzis = dzisIso();
    setWart((x) => ({
      ...x,
      p: Object.fromEntries(
        Object.entries(x.p).map(([k, v]) => [
          k,
          v === "" && def.pola.find((f) => f.id === k)?.domyslna === "dzis"
            ? dzis
            : v,
        ]),
      ),
    }));
  }, [def]);

  const bloki = useMemo(() => zbuduj(def, wart), [def, wart]);
  const ostrz = useMemo(() => ostrzezenia(def, wart), [def, wart]);
  const { proc } = useMemo(() => procentWypelnienia(def, wart), [def, wart]);
  const ustaw = useCallback((fn: (x: Wart) => Wart) => setWart(fn), []);
  const drukuj = useDruk(() => naHtml(bloki));
  const idzDoPola = (id: string) => {
    setWidok("pola");
    setTimeout(() => {
      const el = document.getElementById(`gd-p-${id}`);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      (el as HTMLElement | null)?.focus({ preventScroll: true });
    }, 30);
  };

  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="h2-sekcji !mt-0 text-left">{def.nazwa}</h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {def.krotko}
          </p>
        </div>
        <Kartka proc={proc} etykieta="pól wypełnionych" />
      </div>

      <div
        className="mt-4 flex gap-2 lg:hidden print:hidden"
        role="group"
        aria-label="Widok"
      >
        {(["pola", "podglad"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={widok === k}
            onClick={() => setWidok(k)}
            className={`${PRZYCISK} flex-1 ${widok === k ? "!border-accent !text-accent" : ""}`}
          >
            {k === "pola" ? "Pola" : "Podgląd"}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] print:hidden">
        <Ramka className={`${widok === "pola" ? "block" : "hidden"} lg:block`}>
          <Formularz def={def} w={wart} ustaw={ustaw} />
          <div aria-live="polite" className="mt-4 space-y-1">
            {ostrz.map((o, i) => (
              <p
                key={i}
                className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
              >
                {o.tekst}
              </p>
            ))}
          </div>
        </Ramka>

        <div className={`${widok === "podglad" ? "block" : "hidden"} lg:block`}>
          <div className="lg:sticky lg:top-20">
            <div className="mb-2 flex items-center justify-between gap-2 lg:hidden">
              <button
                type="button"
                className={PRZYCISK}
                aria-pressed={powieksz}
                onClick={() => setPowieksz((p) => !p)}
              >
                {powieksz ? "Dopasuj do ekranu" : "Powiększ podgląd"}
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto rounded-xl bg-gray-100 p-2 dark:bg-gray-900 sm:p-3">
              <div className={powieksz ? "w-[720px] lg:w-full" : "w-full"}>
                <PodgladKartki bloki={bloki} onPole={idzDoPola} />
              </div>
            </div>
            <p className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">
              Pola oznaczone na żółto są jeszcze puste: kliknij, żeby do nich
              przejść. Cienka linia na kartce to orientacyjna granica strony A4.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 print:hidden">
        <PasekAkcji
          bloki={bloki}
          tytul={def.nazwa}
          plik={def.plik}
          onDruk={drukuj}
          onWyczysc={() => setWart(poczatkowe(def, dzisIso()))}
        />
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
          {NOTA} Dane zostają w przeglądarce i nie są nigdzie wysyłane.
        </p>
        {def.przepisy ? (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Podstawa: {def.przepisy}
          </p>
        ) : null}
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-700 dark:text-gray-300">
          {def.uwagi.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function GeneratorDokumentow() {
  const [wybor, setWybor] = useState<string>(DOKUMENTY[0].id);
  const magazyn = useRef<Record<string, Wart>>({});
  const zapisz = useCallback((id: string, w: Wart) => {
    magazyn.current[id] = w;
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("dok");
    if (q && WSZYSTKIE_ID.includes(q)) setWybor(q);
  }, []);

  const wybierz = (id: string) => {
    setWybor(id);
    const u = new URL(window.location.href);
    u.searchParams.set("dok", id);
    window.history.replaceState(null, "", u);
  };

  const def = DOKUMENTY.find((d) => d.id === wybor);
  const check = CHECKLISTY.find((c) => c.id === wybor);
  const grupy: { nazwa: string; pozycje: { id: string; nazwa: string }[] }[] = [
    {
      nazwa: "Umowy",
      pozycje: DOKUMENTY.filter((d) => d.kategoria === "Umowy"),
    },
    {
      nazwa: "Pisma",
      pozycje: DOKUMENTY.filter((d) => d.kategoria === "Pisma"),
    },
    { nazwa: "Checklisty", pozycje: CHECKLISTY },
  ];

  return (
    <section id="generator" className="mt-8 scroll-mt-24">
      <style>{STYL_DRUKU}</style>
      <div className="space-y-3 print:hidden">
        {grupy.map((g) => (
          <div key={g.nazwa}>
            <p className={ETYKIETA}>{g.nazwa}</p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={g.nazwa}
            >
              {g.pozycje.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={wybor === p.id}
                  onClick={() => wybierz(p.id)}
                  className={`${PRZYCISK} ${wybor === p.id ? "!border-accent !bg-accent !text-white" : ""}`}
                >
                  {p.nazwa}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {def ? (
        <Dokument key={def.id} def={def} start={magazyn.current[def.id]} zapisz={zapisz} />
      ) : check ? (
        <GeneratorDokumentowCheck key={check.id} def={check} />
      ) : null}
    </section>
  );
}
