"use client";

/**
 * Sprawdzenie terminu e-Doreczen. Dwa klikniecia, zero wpisywania.
 *
 * Powstalo z pomiaru: strony narzedzi sa otwierane, a przyciski nie sa
 * naciskane, bo kazde sprawdzenie zaczyna sie od pustego pola. Tutaj pola
 * nie ma wcale. Odwiedzajacy wskazuje, jak jest zarejestrowany jego podmiot,
 * i od razu dostaje date z ustawy oraz liczbe dni, ktore zostaly.
 *
 * Daty sa ustawowe i nie zaleza od zadnego zewnetrznego serwisu, wiec
 * sprawdzenie liczy sie w przegladarce i nie ma jak nie odpowiedziec.
 * Zrodla sa wypisane pod wynikiem, zeby dalo sie je sprawdzic bez pytania
 * mnie o nic.
 */

import { useEffect, useRef, useState } from "react";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";
import { readUtm } from "@/lib/zrodlo";
import DalejPoWyniku from "@/components/DalejPoWyniku";
import { PODMIOTY, type Podmiot } from "@/lib/terminy-e-doreczen";

type Skala = {
  klucz: string;
  etykieta: string;
  werdykt: "PANEL" | "GRANICA" | "INTEGRACJA";
  odpowiedz: string;
};

/** Druga decyzja: czy w ogole warto to spinac z systemem. Odpowiedz przy
 *  najmniejszej skali jest odmowna i taka ma zostac, bo przy kilku pismach
 *  rocznie integracja jest wydatkiem bez pokrycia. */
const SKALE: Skala[] = [
  {
    klucz: "kilka-rocznie",
    etykieta: "Kilka pism w roku",
    werdykt: "PANEL",
    odpowiedz:
      "Panel dostawcy w zupełności wystarczy i nie ma czego automatyzować. Załóż adres, ustaw powiadomienia na maila i wróć do tematu, jeśli pism zacznie przybywać.",
  },
  {
    klucz: "do-dziesieciu",
    etykieta: "Do 10 pism miesięcznie",
    werdykt: "PANEL",
    odpowiedz:
      "Przy tej skali ręczna obsługa w panelu jeszcze wystarcza. Warto natomiast od początku pilnować pobierania dowodów doręczenia, bo to od nich liczą się terminy, a w panelu łatwo je przeoczyć.",
  },
  {
    klucz: "do-piecdziesieciu",
    etykieta: "Od 10 do 50 pism miesięcznie",
    werdykt: "GRANICA",
    odpowiedz:
      "To jest granica, na której ktoś w firmie zaczyna przepisywać pisma z panelu do swojego systemu. Integracja zaczyna mieć sens, jeśli od doręczenia liczy się termin, którego ktoś musi pilnować ręcznie.",
  },
  {
    klucz: "powyzej-piecdziesieciu",
    etykieta: "Powyżej 50 pism miesięcznie",
    werdykt: "INTEGRACJA",
    odpowiedz:
      "Przy tej skali osobny panel jest kolejnym miejscem do sprawdzania i najsłabszym ogniwem w liczeniu terminów. Pisma i dowody doręczenia powinny trafiać wprost do systemu, w którym pracujesz.",
  },
];

const MOTYW = {
  CZERWONY: {
    ramka: "border-red-500/60",
    tlo: "bg-red-50 dark:bg-red-950/30",
    tekst: "text-red-700 dark:text-red-400",
  },
  ZOLTY: {
    ramka: "border-amber-500/60",
    tlo: "bg-amber-50 dark:bg-amber-950/30",
    tekst: "text-amber-700 dark:text-amber-400",
  },
  ZIELONY: {
    ramka: "border-emerald-500/60",
    tlo: "bg-emerald-50 dark:bg-emerald-950/30",
    tekst: "text-emerald-700 dark:text-emerald-400",
  },
};

type Wynik = {
  podmiot: Podmiot;
  dni: number;
  werdykt: keyof typeof MOTYW;
  etykieta: string;
  naglowek: string;
};

