"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { event as gaEvent } from "@/lib/gtag";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import Scenariusze, { type Scenariusz } from "@/components/Scenariusze";
import FormularzKrotki from "@/components/FormularzKrotki";

/* ──────────────── types & defaults ──────────────── */

type Frequency =
  | "codziennie"
  | "kilka_w_tyg"
  | "raz_w_tyg"
  | "kilka_w_mies"
  | "okazjonalnie";

type TeamSize = "1" | "2-3" | "zespol";

interface Inputs {
  czasH: number;
  kosztH: number;
  frequency: Frequency;
  repetitive: boolean;
  team: TeamSize;
}

const DEFAULTS: Inputs = {
  czasH: 40,
  kosztH: 60,
  frequency: "kilka_w_tyg",
  repetitive: true,
  team: "1",
};

const FREQUENCY_LABELS: Record<Frequency, string> = {
  codziennie: "codziennie",
  kilka_w_tyg: "kilka razy w tygodniu",
  raz_w_tyg: "raz w tygodniu",
  kilka_w_mies: "kilka razy w miesiącu",
  okazjonalnie: "okazjonalnie",
};

/*
 * Trzy procesy do podstawienia jednym klikniecem. Dobrane tak, zeby kazdy
 * wychodzil na inna odpowiedz, bo to jest tutaj cala tresc narzedzia: nie
 * kazdy proces oplaca sie automatyzowac. Sa to typowe ukladki, nie dane
 * czyjejkolwiek firmy, a werdykt liczy sie z nich na zywo.
 */
const SCENARIUSZE: Scenariusz<Inputs>[] = [
  {
    etykieta: "Codzienne przepisywanie",
    opis: "Zamówienia z maila do systemu, cały zespół, codziennie.",
    dane: {
      czasH: 60,
      kosztH: 60,
      frequency: "codziennie",
      repetitive: true,
      team: "zespol",
    },
  },
  {
    etykieta: "Raport na koniec miesiąca",
    opis: "Jedna osoba, kilka razy w miesiącu, stały układ danych.",
    dane: {
      czasH: 8,
      kosztH: 80,
      frequency: "kilka_w_mies",
      repetitive: true,
      team: "1",
    },
  },
  {
    etykieta: "Nietypowe zamówienia",
    opis: "Często, ale za każdym razem trochę inaczej.",
    dane: {
      czasH: 25,
      kosztH: 70,
      frequency: "kilka_w_tyg",
      repetitive: false,
      team: "2-3",
    },
  },
];

function miesiace(n: number): string {
  if (n === 1) return "1 miesiąc";
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? `${n} miesiące` : `${n} miesięcy`;
}

/* Etat orientacyjny: 168h/mies (zgodnie z briefem). */
const FULL_TIME_HOURS = 168;

/* Przykład z /wdrozenie-n8n-cena: górna kwota rozbudowanego przepływu,
   opieka 190 zł i serwer do 90 zł. */
const WDROZENIE = 3500;
const OPIEKA = 280;

/* ──────────────── helpers ──────────────── */

const fmtPLN = (n: number) =>
  Math.round(n).toLocaleString("pl-PL", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });



/* ──────────────── recommendation logic ──────────────── */

type RecommendationKind = "automate" | "manual" | "consider";

const TEAM_LABELS: Record<TeamSize, string> = {
  "1": "1 osoba",
  "2-3": "2–3 osoby",
  zespol: "zespół",
};

interface Recommendation {
  kind: RecommendationKind;
  headline: string;
  detail: string;
}

const TEAM_INSIGHT: Record<TeamSize, string> = {
  "1": "Jedna osoba obsługująca proces to jedyny punkt awarii: choroba, urlop albo zmiana pracy zatrzymuje cały przepływ. Automatyzacja działa tu też jako ubezpieczenie ciągłości, nie tylko oszczędność czasu.",
  "2-3":
    "Przy 2–3 osobach zaczyna kosztować koordynacja: każdy ma trochę inny sposób, dane wpisywane są niespójnie, a follow-up zależy od tego, kto akurat zauważył maila. Automatyzacja usuwa rozbieżności między osobami.",
  zespol:
    "Zespół oznacza, że automatyzacja skaluje się od razu na wszystkich, co jest największą dźwignią ROI. Każda godzina zaoszczędzona w procesie mnoży się przez liczbę osób.",
};

