"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import Przyklady from "@/components/Przyklady";

type Dane = {
  nip: string;
  nazwa: string;
  vat: "czynny" | "zwolniony" | "";
  adres: string;
  miasto: string;
  zRejestru: boolean;
};

type Branza = {
  id: string;
  t: string;
  slowa: string[];
  haslo: string;
  uslugi: string[];
  kolor: string;
};

const BRANZE: Branza[] = [
  {
    id: "remonty",
    t: "Remonty",
    slowa: ["remont", "budow", "wykończ", "wykoncz", "glazur", "malar", "dach"],
    haslo: "Remonty i wykończenia bez poprawek",
    uslugi: ["Remonty mieszkań", "Łazienki pod klucz", "Malowanie i gładzie"],
    kolor: "#d97706",
  },
  {
    id: "hydraulik",
    t: "Hydraulik",
    slowa: ["hydraul", "instalac", "wod-kan", "gaz", "ogrzew"],
    haslo: "Hydraulik, który przyjeżdża tego samego dnia",
    uslugi: ["Awarie i przecieki", "Instalacje wod-kan", "Montaż ogrzewania"],
    kolor: "#0284c7",
  },
  {
    id: "elektryk",
    t: "Elektryk",
    slowa: ["elektr", "fotowolt", "oświetl"],
    haslo: "Instalacje elektryczne z odbiorem i gwarancją",
    uslugi: ["Instalacje w domach", "Pomiary i odbiory", "Fotowoltaika"],
    kolor: "#ca8a04",
  },
  {
    id: "uroda",
    t: "Uroda",
    slowa: [
      "urod",
      "fryzj",
      "kosmet",
      "beauty",
      "nail",
      "paznok",
      "barber",
      "salon",
      "spa",
      "makijaż",
      "rzęs",
    ],
    haslo: "Zapisz się na wizytę w kilka sekund",
    uslugi: ["Strzyżenie i koloryzacja", "Manicure", "Zabiegi na twarz"],
    kolor: "#db2777",
  },
  {
    id: "mechanik",
    t: "Mechanik",
    slowa: [
      "mechan",
      "auto",
      "samoch",
      "wulkaniz",
      "opon",
      "serwis aut",
      "detailing",
      "lakier",
    ],
    haslo: "Naprawa auta z wyceną przed rozpoczęciem",
    uslugi: ["Diagnostyka", "Naprawy bieżące", "Wymiana opon"],
    kolor: "#475569",
  },
  {
    id: "fotograf",
    t: "Fotograf",
    slowa: ["foto", "photo", "film", "wideo", "video", "studio"],
    haslo: "Zdjęcia, do których chce się wracać",
    uslugi: ["Śluby i wesela", "Sesje rodzinne", "Zdjęcia dla firm"],
    kolor: "#7c3aed",
  },
  {
    id: "trener",
    t: "Trener",
    slowa: [
      "trener",
      "fitnes",
      "joga",
      "yoga",
      "dietet",
      "fizjo",
      "masaż",
      "masaz",
      "rehab",
    ],
    haslo: "Pierwszy trening z planem dopasowanym do Ciebie",
    uslugi: ["Treningi personalne", "Plan żywienia", "Konsultacja online"],
    kolor: "#16a34a",
  },
  {
    id: "sprzatanie",
    t: "Sprzątanie",
    slowa: ["sprząt", "sprzat", "clean", "czysto", "pranie", "ogrod", "zieleń"],
    haslo: "Czysto, na czas i bez pilnowania",
    uslugi: ["Sprzątanie mieszkań", "Biura i klatki", "Mycie okien"],
    kolor: "#0d9488",
  },
  {
    id: "korepetycje",
    t: "Korepetycje",
    slowa: [
      "korepet",
      "szkoł",
      "szkol",
      "nauka",
      "język",
      "jezyk",
      "lekcj",
      "kurs",
    ],
    haslo: "Lekcje, po których oceny idą w górę",
    uslugi: ["Matematyka", "Angielski", "Przygotowanie do egzaminu"],
    kolor: "#2563eb",
  },
  {
    id: "it",
    t: "IT",
    slowa: [
      "it ",
      "soft",
      "informat",
      "komputer",
      "program",
      "tech",
      "digital",
      "consulting",
    ],
    haslo: "Wdrożenia IT bez przestojów w firmie",
    uslugi: ["Programowanie", "Obsługa komputerów", "Doradztwo IT"],
    kolor: "#4f46e5",
  },
  {
    id: "transport",
    t: "Transport",
    slowa: ["transport", "przeprowadz", "kurier", "spedyc", "taxi", "przew"],
    haslo: "Przewieziemy, co trzeba, w uzgodnionym terminie",
    uslugi: ["Przeprowadzki", "Transport mebli", "Przewóz towarów"],
    kolor: "#ea580c",
  },
];

