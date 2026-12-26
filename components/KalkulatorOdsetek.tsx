"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import {
  OD_DNIA,
  licz,
  miesiacKursu,
  rekompensataEur,
  stopa,
  type Okres,
  type Rodzaj,
} from "@/lib/odsetki";

type Pozycja = {
  id: number;
  numer: string;
  kwota: string;
  termin: string;
  zaplata: string;
};
type Firma = { nip: string; nazwa: string; adres: string };

const RODZAJE: { id: Rodzaj; nazwa: string; opis: string }[] = [
  {
    id: "handlowe",
    nazwa: "Handlowe (B2B)",
    opis: "stopa referencyjna NBP + 10 pkt proc., stała przez półrocze",
  },
  {
    id: "ustawowe",
    nazwa: "Ustawowe za opóźnienie",
    opis: "stopa referencyjna NBP + 5,5 pkt proc., art. 481 KC",
  },
  {
    id: "maksymalne",
    nazwa: "Maksymalne",
    opis: "dwukrotność odsetek ustawowych za opóźnienie",
  },
  {
    id: "umowne",
    nazwa: "Umowne",
    opis: "stopa z umowy, najwyżej odsetki maksymalne",
  },
];

const dzis = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });
const zl = (x: number) =>
  x.toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " zł";
const proc = (x: number) =>
  x.toLocaleString("pl-PL", { maximumFractionDigits: 2 }) + "%";
const dataPl = (d: string) => d.split("-").reverse().join(".");
const liczba = (s: string) => Number(s.replace(/\s/g, "").replace(",", "."));

function minusDni(d: string, n: number) {
  const t = new Date(d + "T00:00:00Z");
  t.setUTCDate(t.getUTCDate() - n);
  return t.toISOString().slice(0, 10);
}

function Licznik({ wartosc }: { wartosc: number }) {
  const [v, setV] = useState(wartosc);
  const od = useRef(wartosc);
  useEffect(() => {
    const start = od.current;
    const t0 = performance.now();
    let raf = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - t0) / 600);
      setV(start + (wartosc - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(krok);
      else od.current = wartosc;
    };
    raf = requestAnimationFrame(krok);
    return () => {
      cancelAnimationFrame(raf);
      od.current = wartosc;
    };
  }, [wartosc]);
  return <>{zl(v)}</>;
}

const kursy = new Map<string, Promise<{ kurs: number; data: string } | null>>();
function kursEur(termin: string) {
  const { od, do: doD } = miesiacKursu(termin);
  if (!kursy.has(doD)) {
    kursy.set(
      doD,
      fetch(
        `https://api.nbp.pl/api/exchangerates/rates/a/eur/${od}/${doD}/?format=json`,
      )
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          const ost = j?.rates?.[j.rates.length - 1];
          return ost
            ? { kurs: ost.mid as number, data: ost.effectiveDate as string }
            : null;
        })
        .catch(() => null),
    );
  }
  return kursy.get(doD)!;
}

const pole =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 dark:border-white/15 dark:bg-white/[0.05] dark:text-white";

function PoleNip({
  etykieta,
  firma,
  ustaw,
}: {
  etykieta: string;
  firma: Firma;
  ustaw: (f: Firma) => void;
}) {
  const [stan, setStan] = useState<"" | "szukam" | string>("");
  const pobierz = async () => {
    const nip = firma.nip.replace(/\D/g, "");
    if (nip.length !== 10) return setStan("Wpisz 10 cyfr NIP.");
    setStan("szukam");
    zglosZdarzenie("odsetki_nip");
    const r = await fetch("/api/dane-firmy", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nip }),
    }).catch(() => null);
    const j = r ? await r.json().catch(() => null) : null;
    if (!r?.ok || !j?.nazwa)
      return setStan(
        j?.error ?? "Nie udało się pobrać danych. Wpisz je ręcznie.",
      );
    ustaw({ nip, nazwa: j.nazwa, adres: j.adres ?? "" });
    setStan("");
  };
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1.5 text-sm font-semibold text-gray-900 dark:text-white">
        {etykieta}
      </legend>
      <div className="flex gap-2">
        <input
          className={pole}
          inputMode="numeric"
          placeholder="NIP"
          aria-label={`${etykieta}: NIP`}
          value={firma.nip}
          onChange={(e) => ustaw({ ...firma, nip: e.target.value })}
          onKeyDown={(e) =>
            e.key === "Enter" && (e.preventDefault(), pobierz())
          }
        />
        <button
          type="button"
          onClick={pobierz}
          className="shrink-0 rounded-xl border border-gray-300 px-3 text-sm font-semibold text-gray-800 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-white"
        >
          {stan === "szukam" ? "Szukam…" : "Pobierz z GUS/MF"}
        </button>
      </div>
      {stan && stan !== "szukam" && (
        <p className="text-sm text-red-600 dark:text-red-400">{stan}</p>
      )}
      <input
        className={pole}
        placeholder="Nazwa firmy"
        aria-label={`${etykieta}: nazwa`}
        value={firma.nazwa}
        onChange={(e) => ustaw({ ...firma, nazwa: e.target.value })}
      />
      <input
        className={pole}
        placeholder="Adres"
        aria-label={`${etykieta}: adres`}
        value={firma.adres}
        onChange={(e) => ustaw({ ...firma, adres: e.target.value })}
      />
    </fieldset>
  );
}

