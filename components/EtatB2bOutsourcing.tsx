"use client";

import Link from "next/link";
import FormularzKrotki from "@/components/FormularzKrotki";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import {
  DOMYSLNE,
  GRANICE,
  UTRATA_WYDAJNOSCI,
  kosztPrzyGodzinach,
  licz,
  sprawdz,
  type FormaB2b,
  type Skladniki,
  type Wejscie,
  type Wynik,
} from "@/lib/narzedzia-fl/etat-b2b-outsourcing";
import {
  ETYKIETA,
  KARTA,
  POLE,
  PoleLiczba,
  PrzyciskiWyniku,
  Zalozenia,
  Zl,
  czytajZAdresu,
  fmtLiczba,
  fmtZl,
  fmtZl2,
  parsujLiczbe,
  zapiszWAdresie,
} from "@/components/narzedzia-fl/wspolne";

type KluczLiczby = keyof typeof GRANICE;
type Pola = Record<KluczLiczby, string>;

const tekstyDomyslne = (): Pola => {
  const p = {} as Pola;
  (Object.keys(GRANICE) as KluczLiczby[]).forEach((k) => {
    p[k] = String(DOMYSLNE[k]).replace(".", ",");
  });
  return p;
};

const SEGMENTY: {
  klucz:
    | "wynagrodzenie"
    | "skladki"
    | "sprzet"
    | "rekrutacja"
    | "wdrozenie"
    | "koordynacja";
  nazwa: string;
  klasa: string;
  kropka: string;
}[] = [
  {
    klucz: "wynagrodzenie",
    nazwa: "Wynagrodzenie lub stawka",
    klasa: "fill-indigo-600 dark:fill-indigo-400",
    kropka: "bg-indigo-600 dark:bg-indigo-400",
  },
  {
    klucz: "skladki",
    nazwa: "Składki, FP, FGŚP, PPK",
    klasa: "fill-amber-500",
    kropka: "bg-amber-500",
  },
  {
    klucz: "sprzet",
    nazwa: "Sprzęt, licencje, miejsce",
    klasa: "fill-teal-500",
    kropka: "bg-teal-500",
  },
  {
    klucz: "rekrutacja",
    nazwa: "Rekrutacja",
    klasa: "fill-rose-400",
    kropka: "bg-rose-400",
  },
  {
    klucz: "wdrozenie",
    nazwa: "Wdrożenie (utracona wydajność)",
    klasa: "fill-slate-400",
    kropka: "bg-slate-400",
  },
  {
    klucz: "koordynacja",
    nazwa: "Koordynacja po Twojej stronie",
    klasa: "fill-sky-500",
    kropka: "bg-sky-500",
  },
];

const wartoscSegmentu = (
  s: Skladniki,
  k: (typeof SEGMENTY)[number]["klucz"],
) => (k === "skladki" ? s.skladki + s.ppk : s[k]);

const NAZWY_FORM = { etat: "Etat", b2b: "B2B", out: "Outsourcing" } as const;

function skladujWejscie(pola: Pola, ppk: boolean, forma: FormaB2b): Wejscie {
  const w = { ...DOMYSLNE, ppk, b2bForma: forma } as Wejscie;
  (Object.keys(GRANICE) as KluczLiczby[]).forEach((k) => {
    (w as unknown as Record<string, number>)[k] = parsujLiczbe(pola[k]);
  });
  return w;
}

/* ---------- Wykres 1: słupki skumulowane ---------- */