function recommend(d: Inputs): Recommendation {
  const isHighFrequency =
    d.frequency === "codziennie" || d.frequency === "kilka_w_tyg";
  const isMidFrequency =
    d.frequency === "raz_w_tyg" || d.frequency === "kilka_w_mies";
  const isLowFrequency = d.frequency === "okazjonalnie";
  const teamInsight = TEAM_INSIGHT[d.team];

  // 1) Niestabilny proces → ręcznie, niezależnie od reszty
  if (!d.repetitive) {
    return {
      kind: "manual",
      headline: "Automatyzacja ma niski sens, proces jest niestabilny.",
      detail: `Jeśli wymagania ciągle się zmieniają, automatyzacja będzie wymagała ciągłego dopisywania wyjątków. To koszt nie tylko wdrożeniowy, ale też operacyjny, częściej niż częściowo zautomatyzowany proces lepiej trzymać jako ludzki, ale dobrze opisany (checklisty, szablony, SOP-y). Zautomatyzuj dopiero, gdy proces sam się ustabilizuje. ${teamInsight}`,
    };
  }

  // 2) Bardzo niska skala → ręcznie
  if (isLowFrequency && d.czasH < 5) {
    return {
      kind: "manual",
      headline: "Ręczna obsługa wystarczy, skala nie uzasadnia wdrożenia.",
      detail: `Mniej niż 5 godzin miesięcznie i okazjonalna częstotliwość to za mała baza, żeby ROI z automatyzacji wyszło sensownie. Lepiej skupić się na procesach o większej skali. ${teamInsight}`,
    };
  }

  // 3) Wysoka częstotliwość, wariant zależnie od zespołu
  if (isHighFrequency) {
    if (d.team === "zespol") {
      return {
        kind: "automate",
        headline: "Zdecydowanie automatyzuj, skala robi największą różnicę.",
        detail: `Codziennie/kilka razy w tygodniu × cały zespół = klasyczny przypadek z największą dźwignią ROI. Oszczędność rośnie liniowo z liczbą osób, a po ilu miesiącach wdrożenie się spłaci przy Twoich liczbach, pokazuje punkt zwrotu niżej. ${teamInsight}`,
      };
    }
    if (d.team === "1") {
      return {
        kind: "automate",
        headline: "Automatyzuj i zabezpiecz proces przed błędem człowieka.",
        detail: `Wysoka częstotliwość + jedna osoba to nie tylko marnowanie czasu, ale też ryzyko operacyjne. Automatyzacja oddaje proces systemowi, który nie zapomina, nie idzie na urlop i nie myli się przy 50. powtórzeniu z rzędu. ${teamInsight}`,
      };
    }
    return {
      kind: "automate",
      headline: "Mocna rekomendacja: zautomatyzuj.",
      detail: `Powtarzalny proces o wysokiej częstotliwości to klasyczny przypadek dla automatyzacji. Oszczędność czasu jest stała każdego miesiąca, nie tylko raz, a po ilu miesiącach wdrożenie się spłaci przy Twoich liczbach, pokazuje punkt zwrotu niżej. ${teamInsight}`,
    };
  }

  // 4) Średnia częstotliwość, zespół pcha w stronę automatyzacji
  if (isMidFrequency) {
    if (d.team === "zespol") {
      return {
        kind: "automate",
        headline: "Automatyzacja ma sens, wygrywa skala, nie częstotliwość.",
        detail: `Częstotliwość średnia, ale zespół oznacza, że jedno wdrożenie skaluje się na wielu. Liczy się suma godzin wszystkich osób, a po ilu miesiącach wdrożenie się spłaci, pokazuje punkt zwrotu niżej. ${teamInsight}`,
      };
    }
    return {
      kind: "consider",
      headline: "Warto policzyć dokładniej, wynik zależy od konkretu.",
      detail: `Przy raz/kilka razy w miesiącu kluczowe są: liczba systemów do zintegrowania, koszt błędu i rozkład pracy między osoby. Zwrot często jest, ale nie zawsze szybko, to typowy przypadek na 30-minutową diagnozę. ${teamInsight}`,
    };
  }

  // 5) Okazjonalnie + większa skala czasowa
  if (isLowFrequency) {
    if (d.team === "zespol" && d.czasH >= 20) {
      return {
        kind: "consider",
        headline: "Granicznie sensowne, tylko jeśli proces jest krytyczny.",
        detail: `Okazjonalnie, ale przy zespole i 20+ godzinach miesięcznie zsumowanych, automatyzacja może mieć sens, jeśli proces jest powtarzalny w treści (a tylko nieregularny w czasie). Inaczej koszt utrzymania kodu, którego nikt nie używa, pochłonie oszczędność. ${teamInsight}`,
      };
    }
    return {
      kind: "manual",
      headline: "Ręczna obsługa zwykle wygrywa.",
      detail: `Okazjonalna częstotliwość oznacza, że wdrożona automatyzacja będzie się rozjeżdżać z dokumentacją między uruchomieniami. Lepiej trzymać proces jako ludzki ze SOP-em. ${teamInsight}`,
    };
  }

  return {
    kind: "consider",
    headline: "Warto policzyć dokładniej.",
    detail: `Twoje parametry są w środku przedziału, automatyzacja może mieć sens, ale wynik zależy od konkretu. To dobry moment na bezpłatną diagnozę. ${teamInsight}`,
  };
}