export default function KalkulatorOdsetek() {
  const [rodzaj, setRodzaj] = useState<Rodzaj>("handlowe");
  const [publiczny, setPubliczny] = useState(false);
  const [umowna, setUmowna] = useState("12");
  const [dolicz, setDolicz] = useState(true);
  const [pozycje, setPozycje] = useState<Pozycja[]>([]);
  const [kursyEur, setKursyEur] = useState<
    Record<string, { kurs: number; data: string } | null>
  >({});
  const [otwarta, setOtwarta] = useState<number | null>(0);
  const [wierzyciel, setWierzyciel] = useState<Firma>({
    nip: "",
    nazwa: "",
    adres: "",
  });
  const [dluznik, setDluznik] = useState<Firma>({
    nip: "",
    nazwa: "",
    adres: "",
  });
  const [rachunek, setRachunek] = useState("");
  const [skopiowano, setSkopiowano] = useState(false);
  const ruszony = useRef(false);
  const nastId = useRef(2);

  useEffect(() => {
    const d = dzis();
    setPozycje([
      {
        id: 1,
        numer: "",
        kwota: "10 000",
        termin: minusDni(d, 90),
        zaplata: d,
      },
    ]);
  }, []);

  const ruch = () => {
    if (ruszony.current) return;
    ruszony.current = true;
    zglosZdarzenie("odsetki_zmiana");
  };

  const typ: Rodzaj =
    rodzaj === "handlowe" && publiczny ? "handlowe-publiczny" : rodzaj;
  const handlowe = rodzaj === "handlowe";
  const stopaUmowna = liczba(umowna) || 0;

  const wyniki = useMemo(
    () =>
      pozycje.map((p) => {
        const kwota = liczba(p.kwota);
        const ok =
          kwota > 0 && p.termin && p.zaplata && p.termin >= "2000-01-01";
        const w = ok
          ? licz(kwota, p.termin, p.zaplata, typ, stopaUmowna)
          : { okresy: [] as Okres[], dni: 0, odsetki: 0 };
        return {
          ...w,
          kwota: kwota > 0 ? kwota : 0,
          eur: handlowe && w.dni > 0 ? rekompensataEur(kwota) : 0,
        };
      }),
    [pozycje, typ, stopaUmowna, handlowe],
  );

  useEffect(() => {
    if (!handlowe) return;
    pozycje.forEach((p) => {
      if (!p.termin || p.termin in kursyEur) return;
      kursEur(p.termin).then((k) =>
        setKursyEur((s) => ({ ...s, [p.termin]: k })),
      );
    });
  }, [handlowe, pozycje, kursyEur]);

  const sumaKwot = wyniki.reduce((a, w) => a + w.kwota, 0);
  const sumaOdsetek = wyniki.reduce((a, w) => a + w.odsetki, 0);
  const rekompensaty = pozycje.map((p, i) => {
    const k = kursyEur[p.termin];
    return wyniki[i].eur && k
      ? Math.round(wyniki[i].eur * k.kurs * 100) / 100
      : 0;
  });
  const sumaRek =
    handlowe && dolicz ? rekompensaty.reduce((a, x) => a + x, 0) : 0;
  const razem = sumaKwot + sumaOdsetek + sumaRek;
  const dzisStopa = stopa(typ, dzis(), stopaUmowna);
  const naDzien = (sumaKwot * dzisStopa) / 36500;
  const maxDni = Math.max(0, ...wyniki.map((w) => w.dni));

  const zmien = (id: number, k: keyof Pozycja, v: string) => {
    ruch();
    setPozycje((ps) => ps.map((p) => (p.id === id ? { ...p, [k]: v } : p)));
  };
  const dodaj = () => {
    ruch();
    const d = dzis();
    setPozycje((ps) => [
      ...ps,
      {
        id: nastId.current++,
        numer: "",
        kwota: "",
        termin: minusDni(d, 30),
        zaplata: d,
      },
    ]);
  };

  const tekstNoty = useMemo(() => {
    const linie = [
      `${wierzyciel.nazwa || "[Wierzyciel]"}`,
      wierzyciel.adres,
      wierzyciel.nip && `NIP ${wierzyciel.nip}`,
      "",
      `${dluznik.nazwa || "[Dłużnik]"}`,
      dluznik.adres,
      dluznik.nip && `NIP ${dluznik.nip}`,
      "",
      `${dataPl(dzis())}`,
      "",
      "NOTA ODSETKOWA I WEZWANIE DO ZAPŁATY",
      "",
      `Na podstawie ${handlowe ? "art. 7 i art. 10 ustawy z dnia 8 marca 2013 r. o przeciwdziałaniu nadmiernym opóźnieniom w transakcjach handlowych" : "art. 481 Kodeksu cywilnego"} naliczamy odsetki za opóźnienie w zapłacie:`,
      "",
      ...pozycje.map((p, i) => {
        const w = wyniki[i];
        return `${i + 1}. ${p.numer ? `Faktura ${p.numer}` : "Należność"}: ${zl(w.kwota)}, termin ${dataPl(p.termin)}, zapłata ${dataPl(p.zaplata)}, ${w.dni} dni, odsetki ${zl(w.odsetki)}${handlowe && dolicz && rekompensaty[i] ? `, rekompensata ${w.eur} EUR = ${zl(rekompensaty[i])}` : ""}`;
      }),
      "",
      `Odsetki razem: ${zl(sumaOdsetek)}`,
      handlowe && dolicz && sumaRek
        ? `Rekompensata za koszty odzyskiwania należności: ${zl(sumaRek)}`
        : "",
      `Do zapłaty razem z należnością główną: ${zl(razem)}`,
      "",
      `Prosimy o wpłatę w terminie 7 dni od otrzymania noty${rachunek ? ` na rachunek ${rachunek}` : ""}. Po tym terminie sprawa zostanie skierowana na drogę postępowania sądowego, a odsetki będą naliczane do dnia zapłaty.`,
      "",
      "Z poważaniem",
      wierzyciel.nazwa || "",
    ];
    return linie
      .filter(
        (l, i, a) =>
          !(l === "" && a[i - 1] === ""),
      )
      .join("\n");
  }, [
    wierzyciel,
    dluznik,
    pozycje,
    wyniki,
    handlowe,
    dolicz,
    rekompensaty,
    sumaOdsetek,
    sumaRek,
    razem,
    rachunek,
  ]);

  const kopiuj = async () => {
    await navigator.clipboard?.writeText(tekstNoty).catch(() => {});
    setSkopiowano(true);
    zglosZdarzenie("odsetki_nota_kopiuj");
    setTimeout(() => setSkopiowano(false), 2000);
  };
  const drukuj = () => {
    zglosZdarzenie("odsetki_nota_druk");
    window.print();
  };

  if (!pozycje.length) return <div className="min-h-[640px]" />;

  return (
    <div className="mx-auto max-w-5xl text-left">
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .nota-druk, .nota-druk * { visibility: visible !important; }
          .nota-druk { position: absolute; inset: 0 auto auto 0; width: 100%; margin: 0; padding: 0; border: 0 !important; box-shadow: none !important; }
        }
        @keyframes ods-pas { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        .ods-pas { transform-origin: left; animation: ods-pas .7s cubic-bezier(.22,1,.36,1) both }
      `}</style>

      <div
        className="grid gap-2 sm:grid-cols-4"
        role="radiogroup"
        aria-label="Rodzaj odsetek"
      >
        {RODZAJE.map((r) => (
          <button
            key={r.id}
            type="button"
            role="radio"
            aria-checked={rodzaj === r.id}
            onClick={() => {
              ruch();
              setRodzaj(r.id);
            }}
            className={`rounded-xl border px-3.5 py-3 text-left transition ${rodzaj === r.id ? "border-accent bg-accent/10 ring-2 ring-accent/30" : "border-gray-200 bg-white hover:border-gray-400 dark:border-white/10 dark:bg-white/[0.03]"}`}
          >
            <span className="block text-sm font-semibold text-gray-900 dark:text-white">
              {r.nazwa}
            </span>
            <span className="mt-0.5 block text-xs leading-snug text-gray-500 dark:text-gray-400">
              {r.opis}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600 dark:text-gray-300">
        <span>
          Stopa dziś:{" "}
          <strong className="text-gray-900 dark:text-white [font-variant-numeric:tabular-nums]">
            {proc(dzisStopa)} rocznie
          </strong>
        </span>
        {handlowe && (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={publiczny}
              onChange={(e) => (ruch(), setPubliczny(e.target.checked))}
              className="h-4 w-4 accent-[rgb(var(--accent))]"
            />
            Dłużnik to podmiot publiczny lub leczniczy (+8 pkt)
          </label>
        )}
        {rodzaj === "umowne" && (
          <label className="flex items-center gap-2">
            Stopa z umowy
            <input
              className="w-20 rounded-lg border border-gray-300 bg-white px-2 py-1 text-gray-900 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
              inputMode="decimal"
              value={umowna}
              onChange={(e) => (ruch(), setUmowna(e.target.value))}
            />
            %
            {stopaUmowna > stopa("maksymalne", dzis()) && (
              <span className="text-amber-700 dark:text-amber-400">
                powyżej maksymalnych, liczymy{" "}
                {proc(stopa("maksymalne", dzis()))}
              </span>
            )}
          </label>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-3">
          {pozycje.map((p, i) => {
            const w = wyniki[i];
            return (
              <div
                key={p.id}
                className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <input
                    className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
                    placeholder={`Faktura ${i + 1}: numer (opcjonalnie)`}
                    aria-label="Numer faktury"
                    value={p.numer}
                    onChange={(e) => zmien(p.id, "numer", e.target.value)}
                  />
                  {pozycje.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPozycje((ps) => ps.filter((x) => x.id !== p.id))
                      }
                      className="text-sm text-gray-500 hover:text-red-600"
                      aria-label="Usuń pozycję"
                    >
                      Usuń
                    </button>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    Kwota, zł
                    <input
                      className={`${pole} mt-1`}
                      inputMode="decimal"
                      value={p.kwota}
                      onChange={(e) => zmien(p.id, "kwota", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    Termin płatności
                    <input
                      className={`${pole} mt-1`}
                      type="date"
                      min={OD_DNIA}
                      value={p.termin}
                      onChange={(e) => zmien(p.id, "termin", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    Data zapłaty
                    <input
                      className={`${pole} mt-1`}
                      type="date"
                      value={p.zaplata}
                      onChange={(e) => zmien(p.id, "zaplata", e.target.value)}
                    />
                  </label>
                </div>
                {w.dni > 0 ? (
                  <>
                    <div
                      className="mt-3 flex h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10"
                      style={{
                        width: `${Math.max(12, (w.dni / maxDni) * 100)}%`,
                      }}
                    >
                      {w.okresy.map((o, j) => (
                        <span
                          key={o.od + j}
                          className="ods-pas h-full"
                          title={`${dataPl(o.od)}–${dataPl(o.do)}: ${proc(o.stopa)}`}
                          style={{
                            width: `${(o.dni / w.dni) * 100}%`,
                            background: `rgb(var(--accent) / ${0.45 + 0.55 * ((j + 1) / w.okresy.length)})`,
                            animationDelay: `${j * 60}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setOtwarta(otwarta === p.id ? null : p.id)}
                      className="mt-2 flex w-full items-center justify-between text-sm text-gray-700 dark:text-gray-300"
                      aria-expanded={otwarta === p.id}
                    >
                      <span>
                        {w.dni} dni opóźnienia, {w.okresy.length}{" "}
                        {w.okresy.length === 1
                          ? "stopa"
                          : w.okresy.length < 5
                            ? "stopy"
                            : "stóp"}
                      </span>
                      <strong className="text-gray-900 dark:text-white [font-variant-numeric:tabular-nums]">
                        {zl(w.odsetki)}
                      </strong>
                    </button>
                    {otwarta === p.id && (
                      <table className="mt-2 w-full text-xs [font-variant-numeric:tabular-nums]">
                        <thead className="text-gray-500 dark:text-gray-400">
                          <tr>
                            <th className="py-1 text-left font-medium">
                              Okres
                            </th>
                            <th className="py-1 text-right font-medium">Dni</th>
                            <th className="py-1 text-right font-medium">
                              Stopa
                            </th>
                            <th className="py-1 text-right font-medium">
                              Odsetki
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-gray-700 dark:text-gray-300">
                          {w.okresy.map((o) => (
                            <tr
                              key={o.od}
                              className="border-t border-gray-100 dark:border-white/5"
                            >
                              <td className="py-1">
                                {dataPl(o.od)}–{dataPl(o.do)}
                              </td>
                              <td className="py-1 text-right">{o.dni}</td>
                              <td className="py-1 text-right">
                                {proc(o.stopa)}
                              </td>
                              <td className="py-1 text-right">
                                {zl(o.odsetki)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                    {handlowe && w.eur > 0 && (
                      <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                        Rekompensata {w.eur} EUR
                        {kursyEur[p.termin]
                          ? ` = ${zl(rekompensaty[i])} (kurs NBP ${kursyEur[p.termin]!.kurs.toLocaleString("pl-PL", { minimumFractionDigits: 4 })} z ${dataPl(kursyEur[p.termin]!.data)})`
                          : p.termin in kursyEur
                            ? ", kursu NBP nie udało się pobrać"
                            : ", pobieram kurs NBP…"}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    {w.kwota > 0
                      ? "Zapłata w terminie, odsetek nie ma."
                      : "Wpisz kwotę należności."}
                  </p>
                )}
              </div>
            );
          })}
          <button
            type="button"
            onClick={dodaj}
            className="w-full rounded-2xl border border-dashed border-gray-300 py-3 text-sm font-semibold text-gray-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-gray-300"
          >
            + Dodaj kolejną fakturę
          </button>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            className="rounded-3xl bg-gray-950 p-6 text-white shadow-2xl ring-1 ring-white/10"
            aria-live="polite"
          >
            <p className="text-sm text-white/60">Odsetki do dnia zapłaty</p>
            <p className="mt-1 text-4xl font-bold tracking-tight [font-variant-numeric:tabular-nums] sm:text-5xl">
              <Licznik wartosc={sumaOdsetek} />
            </p>
            <dl className="mt-5 space-y-2 text-sm [font-variant-numeric:tabular-nums]">
              <div className="flex justify-between gap-3">
                <dt className="text-white/60">Należność główna</dt>
                <dd>{zl(sumaKwot)}</dd>
              </div>
              {handlowe && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/60">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={dolicz}
                        onChange={(e) => setDolicz(e.target.checked)}
                        className="h-4 w-4"
                      />
                      Rekompensata 40/70/100 EUR
                    </label>
                  </dt>
                  <dd>{zl(sumaRek)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3 border-t border-white/10 pt-2 text-base font-semibold">
                <dt>Razem do zapłaty</dt>
                <dd>{zl(razem)}</dd>
              </div>
            </dl>
            {naDzien > 0 && (
              <p className="mt-4 rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white/80">
                Każdy kolejny dzień zwłoki to{" "}
                <strong className="text-white">{zl(naDzien)}</strong> odsetek.
              </p>
            )}
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              Odsetki od dnia po terminie płatności do dnia zapłaty włącznie,
              rok 365 dni, stopy NBP od 2016 roku.
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="font-semibold text-gray-900 dark:text-white">
              Faktury wracają po terminie co miesiąc?
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Rano dostajesz mail, komu przypomnieć o płatności, z gotowym
              tekstem dla klienta: 3 dni przed terminem oraz 1, 7 i 14 dni po
              nim. Faktury bierzemy z KSeF. 39 zł netto miesięcznie.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/przypomnienia-o-platnosciach#przyklad-maila"
                onClick={() => zglosZdarzenie("odsetki_cta_przypomnienia")}
                className="btn-primary text-sm"
              >
                Zobacz taki mail
              </Link>
              <Link
                href="/raport-kontrahenta"
                onClick={() => zglosZdarzenie("odsetki_cta_kontrahent")}
                className="btn-secondary text-sm"
              >
                Sprawdź dłużnika, 19 zł
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="nota-naglowek">
        <h2 id="nota-naglowek" className="h2-sekcji text-center">
          Nota odsetkowa gotowa do wysłania
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-gray-600 dark:text-gray-300">
          Wpisz NIP, dane firm pobierzemy z rejestru. Notę skopiujesz do maila
          albo zapiszesz jako PDF.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5">
            <PoleNip
              etykieta="Wierzyciel (Ty)"
              firma={wierzyciel}
              ustaw={setWierzyciel}
            />
            <PoleNip etykieta="Dłużnik" firma={dluznik} ustaw={setDluznik} />
            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
              Numer rachunku do wpłaty
              <input
                className={`${pole} mt-1.5 font-normal`}
                inputMode="numeric"
                value={rachunek}
                onChange={(e) => setRachunek(e.target.value)}
                placeholder="PL00 0000 0000 0000 0000 0000 0000"
              />
            </label>
          </div>
          <div>
            <div className="nota-druk rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-xl sm:p-8">
              <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed">
                {tekstNoty}
              </pre>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={kopiuj}
                className="btn-primary text-sm"
              >
                {skopiowano ? "Skopiowano" : "Kopiuj treść"}
              </button>
              <button
                type="button"
                onClick={drukuj}
                className="btn-secondary text-sm"
              >
                Drukuj albo zapisz PDF
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