const OGOLNA: Branza = {
  id: "ogolna",
  t: "Inna",
  slowa: [],
  haslo: "Usługi dla klientów z okolicy",
  uslugi: ["Wycena w 24 godziny", "Dojazd do klienta", "Faktura VAT"],
  kolor: "#0f766e",
};

function zgadnij(nazwa: string): Branza {
  const n = ` ${nazwa.toLowerCase()} `;
  return BRANZE.find((b) => b.slowa.some((s) => n.includes(s))) ?? OGOLNA;
}

function okNip(n: string) {
  if (!/^\d{10}$/.test(n)) return false;
  const w = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const s = w.reduce((a, x, i) => a + x * Number(n[i]), 0) % 11;
  return s !== 10 && s === Number(n[9]);
}

const PAKIETY = [
  { id: "2dni", t: "Strona do 5 podstron w 2 dni", cena: 1050 },
  { id: "onepage", t: "Strona one page", cena: 490 },
] as const;

const FORMY = [
  {
    id: "skala",
    t: "Skala",
    stopa: 0.12 + 0.09,
    opis: "12% PIT i 9% zdrowotnej",
  },
  {
    id: "liniowy",
    t: "Liniowy",
    stopa: 0.19 + 0.049,
    opis: "19% PIT i 4,9% zdrowotnej",
  },
  {
    id: "ryczalt",
    t: "Ryczałt",
    stopa: 0,
    opis: "ryczałt nie uwzględnia kosztów",
  },
] as const;

const zl = (x: number) =>
  `${String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zł`;

function Liczba({ v }: { v: number }) {
  const [p, setP] = useState(v);
  const od = useRef(v);
  useEffect(() => {
    const start = performance.now();
    const z = od.current;
    let r = 0;
    const krok = (t: number) => {
      const k = Math.min(1, (t - start) / 600);
      const e = 1 - Math.pow(1 - k, 3);
      setP(z + (v - z) * e);
      if (k < 1) r = requestAnimationFrame(krok);
      else od.current = v;
    };
    r = requestAnimationFrame(krok);
    return () => {
      cancelAnimationFrame(r);
      od.current = v;
    };
  }, [v]);
  return <>{zl(p)}</>;
}