function WykresSlupkowy({ wynik, rok }: { wynik: Wynik; rok: 1 | 2 }) {
  const formy = ["etat", "b2b", "out"] as const;
  const dane = formy.map((f) => {
    const sc = wynik[f];
    const skl = rok === 1 ? sc.rok1 : sc.rok2;
    return { f, skl, suma: rok === 1 ? sc.suma1 : sc.suma2 };
  });
  const maks = Math.max(...dane.map((d) => d.suma), 1);
  const W = 600;
  const H = 300;
  const gora = 34;
  const dol = 40;
  const wys = H - gora - dol;
  const szer = 120;
  const x0 = 60;
  const odstep = (W - 2 * x0 - 3 * szer) / 2;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Wykres słupkowy kosztu całkowitego dla firmy, ${rok === 1 ? "pierwszy rok" : "każdy kolejny rok"}: ${dane
        .map((d) => `${NAZWY_FORM[d.f]} ${fmtZl(d.suma)}`)
        .join(", ")}`}
      className="h-auto w-full"
    >
      <line
        x1={20}
        x2={W - 20}
        y1={H - dol}
        y2={H - dol}
        className="stroke-gray-300 dark:stroke-gray-700"
      />
      {dane.map((d, i) => {
        const x = x0 + i * (szer + odstep);
        let y = H - dol;
        return (
          <g key={d.f}>
            {SEGMENTY.map((seg) => {
              const v = wartoscSegmentu(d.skl, seg.klucz);
              const h = (v / maks) * wys;
              y -= h;
              return (
                <rect
                  key={seg.klucz}
                  x={x}
                  width={szer}
                  y={y}
                  height={Math.max(0, h)}
                  rx={2}
                  className={`${seg.klasa} motion-safe:transition-[y,height] motion-safe:duration-500`}
                >
                  <title>{`${seg.nazwa}: ${fmtZl(v)}`}</title>
                </rect>
              );
            })}
            <text
              x={x + szer / 2}
              y={y - 8}
              textAnchor="middle"
              className="fill-gray-900 text-[15px] font-bold dark:fill-white"
              style={{ transition: "none" }}
            >
              {fmtZl(d.suma)}
            </text>
            <text
              x={x + szer / 2}
              y={H - 14}
              textAnchor="middle"
              className="fill-gray-700 text-[14px] dark:fill-gray-300"
            >
              {NAZWY_FORM[d.f]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Wykres 2: koszt a liczba godzin, z uchwytem ---------- */

function WykresGodzin({
  w,
  wynik,
  godziny,
  ustawGodziny,
}: {
  w: Wejscie;
  wynik: Wynik;
  godziny: number;
  ustawGodziny: (h: number) => void;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const przeciaga = useRef(false);
  const W = 600;
  const H = 300;
  const lewy = 64;
  const prawy = 16;
  const gora = 16;
  const dol = 40;
  const MAKS_H = 250;
  const punkty = useMemo(() => {
    const out: { h: number; etat: number; b2b: number; out: number }[] = [];
    for (let h = 0; h <= MAKS_H; h += 10) {
      out.push({ h, ...kosztPrzyGodzinach(w, wynik, Math.max(h, 0.0001)) });
    }
    return out;
  }, [w, wynik]);
  const maksKoszt = Math.max(
    ...punkty.map((p) => Math.max(p.etat, p.b2b, p.out)),
    1,
  );
  const x = (h: number) => lewy + (h / MAKS_H) * (W - lewy - prawy);
  const y = (k: number) => gora + (1 - k / maksKoszt) * (H - gora - dol);
  const sciezka = (f: "etat" | "b2b" | "out") =>
    punkty
      .map(
        (p, i) => `${i ? "L" : "M"}${x(p.h).toFixed(1)} ${y(p[f]).toFixed(1)}`,
      )
      .join(" ");
  const tu = kosztPrzyGodzinach(w, wynik, godziny);
  const przeciecie = wynik.progEtatVsOut;

  const ustawZKursora = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const h = ((px - lewy) / (W - lewy - prawy)) * MAKS_H;
    ustawGodziny(Math.min(250, Math.max(1, Math.round(h))));
  };

  const linie: { f: "etat" | "b2b" | "out"; klasa: string; nazwa: string }[] = [
    {
      f: "etat",
      klasa: "stroke-indigo-600 dark:stroke-indigo-400",
      nazwa: "Etat",
    },
    { f: "b2b", klasa: "stroke-teal-600 dark:stroke-teal-400", nazwa: "B2B" },
    {
      f: "out",
      klasa: "stroke-amber-600 dark:stroke-amber-400",
      nazwa: "Outsourcing",
    },
  ];
  const tickiY = [0, 0.25, 0.5, 0.75, 1];
  const tickiX = [0, 50, 100, 150, 200, 250];
  const pojemnoscEtat = Math.min(MAKS_H, wynik.etat.pojemnoscMies);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Wykres rocznego kosztu w zależności od godzin miesięcznie. Przy ${godziny} godzinach: etat ${fmtZl(tu.etat)}, B2B ${fmtZl(tu.b2b)}, outsourcing ${fmtZl(tu.out)}.`}
      className="h-auto w-full cursor-ew-resize select-none"
      style={{ touchAction: "pan-y" }}
      onPointerDown={(e) => {
        przeciaga.current = true;
        (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
        ustawZKursora(e);
      }}
      onPointerMove={(e) => {
        if (przeciaga.current) ustawZKursora(e);
      }}
      onPointerUp={() => {
        przeciaga.current = false;
      }}
      onPointerCancel={() => {
        przeciaga.current = false;
      }}
    >
      {tickiY.map((t) => (
        <g key={t}>
          <line
            x1={lewy}
            x2={W - prawy}
            y1={y(t * maksKoszt)}
            y2={y(t * maksKoszt)}
            className="stroke-gray-200 dark:stroke-gray-800"
          />
          <text
            x={lewy - 8}
            y={y(t * maksKoszt) + 4}
            textAnchor="end"
            className="fill-gray-500 text-[11px] dark:fill-gray-400"
          >
            {fmtLiczba((t * maksKoszt) / 1000)} tys.
          </text>
        </g>
      ))}
      {tickiX.map((t) => (
        <text
          key={t}
          x={x(t)}
          y={H - 20}
          textAnchor="middle"
          className="fill-gray-500 text-[11px] dark:fill-gray-400"
        >
          {t}
        </text>
      ))}
      <text
        x={(lewy + W - prawy) / 2}
        y={H - 4}
        textAnchor="middle"
        className="fill-gray-600 text-[12px] dark:fill-gray-300"
      >
        godzin pracy miesięcznie
      </text>
      <line
        x1={x(pojemnoscEtat)}
        x2={x(pojemnoscEtat)}
        y1={gora}
        y2={H - dol}
        strokeDasharray="3 4"
        className="stroke-gray-400 dark:stroke-gray-600"
      />
      <text
        x={x(pojemnoscEtat) + 4}
        y={gora + 10}
        className="fill-gray-500 text-[10px] dark:fill-gray-400"
      >
        limit jednego etatu
      </text>
      {linie.map((l) => (
        <path
          key={l.f}
          d={sciezka(l.f)}
          fill="none"
          strokeWidth={2.5}
          strokeLinejoin="round"
          className={l.klasa}
        />
      ))}
      {przeciecie !== null && przeciecie > 0 && przeciecie <= MAKS_H && (
        <g>
          <circle
            cx={x(przeciecie)}
            cy={y(wynik.etat.suma2)}
            r={6}
            className="fill-white stroke-gray-900 dark:fill-gray-950 dark:stroke-white"
            strokeWidth={2}
          />
          <text
            x={x(przeciecie)}
            y={y(wynik.etat.suma2) - 12}
            textAnchor="middle"
            className="fill-gray-900 text-[11px] font-semibold dark:fill-white"
          >
            od ok. {fmtLiczba(przeciecie)} h etat tańszy od outsourcingu
          </text>
        </g>
      )}
      <line
        x1={x(godziny)}
        x2={x(godziny)}
        y1={gora}
        y2={H - dol}
        strokeWidth={2}
        className="stroke-gray-900 dark:stroke-white"
      />
      {linie.map((l) => (
        <circle
          key={l.f}
          cx={x(godziny)}
          cy={y(tu[l.f])}
          r={5}
          className={`${l.klasa.replace("stroke-", "fill-")} stroke-white dark:stroke-gray-950`}
          strokeWidth={2}
        />
      ))}
      <rect
        x={x(godziny) - 18}
        y={H - dol - 2}
        width={36}
        height={22}
        rx={6}
        className="fill-gray-900 dark:fill-white"
      />
      <text
        x={x(godziny)}
        y={H - dol + 13}
        textAnchor="middle"
        className="fill-white text-[12px] font-bold dark:fill-gray-900"
      >
        {godziny}
      </text>
    </svg>
  );
}

