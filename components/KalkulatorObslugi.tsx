"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";

// Cena wdrożenia asystenta: lib/products.ts, „wdrożenie asystenta od 790 zł” (netto).
const CENA_WDROZENIA = 790;
const DNI_ROBOCZE = 22;
// Realistyczny odsetek powtarzalnych pytań, które asystent załatwia sam;
// reszta idzie do człowieka.
const SKUTECZNOSC = 0.6;

const pole =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-3 text-base text-gray-900 placeholder-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400";

const pl = (n: number, miejsca = 0) =>
  n
    .toLocaleString("pl-PL", {
      minimumFractionDigits: miejsca,
      maximumFractionDigits: miejsca,
    })
    .replace(/^(\d{1,3})(\d{3})(?=\D|$)/, "$1\u00a0$2");

/** Liczba, która płynnie dobiega do wartości; pierwszy raz startuje od zera,
 *  gdy kalkulator wjedzie w okno. Przy ograniczeniu ruchu skacze od razu. */
function useAnimowana(cel: number, widoczny: boolean) {
  const [v, setV] = useState(cel);
  const ref = useRef(cel);
  const start = useRef(false);
  useEffect(() => {
    if (!widoczny) return;
    const ograniczony = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let od = ref.current;
    if (!start.current) {
      start.current = true;
      od = 0;
    }
    if (ograniczony) {
      ref.current = cel;
      setV(cel);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 650);
      const e = 1 - Math.pow(1 - p, 3);
      ref.current = od + (cel - od) * e;
      setV(ref.current);
      if (p < 1) raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [cel, widoczny]);
  return v;
}

function Suwak({
  id,
  etykieta,
  jednostka,
  min,
  max,
  krok,
  wartosc,
  ustaw,
}: {
  id: string;
  etykieta: string;
  jednostka: string;
  min: number;
  max: number;
  krok: number;
  wartosc: number;
  ustaw: (n: number) => void;
}) {
  const proc = ((wartosc - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-800 dark:text-gray-200"
        >
          {etykieta}
        </label>
        <output
          htmlFor={id}
          className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 text-sm font-bold tabular-nums text-accent"
        >
          {pl(wartosc)} {jednostka}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={krok}
        value={wartosc}
        onChange={(e) => ustaw(Number(e.target.value))}
        className="kalk-suwak mt-2 block h-8 w-full cursor-pointer appearance-none bg-transparent"
        style={{ ["--proc" as string]: `${proc}%` }}
      />
    </div>
  );
}

export default function KalkulatorObslugi() {
  const router = useRouter();
  const [zapytania, setZapytania] = useState(20);
  const [minuty, setMinuty] = useState(6);
  const [stawka, setStawka] = useState(60);
  const [powtarzalne, setPowtarzalne] = useState(60);
  const [widoczny, setWidoczny] = useState(false);
  const [wysylka, setWysylka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [bladKontakt, setBladKontakt] = useState<string | null>(null);
  const korzen = useRef<HTMLDivElement>(null);
  const ruszono = useRef(false);
  const wyslano = useRef(false);

  const godziny = (zapytania * DNI_ROBOCZE * minuty) / 60;
  const koszt = godziny * stawka;
  const odzyskaneG = godziny * (powtarzalne / 100) * SKUTECZNOSC;
  const odzyskaneZl = odzyskaneG * stawka;
  const zwrot = odzyskaneZl > 0 ? CENA_WDROZENIA / odzyskaneZl : Infinity;
  const udzial = godziny > 0 ? (odzyskaneG / godziny) * 100 : 0;

  useEffect(() => {
    const el = korzen.current;
    if (!el) return;
    const o = new IntersectionObserver(
      (w) => {
        if (w.some((x) => x.isIntersecting)) {
          setWidoczny(true);
          o.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);

  const ruch = (ustaw: (n: number) => void) => (n: number) => {
    if (!ruszono.current) {
      ruszono.current = true;
      zglosZdarzenie("narzedzie_start");
    }
    ustaw(n);
  };

  const aG = useAnimowana(godziny, widoczny);
  const aK = useAnimowana(koszt, widoczny);
  const aOG = useAnimowana(odzyskaneG, widoczny);
  const aOZ = useAnimowana(odzyskaneZl, widoczny);
  const aZ = useAnimowana(Number.isFinite(zwrot) ? zwrot : 0, widoczny);

  const zwrotTekst = !Number.isFinite(zwrot)
    ? "brak"
    : zwrot < 1
      ? "poniżej miesiąca"
      : zwrot > 36
        ? "ponad 3 lata"
        : `${pl(Math.max(1, Math.round(aZ)))} mies.`;

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const wejscie = f.elements.namedItem("kontakt") as HTMLInputElement;
    const kontakt = wejscie.value.trim();
    const maEmail = kontakt.includes("@");
    setBladKontakt(null);
    if (!maEmail && kontakt.replace(/\D/g, "").length < 9) {
      wejscie.setAttribute("aria-invalid", "true");
      wejscie.focus();
      setBladKontakt("Wpisz numer telefonu albo adres e-mail.");
      return;
    }
    if (maEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)) {
      wejscie.setAttribute("aria-invalid", "true");
      wejscie.focus();
      setBladKontakt("Sprawdź adres e-mail, wygląda na niepełny.");
      return;
    }
    const website = (
      (f.elements.namedItem("website") as HTMLInputElement | null)?.value ?? ""
    ).trim();
    const message =
      `Kalkulator obsługi klienta: ${zapytania} zapytań dziennie po ${minuty} min, ` +
      `${stawka} zł/h, ${powtarzalne}% powtarzalnych. ` +
      `Odpowiadanie kosztuje ok. ${pl(godziny, 1)} h i ${pl(koszt)} zł miesięcznie. ` +
      `Automatyzacja (${Math.round(SKUTECZNOSC * 100)}% powtarzalnych) odzyska ok. ${pl(odzyskaneG, 1)} h i ${pl(odzyskaneZl)} zł miesięcznie. ` +
      `Zwrot wdrożenia od ${CENA_WDROZENIA} zł: ${zwrotTekst}.`;
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: "",
      problemType: document.title.split("|")[0].trim() || "obsluga",
      problemScale: "nie-wiemy",
      message,
      contactPref: maEmail ? "email" : "phone",
      phone: maEmail ? "" : kontakt,
      website,
      krotki: true,
      skad: "",
      powod: "",
      ...readUtm(),
    };
    setWysylka(true);
    setBlad(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dane),
      });
      if (res.ok) {
        wyslano.current = true;
        if (!dane.website) {
          zglosZdarzenie("kalkulator_wyslany");
          zglosFormularz("kalkulator_obslugi");
        }
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.");
    } catch {
      setBlad(
        "Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.",
      );
    }
    setWysylka(false);
  }

  return (
    <div
      ref={korzen}
      className="relative mx-auto mt-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white/80 text-left shadow-xl shadow-accent/10 backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-accent-solid dark:border-gray-700 dark:bg-gray-800/80"
    >
      <style>{`
        .kalk-suwak{--tor:rgb(156 163 175 / .35)}
        .kalk-suwak::-webkit-slider-runnable-track{height:6px;border-radius:9999px;background:linear-gradient(to right,rgb(var(--accent-solid)) var(--proc),var(--tor) var(--proc))}
        .kalk-suwak::-moz-range-track{height:6px;border-radius:9999px;background:var(--tor)}
        .kalk-suwak::-moz-range-progress{height:6px;border-radius:9999px;background:rgb(var(--accent-solid))}
        .kalk-suwak::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:9999px;background:#fff;border:3px solid rgb(var(--accent-solid));box-shadow:0 2px 8px rgb(var(--accent-solid) / .4);transition:transform .15s}
        .kalk-suwak::-moz-range-thumb{width:20px;height:20px;border-radius:9999px;background:#fff;border:3px solid rgb(var(--accent-solid));box-shadow:0 2px 8px rgb(var(--accent-solid) / .4)}
        .kalk-suwak:active::-webkit-slider-thumb{transform:scale(1.15)}
        .kalk-suwak:focus-visible{outline:2px solid rgb(var(--accent-solid));outline-offset:2px;border-radius:9999px}
        @media (prefers-reduced-motion:reduce){.kalk-pasek{transition:none!important}}
      `}</style>
      <div className="p-4 sm:p-6">
        <p className="text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-xl">
          Ile kosztuje Cię odpowiadanie klientom
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-x-8">
          <Suwak id="kalk-zap" etykieta="Zapytań dziennie" jednostka="" min={1} max={100} krok={1} wartosc={zapytania} ustaw={ruch(setZapytania)} />
          <Suwak id="kalk-min" etykieta="Czas jednej odpowiedzi" jednostka="min" min={1} max={30} krok={1} wartosc={minuty} ustaw={ruch(setMinuty)} />
          <Suwak id="kalk-st" etykieta="Koszt godziny pracy" jednostka="zł" min={20} max={300} krok={5} wartosc={stawka} ustaw={ruch(setStawka)} />
          <Suwak id="kalk-pow" etykieta="Pytania powtarzalne" jednostka="%" min={10} max={90} krok={5} wartosc={powtarzalne} ustaw={ruch(setPowtarzalne)} />
        </div>

        <div
          className="mt-6 rounded-xl border border-accent/20 bg-accent/5 p-4 dark:bg-accent/10"
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
            Dziś miesięcznie
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            {pl(aK)} zł
            <span className="ml-2 text-base font-semibold text-gray-600 dark:text-gray-400">
              {pl(aG, 1)} h
            </span>
          </p>
          <div
            className="mt-3 h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
            role="img"
            aria-label={`Automatyzacja odzyska ok. ${Math.round(udzial)}% tego czasu`}
          >
            <div
              className="kalk-pasek h-full rounded-full bg-accent-solid transition-[width] duration-700 ease-out"
              style={{ width: `${widoczny ? Math.min(100, udzial) : 0}%` }}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Odzyskasz miesięcznie</p>
              <p className="text-xl font-bold tabular-nums text-accent sm:text-2xl">
                {pl(aOZ)} zł
              </p>
              <p className="text-sm tabular-nums text-gray-700 dark:text-gray-300">
                ok. {pl(aOG, 1)} h
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Zwrot wdrożenia od {CENA_WDROZENIA} zł
              </p>
              <p className="text-xl font-bold tabular-nums text-accent sm:text-2xl">
                {zwrotTekst}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {Math.round(SKUTECZNOSC * 100)}% powtarzalnych załatwia asystent
              </p>
            </div>
          </div>
        </div>

        <form
          noValidate
          data-kontaktowy=""
          onSubmit={wyslij}
          onInput={(e) => {
            const t = e.target as HTMLInputElement;
            if (t.name === "kontakt") {
              t.removeAttribute("aria-invalid");
              setBladKontakt(null);
            }
          }}
          className="mt-5"
        >
          <div
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
          >
            <label htmlFor="kalk-website">Nie wypełniaj tego pola</label>
            <input
              id="kalk-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              readOnly
              onFocus={(e) => (e.currentTarget.readOnly = false)}
              defaultValue=""
            />
          </div>
          <label className="sr-only" htmlFor="kalk-kontakt">
            Telefon albo e-mail (wymagane)
          </label>
          <input
            id="kalk-kontakt"
            name="kontakt"
            type="text"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="Telefon albo e-mail *"
            className={pole}
          />
          {bladKontakt && (
            <p role="alert" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
              {bladKontakt}
            </p>
          )}
          <button
            type="submit"
            disabled={wysylka}
            className="btn-primary mt-3 w-full py-3.5 text-base disabled:opacity-60"
          >
            {wysylka ? "Wysyłam..." : "Chcę odzyskać te godziny"}
          </button>
          {blad && (
            <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">
              {blad}
            </p>
          )}
          <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
            Odpiszemy z wyceną. Nie dzwonimy bez Twojej zgody.
          </p>
        </form>
      </div>
    </div>
  );
}
