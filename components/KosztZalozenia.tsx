"use client";

import { useEffect, useRef, useState } from "react";
import { liczZus, zdrowotna, type Forma } from "@/lib/podatki/zus";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const ROK = 2027;

type Rodzaj = "jdg" | "spolka";
type Okres = "raz" | "mies" | "rok";
type Kat = "rejestracja" | "zus" | "ksiegowosc" | "klienci" | "inne";

const KATEGORIE: Record<Kat, { nazwa: string; kolor: string }> = {
  rejestracja: { nazwa: "Rejestracja i konto", kolor: "#64748b" },
  zus: { nazwa: "ZUS i zdrowotna", kolor: "#f43f5e" },
  ksiegowosc: { nazwa: "Księgowość i faktury", kolor: "#0ea5e9" },
  klienci: { nazwa: "Klienci: strona, domena, poczta", kolor: "#8b5cf6" },
  inne: { nazwa: "Sprzęt i formalności", kolor: "#f59e0b" },
};

type Pozycja = {
  id: string;
  nazwa: string;
  opis: string;
  kat: Kat;
  okres: Okres;
  warianty: { n: string; kwota: number }[];
  dom: number;
  wymagana?: boolean;
  wlaczona: boolean;
  dla?: Rodzaj;
};

const POZYCJE: Pozycja[] = [
  {
    id: "ceidg",
    nazwa: "Wpis do CEIDG",
    opis: "Wniosek online przez biznes.gov.pl, NIP i REGON tego samego dnia. W tym samym wniosku zgłaszasz się do ZUS i wybierasz formę opodatkowania.",
    kat: "rejestracja",
    okres: "raz",
    warianty: [{ n: "online", kwota: 0 }],
    dom: 0,
    wymagana: true,
    wlaczona: true,
    dla: "jdg",
  },
  {
    id: "krs",
    nazwa: "Rejestracja w KRS przez S24",
    opis: "Opłata sądowa 250 zł i ogłoszenie w Monitorze 100 zł. Umowa spółki na wzorcu, podpis profilem zaufanym.",
    kat: "rejestracja",
    okres: "raz",
    warianty: [{ n: "S24", kwota: 350 }],
    dom: 0,
    wymagana: true,
    wlaczona: true,
    dla: "spolka",
  },
  {
    id: "konto",
    nazwa: "Konto firmowe",
    opis: "Wiele banków daje konto bez opłat na 12–24 miesiące. Numer zgłaszasz do CEIDG, trafia na białą listę VAT.",
    kat: "rejestracja",
    okres: "mies",
    warianty: [
      { n: "bez opłat", kwota: 0 },
      { n: "płatne", kwota: 25 },
    ],
    dom: 0,
    wymagana: true,
    wlaczona: true,
  },
  {
    id: "ksiegowa",
    nazwa: "Księgowość",
    opis: "Ryczałt to najtańsza obsługa, książka przychodów drożej. Spółka z o.o. ma pełną księgowość.",
    kat: "ksiegowosc",
    okres: "mies",
    warianty: [
      { n: "sam w programie", kwota: 60 },
      { n: "biuro, ryczałt", kwota: 200 },
      { n: "biuro, KPiR", kwota: 320 },
    ],
    dom: 1,
    wymagana: true,
    wlaczona: true,
    dla: "jdg",
  },
  {
    id: "ksiegowa-sp",
    nazwa: "Pełna księgowość spółki",
    opis: "Biuro rachunkowe, do kilkudziesięciu dokumentów miesięcznie, z deklaracjami CIT i VAT.",
    kat: "ksiegowosc",
    okres: "mies",
    warianty: [
      { n: "mała spółka", kwota: 700 },
      { n: "z VAT i kadrami", kwota: 1200 },
    ],
    dom: 0,
    wymagana: true,
    wlaczona: true,
    dla: "spolka",
  },
  {
    id: "ksef",
    nazwa: "Program do faktur z KSeF",
    opis: "Od 2027 faktury dla firm wystawiasz w KSeF. Bezpłatna aplikacja Ministerstwa Finansów wystarczy na start.",
    kat: "ksiegowosc",
    okres: "mies",
    warianty: [
      { n: "aplikacja MF", kwota: 0 },
      { n: "płatny program", kwota: 35 },
    ],
    dom: 0,
    wymagana: true,
    wlaczona: true,
  },
  {
    id: "strona",
    nazwa: "Strona firmowa z formularzem",
    opis: "Do 5 podstron, formularz i kalendarz spotkań, gotowa w 2 dni, hosting w cenie. Koszt uzyskania przychodu.",
    kat: "klienci",
    okres: "raz",
    warianty: [
      { n: "landing", kwota: 490 },
      { n: "strona do 5 podstron", kwota: 1050 },
    ],
    dom: 1,
    wlaczona: true,
  },
  {
    id: "domena",
    nazwa: "Domena .pl",
    opis: "Na Twoje nazwisko albo firmę. Pierwszy rok często w promocji, potem ok. 100 zł rocznie.",
    kat: "klienci",
    okres: "rok",
    warianty: [{ n: "rok", kwota: 100 }],
    dom: 0,
    wlaczona: true,
  },
  {
    id: "poczta",
    nazwa: "Poczta w domenie",
    opis: "Adres imie@twojafirma.pl wygląda poważniej niż Gmail i rzadziej ląduje w spamie.",
    kat: "klienci",
    okres: "mies",
    warianty: [
      { n: "u rejestratora", kwota: 10 },
      { n: "Google lub Microsoft", kwota: 30 },
    ],
    dom: 0,
    wlaczona: true,
  },
  {
    id: "wizytowka",
    nazwa: "Profil Firmy w Google",
    opis: "Wizytówka w Mapach i wynikach wyszukiwania, bezpłatna. Link do strony i opinie klientów.",
    kat: "klienci",
    okres: "raz",
    warianty: [{ n: "bezpłatnie", kwota: 0 }],
    dom: 0,
    wlaczona: true,
  },
  {
    id: "kasa",
    nazwa: "Kasa fiskalna online",
    opis: "Potrzebna, gdy sprzedaż osobom prywatnym przekroczy 20 000 zł rocznie albo od razu przy części usług (np. fryzjer, mechanik, gastronomia). Ulga 90% ceny, do 700 zł.",
    kat: "inne",
    okres: "raz",
    warianty: [{ n: "po uldze", kwota: 1100 }],
    dom: 0,
    wlaczona: false,
  },
  {
    id: "podpis",
    nazwa: "Podpis kwalifikowany",
    opis: "Nie jest obowiązkowy, profil zaufany wystarczy do CEIDG, ZUS i KSeF. Przydaje się przy przetargach i umowach.",
    kat: "inne",
    okres: "raz",
    warianty: [{ n: "na 2 lata", kwota: 300 }],
    dom: 0,
    wlaczona: false,
  },
  {
    id: "oc",
    nazwa: "Ubezpieczenie OC firmy",
    opis: "Obowiązkowe tylko w niektórych zawodach. Przy usługach dla firm często wymagane w umowie.",
    kat: "inne",
    okres: "rok",
    warianty: [{ n: "rok", kwota: 450 }],
    dom: 0,
    wlaczona: false,
  },
  {
    id: "adres",
    nazwa: "Wirtualne biuro",
    opis: "Adres firmy inny niż domowy, odbiór i skan korespondencji.",
    kat: "inne",
    okres: "mies",
    warianty: [{ n: "adres i poczta", kwota: 90 }],
    dom: 0,
    wlaczona: false,
  },
  {
    id: "pieczatka",
    nazwa: "Pieczątka",
    opis: "Prawo jej nie wymaga, ale część urzędów i kontrahentów o nią prosi.",
    kat: "inne",
    okres: "raz",
    warianty: [{ n: "z danymi firmy", kwota: 60 }],
    dom: 0,
    wlaczona: false,
  },
];