/* ---------- Główny komponent ---------- */

export default function EtatB2bOutsourcing() {
  const [pola, setPola] = useState<Pola>(tekstyDomyslne);
  const [ppk, setPpk] = useState(DOMYSLNE.ppk);
  const [forma, setForma] = useState<FormaB2b>(DOMYSLNE.b2bForma);
  const [rok, setRok] = useState<1 | 2>(1);
  const pierwszy = useRef(true);

  useEffect(() => {
    const q = czytajZAdresu();
    const nowe = tekstyDomyslne();
    let zmiana = false;
    (Object.keys(GRANICE) as KluczLiczby[]).forEach((k) => {
      const v = q.get(k);
      if (v !== null && /^[\d.,]{1,12}$/.test(v)) {
        nowe[k] = v;
        zmiana = true;
      }
    });
    if (zmiana) setPola(nowe);
    if (q.get("ppk") === "1") setPpk(true);
    if (q.get("forma") === "ryczalt") setForma("ryczalt");
  }, []);

  useEffect(() => {
    if (pierwszy.current) {
      pierwszy.current = false;
      return;
    }
    const id = setTimeout(() => {
      const pary: Record<string, string | null> = {};
      (Object.keys(GRANICE) as KluczLiczby[]).forEach((k) => {
        pary[k] =
          parsujLiczbe(pola[k]) === DOMYSLNE[k]
            ? null
            : pola[k].replace(",", ".");
      });
      pary.ppk = ppk ? "1" : null;
      pary.forma = forma === "ryczalt" ? "ryczalt" : null;
      zapiszWAdresie(pary);
    }, 400);
    return () => clearTimeout(id);
  }, [pola, ppk, forma]);

  const w = useMemo(() => skladujWejscie(pola, ppk, forma), [pola, ppk, forma]);
  const bledy = useMemo(() => sprawdz(w), [w]);
  const ostatni = useRef<{ w: Wejscie; wynik: Wynik } | null>(null);
  const biezacy = useMemo(() => {
    if (bledy.length === 0) {
      const wynik = licz(w);
      ostatni.current = { w, wynik };
      return { w, wynik, nieaktualny: false };
    }
    if (ostatni.current) return { ...ostatni.current, nieaktualny: true };
    const wynik = licz(DOMYSLNE);
    return { w: DOMYSLNE, wynik, nieaktualny: true };
  }, [w, bledy]);
  const { wynik } = biezacy;
  const wz = biezacy.w;

  const blad = (k: KluczLiczby): string | null => {
    const v = parsujLiczbe(pola[k]);
    if (!Number.isFinite(v)) return "Wpisz liczbę, na przykład 120 lub 12,5.";
    const g = GRANICE[k];
    if (v < g.min || v > g.max) return `Dozwolone od ${g.min} do ${g.max}.`;
    return null;
  };
  const ustaw = (k: KluczLiczby) => (v: string) =>
    setPola((p) => ({ ...p, [k]: v }));
  const pole = (
    k: KluczLiczby,
    etykieta: string,
    jednostka?: string,
    podpowiedz?: string,
  ) => (
    <PoleLiczba
      key={k}
      id={`eb-${k}`}
      etykieta={etykieta}
      wartosc={pola[k]}
      onZmiana={ustaw(k)}
      jednostka={jednostka}
      podpowiedz={podpowiedz}
      blad={blad(k)}
    />
  );

  const godzinyLiczba = Number.isFinite(w.godziny)
    ? Math.min(250, Math.max(1, Math.round(w.godziny)))
    : Math.round(wz.godziny);

  const naj = wynik.najtanszyKolejne;
  const drugiNaj = (["etat", "b2b", "out"] as const)
    .filter((f) => f !== naj)
    .sort((a, b) => wynik[a].suma2 - wynik[b].suma2)[0];
  const roznica = wynik[drugiNaj].suma2 - wynik[naj].suma2;

  const zalozenia: [string, string][] = [
    [
      "Przepisy",
      "2026 (ZUS, FP, FGŚP, limit 30-krotności, PIT, zdrowotna z lib. stawek fluxlab.pl)",
    ],
    [
      "Składki pracodawcy",
      `emerytalna 9,76%, rentowa 6,5%, wypadkowa ${fmtLiczba(wz.wypadkowa, 2)}%, FP ${fmtLiczba(wz.fp, 2)}%, FGŚP ${fmtLiczba(wz.fgsp, 2)}%`,
    ],
    [
      "PPK pracodawcy",
      wz.ppk ? `${fmtLiczba(wz.ppkStawka, 2)}% wynagrodzenia` : "wyłączone",
    ],
    [
      "Dni robocze, urlop, choroba",
      `${wz.dniRobocze}, ${wz.urlop}, ${wz.choroba}`,
    ],
    [
      "Sprzęt",
      `${fmtZl(wz.sprzetJednorazowo)} jednorazowo, ${fmtZl(wz.sprzetMiesiecznie)} miesięcznie (tylko etat)`,
    ],
    [
      "Rekrutacja",
      `etat ${fmtZl(wz.rekrutacjaEtat)}, B2B ${fmtZl(wz.rekrutacjaB2b)}`,
    ],
    [
      "Wdrożenie (miesiące na połowie wydajności)",
      `etat ${fmtLiczba(wz.wdrozenieEtat, 1)}, B2B ${fmtLiczba(wz.wdrozenieB2b, 1)}, outsourcing ${fmtLiczba(wz.wdrozenieOut, 1)}`,
    ],
    [
      "Stawki godzinowe netto",
      `B2B ${fmtZl(wz.b2bStawka)}, outsourcing ${fmtZl(wz.outStawka)} plus ${fmtLiczba(wz.narzutOut, 1)}% koordynacji`,
    ],
    [
      "Podatki B2B (dla netto specjalisty)",
      wz.b2bForma === "liniowy"
        ? `liniowy 19%, koszty ${fmtZl(wz.b2bKoszty)} miesięcznie, duży ZUS bez chorobowego`
        : `ryczałt ${fmtLiczba(wz.b2bRyczalt, 1)}%, koszty ${fmtZl(wz.b2bKoszty)} miesięcznie, duży ZUS bez chorobowego`,
    ],
  ];

  const tekstWyniku = () =>
    [
      `Etat, B2B czy outsourcing: koszt dla firmy (przepisy 2026, wynik orientacyjny)`,
      `Potrzebne godziny: ${fmtLiczba(wz.godziny)} miesięcznie`,
      ...(["etat", "b2b", "out"] as const).map(
        (f) =>
          `${NAZWY_FORM[f]}: w 1. roku ${fmtZl(wynik[f].suma1)}, w kolejnych ${fmtZl(wynik[f].suma2)} rocznie, przez 3 lata ${fmtZl(wynik[f].suma3Lata)}, ${fmtZl2(wynik[f].kosztGodziny)} za godzinę`,
      ),
      `Na rękę specjalisty: etat ${fmtZl(wynik.nettoEtatMies)} miesięcznie, B2B ${fmtZl(wynik.nettoB2bMies)} miesięcznie`,
      "Założenia: " + zalozenia.map(([a, b]) => `${a}: ${b}`).join("; "),
      typeof window !== "undefined" ? window.location.href : "",
    ].join("\n");

  return (
    <div className={`${KARTA} p-5 md:p-8 print:border-0 print:p-0`}>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Etat, B2B czy outsourcing: ile naprawdę kosztuje firmę
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 print:hidden">
        Wpisz wynagrodzenie na etacie, stawki godzinowe i ile godzin pracy
        potrzebujesz. Wynik od razu pokazuje koszt pierwszego roku, kolejnych
        lat i jednej godziny. Wszystkie założenia możesz zmienić.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 print:hidden">
        {pole("brutto", "Wynagrodzenie brutto na etacie", "zł/mies.")}
        <div>
          <PoleLiczba
            id="eb-godziny"
            etykieta="Godziny pracy miesięcznie"
            wartosc={pola.godziny}
            onZmiana={ustaw("godziny")}
            jednostka="h/mies."
            blad={blad("godziny")}
          />
          <input
            type="range"
            min={10}
            max={250}
            step={1}
            value={godzinyLiczba}
            onChange={(e) => ustaw("godziny")(e.target.value)}
            aria-label="Godziny pracy miesięcznie, suwak"
            className="mt-2 h-10 w-full accent-indigo-600"
          />
        </div>
        {pole("b2bStawka", "Stawka B2B netto", "zł/h")}
        {pole("outStawka", "Stawka outsourcingu netto", "zł/h")}
      </div>

      <div className="mt-4 print:hidden">
        <Zalozenia tytul="Założenia: składki, urlop, rekrutacja, sprzęt, wdrożenie">
          <div className="space-y-6">
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 dark:text-white">
                Etat
              </legend>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {pole(
                  "dniRobocze",
                  "Dni robocze w roku",
                  "dni",
                  "Rok 2026: 251 dni wymiaru czasu pracy.",
                )}
                {pole("urlop", "Dni urlopu", "dni", "Płatny, ale bez pracy.")}
                {pole(
                  "choroba",
                  "Dni choroby",
                  "dni",
                  "Wynagrodzenie chorobowe zastępuje pensję, tracisz godziny.",
                )}
                {pole(
                  "wypadkowa",
                  "Składka wypadkowa",
                  "%",
                  "Stawka podstawowa 1,67%. Twoja zależy od branży i liczby ubezpieczonych.",
                )}
                {pole(
                  "fp",
                  "Fundusz Pracy",
                  "%",
                  "Orientacyjnie 2,45%, nie dotyczy pensji poniżej minimalnej.",
                )}
                {pole(
                  "fgsp",
                  "FGŚP",
                  "%",
                  "Orientacyjnie 0,10%, nie dotyczy pensji poniżej minimalnej.",
                )}
                <div>
                  <span className={ETYKIETA}>PPK pracodawcy</span>
                  <label className="mt-1.5 flex min-h-11 items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <input
                      type="checkbox"
                      className="h-5 w-5"
                      checked={ppk}
                      onChange={(e) => setPpk(e.target.checked)}
                    />
                    Doliczaj wpłatę pracodawcy
                  </label>
                </div>
                {ppk &&
                  pole(
                    "ppkStawka",
                    "Wpłata pracodawcy do PPK",
                    "%",
                    "Podstawowa 1,5%, może być wyższa.",
                  )}
                {pole(
                  "sprzetMiesiecznie",
                  "Sprzęt, licencje, miejsce miesięcznie",
                  "zł",
                )}
                {pole(
                  "sprzetJednorazowo",
                  "Sprzęt jednorazowo",
                  "zł",
                  "Liczony w pierwszym roku.",
                )}
                {pole(
                  "rekrutacjaEtat",
                  "Rekrutacja na etat",
                  "zł",
                  "Ogłoszenia, agencja, czas rozmów. Wpisz swoją kwotę.",
                )}
                {pole(
                  "wdrozenieEtat",
                  "Wdrożenie na etacie",
                  "mies.",
                  "Tyle miesięcy osoba pracuje na połowie wydajności.",
                )}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 dark:text-white">
                B2B
              </legend>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {pole(
                  "b2bNieobecnosci",
                  "Dni nieobecności wykonawcy",
                  "dni",
                  "Urlop i choroba, których nie opłacasz.",
                )}
                {pole("rekrutacjaB2b", "Pozyskanie wykonawcy", "zł")}
                {pole("wdrozenieB2b", "Wdrożenie wykonawcy", "mies.")}
                <div>
                  <label htmlFor="eb-forma" className={ETYKIETA}>
                    Podatek wykonawcy (do liczenia netto)
                  </label>
                  <select
                    id="eb-forma"
                    value={forma}
                    onChange={(e) => setForma(e.target.value as FormaB2b)}
                    className={`${POLE} mt-1.5`}
                  >
                    <option value="liniowy">Liniowy 19%</option>
                    <option value="ryczalt">Ryczałt</option>
                  </select>
                </div>
                {pole(
                  "b2bKoszty",
                  "Koszty działalności wykonawcy",
                  "zł/mies.",
                  "Księgowość, sprzęt, ubezpieczenie.",
                )}
                {forma === "ryczalt" &&
                  pole(
                    "b2bRyczalt",
                    "Stawka ryczałtu",
                    "%",
                    "Programowanie i doradztwo IT: 12%.",
                  )}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 dark:text-white">
                Outsourcing
              </legend>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {pole(
                  "narzutOut",
                  "Koszt koordynacji po Twojej stronie",
                  "%",
                  "Czas na briefy, odbiory i spotkania, jako procent stawek.",
                )}
                {pole("wdrozenieOut", "Wdrożenie zespołu", "mies.")}
              </div>
            </fieldset>
          </div>
        </Zalozenia>
      </div>

      {/* Wynik */}
      <div className="mt-6">
        {bledy.length > 0 && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
          >
            <p className="font-semibold">
              Popraw dane, a wynik się odświeży. Poniżej ostatni poprawny wynik.
            </p>
            <ul className="mt-1 list-disc pl-5">
              {bledy.slice(0, 4).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        )}
        <div className={biezacy.nieaktualny ? "opacity-60" : ""}>
          <div aria-live="polite" className="min-h-[7rem] rounded-xl border border-gray-300 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900/60">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Przy {fmtLiczba(wz.godziny)} godzinach miesięcznie, w kolejnych
              latach najtaniej wychodzi:
            </p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              {NAZWY_FORM[naj]}, <Zl wartosc={wynik[naj].suma2} /> rocznie
            </p>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              To o <strong>{fmtZl(roznica)}</strong> rocznie mniej niż{" "}
              {NAZWY_FORM[drugiNaj].toLowerCase()}. W pierwszym roku najtaniej
              jest:{" "}
              <strong>{NAZWY_FORM[wynik.najtanszyRok1].toLowerCase()}</strong>,
              bo rekrutacja, sprzęt i wdrożenie liczą się wtedy w całości.
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(["etat", "b2b", "out"] as const).map((f) => (
              <div
                key={f}
                className={`rounded-xl border p-4 ${f === naj ? "border-accent bg-accent/5 dark:bg-accent/10" : "border-gray-200 dark:border-gray-800"}`}
              >
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {NAZWY_FORM[f]}
                  {f === naj && (
                    <span className="ml-2 text-xs font-medium text-accent">
                      najtańszy w kolejnych latach
                    </span>
                  )}
                </p>
                <dl className="mt-2 space-y-1 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-600 dark:text-gray-400">Rok 1</dt>
                    <dd className="font-semibold text-gray-900 dark:text-white">
                      <Zl wartosc={wynik[f].suma1} />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-600 dark:text-gray-400">
                      Kolejny rok
                    </dt>
                    <dd className="font-semibold text-gray-900 dark:text-white">
                      <Zl wartosc={wynik[f].suma2} />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-600 dark:text-gray-400">
                      Razem 3 lata
                    </dt>
                    <dd className="font-semibold text-gray-900 dark:text-white">
                      <Zl wartosc={wynik[f].suma3Lata} />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-600 dark:text-gray-400">
                      Za godzinę
                    </dt>
                    <dd className="font-semibold text-gray-900 dark:text-white">
                      <Zl wartosc={wynik[f].kosztGodziny} miejsca={2} />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-600 dark:text-gray-400">
                      Godzin rocznie
                    </dt>
                    <dd className="text-gray-900 dark:text-white">
                      {fmtLiczba(wynik[f].godzinyRok)}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {wynik.ostrzezenia.length > 0 && (
            <ul className="mt-4 space-y-1 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              {wynik.ostrzezenia.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          )}

          <div className="mt-6 print:break-inside-avoid">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">
                Koszt dla firmy na rok
              </h3>
              <div
                role="group"
                aria-label="Który rok pokazać"
                className="inline-flex rounded-xl border border-gray-300 p-0.5 dark:border-gray-700 print:hidden"
              >
                {([1, 2] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={rok === r}
                    onClick={() => setRok(r)}
                    className={`min-h-10 rounded-lg px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-accent ${rok === r ? "bg-accent-solid text-white" : "text-gray-700 dark:text-gray-300"}`}
                  >
                    {r === 1 ? "Pierwszy rok" : "Kolejny rok"}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 aspect-[2/1] w-full">
              <WykresSlupkowy wynik={wynik} rok={rok} />
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
              {SEGMENTY.map((s) => (
                <li key={s.klucz} className="flex items-center gap-1.5">
                  <span
                    className={`inline-block h-3 w-3 rounded-sm ${s.kropka}`}
                    aria-hidden="true"
                  />
                  {s.nazwa}
                </li>
              ))}
            </ul>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <caption className="sr-only">
                  Rozbicie kosztu na składniki,{" "}
                  {rok === 1 ? "pierwszy rok" : "kolejny rok"}
                </caption>
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600 dark:border-gray-800 dark:text-gray-400">
                    <th scope="col" className="py-2 pr-2 font-medium">
                      Składnik
                    </th>
                    {(["etat", "b2b", "out"] as const).map((f) => (
                      <th
                        key={f}
                        scope="col"
                        className="py-2 pr-2 text-right font-medium"
                      >
                        {NAZWY_FORM[f]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SEGMENTY.map((s) => (
                    <tr
                      key={s.klucz}
                      className="border-b border-gray-100 dark:border-gray-900"
                    >
                      <th
                        scope="row"
                        className="py-1.5 pr-2 font-normal text-gray-700 dark:text-gray-300"
                      >
                        {s.nazwa}
                      </th>
                      {(["etat", "b2b", "out"] as const).map((f) => (
                        <td
                          key={f}
                          className="py-1.5 pr-2 text-right tabular-nums text-gray-900 dark:text-white"
                        >
                          {fmtZl(
                            wartoscSegmentu(
                              rok === 1 ? wynik[f].rok1 : wynik[f].rok2,
                              s.klucz,
                            ),
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Wdrożenie to koszt miesięczny razy liczba miesięcy razy{" "}
              {Math.round(UTRATA_WYDAJNOSCI * 100)}%: tyle płacisz za czas, w
              którym osoba jeszcze się uczy. To założenie, nie wydatek na
              fakturze.
            </p>
          </div>

          <div className="mt-8 print:break-inside-avoid">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Przeciągnij: ile godzin miesięcznie naprawdę potrzebujesz
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Etat kosztuje tyle samo, czy pracuje 40, czy 140 godzin. B2B i
              outsourcing rosną z godzinami. Przeciągnij pionową linię albo użyj
              suwaka wyżej.
            </p>
            <div className="mt-2 aspect-[2/1] w-full">
              <WykresGodzin
                w={wz}
                wynik={wynik}
                godziny={godzinyLiczba}
                ustawGodziny={(h) => ustaw("godziny")(String(h))}
              />
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1 w-4 bg-indigo-600 dark:bg-indigo-400"
                  aria-hidden="true"
                />
                Etat
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1 w-4 bg-teal-600 dark:bg-teal-400"
                  aria-hidden="true"
                />
                B2B
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1 w-4 bg-amber-600 dark:bg-amber-400"
                  aria-hidden="true"
                />
                Outsourcing
              </li>
            </ul>
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              {wynik.progEtatVsOut === null
                ? ""
                : wynik.progEtatVsOut > wynik.etat.pojemnoscMies
                  ? `Etat nie jest tańszy od outsourcingu przy żadnej liczbie godzin, którą jedna osoba na etacie jest w stanie przepracować (około ${Math.floor(wynik.etat.pojemnoscMies)} godzin miesięcznie).`
                  : `Etat zaczyna wygrywać z outsourcingiem od około ${fmtLiczba(wynik.progEtatVsOut)} godzin miesięcznie, z B2B od około ${wynik.progEtatVsB2b !== null ? fmtLiczba(wynik.progEtatVsB2b) : "brak"} (liczone dla kolejnych lat).`}
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-gray-200 p-4 dark:border-gray-800 print:break-inside-avoid">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Co zostaje specjaliście na rękę (orientacyjnie)
            </h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-gray-600 dark:text-gray-400">
                  Etat, średnio miesięcznie
                </dt>
                <dd className="text-xl font-bold text-gray-900 dark:text-white">
                  <Zl wartosc={wynik.nettoEtatMies} />
                </dd>
              </div>
              <div>
                <dt className="text-gray-600 dark:text-gray-400">
                  B2B przy stawce {fmtZl(wz.b2bStawka)} za godzinę, miesięcznie
                </dt>
                <dd className="text-xl font-bold text-gray-900 dark:text-white">
                  <Zl wartosc={wynik.nettoB2bMies} />
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              {wynik.stawkaRownaEtatowi === null
                ? "Przy tych danych B2B nie wyrówna etatu w rozsądnym zakresie stawek."
                : `Żeby B2B dał specjaliście tyle samo co etat, stawka musi wynosić około ${fmtZl2(wynik.stawkaRownaEtatowi)} za godzinę. Firma zapłaciłaby wtedy ${fmtZl(wynik.kosztB2bPrzyRownejStawce ?? 0)} rocznie, a etat kosztuje ją ${fmtZl(wynik.etat.suma2)}.`}
            </p>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Etat: skala podatkowa 2026, koszty uzyskania 250 zł, PIT-2, bez
              PPK pracownika. B2B: duży ZUS bez chorobowego,{" "}
              {wz.b2bForma === "liniowy" ? "podatek liniowy 19%" : "ryczałt"},
              bez płatnego urlopu i zwolnienia. Wyniki do rozmowy, nie do
              deklaracji. Dokładne składki sprawdzisz w{" "}
              <a
                href="/narzedzia/kalkulator-zus"
                className="underline underline-offset-2"
              >
                kalkulatorze ZUS
              </a>
              .
            </p>
          </div>

          <div className="mt-6 print:break-inside-avoid">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Założenia tego wyniku
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-gray-600 dark:text-gray-400">
              {zalozenia.map(([a, b]) => (
                <li key={a}>
                  <strong className="font-semibold text-gray-800 dark:text-gray-200">
                    {a}:
                  </strong>{" "}
                  {b}
                </li>
              ))}
              <li>
                Składki pracodawcy z limitem 30-krotności (
                {fmtZl(wynik.sklPrac.limit30)}) dla emerytalnej i rentowej:
                razem {fmtZl(wynik.sklPrac.razem)} rocznie. Kwoty netto, VAT
                pominięty.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <PrzyciskiWyniku tekst={tekstWyniku} adres />
        </div>
        <div className="print:hidden">
          <FormularzKrotki
            formId="etat_b2b"
            zawsze
            bezTelefonu
            naglowek="Zamiast etatu: jedno zadanie, stała cena przed startem"
            opisPlaceholder="Co ma być zrobione?"
            przycisk="Wyślij, bezpłatna wycena"
            dolacz={() =>
              JSON.stringify(pola) === JSON.stringify(tekstyDomyslne())
                ? ""
                : tekstWyniku()
            }
          />
          <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
            Jeśli zmienisz dane w kalkulatorze, dołączymy Twój wynik.
          </p>
        </div>
      </div>
    </div>
  );
}

