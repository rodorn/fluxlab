"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";

type Wynik = {
  sciezka: string;
  stary: {
    adres: string;
    polaczenie: boolean;
    kod: number;
    ms: number;
    blad?: string;
  };
  nowy: {
    adres: string;
    polaczenie: boolean;
    kod: number;
    ms: number;
    blad?: string;
    wynik: {
      blad?: string;
      rachunekPrzypisany?: string;
      podmioty?: {
        nazwa: string;
        nip: string;
        status: string;
        rachunki: number;
      }[];
      brak?: boolean;
      requestId?: string;
    } | null;
  };
};

const JEZYKI = ["curl", "Python", "JavaScript", "PHP"] as const;

function kod(jezyk: (typeof JEZYKI)[number], adres: string) {
  if (jezyk === "curl") return `curl "${adres}"`;
  if (jezyk === "Python")
    return `import requests\n\nr = requests.get("${adres}", timeout=10)\nprint(r.json()["result"])`;
  if (jezyk === "JavaScript")
    return `const r = await fetch("${adres}");\nconst { result } = await r.json();\nconsole.log(result);`;
  return `$json = file_get_contents("${adres}");\n$result = json_decode($json, true)["result"];`;
}

function przyklad() {
  const d = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Europe/Warsaw",
  });
  return `https://wl-api.mf.gov.pl/api/search/nip/5260250274?date=${d}`;
}