const FORMY: { v: Forma; nazwa: string }[] = [
  { v: "skala", nazwa: "Skala" },
  { v: "liniowy", nazwa: "Liniowy" },
  { v: "ryczalt", nazwa: "Ryczałt" },
];

const PROGI_RYCZALTU = [
  { n: "do 60 tys. zł", przychod: 60_000 },
  { n: "do 300 tys. zł", przychod: 300_000 },
  { n: "powyżej 300 tys. zł", przychod: 300_001 },
];

const OKRES_TXT: Record<Okres, string> = {
  raz: "jednorazowo",
  mies: "mies.",
  rok: "rocznie",
};

const zl = (v: number) =>
  Math.round(v).toLocaleString("pl-PL", { maximumFractionDigits: 0 }) + " zł";

const zus = (wariant: "preferencyjny" | "duzy") =>
  liczZus({
    rok: ROK,
    wariant,
    chorobowa: false,
    forma: "skala",
    dochodMies: 0,
    przychodRoczny: 0,
    dochodPoprzedni: 0,
    dniPoprzedni: 365,
  }).spoleczne;

function useTween(cel: number) {
  const [v, setV] = useState(cel);
  const od = useRef(cel);
  useEffect(() => {
    const start = od.current;
    if (
      start === cel ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      od.current = cel;
      setV(cel);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 600);
      const x = start + (cel - start) * (1 - Math.pow(1 - p, 3));
      od.current = x;
      setV(x);
      if (p < 1) raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [cel]);
  return v;
}

function Liczba({ v, className }: { v: number; className?: string }) {
  const x = useTween(v);
  return <span className={className}>{zl(x)}</span>;
}

export default function KosztZalozenia() {
  const [rodzaj, setRodzaj] = useState<Rodzaj>("jdg");
  const [forma, setForma] = useState<Forma>("ryczalt");
  const [prog, setProg] = useState(0);
  const [pierwsza, setPierwsza] = useState(true);
  const [jedyny, setJedyny] = useState(true);
  const [wl, setWl] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(POZYCJE.map((p) => [p.id, p.wlaczona])),
  );
  const [war, setWar] = useState<Record<string, number>>(() =>
    Object.fromEntries(POZYCJE.map((p) => [p.id, p.dom])),
  );
  const [podswietl, setPodswietl] = useState<Kat | null>(null);
  const ruszyl = useRef(false);

  const ruch = () => {
    if (ruszyl.current) return;
    ruszyl.current = true;
    zglosZdarzenie("narzedzie_start");
  };

  const widoczne = POZYCJE.filter((p) => !p.dla || p.dla === rodzaj);
  const aktywne = widoczne.filter((p) => p.wymagana || wl[p.id]);
  const kwota = (p: Pozycja) => p.warianty[war[p.id]]?.kwota ?? 0;

  const zdrow =
    rodzaj === "spolka"
      ? zdrowotna(ROK, "skala", 0, 0).kwota
      : zdrowotna(ROK, forma, 0, PROGI_RYCZALTU[prog].przychod).kwota;
  const pref = zus("preferencyjny");
  const duzy = zus("duzy");

  let zusMies1 = 0;
  let zusRok = 0;
  let zusBezUlg = 0;
  let zusOpis = "";
  if (rodzaj === "spolka") {
    zusMies1 = jedyny ? duzy + zdrow : 0;
    zusRok = zusMies1 * 12;
    zusOpis = jedyny
      ? "Jedyny wspólnik płaci duży ZUS od pierwszego dnia, bez ulg."
      : "Wspólnik spółki z kilkoma wspólnikami nie płaci ZUS z tytułu udziałów.";
  } else if (pierwsza) {
    zusMies1 = zdrow;
    zusRok = 6 * zdrow + 6 * (pref + zdrow);
    zusBezUlg = 12 * (duzy + zdrow) - zusRok;
    zusOpis = `Miesiące 1–6 ulga na start: tylko zdrowotna. Od 7. miesiąca preferencyjny ZUS ${zl(pref)} plus zdrowotna.`;
  } else {
    zusMies1 = duzy + zdrow;
    zusRok = 12 * zusMies1;
    zusOpis = "Bez ulgi na start płacisz duży ZUS od pierwszego miesiąca.";
  }

  const naStart = aktywne
    .filter((p) => p.okres === "raz")
    .reduce((a, p) => a + kwota(p), 0);
  const miesiecznie =
    aktywne
      .filter((p) => p.okres === "mies")
      .reduce((a, p) => a + kwota(p), 0) + zusMies1;

  const katRok: Record<Kat, number> = {
    rejestracja: 0,
    zus: zusRok,
    ksiegowosc: 0,
    klienci: 0,
    inne: 0,
  };
  for (const p of aktywne) {
    const k = kwota(p);
    katRok[p.kat] += p.okres === "mies" ? k * 12 : k;
  }
  const rokRazem = Object.values(katRok).reduce((a, b) => a + b, 0);
  const strona = aktywne.find((p) => p.id === "strona");
  const udzialStrony = strona && rokRazem > 0 ? kwota(strona) / rokRazem : 0;

  const przycisk = (aktywny: boolean) =>
    `rounded-lg border px-3.5 py-2 text-sm transition-colors ${
      aktywny
        ? "border-accent bg-accent text-white"
        : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-accent"
    }`;

  return (
    <div
      className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
      onClick={ruch}
      onInput={ruch}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["jdg", "Jednoosobowa działalność"],
              ["spolka", "Spółka z o.o."],
            ] as const
          ).map(([v, n]) => (
            <button
              key={v}
              type="button"
              onClick={() => setRodzaj(v)}
              aria-pressed={rodzaj === v}
              className={przycisk(rodzaj === v)}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 space-y-3">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            ZUS i zdrowotna
          </p>
          {rodzaj === "jdg" ? (
            <>
              <div className="flex flex-wrap gap-2">
                {FORMY.map((f) => (
                  <button
                    key={f.v}
                    type="button"
                    onClick={() => setForma(f.v)}
                    aria-pressed={forma === f.v}
                    className={przycisk(forma === f.v)}
                  >
                    {f.nazwa}
                  </button>
                ))}
              </div>
              {forma === "ryczalt" && (
                <label className="block text-sm text-gray-700 dark:text-gray-300">
                  Przychód w roku
                  <select
                    className="mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm"
                    value={prog}
                    onChange={(e) => setProg(Number(e.target.value))}
                  >
                    {PROGI_RYCZALTU.map((p, i) => (
                      <option key={p.n} value={i}>
                        {p.n}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  checked={pierwsza}
                  onChange={(e) => setPierwsza(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-accent"
                />
                <span>
                  Pierwsza firma od 5 lat i nie pracuję dla byłego pracodawcy
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    Daje ulgę na start i preferencyjny ZUS.
                  </span>
                </span>
              </label>
            </>
          ) : (
            <label className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={jedyny}
                onChange={(e) => setJedyny(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
              Jestem jedynym wspólnikiem
            </label>
          )}
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {zusOpis} Zdrowotna od {zl(zdrow)} miesięcznie
            {rodzaj === "jdg" && forma !== "ryczalt"
              ? ", przy wyższym dochodzie więcej"
              : ""}
            .
          </p>
        </div>

        <ul className="divide-y divide-gray-200 dark:divide-gray-800 rounded-xl border border-gray-200 dark:border-gray-800">
          {widoczne.map((p) => {
            const on = p.wymagana || wl[p.id];
            const k = KATEGORIE[p.kat];
            return (
              <li
                key={p.id}
                className={`p-4 transition-opacity ${on ? "" : "opacity-60"} ${
                  podswietl && podswietl !== p.kat ? "lg:opacity-40" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={on}
                    disabled={p.wymagana}
                    onChange={(e) =>
                      setWl((s) => ({ ...s, [p.id]: e.target.checked }))
                    }
                    aria-label={p.nazwa}
                    className="mt-1 h-4 w-4 accent-accent disabled:opacity-50"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-medium text-gray-900 dark:text-white">
                        <span
                          className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                          style={{ background: k.kolor }}
                        />
                        {p.nazwa}
                      </p>
                      <p className="shrink-0 text-sm tabular-nums text-gray-900 dark:text-white">
                        {kwota(p) === 0 ? "0 zł" : zl(kwota(p))}
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {" "}
                          {OKRES_TXT[p.okres]}
                        </span>
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {p.opis}
                    </p>
                    {p.warianty.length > 1 && on && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {p.warianty.map((w, i) => (
                          <button
                            key={w.n}
                            type="button"
                            onClick={() => setWar((s) => ({ ...s, [p.id]: i }))}
                            aria-pressed={war[p.id] === i}
                            className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                              war[p.id] === i
                                ? "border-accent bg-accent/10 text-accent"
                                : "border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-accent"
                            }`}
                          >
                            {w.n}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:sticky lg:top-24 self-start rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-gray-50/60 dark:bg-gray-900/40 p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Na start</p>
            <Liczba
              v={naStart}
              className="mt-1 block text-3xl font-semibold text-gray-900 dark:text-white tabular-nums"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              jednorazowo
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Co miesiąc
            </p>
            <Liczba
              v={miesiecznie}
              className="mt-1 block text-3xl font-semibold text-gray-900 dark:text-white tabular-nums"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              w pierwszym miesiącu, z ZUS
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Pierwszy rok razem
            </p>
            <Liczba
              v={rokRazem}
              className="text-lg font-semibold text-gray-900 dark:text-white tabular-nums"
            />
          </div>
          <div
            className="mt-2 flex h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800"
            role="img"
            aria-label="Struktura kosztów pierwszego roku"
          >
            {(Object.keys(KATEGORIE) as Kat[]).map((k) => (
              <span
                key={k}
                className="h-full transition-[width,opacity] duration-500 ease-out"
                style={{
                  width: `${rokRazem > 0 ? (katRok[k] / rokRazem) * 100 : 0}%`,
                  background: KATEGORIE[k].kolor,
                  opacity: podswietl && podswietl !== k ? 0.3 : 1,
                }}
              />
            ))}
          </div>
          <ul className="mt-3 space-y-1">
            {(Object.keys(KATEGORIE) as Kat[])
              .filter((k) => katRok[k] > 0)
              .map((k) => (
                <li
                  key={k}
                  onMouseEnter={() => setPodswietl(k)}
                  onMouseLeave={() => setPodswietl(null)}
                  className="flex items-center justify-between gap-3 rounded-md px-1.5 py-0.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-800/60"
                >
                  <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: KATEGORIE[k].kolor }}
                    />
                    {KATEGORIE[k].nazwa}
                  </span>
                  <span className="tabular-nums text-gray-900 dark:text-white">
                    {zl(katRok[k])}
                    <span className="ml-1.5 text-xs text-gray-500 dark:text-gray-400">
                      {Math.round((katRok[k] / rokRazem) * 100)}%
                    </span>
                  </span>
                </li>
              ))}
          </ul>
        </div>

        {zusBezUlg > 0 && (
          <p className="mt-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 px-3 py-2 text-sm text-emerald-800 dark:text-emerald-300">
            Ulga na start i preferencyjny ZUS oszczędzają Ci w pierwszym roku{" "}
            <strong className="tabular-nums">{zl(zusBezUlg)}</strong>.
          </p>
        )}
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Kwoty netto według stawek na {ROK} rok. Bez podatku dochodowego, który
          zależy od zarobków: policzysz go w kalkulatorze kosztów prowadzenia
          JDG.
        </p>

        <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {strona
              ? `Strona to ${Math.max(1, Math.round(udzialStrony * 100))}% kosztów pierwszego roku i to ona przyprowadza klientów.`
              : `Bez strony klient, który szuka Cię w Google, trafi do konkurencji. A ${zl(miesiecznie)} miesięcznie musisz zarobić od pierwszego dnia.`}
          </p>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            Strona do 5 podstron z formularzem w 2 dni: 1 050 zł netto
            jednorazowo, hosting w cenie.
          </p>
          <a
            href="/strony-www?utm_source=narzedzie&utm_campaign=koszt-zalozenia"
            onClick={() => zglosZdarzenie("klik_po_wyniku")}
            className="btn-primary mt-3 inline-block text-sm"
          >
            Zobacz, jak wyglądałaby Twoja strona
          </a>
        </div>
      </div>
    </div>
  );
}
