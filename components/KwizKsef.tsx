"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";

type Opcja = { id: string; etykieta: string };
type Pytanie = { klucz: "forma" | "sprzedaz" | "b2b" | "zrodlo"; tytul: string; opcje: Opcja[] };

const PYTANIA: Pytanie[] = [
  {
    klucz: "forma",
    tytul: "Jak prowadzisz działalność?",
    opcje: [
      { id: "jdg", etykieta: "Jednoosobowa firma" },
      { id: "jdg-zw", etykieta: "Firma zwolniona z VAT" },
      { id: "spolka", etykieta: "Spółka" },
      { id: "wynajem", etykieta: "Wynajmuję lokal" },
    ],
  },
  {
    klucz: "sprzedaz",
    tytul: "Ile wynosi sprzedaż miesięcznie (brutto)?",
    opcje: [
      { id: "do10", etykieta: "Do 10 tys. zł" },
      { id: "ponad10", etykieta: "Ponad 10 tys. zł" },
    ],
  },
  {
    klucz: "b2b",
    tytul: "Czy wystawiasz faktury innym firmom?",
    opcje: [
      { id: "tak", etykieta: "Tak, firmom" },
      { id: "konsumenci", etykieta: "Tylko osobom prywatnym" },
      { id: "nie", etykieta: "Na razie żadnych" },
    ],
  },
  {
    klucz: "zrodlo",
    tytul: "Z czego wystawiasz faktury?",
    opcje: [
      { id: "plik", etykieta: "Excel, Word albo PDF" },
      { id: "program", etykieta: "Program do faktur" },
      { id: "erp", etykieta: "Sklep lub ERP" },
      { id: "kasa", etykieta: "Kasa fiskalna" },
    ],
  },
];

type Odp = Partial<Record<Pytanie["klucz"], string>>;
type Wariant = "juz" | "od2027" | "nie";

const PUNKT_ZRODLA: Record<string, string> = {
  plik: "Faktury z Excela do KSeF wystawisz prosto z pliku, od 49 zł netto miesięcznie.",
  program:
    "Sprawdź, czy Twój program wysyła faktury do KSeF. Jeśli nie, podłączymy go, od 1 900 zł netto.",
  erp: "Sklep lub ERP wysyła faktury do KSeF przez integrację. Robimy ją od 1 900 zł netto.",
  kasa: "Faktury z kasy fiskalnej poza KSeF działają tylko do końca 2026. Ustal, w czym wystawisz je od 2027.",
};

const LOGOWANIE =
  "Zaloguj się do KSeF Podpisem Zaufanym i daj uprawnienie biuru rachunkowemu, jeśli je masz.";

function wynik(o: Odp): {
  wariant: Wariant;
  odznaka: string;
  tytul: string;
  podtytul: string;
  punkty: string[];
} {
  if (o.b2b !== "tak") {
    return {
      wariant: "nie",
      odznaka: "Wystawiania nie dotyczy",
      tytul: "Na razie nie musisz wystawiać faktur w KSeF",
      podtytul:
        o.b2b === "konsumenci"
          ? "Faktury dla osób prywatnych nie muszą iść przez KSeF, jest on dla nich dobrowolny."
          : "Obowiązek dotyczy faktur wystawianych innym firmom.",
      punkty: [
        "Odbiór faktur w KSeF obowiązuje każdą firmę od 1 lutego 2026.",
        "Ustal, kto i jak często sprawdza faktury przychodzące.",
        "Gdy wystawisz fakturę innej firmie, KSeF obejmie Cię od tego momentu.",
      ],
    };
  }
  const zrodlo = PUNKT_ZRODLA[o.zrodlo ?? ""] ?? PUNKT_ZRODLA.program;
  if (o.sprzedaz === "ponad10") {
    return {
      wariant: "juz",
      odznaka: "Obowiązek już trwa",
      tytul: "Tak, faktury do firm wystawiasz już w KSeF",
      podtytul: "Sprzedaż powyżej 10 tys. zł brutto miesięcznie przekracza limit poza systemem.",
      punkty: [
        LOGOWANIE,
        zrodlo,
        "Poza KSeF nie wracasz, nawet gdy sprzedaż spadnie.",
      ],
    };
  }
  return {
    wariant: "od2027",
    odznaka: "Od 1 stycznia 2027",
    tytul: "Tak, od 1 stycznia 2027 wystawiasz faktury w KSeF",
    podtytul: "Limit 10 tys. zł brutto miesięcznie poza systemem kończy się 31 grudnia 2026.",
    punkty: [LOGOWANIE, zrodlo, "Ustal, kto wystawia faktury i kto sprawdza przychodzące."],
  };
}