const ms = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(".", ",")} s` : `${n} ms`;

export default function TesterBialejListy() {
  const router = useRouter();
  const [wpis, setWpis] = useState("");
  const [trwa, setTrwa] = useState(false);
  const [wynik, setWynik] = useState<Wynik | null>(null);
  const [bladTestu, setBladTestu] = useState<string | null>(null);
  const [jezyk, setJezyk] = useState<(typeof JEZYKI)[number]>("curl");
  const [skopiowano, setSkopiowano] = useState(false);
  const [wysylka, setWysylka] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [bladKontakt, setBladKontakt] = useState<string | null>(null);
  const start = useRef(false);

  function poczatek() {
    if (start.current) return;
    start.current = true;
    zglosZdarzenie("narzedzie_start");
  }

  async function testuj(e?: React.FormEvent, wartosc?: string) {
    e?.preventDefault();
    const z = (wartosc ?? wpis).trim();
    if (!z) {
      setBladTestu("Wklej adres zapytania z systemu albo sam NIP.");
      return;
    }
    poczatek();
    setTrwa(true);
    setBladTestu(null);
    setWynik(null);
    zglosZdarzenie("tester_bl_test");
    try {
      const r = await fetch("/api/tester-bialej-listy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zapytanie: z }),
      });
      const j = await r.json();
      if (!r.ok) setBladTestu(j.error ?? "Nie udało się wykonać testu.");
      else setWynik(j);
    } catch {
      setBladTestu("Problem z połączeniem. Spróbuj ponownie.");
    }
    setTrwa(false);
  }

  async function kopiuj() {
    if (!wynik) return;
    await navigator.clipboard
      ?.writeText(kod(jezyk, wynik.nowy.adres))
      .catch(() => {});
    setSkopiowano(true);
    zglosZdarzenie("tester_bl_kopiuj");
    setTimeout(() => setSkopiowano(false), 1800);
  }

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
    const system = (f.elements.namedItem("system") as HTMLSelectElement).value;
    const website = (
      (f.elements.namedItem("website") as HTMLInputElement | null)?.value ?? ""
    ).trim();
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: "",
      problemType: "Integracja białej listy VAT: przejście na nowy adres API",
      problemScale: "nie-wiemy",
      message:
        `Tester API białej listy. System: ${system}.` +
        (wynik
          ? ` Zapytanie: ${wynik.sciezka}. Stary adres: ${wynik.stary.polaczenie ? `HTTP ${wynik.stary.kod}` : wynik.stary.blad}. Nowy: HTTP ${wynik.nowy.kod}.`
          : ""),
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
        if (!website) {
          zglosZdarzenie("tester_bl_wyslany");
          zglosFormularz("tester_bialej_listy");
        }
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(
        odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.",
      );
    } catch {
      setBlad(
        "Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.",
      );
    }
    setWysylka(false);
  }

  const pole =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-accent dark:border-gray-600 dark:bg-gray-950 dark:text-white";
  const w = wynik?.nowy.wynik;

  return (
    <div className="relative mx-auto mt-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white/85 text-left shadow-xl shadow-accent/10 backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-accent-solid dark:border-gray-700 dark:bg-gray-800/85">
      <style>{`
        @keyframes tbl-w{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .tbl-w{animation:tbl-w .35s ease-out both}
        @keyframes tbl-p{0%,100%{opacity:1}50%{opacity:.35}}
        .tbl-p{animation:tbl-p 1.4s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){.tbl-w,.tbl-p{animation:none!important}}
      `}</style>
      <div className="p-5 sm:p-6">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
          <span className="tbl-p inline-block h-2 w-2 rounded-full bg-emerald-500" />
          Tester API na żywo
        </p>
        <h2 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
          Sprawdź, czy Twój system zadziała z nowym adresem
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Wklej zapytanie z programu, skryptu lub Zapiera albo sam NIP. Wyślemy
          je na stary i nowy adres i pokażemy oba wyniki.
        </p>
        <form
          onSubmit={testuj}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="tbl-wpis" className="sr-only">
            Adres zapytania albo NIP
          </label>
          <input
            id="tbl-wpis"
            value={wpis}
            onChange={(e) => setWpis(e.target.value)}
            onFocus={poczatek}
            spellCheck={false}
            autoComplete="off"
            placeholder="https://wl-api.mf.gov.pl/api/search/nip/…  albo NIP"
            className={`${pole} font-mono text-[13px]`}
          />
          <button
            type="submit"
            disabled={trwa}
            className="btn-primary shrink-0 px-5 py-3 disabled:opacity-60"
          >
            {trwa ? "Testuję…" : "Testuj"}
          </button>
        </form>
        {!wynik && !trwa && (
          <button
            type="button"
            onClick={() => {
              const p = przyklad();
              setWpis(p);
              testuj(undefined, p);
            }}
            className="mt-2 text-xs font-medium text-accent hover:underline"
          >
            Nie masz pod ręką? Uruchom przykład z NIP Ministerstwa Finansów
          </button>
        )}
        {bladTestu && (
          <p
            role="alert"
            className="mt-2 text-sm text-red-700 dark:text-red-400"
          >
            {bladTestu}
          </p>
        )}

        {(trwa || wynik) && (
          <div className="mt-5 space-y-2" aria-live="polite">
            {[
              { n: "Stary adres", h: "wl-api.mf.gov.pl", r: wynik?.stary },
              {
                n: "Nowy adres",
                h: "wykazpodatnikowvat.mf.gov.pl",
                r: wynik?.nowy,
              },
            ].map(({ n, h, r }, i) => {
              const ok = r && r.polaczenie && r.kod < 500;
              return (
                <div
                  key={n}
                  className="tbl-w flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-900/60"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      !r
                        ? "tbl-p bg-gray-400"
                        : ok
                          ? "bg-emerald-600"
                          : "bg-red-600"
                    }`}
                    aria-hidden
                  >
                    {!r ? "…" : ok ? "✓" : "✕"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {n}{" "}
                      <span className="font-mono text-xs font-normal text-gray-500 dark:text-gray-400">
                        {h}
                      </span>
                    </p>
                    <p
                      className={`text-xs ${!r ? "text-gray-500" : ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}
                    >
                      {!r
                        ? "wysyłam zapytanie…"
                        : r.polaczenie
                          ? `HTTP ${r.kod}, odpowiedź w ${ms(r.ms)}`
                          : `${r.blad} (${ms(r.ms)}). Systemy z tym adresem nie sprawdzają kontrahentów.`}
                    </p>
                  </div>
                </div>
              );
            })}

            {w && (
              <div
                className="tbl-w rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm dark:border-emerald-900 dark:bg-emerald-950/30"
                style={{ animationDelay: "240ms" }}
              >
                {w.blad && (
                  <p className="text-gray-800 dark:text-gray-200">
                    Odpowiedź MF: {w.blad}
                  </p>
                )}
                {w.rachunekPrzypisany && (
                  <p className="text-gray-800 dark:text-gray-200">
                    Rachunek przypisany do NIP: <b>{w.rachunekPrzypisany}</b>
                  </p>
                )}
                {w.brak && !w.blad && (
                  <p className="text-gray-800 dark:text-gray-200">
                    Brak podmiotu w wykazie na ten dzień.
                  </p>
                )}
                {w.podmioty?.map((p) => (
                  <p key={p.nip} className="text-gray-800 dark:text-gray-200">
                    <b>{p.nazwa}</b>, NIP {p.nip}: status VAT{" "}
                    <span
                      className={
                        p.status === "Czynny"
                          ? "font-semibold text-emerald-700 dark:text-emerald-400"
                          : "font-semibold text-red-700 dark:text-red-400"
                      }
                    >
                      {p.status}
                    </span>
                    , rachunki w wykazie: {p.rachunki}
                  </p>
                ))}
              </div>
            )}

            {wynik && (
              <div
                className="tbl-w overflow-hidden rounded-xl border border-gray-800 bg-gray-950"
                style={{ animationDelay: "360ms" }}
              >
                <div className="flex items-center gap-0.5 border-b border-gray-800 px-1.5 pt-2 sm:gap-1 sm:px-2">
                  {JEZYKI.map((j) => (
                    <button
                      key={j}
                      type="button"
                      onClick={() => setJezyk(j)}
                      className={`rounded-t-md px-2 py-1.5 text-xs sm:px-3 font-medium ${jezyk === j ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white"}`}
                    >
                      {j}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={kopiuj}
                    className="ml-auto mb-1 shrink-0 rounded-md bg-accent-solid px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    {skopiowano ? "Skopiowano" : "Kopiuj"}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed text-emerald-300">
                  <code>{kod(jezyk, wynik.nowy.adres)}</code>
                </pre>
              </div>
            )}
          </div>
        )}
      </div>

      <form
        id="naprawa-api"
        onSubmit={wyslij}
        className="scroll-mt-24 border-t border-gray-200 bg-gray-50/80 p-5 sm:p-6 dark:border-gray-700 dark:bg-gray-900/50"
        noValidate
      >
        <p className="font-semibold text-gray-900 dark:text-white">
          Stary adres siedzi w programie, którego nie umiesz zmienić?
        </p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Znajdziemy go w ERP, CRM, Zapierze, Make albo skryptach i przełączymy
          na nowy. Diagnoza bezpłatna, zwykle naprawiamy w dniu zgłoszenia.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.3fr]">
          <label className="sr-only" htmlFor="tbl-system">
            Gdzie sprawdzasz białą listę
          </label>
          <select
            id="tbl-system"
            name="system"
            defaultValue="Program księgowy / ERP"
            className={pole}
            onFocus={poczatek}
          >
            <option>Program księgowy / ERP</option>
            <option>CRM</option>
            <option>Zapier albo Make</option>
            <option>Własny skrypt lub aplikacja</option>
            <option>Nie wiem, gdzie</option>
          </select>
          <label className="sr-only" htmlFor="tbl-kontakt">
            Telefon albo e-mail (wymagane)
          </label>
          <input
            id="tbl-kontakt"
            name="kontakt"
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder="Telefon albo e-mail *"
            className={pole}
            onFocus={poczatek}
          />
        </div>
        <div className="hidden" aria-hidden>
          <label htmlFor="tbl-website">Nie wypełniaj tego pola</label>
          <input
            id="tbl-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
        {bladKontakt && (
          <p
            role="alert"
            className="mt-1.5 text-sm text-red-700 dark:text-red-400"
          >
            {bladKontakt}
          </p>
        )}
        <div data-zgody-kontener="" className="text-left" />
        <button
          type="submit"
          disabled={wysylka}
          className="btn-primary mt-3 w-full py-3.5 text-base disabled:opacity-60"
        >
          {wysylka ? "Wysyłam..." : "Napraw moją integrację"}
        </button>
        {blad && (
          <p
            role="alert"
            className="mt-2 text-sm text-red-700 dark:text-red-400"
          >
            {blad}
          </p>
        )}
        <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
          Odpiszemy w dniu roboczym. Nie dzwonimy bez Twojej zgody.
        </p>
      </form>
    </div>
  );
}