type WynikKrs = {
  status: "JEST_ADRES" | "BRAK_ADRESU";
  krs: string;
  nazwa: string;
  forma: string;
  dataWpisu: string;
  stanZDnia: string;
  adres: string | null;
  termin: string;
  naglowek: string;
  komentarz: string;
};

/** Pelne dni miedzy dzisiaj a terminem, liczone na polnocy, zeby godzina
 *  otwarcia strony nie przesuwala wyniku o jeden dzien. */
function dniDo(iso: string): number {
  const teraz = new Date();
  const dzis = Date.UTC(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());
  const [r, m, d] = iso.split("-").map(Number);
  return Math.round((Date.UTC(r, m - 1, d) - dzis) / 86400000);
}

function odmianaDni(n: number): string {
  return n === 1 ? "dzień" : "dni";
}

function policz(podmiot: Podmiot): Wynik {
  const dni = dniDo(podmiot.data);
  if (dni <= 0) {
    return {
      podmiot,
      dni,
      werdykt: "CZERWONY",
      etykieta: "Obowiązek już działa",
      naglowek: podmiot.dataOpis.startsWith("dzień")
        ? "Adres do doręczeń elektronicznych powinien istnieć od pierwszego dnia"
        : dni === 0
          ? `Obowiązek działa od dziś, ${podmiot.dataOpis}`
          : `Termin minął ${podmiot.dataOpis}, czyli ${Math.abs(dni)} ${odmianaDni(Math.abs(dni))} temu`,
    };
  }
  if (dni <= 120) {
    return {
      podmiot,
      dni,
      werdykt: "ZOLTY",
      etykieta: "Termin blisko",
      naglowek: `Zostało ${dni} ${odmianaDni(dni)}, do ${podmiot.dataOpis}`,
    };
  }
  return {
    podmiot,
    dni,
    werdykt: "ZIELONY",
    etykieta: "Czas jeszcze jest",
    naglowek: `Obowiązek wchodzi ${podmiot.dataOpis}, czyli za ${dni} ${odmianaDni(dni)}`,
  };
}

