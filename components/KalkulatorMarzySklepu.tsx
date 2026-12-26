"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import FormularzKrotki from "@/components/FormularzKrotki";

const UTM = "utm_source=narzedzie&utm_campaign=kalkulator-marzy";
const CENA_SKLEPU = 9900;

type KanalId = "sklep" | "allegro";

type Dane = {
  cena: number;
  zakup: number;
  vat: number;
  vatowiec: boolean;
  wysylka: number;
  obsluga: number;
  zwroty: number;
  cel: number;
};

type Kanal = { prowizja: number; bramka: number; reklama: number };

const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const zl = (v: number, grosze = true) => {
  const [c, g] = Math.abs(v)
    .toFixed(grosze ? 2 : 0)
    .split(".");
  const cale = c.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `${v < 0 ? "−" : ""}${cale}${g ? `,${g}` : ""}\u00a0zł`;
};
const miesiecy = (n: number) =>
  n === 1
    ? "miesiąc"
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
      ? "miesiące"
      : "miesięcy";
const proc = (v: number) =>
  `${(v * 100).toLocaleString("pl-PL", { maximumFractionDigits: 1 })}%`;

export function policz(d: Dane, k: Kanal) {
  const v = d.vatowiec ? 1 + d.vat / 100 : 1;
  const f = d.vatowiec ? 1 : 1.23;
  const r = Math.min(d.zwroty, 95) / 100;
  const B = d.cena;
  const netto = B / v;
  const vat = B - netto;
  const prow = (B * k.prowizja * f) / 100;
  const bram = (B * k.bramka * f) / 100;
  const staleZam = d.wysylka + d.obsluga + k.reklama;
  const zyskSprzedanej = netto - d.zakup - prow - bram - staleZam;
  const przychod = (1 - r) * netto;
  const zysk = przychod - (1 - r) * (d.zakup + prow) - bram - staleZam;
  const zwrotyKoszt = zyskSprzedanej - zysk;
  const przedReklama = zysk + k.reklama;

  const a = (1 - r) * (1 / v - (k.prowizja * f) / 100) - (k.bramka * f) / 100;
  const b = (1 - r) * d.zakup + staleZam;
  const cenaDla = (m: number) => {
    const mian = a - (m * (1 - r)) / v;
    return mian > 0 ? b / mian : null;
  };

  return {
    netto,
    zysk,
    marza: przychod > 0 ? zysk / przychod : 0,
    narzut: d.zakup > 0 ? (netto - d.zakup) / d.zakup : 0,
    maxReklama: przedReklama,
    minRoas: przedReklama > 0 ? B / przedReklama : null,
    cenaZero: cenaDla(0),
    cenaCel: cenaDla(d.cel / 100),
    prowizjeMies: (1 - r) * prow + bram,
    pasek: [
      { n: "VAT", v: vat, c: "bg-gray-300 dark:bg-gray-600" },
      { n: "Zakup", v: d.zakup, c: "bg-slate-600" },
      { n: "Prowizje", v: prow + bram, c: "bg-violet-500" },
      {
        n: "Wysyłka i pakowanie",
        v: d.wysylka + d.obsluga,
        c: "bg-amber-400",
      },
      { n: "Reklama", v: k.reklama, c: "bg-sky-500" },
      { n: "Zwroty", v: Math.max(zwrotyKoszt, 0), c: "bg-orange-400" },
      { n: "Zysk", v: Math.max(zysk, 0), c: "bg-emerald-500" },
    ],
  };
}

function Pytanie({ nr, children }: { nr: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white dark:bg-white dark:text-gray-900">
        {nr}
      </span>
      {children}
    </p>
  );
}

const pole =
  "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none tabular-nums";

function Pole({
  etykieta,
  wartosc,
  ustaw,
  jedn,
}: {
  etykieta: string;
  wartosc: string;
  ustaw: (v: string) => void;
  jedn: string;
}) {
  return (
    <label className="block text-xs text-gray-600 dark:text-gray-400">
      {etykieta}
      <span className="relative block">
        <input
          inputMode="decimal"
          value={wartosc}
          onChange={(e) => ustaw(e.target.value)}
          className={`${pole} pr-10`}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-xs text-gray-400">
          {jedn}
        </span>
      </span>
    </label>
  );
}