/* ──────────────── ui components ──────────────── */

function NumberField({
  label,
  value,
  min,
  unit,
  hint,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  unit?: string;
  hint?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          aria-label={label}
          inputMode="numeric"
          min={min}
          value={value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const raw = Number(e.target.value);
            if (Number.isNaN(raw)) return;
            onChange(Math.max(min, raw));
          }}
          className="w-full px-4 py-2.5 pr-20 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent tabular-nums"
        />
        {unit && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-600 dark:text-gray-400">
            {unit}
          </span>
        )}
      </div>
      {hint && (
        <p className="text-xs text-gray-600 dark:text-gray-400">{hint}</p>
      )}
    </div>
  );
}

function PillSelector<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-2">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
              value === opt.id
                ? "border-accent bg-accent/10 text-accent"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function YesNoSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
        {label}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
            value
              ? "border-accent bg-accent/10 text-accent"
              : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"
          }`}
        >
          Tak
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all ${
            !value
              ? "border-accent bg-accent/10 text-accent"
              : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"
          }`}
        >
          Nie
        </button>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  highlight,
  hint,
  variant,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  hint?: string;
  variant?: "automate" | "manual" | "consider";
}) {
  const variantStyles: Record<string, string> = {
    automate:
      "border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400",
    manual:
      "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300",
    consider:
      "border-amber-500/60 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400",
  };

  if (variant) {
    return (
      <div className={`rounded-2xl p-6 border-2 ${variantStyles[variant]}`}>
        <p className="text-[11px] uppercase tracking-wider opacity-70 mb-2">
          {label}
        </p>
        <p className="font-bold text-xl">{value}</p>
        {hint && <p className="mt-2 text-xs opacity-70">{hint}</p>}
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl p-6 border ${
        highlight
          ? "border-accent/30 bg-accent-light dark:bg-accent-dark-light"
          : "border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60"
      }`}
    >
      <p className="text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
        {label}
      </p>
      <p
        className={`font-bold tabular-nums ${
          highlight
            ? "text-accent text-3xl"
            : "text-gray-900 dark:text-white text-2xl"
        }`}
      >
        {value}
      </p>
      {hint && (
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">{hint}</p>
      )}
    </div>
  );
}

/* ──────────────── main component ──────────────── */

export default function KalkulatorDecyzji() {
  const [data, setData] = useState<Inputs>(DEFAULTS);
  const [wybrany, setWybrany] = useState<string | null>(null);
  const [wdrozenie, setWdrozenie] = useState(WDROZENIE);
  const [opieka, setOpieka] = useState(OPIEKA);
  const submittedRef = useRef(false);
  const userTouchedRef = useRef(false);

  // Uruchomieniem kalkulatora jest pierwsza zmiana danych w sesji, wlasna albo
  // przez podstawienie gotowego procesu. Liczy sie raz, bo werdykt przelicza
  // sie przy kazdym nacisnieciu klawisza.
  const zglosUruchomienie = useRef((d: Inputs) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    gaEvent("calculator_submit", {
      calculator: "hire_vs_automate",
      czas_h: d.czasH,
      koszt_h: d.kosztH,
      frequency: d.frequency,
      repetitive: d.repetitive,
      team: d.team,
    });
    zglosZdarzenie("uruchomiono_skan");
  }).current;

  useEffect(() => {
    gaEvent("calculator_viewed", { calculator: "hire_vs_automate" });
  }, []);

  // calculator_submit raz po pierwszej zmianie inputu
  useEffect(() => {
    if (!userTouchedRef.current || submittedRef.current) return;
    const t = setTimeout(() => zglosUruchomienie(data), 800);
    return () => clearTimeout(t);
  }, [data, zglosUruchomienie]);

  const set = <K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    userTouchedRef.current = true;
    setWybrany(null);
    setData((prev) => ({ ...prev, [key]: val }));
  };

  const wybierzScenariusz = (dane: Inputs, etykieta: string) => {
    userTouchedRef.current = true;
    setWybrany(etykieta);
    setData(dane);
    zglosUruchomienie(dane);
  };

  const result = useMemo(() => {
    const monthlyManual = data.czasH * data.kosztH;
    const yearlyManual = monthlyManual * 12;
    const fullTimeMonthly = data.kosztH * FULL_TIME_HOURS;
    const oszczednosc = monthlyManual - opieka;
    const zwrot = oszczednosc > 0 ? Math.max(1, Math.ceil(wdrozenie / oszczednosc)) : null;
    // Koszt z wyceny ma pierwszeństwo przed regułą częstotliwości.
    const recommendation: Recommendation =
      data.repetitive && (zwrot === null || zwrot > 24)
        ? {
            kind: "manual",
            headline: "Przy tych kwotach automatyzacja się nie opłaca.",
            detail:
              "Wdrożenie nie zwraca się w dwa lata. Zostań przy ręcznej pracy albo policz tańszy, mniejszy zakres.",
          }
        : recommend(data);
    return {
      zwrot,
      monthlyManual,
      yearlyManual,
      fullTimeMonthly,
      recommendation,
    };
  }, [data, wdrozenie, opieka]);

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* ── Inputs ── */}
      <div className="space-y-8">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Twój proces
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Wynik liczy się na bieżąco. Domyślne wartości to typowy proces
            obsługi 100 leadów miesięcznie, podmień na własne.
          </p>
        </div>

        <Scenariusze
          pozycje={SCENARIUSZE}
          wybrany={wybrany}
          onWybor={wybierzScenariusz}
          wstep="Nie wiesz, od czego zacząć? Podstaw gotowy proces:"
        />

        <div className="grid sm:grid-cols-2 gap-6">
          <NumberField
            label="Ile godzin miesięcznie zajmuje ci ten proces?"
            value={data.czasH}
            min={1}
            unit="h/mies."
            hint="Sumaryczny czas wszystkich osób obsługujących ten proces."
            onChange={(v) => set("czasH", v)}
          />
          <NumberField
            label="Koszt godziny pracy"
            value={data.kosztH}
            min={1}
            unit="zł/h"
            hint="Stawka brutto osoby wykonującej proces. Standardowo 50–120 zł/h."
            onChange={(v) => set("kosztH", v)}
          />
          <NumberField
            label="Koszt wdrożenia z Twojej wyceny"
            value={wdrozenie}
            min={0}
            unit="zł netto"
            hint="Przykład: 3 500 zł, górna kwota rozbudowanego przepływu n8n z naszego cennika."
            onChange={(v) => {
              userTouchedRef.current = true;
              setWdrozenie(v);
            }}
          />
          <NumberField
            label="Utrzymanie automatu"
            value={opieka}
            min={0}
            unit="zł/mies."
            hint="Przykład: 280 zł, czyli opieka nad n8n 190 zł i serwer do 90 zł z naszego cennika."
            onChange={(v) => {
              userTouchedRef.current = true;
              setOpieka(v);
            }}
          />
        </div>

        <PillSelector<Frequency>
          label="Jak często proces występuje?"
          options={[
            { id: "codziennie", label: "Codziennie" },
            { id: "kilka_w_tyg", label: "Kilka razy w tyg." },
            { id: "raz_w_tyg", label: "Raz w tygodniu" },
            { id: "kilka_w_mies", label: "Kilka razy w mies." },
            { id: "okazjonalnie", label: "Okazjonalnie" },
          ]}
          value={data.frequency}
          onChange={(v) => set("frequency", v)}
        />

        <div className="grid sm:grid-cols-2 gap-6">
          <YesNoSelector
            label="Czy proces jest powtarzalny i stabilny?"
            value={data.repetitive}
            onChange={(v) => set("repetitive", v)}
          />
          <PillSelector<TeamSize>
            label="Ile osób obsługuje ten proces?"
            options={[
              { id: "1", label: "1 osoba" },
              { id: "2-3", label: "2–3 osoby" },
              { id: "zespol", label: "Zespół" },
            ]}
            value={data.team}
            onChange={(v) => set("team", v)}
          />
        </div>
      </div>

      {/* ── Wynik ── */}
      <div className="space-y-6">
        <div className="rounded-2xl border-2 border-accent/30 bg-accent/5 dark:bg-accent/10 p-6 sm:p-8">
          <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Twój proces zajmuje{" "}
            <strong className="text-accent">
              {data.czasH} godzin miesięcznie
            </strong>{" "}
            przy koszcie{" "}
            <strong className="text-accent">{data.kosztH} zł/h</strong> ={" "}
            <strong className="text-accent">
              {fmtPLN(result.monthlyManual)} zł miesięcznie
            </strong>{" "}
            (={" "}
            <strong className="text-accent">
              {fmtPLN(result.yearlyManual)} zł rocznie
            </strong>
            ) ręcznej pracy.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-700 dark:text-gray-300">
              <span className="text-gray-600 dark:text-gray-400">
                Częstotliwość:
              </span>{" "}
              <strong className="text-gray-900 dark:text-white">
                {FREQUENCY_LABELS[data.frequency]}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-700 dark:text-gray-300">
              <span className="text-gray-600 dark:text-gray-400">Obsługa:</span>{" "}
              <strong className="text-gray-900 dark:text-white">
                {TEAM_LABELS[data.team]}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-700 dark:text-gray-300">
              <span className="text-gray-600 dark:text-gray-400">Proces:</span>{" "}
              <strong className="text-gray-900 dark:text-white">
                {data.repetitive ? "powtarzalny" : "niestabilny"}
              </strong>
            </span>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            <strong className="text-gray-900 dark:text-white">
              {result.recommendation.headline}
            </strong>{" "}
            {result.recommendation.detail}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <MetricCard
            label="Koszt ręcznej pracy / mies."
            value={`${fmtPLN(result.monthlyManual)} zł`}
            hint={`${data.czasH} h × ${data.kosztH} zł/h`}
          />
          <MetricCard
            label="Koszt ręcznej pracy / rok"
            value={`${fmtPLN(result.yearlyManual)} zł`}
            highlight
            hint={`${fmtPLN(result.monthlyManual)} zł × 12 mies.`}
          />
          <MetricCard
            label="Sygnał decyzyjny"
            value={
              result.recommendation.kind === "automate"
                ? "Automatyzuj"
                : result.recommendation.kind === "manual"
                  ? "Zostań przy ręcznej"
                  : "Policz dokładniej"
            }
            variant={result.recommendation.kind}
            hint={`${FREQUENCY_LABELS[data.frequency]} · ${TEAM_LABELS[data.team]}`}
          />
        </div>

        {/* Reference points */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-6 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white">
            Punkty odniesienia
          </h3>
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            <div className="flex items-start gap-3">
              <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
              <p>
                <strong className="text-gray-900 dark:text-white">
                  Etat orientacyjny:
                </strong>{" "}
                ~{fmtPLN(result.fullTimeMonthly)} zł/mies. ({data.kosztH} zł/h ×{" "}
                {FULL_TIME_HOURS} h). To <em>tylko</em> stawka brutto razy
                godziny, pełen koszt zatrudnienia (ZUS, urlopy, sprzęt,
                rekrutacja, onboarding) jest wyższy o 30–50%.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
              <p>
                <strong className="text-gray-900 dark:text-white">
                  Koszt automatyzacji:
                </strong>{" "}
                {fmtPLN(wdrozenie)} zł jednorazowo i {fmtPLN(opieka)} zł miesięcznie,
                w pierwszym roku {fmtPLN(wdrozenie + 12 * opieka)} zł. Wpisz
                wyżej kwoty ze swojej wyceny.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
              <p>
                <strong className="text-gray-900 dark:text-white">
                  Punkt zwrotu:
                </strong>{" "}
                {result.zwrot ? (
                  <>
                    wdrożenie zwraca się w{" "}
                    <strong className="text-accent">
                      {miesiace(result.zwrot)}
                    </strong>
                    , jeśli automat przejmie całą tę pracę. Jeśli przejmie
                    część, zwrot trwa dłużej.
                  </>
                ) : (
                  "przy tych kwotach automat się nie zwraca, bo samo utrzymanie kosztuje tyle co ręczna praca albo więcej."
                )}
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
          Uproszczenie: kalkulator nie liczy pełnego kosztu zatrudnienia (ZUS,
          urlopy, narzędzia, czas rekrutacji) ani pełnego TCO automatyzacji
          (utrzymanie, modyfikacje, koszt błędu). Wynik to szacunek skali
          decyzji, nie wycena.
        </p>
      </div>

      {/* ── CTA, primary ── */}
      <FormularzKrotki
        formId="automat_czy_etat"
        zawsze
        bezTelefonu
        naglowek={
          result.recommendation.kind === "manual"
            ? "Masz inny proces? Sprawdzimy, czy warto"
            : "Podamy cenę automatu dla tego procesu"
        }
        opisPlaceholder="Co dokładnie robicie ręcznie?"
        przycisk="Wyślij, odpiszemy z ceną"
        dolacz={() =>
          userTouchedRef.current
            ? `Kalkulator automat czy etat${wybrany ? ` (${wybrany})` : ""}: ${data.czasH} h miesięcznie po ${data.kosztH} zł, ${FREQUENCY_LABELS[data.frequency]}, ${TEAM_LABELS[data.team]}, proces ${data.repetitive ? "powtarzalny" : "niestabilny"}. Ręcznie ${fmtPLN(result.monthlyManual)} zł miesięcznie.`
            : ""
        }
      />

      {/* ── CTA, secondary ── */}
      <div className="text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Jeśli problemem są leady, użyj precyzyjniejszego kalkulatora →{" "}
          <a
            href="/koszt-recznej-obslugi-leadow"
            className="text-accent hover:underline font-medium"
          >
            Kalkulator kosztu obsługi leadów
          </a>
        </p>
      </div>
    </div>
  );
}