function dniDoTerminu(): number {
  // 1 stycznia 2027, 00:00 czasu polskiego (UTC+1).
  const cel = Date.UTC(2026, 11, 31, 23, 0, 0);
  return Math.max(0, Math.ceil((cel - Date.now()) / 86400000));
}

function slowoDni(n: number) {
  return n === 1 ? "dzień" : "dni";
}

function Licznik({ cel }: { cel: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || cel === 0) {
      setV(cel);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const krok = (t: number) => {
      const p = Math.min(1, (t - start) / 900);
      setV(Math.round(cel * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [cel]);
  return <>{v}</>;
}

const pole =
  "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-base text-gray-900 placeholder-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400";

export default function KwizKsef({ formId = "kwiz_ksef" }: { formId?: string }) {
  const router = useRouter();
  const [odp, setOdp] = useState<Odp>({});
  const [krok, setKrok] = useState(0);
  const [koniec, setKoniec] = useState(false);
  const [dni, setDni] = useState<number | null>(null);
  const [wybrane, setWybrane] = useState<string | null>(null);
  const [wysylka, setWysylka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [bladKontakt, setBladKontakt] = useState<string | null>(null);
  const start = useRef(false);
  const kontener = useRef<HTMLElement>(null);

  useEffect(() => setDni(dniDoTerminu()), []);

  const pytanie = PYTANIA[krok];
  const liczbaKrokow = odp.b2b && odp.b2b !== "tak" ? 3 : 4;

  function przewinDoGory() {
    const el = kontener.current;
    if (el && el.getBoundingClientRect().top < 56) {
      el.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }

  function wybierz(o: Opcja) {
    if (wybrane) return;
    if (!start.current) {
      start.current = true;
      zglosZdarzenie("ksef_kwiz_start");
    }
    setWybrane(o.id);
    const nowe = { ...odp, [pytanie.klucz]: o.id };
    window.setTimeout(() => {
      setOdp(nowe);
      setWybrane(null);
      const bezZrodla = pytanie.klucz === "b2b" && o.id !== "tak";
      if (krok === PYTANIA.length - 1 || bezZrodla) {
        setKoniec(true);
        setDni(dniDoTerminu());
        zglosZdarzenie("ksef_kwiz_wynik");
        zglosZdarzenie(`ksef_kwiz_wynik_${wynik(nowe).wariant}`);
      } else {
        setKrok(krok + 1);
      }
      przewinDoGory();
    }, 220);
  }

  function wstecz() {
    if (koniec) {
      setKoniec(false);
      setKrok(odp.b2b && odp.b2b !== "tak" ? 2 : PYTANIA.length - 1);
    } else if (krok > 0) {
      setKrok(krok - 1);
    }
  }

  function etykieta(klucz: Pytanie["klucz"]) {
    const p = PYTANIA.find((x) => x.klucz === klucz)!;
    return p.opcje.find((x) => x.id === odp[klucz])?.etykieta ?? "";
  }

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const pol = f.elements.namedItem("kontakt") as HTMLInputElement;
    const website = (f.elements.namedItem("website") as HTMLInputElement | null)?.value.trim() ?? "";
    const kontakt = pol.value.trim();
    const maEmail = kontakt.includes("@");
    setBladKontakt(null);
    if (!maEmail && kontakt.replace(/\D/g, "").length < 9) {
      pol.setAttribute("aria-invalid", "true");
      pol.focus();
      setBladKontakt("Wpisz telefon albo adres e-mail, na który odpiszemy.");
      return;
    }
    if (maEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)) {
      pol.setAttribute("aria-invalid", "true");
      pol.focus();
      setBladKontakt("Sprawdź adres e-mail, wygląda na niepełny.");
      return;
    }
    const w = wynik(odp);
    const message = [
      "Quiz KSeF: Ustawcie mi KSeF.",
      `Forma: ${etykieta("forma")}.`,
      `Sprzedaż miesięcznie: ${etykieta("sprzedaz")}.`,
      `Faktury dla firm: ${etykieta("b2b")}.`,
      odp.zrodlo ? `Faktury z: ${etykieta("zrodlo")}.` : "",
      `Wynik: ${w.tytul}.`,
      `Strona: ${window.location.pathname}`,
    ]
      .filter(Boolean)
      .join(" ");
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: "",
      problemType: document.title.split("|")[0].trim() || formId,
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
        if (!dane.website) zglosFormularz("kwiz_ksef");
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const o = (await res.json().catch(() => null)) as { error?: string } | null;
      setBlad(o?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.");
    } catch {
      setBlad("Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.");
    }
    setWysylka(false);
  }

  const w = koniec ? wynik(odp) : null;
  const zielony = w?.wariant === "nie";

  return (
    <section
      ref={kontener}
      aria-labelledby={`${formId}-h`}
      className="kwiz-karta karta-szklo relative mx-auto my-8 w-full max-w-3xl scroll-mt-20 overflow-hidden rounded-3xl border border-gray-200 p-4 text-left shadow-xl shadow-accent/10 sm:p-7 dark:border-white/10"
    >
      <div aria-hidden className="kwiz-poswiata" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            <span className="kwiz-kropka h-1.5 w-1.5 rounded-full bg-accent" />
            Sprawdź w 20 sekund
          </span>
          {(krok > 0 || koniec) && (
            <button
              type="button"
              onClick={wstecz}
              className="min-h-10 rounded-lg px-2 text-sm font-medium text-gray-700 hover:text-accent dark:text-gray-300"
            >
              ← Wstecz
            </button>
          )}
        </div>
        <h2
          id={`${formId}-h`}
          className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-3xl dark:text-white"
        >
          Czy od 1 stycznia musisz wystawiać faktury w KSeF?
        </h2>

        {!koniec && (
          <div key={krok} className="kwiz-wejscie mt-5">
            <div className="flex items-center gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={liczbaKrokow} aria-valuenow={krok + 1} aria-label={`Pytanie ${krok + 1} z ${liczbaKrokow}`}>
              {Array.from({ length: liczbaKrokow }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                    i <= krok ? "bg-accent" : "bg-gray-200 dark:bg-white/10"
                  }`}
                />
              ))}
            </div>
            <p className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              {pytanie.tytul}
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {pytanie.opcje.map((o) => {
                const aktywna = wybrane === o.id || (!wybrane && odp[pytanie.klucz] === o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={aktywna}
                    onClick={() => wybierz(o)}
                    className={`kwiz-opcja min-h-[3.25rem] rounded-2xl border px-4 py-3 text-left text-base font-semibold transition-all duration-200 active:scale-[0.98] ${
                      aktywna
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-gray-300 bg-white/70 text-gray-900 hover:-translate-y-0.5 hover:border-accent hover:shadow-md dark:border-gray-600 dark:bg-gray-900/50 dark:text-gray-100"
                    }`}
                  >
                    {o.etykieta}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {w && (
          <div className="kwiz-wejscie mt-5" aria-live="polite">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                    zielony
                      ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300"
                  }`}
                >
                  {w.odznaka}
                </span>
                <p className="mt-2 text-xl font-bold leading-snug text-gray-900 dark:text-white">
                  {w.tytul}
                </p>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{w.podtytul}</p>
              </div>
              {w.wariant === "od2027" && dni !== null && (
                <div className="kwiz-licznik flex items-center justify-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-5 py-2.5 sm:min-w-36 sm:flex-col sm:gap-1 sm:py-3 sm:text-center">
                  <div className="text-4xl font-extrabold tabular-nums leading-none text-accent sm:text-5xl">
                    {dni === 0 ? "Dziś" : <Licznik cel={dni} />}
                  </div>
                  <div className="text-sm font-semibold leading-tight text-gray-700 sm:text-xs dark:text-gray-300">
                    {dni === 0 ? "obowiązek startuje" : `${slowoDni(dni)} do terminu`}
                  </div>
                </div>
              )}
            </div>
            <ol className="mt-4 space-y-2.5">
              {w.punkty.map((p, i) => (
                <li
                  key={i}
                  className="kwiz-punkt flex gap-3 text-base text-gray-800 dark:text-gray-200"
                  style={{ animationDelay: `${120 + i * 110}ms` }}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-solid text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>

            <form
              id={formId}
              aria-label="Ustawcie mi KSeF"
              onSubmit={wyslij}
              noValidate
              className="mt-5 grid gap-2.5 border-t border-gray-200 pt-4 sm:grid-cols-[1fr_auto] dark:border-white/10"
            >
              <div
                aria-hidden
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor={`${formId}-website`}>Nie wypełniaj tego pola</label>
                <input
                  id={`${formId}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  readOnly
                  onFocus={(e) => (e.currentTarget.readOnly = false)}
                  defaultValue=""
                />
              </div>
              <div>
                <label htmlFor={`${formId}-kontakt`} className="sr-only">
                  Telefon albo e-mail
                </label>
                <input
                  id={`${formId}-kontakt`}
                  name="kontakt"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Telefon albo e-mail *"
                  className={pole}
                  aria-describedby={bladKontakt ? `${formId}-blad` : undefined}
                  onInput={(e) => e.currentTarget.removeAttribute("aria-invalid")}
                />
                {bladKontakt && (
                  <p id={`${formId}-blad`} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
                    {bladKontakt}
                  </p>
                )}
              </div>
              <button type="submit" disabled={wysylka} className="btn-primary w-full sm:w-auto sm:px-7">
                {wysylka ? "Wysyłam…" : "Ustawcie mi KSeF"}
              </button>
              {blad && (
                <p role="alert" className="text-sm text-red-700 sm:col-span-2 dark:text-red-400">
                  {blad}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