function Pasek({
  nazwa,
  cena,
  w,
}: {
  nazwa: string;
  cena: number;
  w: ReturnType<typeof policz>;
}) {
  const suma = Math.max(
    cena,
    w.pasek.reduce((s, p) => s + p.v, 0),
  );
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {nazwa}
        </span>
        <span
          className={`font-semibold tabular-nums ${
            w.zysk < 0
              ? "text-rose-600 dark:text-rose-400"
              : "text-emerald-700 dark:text-emerald-400"
          }`}
        >
          {w.zysk < 0 ? "strata " : "zysk "}
          {zl(Math.abs(w.zysk))}
        </span>
      </div>
      <div className="relative mt-1 flex h-7 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
        {w.pasek.map((p) =>
          p.v > 0 ? (
            <div
              key={p.n}
              className={`${p.c} h-full transition-all duration-500`}
              style={{ width: `${(p.v / suma) * 100}%` }}
              title={`${p.n}: ${zl(p.v)}`}
            />
          ) : null,
        )}
        {w.zysk < 0 && (
          <div
            className="pointer-events-none absolute inset-y-0 border-l-2 border-dashed border-rose-600"
            style={{ left: `${(cena / suma) * 100}%` }}
          />
        )}
      </div>
    </div>
  );
}

export default function KalkulatorMarzySklepu() {
  const [cena, setCena] = useState("129");
  const [zakup, setZakup] = useState("45");
  const [vat, setVat] = useState(23);
  const [vatowiec, setVatowiec] = useState(true);
  const [wysylka, setWysylka] = useState("0");
  const [obsluga, setObsluga] = useState("3");
  const [zwroty, setZwroty] = useState("5");
  const [cel, setCel] = useState("30");
  const [zamowien, setZamowien] = useState("100");
  const [sklepBramka, setSklepBramka] = useState("1,5");
  const [sklepReklama, setSklepReklama] = useState("12");
  const [allProwizja, setAllProwizja] = useState("11");
  const [allReklama, setAllReklama] = useState("3");
  const [kanal, setKanal] = useState<KanalId>("sklep");

  const ruszony = useRef(false);
  const zgloszony = useRef(false);
  const ruszyl = () => {
    if (!ruszony.current) {
      ruszony.current = true;
      zglosZdarzenie("narzedzie_start");
    }
  };

  const d: Dane = useMemo(
    () => ({
      cena: num(cena),
      zakup: num(zakup),
      vat,
      vatowiec,
      wysylka: num(wysylka),
      obsluga: num(obsluga),
      zwroty: num(zwroty),
      cel: num(cel),
    }),
    [cena, zakup, vat, vatowiec, wysylka, obsluga, zwroty, cel],
  );
  const sklep = useMemo(
    () =>
      policz(d, {
        prowizja: 0,
        bramka: num(sklepBramka),
        reklama: num(sklepReklama),
      }),
    [d, sklepBramka, sklepReklama],
  );
  const allegro = useMemo(
    () =>
      policz(d, {
        prowizja: num(allProwizja),
        bramka: 0,
        reklama: num(allReklama),
      }),
    [d, allProwizja, allReklama],
  );
  const w = kanal === "sklep" ? sklep : allegro;
  const n = num(zamowien);
  const roznica = n * (sklep.zysk - allegro.zysk);
  const cenaSklepu = vatowiec ? CENA_SKLEPU : CENA_SKLEPU * 1.23;
  const zwrotMies = roznica > 0 ? Math.ceil(cenaSklepu / roznica) : null;

  const stan: "strata" | "cienko" | "ok" =
    w.zysk < 0 ? "strata" : w.marza < 0.15 ? "cienko" : "ok";

  useEffect(() => {
    if (!ruszony.current || zgloszony.current) return;
    const t = setTimeout(() => {
      zgloszony.current = true;
      zglosZdarzenie(`marza_${stan}`);
    }, 1500);
    return () => clearTimeout(t);
  }, [stan, d]);

  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      on
        ? "border-accent bg-accent/10 text-accent"
        : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
    }`;

  const kolor = {
    strata:
      "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40",
    cienko:
      "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40",
    ok: "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40",
  }[stan];
  const tytul = {
    strata: `Do każdego zamówienia dokładasz ${zl(-w.zysk)}`,
    cienko: `Zostaje ${zl(w.zysk)} na zamówieniu, marża ${proc(w.marza)}`,
    ok: `Zostaje ${zl(w.zysk)} na zamówieniu, marża ${proc(w.marza)}`,
  }[stan];
  const opis = {
    strata:
      w.cenaZero !== null
        ? `Na zero wyjdziesz przy cenie ${zl(w.cenaZero)} brutto. Sprawdź też reklamę: to zwykle największy koszt, którego nie widać w panelu sklepu.`
        : "Przy tych prowizjach i kosztach żadna cena nie da zysku. Obniż koszt zakupu albo reklamy.",
    cienko:
      "Poniżej 15% jeden gorszy miesiąc zwrotów albo droższa reklama zjada cały zysk. Warto podnieść cenę albo ściąć koszt pozyskania zamówienia.",
    ok: "Zdrowa marża dla sklepu internetowego. Pilnuj kosztu reklamy na zamówienie: poniżej znajdziesz jego górną granicę.",
  }[stan];

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
      <div className="min-w-0 space-y-7">
        <div>
          <Pytanie nr={1}>Produkt</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Cena sprzedaży brutto"
              wartosc={cena}
              ustaw={(v) => (ruszyl(), setCena(v))}
              jedn="zł"
            />
            <Pole
              etykieta={
                vatowiec ? "Koszt zakupu netto, sztuka" : "Koszt zakupu, sztuka"
              }
              wartosc={zakup}
              ustaw={(v) => (ruszyl(), setZakup(v))}
              jedn="zł"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              VAT:
            </span>
            {[23, 8, 5, 0].map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={vatowiec && vat === s}
                onClick={() => (ruszyl(), setVat(s), setVatowiec(true))}
                className={chip(vatowiec && vat === s)}
              >
                {s}%
              </button>
            ))}
            <button
              type="button"
              aria-pressed={!vatowiec}
              onClick={() => (ruszyl(), setVatowiec(!vatowiec))}
              className={chip(!vatowiec)}
            >
              Nie jestem VAT-owcem
            </button>
          </div>
        </div>

        <div>
          <Pytanie nr={2}>Zamówienie</Pytanie>
          <div className="mt-2 grid grid-cols-3 gap-3">
            <Pole
              etykieta="Dopłata do wysyłki"
              wartosc={wysylka}
              ustaw={(v) => (ruszyl(), setWysylka(v))}
              jedn="zł"
            />
            <Pole
              etykieta="Karton i pakowanie"
              wartosc={obsluga}
              ustaw={(v) => (ruszyl(), setObsluga(v))}
              jedn="zł"
            />
            <Pole
              etykieta="Zwroty"
              wartosc={zwroty}
              ustaw={(v) => (ruszyl(), setZwroty(v))}
              jedn="%"
            />
          </div>
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            Dopłata do wysyłki to część kosztu kuriera, której nie płaci klient,
            np. przy darmowej dostawie. Zwrot oddaje przychód, a wysyłka,
            pakowanie i reklama przepadają.
          </p>
        </div>

        <div>
          <Pytanie nr={3}>Gdzie sprzedajesz</Pytanie>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-3 dark:border-gray-800">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Własny sklep
              </p>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <Pole
                  etykieta="Bramka płatności"
                  wartosc={sklepBramka}
                  ustaw={(v) => (ruszyl(), setSklepBramka(v))}
                  jedn="%"
                />
                <Pole
                  etykieta="Reklama na zam."
                  wartosc={sklepReklama}
                  ustaw={(v) => (ruszyl(), setSklepReklama(v))}
                  jedn="zł"
                />
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 p-3 dark:border-gray-800">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Allegro lub inny marketplace
              </p>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <Pole
                  etykieta="Prowizja"
                  wartosc={allProwizja}
                  ustaw={(v) => (ruszyl(), setAllProwizja(v))}
                  jedn="%"
                />
                <Pole
                  etykieta="Reklama na zam."
                  wartosc={allReklama}
                  ustaw={(v) => (ruszyl(), setAllReklama(v))}
                  jedn="zł"
                />
              </div>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            Prowizja Allegro to zwykle od 2,5% do 17% netto, zależnie od
            kategorii; sprawdź swoją w cenniku. Reklama na zamówienie to wydatek
            na reklamy w miesiącu podzielony przez liczbę zamówień.
          </p>
        </div>

        <div>
          <Pytanie nr={4}>Cel</Pytanie>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Pole
              etykieta="Docelowa marża"
              wartosc={cel}
              ustaw={(v) => (ruszyl(), setCel(v))}
              jedn="%"
            />
            <Pole
              etykieta="Zamówień miesięcznie"
              wartosc={zamowien}
              ustaw={(v) => (ruszyl(), setZamowien(v))}
              jedn="szt."
            />
          </div>
        </div>
      </div>

      <div
        className="min-w-0 lg:sticky lg:top-24 lg:self-start"
        aria-live="polite"
      >
        <div className="mb-2 flex flex-wrap gap-1.5">
          {(
            [
              ["sklep", "Własny sklep"],
              ["allegro", "Allegro"],
            ] as [KanalId, string][]
          ).map(([k, nazwa]) => (
            <button
              key={k}
              type="button"
              aria-pressed={kanal === k}
              onClick={() => (ruszyl(), setKanal(k))}
              className={chip(kanal === k)}
            >
              {nazwa}
            </button>
          ))}
        </div>
        <div className={`rounded-2xl border p-5 ${kolor}`}>
          <p className="bez-szeryfu text-lg font-semibold leading-snug text-gray-900 dark:text-white">
            {tytul}
          </p>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            {opis}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {(
              [
                ["Marża", proc(w.marza)],
                ["Narzut", proc(w.narzut)],
                ["Cena na zero", w.cenaZero !== null ? zl(w.cenaZero) : "brak"],
                [
                  `Cena dla marży ${proc(d.cel / 100)}`,
                  w.cenaCel !== null ? zl(w.cenaCel) : "nieosiągalna",
                ],
                [
                  "Najwyżej na reklamę",
                  w.maxReklama > 0 ? `${zl(w.maxReklama)}/zam.` : "0 zł",
                ],
                [
                  "Minimalny ROAS",
                  w.minRoas !== null
                    ? w.minRoas.toLocaleString("pl-PL", {
                        maximumFractionDigits: 1,
                      })
                    : "brak",
                ],
              ] as [string, string][]
            ).map(([t, v]) => (
              <div key={t}>
                <dt className="text-xs text-gray-500 dark:text-gray-400">
                  {t}
                </dt>
                <dd className="font-semibold tabular-nums text-gray-900 dark:text-white">
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 space-y-3">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Na co idzie {zl(d.cena)} z jednego zamówienia
            </p>
            <Pasek nazwa="Własny sklep" cena={d.cena} w={sklep} />
            <Pasek nazwa="Allegro" cena={d.cena} w={allegro} />
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {sklep.pasek.map((p) => (
                <span
                  key={p.n}
                  className="flex items-center gap-1 text-[11px] text-gray-600 dark:text-gray-400"
                >
                  <span className={`h-2.5 w-2.5 rounded-sm ${p.c}`} />
                  {p.n}
                </span>
              ))}
            </div>
          </div>

          {n > 0 && (
            <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
              Przy {n.toLocaleString("pl-PL")} zamówieniach miesięcznie zostaje{" "}
              <strong className="tabular-nums">
                {zl(n * sklep.zysk, false)}
              </strong>{" "}
              we własnym sklepie i{" "}
              <strong className="tabular-nums">
                {zl(n * allegro.zysk, false)}
              </strong>{" "}
              na Allegro.
              {zwrotMies !== null &&
                ` Różnica ${zl(roznica, false)} miesięcznie zwraca sklep za ${zl(cenaSklepu, false)} w ${zwrotMies} ${miesiecy(zwrotMies)}, przy tym samym ruchu.`}
            </p>
          )}
        </div>

        <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            Jeden produkt policzysz tu. Cały katalog policzymy za Ciebie
          </p>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            Z eksportu zamówień wyliczymy zysk na każdej sztuce po prowizjach,
            zwrotach i dopłatach do wysyłki. Pokażemy bestsellery sprzedawane
            pod kreską i towar, który zamraża pieniądze.
          </p>
          <Link
            href={`/audyt-marz?${UTM}`}
            onClick={() => zglosZdarzenie("klik_po_wyniku")}
            className="btn-primary mt-3 inline-block px-5 py-2.5 text-sm"
          >
            Audyt marż sklepu za 49 zł
          </Link>
        </div>

        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">
            Własny sklep, bez prowizji od sprzedaży
          </p>
          <p className="mt-1 text-sm text-white/75">
            BLIK, szybkie przelewy, paczkomaty, opinie i katalog, który możesz
            podpiąć pod reklamy Google i Meta. Gotowy sklep w 7 dni, od 9 900 zł
            netto.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/narzedzia/czy-sklep-musi-miec-kase-fiskalna?${UTM}`}
              className="inline-block rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium text-white hover:border-white"
            >
              Czy sklep musi mieć kasę?
            </Link>
          </div>
        </div>
        <FormularzKrotki
          formId="marza_sklepu"
          zawsze
          bezTelefonu
          naglowek="Wycenimy Twój sklep, od 9 900 zł netto, 7 dni"
          opisPlaceholder="Co sprzedajesz?"
          przycisk="Wyślij, odpiszemy z ceną"
          dolacz={() =>
            ruszony.current
              ? `Kalkulator marży: cena ${zl(d.cena)}, ${n} zamówień miesięcznie. Zysk na zamówieniu: własny sklep ${zl(sklep.zysk)}, Allegro ${zl(allegro.zysk)}.`
              : ""
          }
        />
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Marża liczona od przychodu netto po zwrotach, narzut od ceny zakupu.
          ROAS to przychód brutto z reklam podzielony przez wydatek. Prowizje i
          bramka to procent od ceny brutto plus 23% VAT, który VAT-owiec
          odlicza.
        </p>
      </div>
    </div>
  );
}