export default function EDoreczeniaCheck({
  trybStartowy = "forma",
}: {
  trybStartowy?: "forma" | "krs";
}) {
  const [wynik, setWynik] = useState<Wynik | null>(null);
  const [skala, setSkala] = useState<Skala | null>(null);
  const [email, setEmail] = useState("");
  const [leadStan, setLeadStan] = useState<"idle" | "wysylamy" | "ok" | "blad">(
    "idle",
  );
  const [leadBlad, setLeadBlad] = useState("");
  const [tryb, setTryb] = useState<"forma" | "krs">(trybStartowy);
  const [krs, setKrs] = useState("");
  const [krsStan, setKrsStan] = useState<"idle" | "szukamy" | "blad">("idle");
  const [krsBlad, setKrsBlad] = useState("");
  const [wynikKrs, setWynikKrs] = useState<WynikKrs | null>(null);

  // Wejscie z maila do biur rachunkowych dotyczy odpisu KRS, wiec od razu
  // pokazujemy pole na numer zamiast wyboru formy.
  const wynikKrsRef = useRef<HTMLDivElement>(null);
  const zLinku = useRef(false);

  // Link z maila niesie numer KRS spolki, wiec sprawdzamy odpis od razu.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const krsZLinku = q.get("krs")?.trim() ?? "";
    if (/^\d{10}$/.test(krsZLinku)) {
      setTryb("krs");
      setKrs(krsZLinku);
      zLinku.current = true;
      void sprawdzOdpis(krsZLinku, "uruchomiono_skan_krs_z_linku");
    } else if (q.get("tryb") === "krs" || q.get("utm_campaign") === "ksiegowe") {
      setTryb("krs");
    }
  }, []);

  useEffect(() => {
    if (wynikKrs && zLinku.current) {
      zLinku.current = false;
      wynikKrsRef.current?.scrollIntoView({ block: "start" });
    }
  }, [wynikKrs]);

  function sprawdzKrs(e: React.FormEvent) {
    e.preventDefault();
    void sprawdzOdpis(krs, "uruchomiono_skan_krs");
  }

  async function sprawdzOdpis(krs: string, zdarzenie: string) {
    zglosZdarzenie(zdarzenie);
    setKrsStan("szukamy");
    setKrsBlad("");
    setWynikKrs(null);
    try {
      const res = await fetch("/api/sprawdz-krs-edoreczenia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ krs }),
      });
      const d = await res.json().catch(() => null);
      if (!res.ok || !d || d.error) {
        setKrsBlad(d?.error || "Nie udało się sprawdzić numeru.");
        setKrsStan("blad");
        return;
      }
      setWynikKrs(d as WynikKrs);
      setKrsStan("idle");
    } catch {
      setKrsBlad("Brak połączenia. Spróbuj ponownie za chwilę.");
      setKrsStan("blad");
    }
  }

  function wybierz(p: Podmiot) {
    zglosZdarzenie("uruchomiono_skan");
    setWynik(policz(p));
    setSkala(null);
    setLeadStan("idle");
  }

  async function zamow(e: React.FormEvent) {
    e.preventDefault();
    if (!wynik) return;
    const kontakt = email.trim();
    const maEmail = kontakt.includes("@");
    if (
      maEmail
        ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)
        : kontakt.replace(/\D/g, "").length < 9
    ) {
      setLeadBlad("Wpisz numer telefonu albo pełny adres e-mail.");
      setLeadStan("blad");
      return;
    }
    setLeadStan("wysylamy");
    setLeadBlad("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: maEmail ? kontakt : "",
          phone: maEmail ? "" : kontakt,
          contactPref: maEmail ? "email" : "phone",
          krotki: true,
          ...readUtm(),
          company: "Sprawdzenie terminu e-Doręczeń",
          problemType: "e-Doręczenia",
          problemScale: skala ? skala.etykieta : "Skala nieokreślona",
          message: [
            `Rodzaj podmiotu: ${wynik.podmiot.etykieta}`,
            `Termin ustawowy: ${wynik.podmiot.dataOpis}`,
            wynik.dni <= 0
              ? "Obowiązek już działa."
              : `Zostało ${wynik.dni} ${odmianaDni(wynik.dni)}.`,
            skala ? `Liczba pism: ${skala.etykieta}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        setLeadBlad(d?.error || "Nie udało się wysłać zgłoszenia.");
        setLeadStan("blad");
        return;
      }
      setLeadStan("ok");
      zglosZdarzenie("edoreczenia_zgloszenie");
      zglosFormularz("edoreczenia_wynik");
    } catch {
      setLeadBlad("Brak połączenia. Spróbuj ponownie za chwilę.");
      setLeadStan("blad");
    }
  }

  const m = wynik ? MOTYW[wynik.werdykt] : null;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Od kiedy Twój podmiot musi mieć adres do e-Doręczeń
      </h2>
      {tryb === "forma" && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Terminy wchodzą etapami i zależą wyłącznie od tego, gdzie i kiedy
          podmiot został zarejestrowany. Wybierz swój przypadek, a policzymy
          datę z ustawy i dni, które zostały albo minęły. Nic nie trzeba wpisywać.
        </p>
      )}

      <div
        role="tablist"
        aria-label="Sposób sprawdzenia"
        className="mt-5 inline-flex rounded-full border border-gray-300 p-1 dark:border-gray-700"
      >
        {(
          [
            ["forma", "Według formy"],
            ["krs", "Spółka: po numerze KRS"],
          ] as const
        ).map(([k, etykieta]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tryb === k}
            onClick={() => setTryb(k)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tryb === k
                ? "bg-accent-solid text-white"
                : "text-gray-700 hover:text-accent dark:text-gray-300"
            }`}
          >
            {etykieta}
          </button>
        ))}
      </div>

      {tryb === "krs" && (
        <div className="mt-5">
          <form onSubmit={sprawdzKrs}>
            <label
              htmlFor="edoreczenia-krs"
              className="block text-sm font-medium text-gray-900 dark:text-white"
            >
              Numer KRS spółki, sprawdzimy w aktualnym odpisie, czy jest w nim
              adres do e-Doręczeń
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="edoreczenia-krs"
                inputMode="numeric"
                autoComplete="off"
                required
                value={krs}
                onChange={(e) => setKrs(e.target.value)}
                placeholder="np. 0000422082"
                className="min-w-0 flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={krsStan === "szukamy"}
                className="btn-primary disabled:opacity-50"
              >
                {krsStan === "szukamy" ? "Sprawdzamy..." : "Sprawdź odpis"}
              </button>
            </div>
            {krsStan === "blad" && (
              <p className="mt-2 text-sm text-red-700 dark:text-red-400">
                {krsBlad}
              </p>
            )}
          </form>

          {wynikKrs && (
            <div
              ref={wynikKrsRef}
              className={`mt-6 scroll-mt-24 rounded-xl border p-5 ${
                wynikKrs.status === "JEST_ADRES"
                  ? `${MOTYW.ZIELONY.ramka} ${MOTYW.ZIELONY.tlo}`
                  : `${MOTYW.CZERWONY.ramka} ${MOTYW.CZERWONY.tlo}`
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider ${
                  wynikKrs.status === "JEST_ADRES"
                    ? MOTYW.ZIELONY.tekst
                    : MOTYW.CZERWONY.tekst
                }`}
              >
                {wynikKrs.status === "JEST_ADRES"
                  ? "Adres jest"
                  : "Brak adresu"}
              </p>
              <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                {wynikKrs.naglowek}
              </p>
              <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm text-gray-700 dark:text-gray-300 sm:grid-cols-[auto,1fr]">
                <dt className="font-semibold text-gray-900 dark:text-white">
                  Spółka
                </dt>
                <dd className="break-words">{wynikKrs.nazwa}</dd>
                <dt className="font-semibold text-gray-900 dark:text-white">
                  KRS
                </dt>
                <dd>
                  {wynikKrs.krs}, w rejestrze od {wynikKrs.dataWpisu}, odpis
                  według stanu z {wynikKrs.stanZDnia}
                </dd>
                <dt className="font-semibold text-gray-900 dark:text-white">
                  Obowiązek
                </dt>
                <dd>{wynikKrs.termin}</dd>
                {wynikKrs.adres && (
                  <>
                    <dt className="font-semibold text-gray-900 dark:text-white">
                      Adres
                    </dt>
                    <dd className="break-all">{wynikKrs.adres}</dd>
                  </>
                )}
              </dl>
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                {wynikKrs.komentarz}
              </p>
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                Spinamy skrzynkę z systemem:{" "}
                <a
                  href="/kontakt?temat=e-Doręczenia&utm_source=narzedzie&utm_campaign=edoreczenia-krs"
                  onClick={() => zglosZdarzenie("edor_klik_kontakt")}
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  napisz po wycenę
                </a>
                .
              </p>
            </div>
          )}

          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Dane z aktualnego odpisu KRS, api-krs.ms.gov.pl (Ministerstwo
            Sprawiedliwości). Odpis pokazuje stan z dnia ostatniego wpisu, więc
            adres dodany w ostatnich dniach może się w nim jeszcze nie pojawić.
          </p>
        </div>
      )}

      {tryb === "forma" && (
        <>
          <div className="mt-5 flex flex-wrap gap-2">
            {PODMIOTY.map((p) => (
              <button
                key={p.klucz}
                type="button"
                onClick={() => wybierz(p)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  wynik?.podmiot.klucz === p.klucz
                    ? "border-accent bg-accent-solid text-white"
                    : "border-gray-300 text-gray-700 hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                }`}
              >
                {p.etykieta}
              </button>
            ))}
          </div>

          {wynik && m && (
            <div className={`mt-6 rounded-xl border ${m.ramka} ${m.tlo} p-5`}>
              <p
                className={`text-xs font-bold uppercase tracking-wider ${m.tekst}`}
              >
                {wynik.etykieta}
              </p>
              <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                {wynik.naglowek}
              </p>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                {wynik.podmiot.opis}
              </p>
              <DalejPoWyniku kampania="edoreczenia" />

              {wynik.podmiot.uwaga && (
                <p className="mt-3 rounded-lg bg-white/70 dark:bg-gray-950/50 px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Uwaga:
                  </span>{" "}
                  {wynik.podmiot.uwaga}
                </p>
              )}

              <div className="mt-5 border-t border-gray-200/70 dark:border-gray-700/70 pt-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Druga rzecz do rozstrzygnięcia: czy to w ogóle warto spinać z
                  systemem
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Sam obowiązek nie mówi nic o tym, jak skrzynkę obsługiwać. Ile
                  pism urzędowych dostajesz dziś?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SKALE.map((s) => (
                    <button
                      key={s.klucz}
                      type="button"
                      onClick={() => setSkala(s)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        skala?.klucz === s.klucz
                          ? "border-accent bg-accent-solid text-white"
                          : "border-gray-300 text-gray-700 hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {s.etykieta}
                    </button>
                  ))}
                </div>
                {skala && (
                  <p className="mt-3 rounded-lg bg-white/70 dark:bg-gray-950/50 px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
                    {skala.odpowiedz}
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-gray-200/70 dark:border-gray-700/70 pt-4">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Samego adresu nie założymy za ciebie, bo wniosek składa
                  właściciel skrzynki. Możemy natomiast spiąć ją z systemem,
                  którego używasz, razem z pobieraniem dowodów doręczenia.
                  Klient tego API, którego do tego używamy, jest opublikowany na{" "}
                  <a
                    href="https://github.com/rodorn/edoreczenia-klient"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline underline-offset-2"
                  >
                    GitHubie
                  </a>{" "}
                  na licencji MIT, do obejrzenia przed rozmową z kimkolwiek.
                </p>

                {leadStan === "ok" ? (
                  <p className="mt-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Mamy zgłoszenie razem z tym wynikiem. Odezwiemy się na {email.trim()}{" "}
                    w godz. 11–24.
                  </p>
                ) : (
                  <form data-kontaktowy onSubmit={zamow} className="mt-4">
                    <label
                      htmlFor="edoreczenia-email"
                      className="block text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Zostaw telefon albo e-mail, powiemy, co w Twoim przypadku
                      trzeba spiąć i za ile
                    </label>
                    <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                      <input
                        id="edoreczenia-email"
                        type="text" autoComplete="email" inputMode="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="E-mail albo telefon"
                        className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
                      />
                      <button
                        type="submit"
                        disabled={leadStan === "wysylamy"}
                        className="btn-primary disabled:opacity-50"
                      >
                        {leadStan === "wysylamy"
                          ? "Wysyłamy..."
                          : "Wyślij zgłoszenie"}
                      </button>
                    </div>
                    {leadStan === "blad" && (
                      <p className="mt-2 text-sm text-red-700 dark:text-red-400">
                        {leadBlad}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {tryb === "forma" && (
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Daty pochodzą z ustawy o doręczeniach elektronicznych i z harmonogramu
          Ministerstwa Cyfryzacji:{" "}
          <a
            href="https://www.gov.pl/web/e-doreczenia/harmonogram"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent"
          >
            gov.pl/web/e-doreczenia/harmonogram
          </a>{" "}
          oraz{" "}
          <a
            href="https://www.biznes.gov.pl/pl/portal/004495"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-accent"
          >
            biznes.gov.pl
          </a>
          . To sprawdzenie techniczne, nie porada prawna, a przypadki nietypowe
          rozstrzyga treść ustawy.
        </p>
      )}
    </div>
  );
}