export default function StronaJdg() {
  const [wpis, setWpis] = useState("");
  const [stan, setStan] = useState<"idle" | "ladowanie" | "gotowe" | "blad">(
    "idle",
  );
  const [blad, setBlad] = useState("");
  const [d, setD] = useState<Dane | null>(null);
  const [branza, setBranza] = useState<Branza>(OGOLNA);
  const [pakiet, setPakiet] = useState<(typeof PAKIETY)[number]["id"]>("2dni");
  const [forma, setForma] = useState<(typeof FORMY)[number]["id"]>("skala");
  const pierwsze = useRef(true);

  function pokaz(dane: Dane) {
    setD(dane);
    setBranza(zgadnij(dane.nazwa));
    setStan("gotowe");
  }

  async function uruchom(cel: string) {
    const t = cel.trim();
    if (!t) return;
    setWpis(t);
    if (pierwsze.current) {
      zglosZdarzenie("jdg_sprawdz");
      pierwsze.current = false;
    }
    setBlad("");
    const nip = t.replace(/[\s-]/g, "").replace(/^PL/i, "");
    if (!/^\d+$/.test(nip)) {
      pokaz({
        nip: "",
        nazwa: t.slice(0, 140),
        vat: "",
        adres: "",
        miasto: "",
        zRejestru: false,
      });
      return;
    }
    if (!okNip(nip)) {
      setBlad(
        "To nie wygląda na prawidłowy NIP. Sprawdź cyfry albo wpisz nazwę firmy.",
      );
      setStan("blad");
      return;
    }
    setStan("ladowanie");
    try {
      const r = await fetch(`/api/strona-jdg?nip=${nip}`);
      const j = await r.json();
      if (!r.ok) {
        setBlad(
          j?.error || "Rejestr nie odpowiada. Wpisz nazwę firmy zamiast NIP.",
        );
        setStan("blad");
        return;
      }
      if (!j.znaleziono) {
        setBlad(
          "Tego NIP nie ma w wykazie podatników VAT. Wpisz nazwę firmy, a pokażemy podgląd.",
        );
        setStan("blad");
        return;
      }
      pokaz({
        nip,
        nazwa: j.nazwa,
        vat: j.vat,
        adres: j.adres,
        miasto: j.miasto,
        zRejestru: true,
      });
    } catch {
      setBlad("Brak połączenia. Wpisz nazwę firmy zamiast NIP.");
      setStan("blad");
    }
  }

  const vat = d?.vat || "czynny";
  const cena = PAKIETY.find((p) => p.id === pakiet)!.cena;
  const f = FORMY.find((x) => x.id === forma)!;
  const wydatek = vat === "czynny" ? cena : cena * 1.23;
  const ulga = wydatek * f.stopa;
  const realnie = wydatek - ulga;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Zobacz stronę swojej działalności
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Wpisz NIP albo nazwę firmy. Z NIP pobieramy nazwę, adres i status VAT z
        wykazu Ministerstwa Finansów, układamy podgląd strony z danymi, które
        prawo każe podać, i liczymy, ile strona kosztuje Cię naprawdę po
        podatku.
      </p>
      <Przyklady
        pozycje={[
          { wartosc: "Hydraulik Marek Zieliński" },
          { wartosc: "Studio Urody Anna Wiśniewska" },
          { wartosc: "Remonty Kowalczyk" },
        ]}
        onWybor={uruchom}
        zablokowane={stan === "ladowanie"}
        wstep="Zobacz na przykładzie:"
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          uruchom(wpis);
        }}
        className="mt-5 flex flex-col gap-3 sm:flex-row"
      >
        <input
          aria-label="NIP albo nazwa firmy"
          type="text"
          autoComplete="off"
          data-bwignore="true"
          data-1p-ignore="true"
          data-lpignore="true"
          data-form-type="other"
          required
          value={wpis}
          onChange={(e) => setWpis(e.target.value)}
          placeholder="NIP albo nazwa firmy"
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-base text-gray-900 dark:text-white outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={stan === "ladowanie"}
          className="btn-primary disabled:opacity-50"
        >
          {stan === "ladowanie" ? "Pobieramy dane..." : "Pokaż stronę"}
        </button>
      </form>

      {stan === "blad" && (
        <p className="mt-3 text-sm text-red-700 dark:text-red-400">{blad}</p>
      )}

      {stan === "ladowanie" && (
        <div className="mt-6 grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="h-[460px] animate-pulse rounded-[2rem] bg-gray-200 dark:bg-gray-800" />
          <div className="space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-10 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        </div>
      )}

      {stan === "gotowe" && d && (
        <div className="jdgPojaw mt-6 grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="mx-auto w-[260px] md:w-[280px]">
            <div className="rounded-[2.2rem] border-[10px] border-gray-900 bg-white shadow-xl dark:border-gray-700">
              <div className="overflow-hidden rounded-[1.6rem] text-gray-900">
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="truncate text-[13px] font-bold">
                    {d.nazwa}
                  </span>
                  <span className="flex flex-col gap-[3px]">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="block h-[2px] w-4 rounded bg-gray-800"
                      />
                    ))}
                  </span>
                </div>
                <div
                  className="px-4 pb-5 pt-6 text-white transition-colors duration-500"
                  style={{
                    background: `linear-gradient(150deg, ${branza.kolor}, ${branza.kolor}cc 60%, #111827)`,
                  }}
                >
                  <p className="text-[18px] font-extrabold leading-tight">
                    {branza.haslo}
                  </p>
                  <p className="mt-2 text-[11px] opacity-90">
                    {d.miasto ? `${d.miasto} i okolice` : "Twoja okolica"}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span
                      className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11px] font-bold leading-none"
                      style={{ color: branza.kolor }}
                    >
                      Zadzwoń
                    </span>
                    <span className="whitespace-nowrap rounded-full border border-white/70 px-3 py-1.5 text-[11px] font-bold leading-none">
                      Bezpłatna wycena
                    </span>
                  </div>
                </div>
                <div className="space-y-2 px-4 py-4">
                  {branza.uslugi.map((u, i) => (
                    <div
                      key={branza.id + u}
                      className="jdgPojaw flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-[12px] font-semibold"
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: branza.kolor }}
                      />
                      {u}
                    </div>
                  ))}
                </div>
                <div className="bg-gray-100 px-4 py-3 text-[10px] leading-relaxed text-gray-600">
                  <p className="font-bold text-gray-800">{d.nazwa}</p>
                  {d.nip && <p>NIP {d.nip}</p>}
                  {d.adres && <p>{d.adres}</p>}
                  <p>Polityka prywatności</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Branża{" "}
              {branza.id === "ogolna"
                ? "(wybierz swoją)"
                : "rozpoznana z nazwy"}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[...BRANZE, OGOLNA].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBranza(b)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    b.id === branza.id
                      ? "border-transparent text-white"
                      : "border-gray-300 text-gray-700 hover:border-gray-500 dark:border-gray-700 dark:text-gray-300"
                  }`}
                  style={
                    b.id === branza.id ? { background: b.kolor } : undefined
                  }
                >
                  {b.t}
                </button>
              ))}
            </div>

            <label className="mt-4 block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Miasto na stronie
              <input
                type="text"
                value={d.miasto}
                onChange={(e) =>
                  setD({ ...d, miasto: e.target.value.slice(0, 40) })
                }
                placeholder="np. Kraków"
                className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-normal normal-case tracking-normal text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              />
            </label>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Co prawo każe pokazać na stronie
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
              {[
                [
                  "Nazwa firmy",
                  d.zRejestru ? "z rejestru" : "z Twojego wpisu",
                  true,
                ],
                ["NIP", d.nip ? "z rejestru" : "dopiszemy", Boolean(d.nip)],
                [
                  "Adres działalności",
                  d.adres ? "z rejestru" : "dopiszemy",
                  Boolean(d.adres),
                ],
                ["Adres e-mail do kontaktu", "dopiszemy", false],
                ["Polityka prywatności (RODO)", "w cenie strony", true],
              ].map(([t, o, ok]) => (
                <li key={t as string} className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full text-[10px] font-bold ${
                      ok
                        ? "bg-emerald-500 text-white"
                        : "border border-gray-400 text-gray-400"
                    }`}
                  >
                    {ok ? "✓" : ""}
                  </span>
                  <span>
                    {t}{" "}
                    <span className="text-gray-500 dark:text-gray-400">
                      · {o}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Art. 5 ustawy o świadczeniu usług drogą elektroniczną i art. 13
              RODO.
            </p>

            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Ile strona kosztuje Cię naprawdę
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PAKIETY.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPakiet(p.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      p.id === pakiet
                        ? "border-accent bg-accent/10 text-gray-900 dark:text-white"
                        : "border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-400"
                    }`}
                  >
                    {p.t}: {zl(p.cena)} netto
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {FORMY.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => setForma(x.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      x.id === forma
                        ? "border-accent bg-accent/10 text-gray-900 dark:text-white"
                        : "border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-400"
                    }`}
                  >
                    {x.t}
                  </button>
                ))}
                {!d.zRejestru && (
                  <button
                    type="button"
                    onClick={() =>
                      setD({
                        ...d,
                        vat: vat === "czynny" ? "zwolniony" : "czynny",
                      })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600 dark:border-gray-700 dark:text-gray-400"
                  >
                    VAT: {vat === "czynny" ? "czynny" : "zwolniony"} (zmień)
                  </button>
                )}
              </div>
              <dl className="mt-4 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <div className="flex justify-between gap-3">
                  <dt>
                    Wydatek{" "}
                    {vat === "czynny"
                      ? "(VAT odliczasz)"
                      : "z VAT (zwolniony z VAT)"}
                  </dt>
                  <dd className="whitespace-nowrap font-semibold">{zl(wydatek)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Mniej podatku i składki ({f.opis})</dt>
                  <dd className="whitespace-nowrap font-semibold text-emerald-700 dark:text-emerald-400">
                    −{zl(ulga)}
                  </dd>
                </div>
              </dl>
              <div className="mt-3 flex items-end justify-between border-t border-gray-200 pt-3 dark:border-gray-800">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Realny koszt
                </span>
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                  <Liczba v={realnie} />
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
                W uproszczeniu: skala do 120 000 zł dochodu, składka zdrowotna
                powyżej minimalnej. Wydatek do 10 000 zł netto wpisujesz w
                koszty od razu.{" "}
                {d.zRejestru && `Status VAT z wykazu MF: ${vat}.`}
              </p>
              <a
                href="#kontakt"
                onClick={() => zglosZdarzenie("jdg_cta")}
                className="btn-primary mt-4 inline-flex w-full justify-center"
              >
                Zamów tę stronę za {zl(cena)} netto
              </a>
            </div>
          </div>
          <style>{`@keyframes jdgPojaw{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}.jdgPojaw{animation:jdgPojaw .45s ease-out both}`}</style>
        </div>
      )}
    </div>
  );
}
