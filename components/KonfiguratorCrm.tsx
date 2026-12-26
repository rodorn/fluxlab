"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import { kodujWycene } from "@/lib/wycenaKod";
import {
  OSOBA_DODATKOWA,
  W_ABONAMENCIE,
  WARIANTY_CRM,
  abonamentCrm,
  type WariantCrm,
} from "@/lib/modulyCrm";
import { doFormularza } from "@/lib/doFormularza";
import PytaniePrzedZakupem from "@/components/PytaniePrzedZakupem";
import ZgodaRegulamin from "@/components/ZgodaRegulamin";
import { naszeUrzadzenie, usePowrotZPlatnosci, zapiszWyjscie } from "@/lib/powrot-platnosci";

const zl = (n: number) =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

function useAnimowana(cel: number) {
  const [v, setV] = useState(cel);
  const ref = useRef(cel);
  useEffect(() => {
    const od = ref.current;
    if (od === cel) return;
    const start = performance.now();
    let id = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - p, 3);
      const w = od + (cel - od) * e;
      ref.current = w;
      setV(w);
      if (p < 1) id = requestAnimationFrame(krok);
      else ref.current = cel;
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [cel]);
  return v;
}

export default function KonfiguratorCrm() {
  const [osoby, setOsoby] = useState(3);
  const [regulamin, setRegulamin] = useState(false);
  const [bezModulow, setBezModulow] = useState(false);

  const [wariant, setWariant] = useState<WariantCrm>("pilotaz");
  const { baza, miesiecznie } = abonamentCrm(wariant, osoby);
  const rok = 1 + 12 * miesiecznie;

  const aMies = useAnimowana(miesiecznie);
  const aRok = useAnimowana(rok);
  const brutto = Math.round(miesiecznie * 123) / 100;
  const [kupuje, setKupuje] = useState(false);
  const [bladZakupu, setBladZakupu] = useState("");
  const zapisany = usePowrotZPlatnosci("crm");
  // Dawna płatność z modułem AI: tego zamówienia nie da się już dokończyć.
  const zModulem = !!(zapisany?.wybor?.moduly as string[] | undefined)?.length;
  const powrot = zModulem ? null : zapisany;

  // Powrót z ekranu płatności: ten sam wybór i czynny przycisk.
  useEffect(() => {
    if (!zapisany) return;
    setKupuje(false);
    if (zModulem) setBezModulow(true);
    const w = zapisany.wybor as { wariant?: WariantCrm; osoby?: number } | undefined;
    if (!w) return;
    if (w.wariant) setWariant(w.wariant);
    if (w.osoby) setOsoby(w.osoby);
  }, [zapisany, zModulem]);

  useEffect(() => {
    const zHasha = () => {
      const w = window.location.hash.match(/^#kup-(pilotaz|integracje)$/)?.[1];
      if (!w) return;
      const q = new URLSearchParams(window.location.search);
      const n = Number(q.get("osoby"));
      if (Number.isInteger(n) && n >= 1 && n <= 30) setOsoby(n);
      if (q.get("moduly")) setBezModulow(true);
      setWariant(w as WariantCrm);
      document.getElementById("kup")?.scrollIntoView({ behavior: "smooth" });
    };
    zHasha();
    window.addEventListener("hashchange", zHasha);
    return () => window.removeEventListener("hashchange", zHasha);
  }, []);

  async function kup() {
    if (!regulamin) {
      setBladZakupu("Zaakceptuj regulamin.");
      document.getElementById("crm-regulamin")?.focus();
      return;
    }
    zglosZdarzenie("kup_crm");
    setKupuje(true);
    setBladZakupu("");
    try {
      const r = await fetch("/api/crm-zakup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wariant, osoby, regulamin, nasze: naszeUrzadzenie() }),
      });
      const d = await r.json();
      if (!d.url) throw new Error(d.error);
      zapiszWyjscie("crm", d.url, { wariant, osoby });
      window.location.href = d.url;
    } catch (e) {
      setBladZakupu(
        (e as Error).message || "Płatność chwilowo niedostępna. Napisz do nas.",
      );
      setKupuje(false);
    }
  }

  function pobierzPdf() {
    const d = kodujWycene({ t: "c", n: osoby, w: wariant });
    window.open(`/wycena?d=${d}`, "_blank", "noopener");
  }

  function wyslij() {
    zglosZdarzenie("konfigurator_crm");
    const nazwa = WARIANTY_CRM.find((w) => w.id === wariant)!.nazwa;
    const tekst =
      `Konfiguracja FluxCRM: ${osoby} ${osoby === 1 ? "osoba" : "osób"}, wariant: ${nazwa}. ` +
      `Abonament ${zl(miesiecznie)} zł netto miesięcznie, wdrożenie 1 zł, ` +
      `rok ${zl(rok)} zł netto.`;
    doFormularza(tekst);
  }

  return (
    <section
      id="kup"
      className="mt-16 scroll-mt-24"
      aria-labelledby="konf-crm-h"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="konf-crm-h" className="h2-sekcji">
          Policz abonament dla swojego zespołu
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Wybierz liczbę osób i wariant. Wdrożenie 1 zł, ceny netto.
        </p>

        <div className="mt-8 rounded-2xl border border-gray-200/80 bg-white/60 p-6 text-center dark:border-gray-800/80 dark:bg-gray-900/40 sm:p-8">
          <label
            htmlFor="konf-osoby"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Liczba osób w CRM
          </label>
          <p
            className="mt-1 text-6xl font-bold tabular-nums text-accent"
            aria-live="polite"
          >
            {osoby}
          </p>
          <input
            id="konf-osoby"
            type="range"
            min={1}
            max={30}
            step={1}
            value={osoby}
            onChange={(e) => setOsoby(Number(e.target.value))}
            className="mt-4 w-full accent-[rgb(var(--accent-solid))]"
          />
          <div className="mt-1 flex justify-between text-xs text-gray-600 dark:text-gray-400">
            <span>1</span>
            <span>30</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Wariant CRM"
            className="mt-6 flex flex-wrap justify-center gap-3"
          >
            {WARIANTY_CRM.map((w) => {
              const aktywny = wariant === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="radio"
                  aria-checked={aktywny}
                  onClick={() => setWariant(w.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-center transition sm:w-[calc(50%-0.375rem)] ${
                    aktywny
                      ? "border-accent bg-accent/10 ring-2 ring-accent/40"
                      : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900"
                  } hover:border-accent`}
                >
                  <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                    {w.nazwa}
                  </span>
                  <span className="block text-lg font-bold tabular-nums text-accent">
                    {zl(w.abonament)}&nbsp;zł/mies.
                  </span>
                  <span className="block text-xs text-gray-600 dark:text-gray-400">
                    {w.opis}
                  </span>
                </button>
              );
            })}
          </div>
          {bezModulow && (
            <p role="status" className="mt-6 text-sm text-gray-700 dark:text-gray-300">
              Modułów AI nie można teraz zamówić. Cena poniżej jest bez nich.
            </p>
          )}

          <div className="mt-8 border-t border-gray-200/80 pt-6 dark:border-gray-800/80">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Abonament miesięcznie
            </p>
            <p className="text-4xl font-bold tabular-nums text-gray-900 dark:text-white">
              {zl(aMies)}&nbsp;zł{" "}
              <span className="text-base font-medium text-gray-600 dark:text-gray-400">
                netto
              </span>
            </p>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              {osoby <= W_ABONAMENCIE
                ? `${zl(baza)} zł obejmuje do ${W_ABONAMENCIE} osób`
                : `${zl(baza)} zł za ${W_ABONAMENCIE} osoby plus ${osoby - W_ABONAMENCIE} × ${OSOBA_DODATKOWA} zł`}
            </p>

            <div className="mx-auto mt-6 grid max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Wdrożenie
                </p>
                <p className="text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                  1&nbsp;zł
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Pierwszy rok
                </p>
                <p className="text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                  {zl(aRok)}&nbsp;zł
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            Dziś płacisz 0&nbsp;zł. Masz 14 dni próby od wydania dostępu, potem{" "}
            <span className="font-semibold tabular-nums text-gray-900 dark:text-white">
              {brutto.toLocaleString("pl-PL", { minimumFractionDigits: 2 })}
              &nbsp;zł brutto
            </span>{" "}
            miesięcznie, a przy pierwszej fakturze jednorazowo 1,23&nbsp;zł
            brutto za wdrożenie.
          </p>
          {powrot && (
            <div className="mx-auto mt-4 max-w-md">
              <PytaniePrzedZakupem
                id="crm"
                url={powrot.url}
                zamowienie={`${WARIANTY_CRM.find((w) => w.id === wariant)!.nazwa}, liczba osób: ${osoby}`}
              />
            </div>
          )}
          <div className="mt-5 flex justify-center">
            <ZgodaRegulamin
              id="crm-regulamin"
              zaznaczona={regulamin}
              onZmiana={(v) => {
                setRegulamin(v);
                if (v) setBladZakupu("");
              }}
              className=""
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={kup}
              disabled={kupuje}
              className="btn-primary disabled:opacity-60"
            >
              {kupuje
                ? "Przechodzimy do płatności…"
                : `Kup online: ${zl(miesiecznie)}\u00a0zł/mies. netto`}
            </button>
            <button type="button" onClick={wyslij} className="btn-secondary">
              Wyślij tę konfigurację
            </button>
            <button
              type="button"
              onClick={pobierzPdf}
              className="btn-secondary"
            >
              Pobierz wycenę PDF
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
            Konto zakładamy po zamówieniu, dostęp dostajesz w ciągu 1 dnia
            roboczego. Rezygnujesz jednym mailem na pawel@fluxlab.pl.
          </p>
          {bladZakupu && (
            <p
              role="alert"
              className="mt-3 text-sm text-red-600 dark:text-red-400"
            >
              {bladZakupu}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
