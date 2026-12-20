"use client";

import { useEffect, useState } from "react";
import KupOnline from "@/components/KupOnline";
import WidgetOpinii from "@/components/WidgetOpinii";
import {
  DOMYSLNE,
  type GoogleOcena,
  MAX_OPINII,
  type OpiniaW,
  type UstWidget,
  type Zrodlo,
  ZRODLA,
  oczysc,
} from "@/lib/opinie-widget";

const KLUCZ = "fl-opinie-widget";
const POLE =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-accent";
const ETYKIETA =
  "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";
const AKCENTY = [
  "#6E2CFF",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#E11D48",
  "#111827",
];
const UKLADY: [UstWidget["uklad"], string][] = [
  ["karuzela", "Karuzela"],
  ["siatka", "Siatka"],
  ["lista", "Lista"],
  ["plakietka", "Plakietka w rogu"],
];

const dzis = () => new Date().toISOString().slice(0, 10);
const dniTemu = (n: number) =>
  new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);

export const PRZYKLAD: UstWidget = {
  ...DOMYSLNE,
  googleNazwa: "Przykładowy gabinet",
  opinie: [
    {
      id: "p1",
      autor: "Anna Kowalczyk",
      ocena: 5,
      zrodlo: "google",
      data: dniTemu(4),
      link: "https://www.google.com/maps",
      tekst:
        "Profesjonalna obsługa od pierwszego telefonu. Termin dostałam na następny dzień, wszystko wyjaśnione krok po kroku i bez ukrytych kosztów. Cena dokładnie taka, jak w wycenie. Polecam każdemu, kto ceni sobie spokój i konkret.",
    },
    {
      id: "p2",
      autor: "Marek Wiśniewski",
      ocena: 5,
      zrodlo: "facebook",
      data: dniTemu(11),
      link: "https://www.facebook.com",
      tekst: "Szybko, sprawnie i z uśmiechem. Na pewno wrócę.",
    },
    {
      id: "p3",
      autor: "Katarzyna Nowak",
      ocena: 5,
      zrodlo: "booksy",
      data: dniTemu(19),
      link: "https://booksy.com",
      tekst:
        "Rezerwacja przez Booksy w minutę, przypomnienie SMS dzień wcześniej, a na miejscu zero czekania. Pani bardzo dokładna i cierpliwa.",
    },
    {
      id: "p4",
      autor: "Piotr Zieliński",
      ocena: 4,
      zrodlo: "google",
      data: dniTemu(27),
      link: "https://www.google.com/maps",
      tekst:
        "Bardzo dobra robota. Jedna gwiazdka mniej tylko za parking, ale to nie wina firmy.",
    },
    {
      id: "p5",
      autor: "Ewa Mazur",
      ocena: 5,
      zrodlo: "znanylekarz",
      data: dniTemu(35),
      link: "https://www.znanylekarz.pl",
      tekst:
        "Lekarz poświęcił mi tyle czasu, ile było trzeba, odpowiedział na wszystkie pytania i rozpisał plan leczenia na kartce. Rzadko spotykane podejście.",
    },
    {
      id: "p6",
      autor: "Tomasz Lewandowski",
      ocena: 5,
      zrodlo: "wlasne",
      data: dniTemu(48),
      link: "",
      tekst:
        "Współpracujemy od dwóch lat. Terminowo, rzetelnie i zawsze z dobrą radą.",
    },
    {
      id: "p7",
      autor: "Joanna Wójcik",
      ocena: 3,
      zrodlo: "google",
      data: dniTemu(60),
      link: "https://www.google.com/maps",
      tekst: "Usługa w porządku, ale czekałam dłużej, niż zapowiadano.",
    },
  ],
};

const PUSTA: OpiniaW = {
  id: "",
  autor: "",
  ocena: 5,
  tekst: "",
  data: "",
  zrodlo: "google",
  link: "",
};

function Przelacznik({
  wl,
  set,
  etykieta,
}: {
  wl: boolean;
  set: (v: boolean) => void;
  etykieta: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-gray-800 dark:text-gray-200">
      {etykieta}
      <button
        type="button"
        role="switch"
        aria-checked={wl}
        aria-label={etykieta}
        onClick={() => set(!wl)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${wl ? "bg-accent" : "bg-gray-300 dark:bg-gray-700"}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${wl ? "left-[22px]" : "left-0.5"}`}
        />
      </button>
    </label>
  );
}

function parsujWiele(t: string): OpiniaW[] {
  const zr = Object.keys(ZRODLA) as Zrodlo[];
  return t
    .split("\n")
    .map((l) => l.split("|").map((s) => s.trim()))
    .filter((c) => c.length >= 3 && c[2])
    .map((c, i) => {
      const nazwa = (c[3] ?? "").toLowerCase().replace(/\s/g, "");
      const z = zr.find(
        (k) =>
          k === nazwa ||
          ZRODLA[k].nazwa.toLowerCase().replace(/\s/g, "") === nazwa,
      );
      return {
        id: `w${Date.now()}${i}`,
        autor: c[0] || "Klient",
        ocena: Number(c[1]) || 5,
        tekst: c[2],
        zrodlo: z ?? "wlasne",
        link: c[4] ?? "",
        data: /^\d{4}-\d{2}-\d{2}$/.test(c[5] ?? "") ? c[5] : dzis(),
      };
    });
}

export default function KonfiguratorOpinii({
  tryb,
  token,
  start,
  google: googleStart,
  onZapisz,
}: {
  tryb: "demo" | "panel";
  token?: string;
  start?: UstWidget | null;
  google?: GoogleOcena | null;
  onZapisz?: (json: string) => Promise<string>;
}) {
  const [u, setU] = useState<UstWidget>(
    start ?? (tryb === "demo" ? PRZYKLAD : DOMYSLNE),
  );
  const [google, setGoogle] = useState<GoogleOcena | null>(googleStart ?? null);
  const [szukaj, setSzukaj] = useState("");
  const [wyniki, setWyniki] = useState<GoogleOcena[]>([]);
  const [szStan, setSzStan] = useState("");
  const [nowa, setNowa] = useState<OpiniaW>(PUSTA);
  const [wiele, setWiele] = useState("");
  const [pokazWiele, setPokazWiele] = useState(false);
  const [zapis, setZapis] = useState("");
  const [skopiowane, setSkopiowane] = useState("");
  const [zDemo, setZDemo] = useState<UstWidget | null>(null);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KLUCZ);
      if (!s) return;
      const d = JSON.parse(s);
      if (tryb === "demo") {
        setU(oczysc(d.u));
        if (d.google) setGoogle(d.google);
      } else if (!start?.opinie.length) setZDemo(oczysc(d.u));
    } catch {}
  }, [tryb, start]);

  useEffect(() => {
    if (tryb !== "demo") return;
    const t = setTimeout(
      () => localStorage.setItem(KLUCZ, JSON.stringify({ u, google })),
      300,
    );
    return () => clearTimeout(t);
  }, [u, google, tryb]);

  const ustaw = <K extends keyof UstWidget>(k: K, v: UstWidget[K]) => {
    setU((p) => ({ ...p, [k]: v }));
    setZapis("");
  };

  async function znajdz(e: React.FormEvent) {
    e.preventDefault();
    setSzStan("Szukam w Google…");
    setWyniki([]);
    const r = await fetch(
      `/api/opinie-google?q=${encodeURIComponent(szukaj)}`,
    ).catch(() => null);
    const d = await r?.json().catch(() => ({}));
    if (!r?.ok) return setSzStan(d?.error || "Nie udało się wyszukać.");
    setWyniki(d.miejsca ?? []);
    setSzStan(
      d.miejsca?.length ? "" : "Nic nie znaleziono. Dopisz miasto albo ulicę.",
    );
  }

  function wybierz(m: GoogleOcena) {
    setGoogle(m);
    setU((p) => ({ ...p, googleId: m.id, googleNazwa: m.nazwa }));
    setWyniki([]);
    setSzStan("");
    setZapis("");
  }

  function dodaj(e: React.FormEvent) {
    e.preventDefault();
    if (!nowa.tekst.trim() || u.opinie.length >= MAX_OPINII) return;
    const o = {
      ...nowa,
      id: nowa.id || `o${Date.now()}`,
      data: nowa.data || dzis(),
    };
    setU((p) => ({
      ...p,
      opinie: nowa.id
        ? p.opinie.map((x) => (x.id === o.id ? o : x))
        : [o, ...p.opinie],
    }));
    setNowa({ ...PUSTA, zrodlo: nowa.zrodlo });
    setZapis("");
  }

  function przesun(i: number, k: number) {
    setU((p) => {
      const l = [...p.opinie];
      const j = i + k;
      if (j < 0 || j >= l.length) return p;
      [l[i], l[j]] = [l[j], l[i]];
      return { ...p, opinie: l, sort: "wlasna" };
    });
  }

  async function zapisz() {
    if (!onZapisz) return;
    setZapis("Zapisuję…");
    setZapis(await onZapisz(JSON.stringify(oczysc(u))));
  }

  const kod = `<div data-fl-opinie="${token ?? "TWOJ_KOD"}"></div>\n<script src="https://fluxlab.pl/opinie.js" async></script>`;
  const ramka = `<iframe src="https://fluxlab.pl/embed/opinie/${token ?? "TWOJ_KOD"}" title="Opinie klientów" width="100%" height="520" style="border:0"></iframe>`;
  function kopiuj(t: string, co: string) {
    navigator.clipboard?.writeText(t);
    setSkopiowane(co);
    setTimeout(() => setSkopiowane(""), 2000);
  }

  const zrodlaLista = Object.entries(ZRODLA) as [
    Zrodlo,
    (typeof ZRODLA)[Zrodlo],
  ][];

  return (
    <div className="grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-6">
      {zDemo && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/5 p-4 text-sm">
          <span className="text-gray-800 dark:text-gray-200">
            Na fluxlab.pl masz ustawiony widget z podglądu (
            {zDemo.opinie.length} opinii). Przenieść go tutaj?
          </span>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setU({
                ...zDemo,
                opinie: zDemo.opinie.filter((o) => !o.id.startsWith("p")),
              });
              setZDemo(null);
            }}
          >
            Przenieś ustawienia
          </button>
        </div>
      )}

      <div
        className="rounded-2xl border border-gray-200 dark:border-gray-800 p-2 sm:p-3"
        style={{
          background:
            u.motyw === "ciemny"
              ? "#0b0b1a"
              : "linear-gradient(135deg,#f6f5fb,#eef6ff)",
        }}
      >
        <div
          className={
            u.uklad === "plakietka" ? "flex min-h-[200px] items-end" : ""
          }
        >
          <WidgetOpinii
            key={u.uklad}
            u={u}
            google={google}
            przyklad={tryb === "demo"}
          />
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="grid content-start gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 p-5">
          <h3 className="text-base font-bold text-gray-900 dark:text-white">
            1. Wygląd
          </h3>
          <div>
            <span className={ETYKIETA}>Układ</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {UKLADY.map(([k, n]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={u.uklad === k}
                  onClick={() => ustaw("uklad", k)}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${u.uklad === k ? "border-accent bg-accent text-white" : "border-gray-300 text-gray-700 hover:border-accent dark:border-gray-700 dark:text-gray-300"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <label>
            <span className={ETYKIETA}>Nagłówek</span>
            <input
              className={POLE}
              maxLength={80}
              value={u.tytul}
              onChange={(e) => ustaw("tytul", e.target.value)}
              placeholder="Bez nagłówka"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className={ETYKIETA}>Motyw</span>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-gray-300 p-1 dark:border-gray-700">
                {(["jasny", "ciemny"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={u.motyw === m}
                    onClick={() => ustaw("motyw", m)}
                    className={`rounded-md py-1.5 text-xs font-semibold capitalize ${u.motyw === m ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" : "text-gray-600 dark:text-gray-400"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <label>
              <span className={ETYKIETA}>Zaokrąglenie: {u.zaokr} px</span>
              <input
                type="range"
                min={0}
                max={28}
                value={u.zaokr}
                onChange={(e) => ustaw("zaokr", Number(e.target.value))}
                className="mt-2 w-full accent-[var(--color-accent,#6E2CFF)]"
              />
            </label>
          </div>
          <div>
            <span className={ETYKIETA}>Kolor przycisków</span>
            <div className="flex flex-wrap items-center gap-2">
              {AKCENTY.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={`Kolor ${k}`}
                  onClick={() => ustaw("akcent", k)}
                  className={`h-8 w-8 rounded-full ring-offset-2 transition dark:ring-offset-gray-900 ${u.akcent.toLowerCase() === k.toLowerCase() ? "ring-2 ring-gray-900 dark:ring-white" : ""}`}
                  style={{ background: k }}
                />
              ))}
              <label
                className="relative h-8 w-8 cursor-pointer overflow-hidden rounded-full border border-dashed border-gray-400"
                title="Własny kolor"
              >
                <input
                  type="color"
                  value={u.akcent}
                  onChange={(e) => ustaw("akcent", e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  aria-label="Własny kolor"
                />
                <span className="flex h-full items-center justify-center text-xs text-gray-500">
                  +
                </span>
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label>
              <span className={ETYKIETA}>Pokazuj od</span>
              <select
                className={POLE}
                value={u.minOcena}
                onChange={(e) => ustaw("minOcena", Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? "wszystkie oceny" : `${n} ★ wzwyż`}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={ETYKIETA}>Kolejność</span>
              <select
                className={POLE}
                value={u.sort}
                onChange={(e) =>
                  ustaw("sort", e.target.value as UstWidget["sort"])
                }
              >
                <option value="najnowsze">najnowsze</option>
                <option value="najlepsze">najlepsze</option>
                <option value="wlasna">moja kolejność</option>
              </select>
            </label>
          </div>
          <label>
            <span className={ETYKIETA}>Liczba opinii w widgecie: {u.ile}</span>
            <input
              type="range"
              min={1}
              max={MAX_OPINII}
              value={u.ile}
              onChange={(e) => ustaw("ile", Number(e.target.value))}
              className="w-full"
            />
          </label>
          <div className="grid gap-3">
            <Przelacznik
              etykieta="Średnia ocen i liczba opinii"
              wl={u.srednia}
              set={(v) => ustaw("srednia", v)}
            />
            <Przelacznik
              etykieta="Filtr po źródłach (Google, Facebook…)"
              wl={u.filtr}
              set={(v) => ustaw("filtr", v)}
            />
            <Przelacznik
              etykieta="Karuzela przewija się sama"
              wl={u.auto}
              set={(v) => ustaw("auto", v)}
            />
          </div>
        </section>

        <section className="grid content-start gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 p-5">
          <h3 className="text-base font-bold text-gray-900 dark:text-white">
            2. Wizytówka Google
          </h3>
          <p className="-mt-2 text-sm text-gray-600 dark:text-gray-400">
            Średnia i liczba opinii odświeżają się same z Google, a przycisk
            „Wystaw opinię” prowadzi prosto do formularza oceny.
          </p>
          {google ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 text-sm dark:border-gray-700">
              <span className="min-w-0">
                <b className="block truncate text-gray-900 dark:text-white">
                  {google.nazwa}
                </b>
                <span className="text-gray-600 dark:text-gray-400">
                  ★ {google.ocena.toLocaleString("pl-PL")} · {google.liczba}{" "}
                  opinii w Google
                </span>
              </span>
              <button
                type="button"
                className="text-xs font-semibold text-accent underline"
                onClick={() => {
                  setGoogle(null);
                  setU((p) => ({ ...p, googleId: "", googleNazwa: "" }));
                }}
              >
                Zmień
              </button>
            </div>
          ) : (
            <form onSubmit={znajdz} className="flex gap-2">
              <input
                className={POLE}
                value={szukaj}
                onChange={(e) => setSzukaj(e.target.value)}
                placeholder="Nazwa firmy i miasto"
                aria-label="Nazwa firmy w Google"
              />
              <button type="submit" className="btn-primary shrink-0 !px-4">
                Znajdź
              </button>
            </form>
          )}
          {szStan && (
            <p className="text-sm text-gray-600 dark:text-gray-400">{szStan}</p>
          )}
          {wyniki.length > 0 && (
            <ul className="grid gap-2">
              {wyniki.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => wybierz(m)}
                    className="w-full rounded-xl border border-gray-200 p-3 text-left text-sm transition hover:border-accent dark:border-gray-700"
                  >
                    <b className="block text-gray-900 dark:text-white">
                      {m.nazwa}
                    </b>
                    <span className="block text-xs text-gray-500">
                      {m.adres}
                    </span>
                    <span className="text-xs text-gray-700 dark:text-gray-300">
                      {m.liczba
                        ? `★ ${m.ocena.toLocaleString("pl-PL")} · ${m.liczba} opinii`
                        : "brak opinii"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-2 text-base font-bold text-gray-900 dark:text-white">
            3. Opinie z różnych źródeł ({u.opinie.length}/{MAX_OPINII})
          </h3>
          <p className="-mt-2 text-sm text-gray-600 dark:text-gray-400">
            Wklej treść opinii i link do niej, a klient w widgecie kliknie i
            zobaczy oryginał w Google, na Facebooku, Booksy czy ZnanymLekarzu.
          </p>
          <form onSubmit={dodaj} className="grid gap-2">
            <div className="grid grid-cols-2 gap-2">
              <input
                className={POLE}
                required
                maxLength={80}
                value={nowa.autor}
                onChange={(e) => setNowa({ ...nowa, autor: e.target.value })}
                placeholder="Autor, np. Anna K."
                aria-label="Autor opinii"
              />
              <select
                className={POLE}
                value={nowa.zrodlo}
                onChange={(e) =>
                  setNowa({ ...nowa, zrodlo: e.target.value as Zrodlo })
                }
                aria-label="Źródło opinii"
              >
                {zrodlaLista.map(([k, z]) => (
                  <option key={k} value={k}>
                    {k === "wlasne" ? "Własna (mail, ankieta)" : z.nazwa}
                  </option>
                ))}
              </select>
            </div>
            <div
              className="flex items-center gap-1"
              role="radiogroup"
              aria-label="Ocena"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={nowa.ocena === n}
                  aria-label={`${n} na 5`}
                  onClick={() => setNowa({ ...nowa, ocena: n })}
                  className={`text-2xl leading-none transition hover:scale-110 ${n <= nowa.ocena ? "text-amber-400" : "text-gray-300 dark:text-gray-700"}`}
                >
                  ★
                </button>
              ))}
              <input
                type="date"
                className={`${POLE} ml-auto !w-auto`}
                value={nowa.data}
                max={dzis()}
                onChange={(e) => setNowa({ ...nowa, data: e.target.value })}
                aria-label="Data opinii"
              />
            </div>
            <textarea
              className={POLE}
              required
              rows={3}
              maxLength={1200}
              value={nowa.tekst}
              onChange={(e) => setNowa({ ...nowa, tekst: e.target.value })}
              placeholder="Treść opinii"
              aria-label="Treść opinii"
            />
            <input
              className={POLE}
              type="url"
              pattern="https://.*"
              value={nowa.link}
              onChange={(e) => setNowa({ ...nowa, link: e.target.value })}
              placeholder="Link do opinii, https://… (opcjonalnie)"
              aria-label="Link do opinii"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn-primary"
                disabled={!nowa.id && u.opinie.length >= MAX_OPINII}
              >
                {nowa.id ? "Zapisz zmiany" : "Dodaj opinię"}
              </button>
              {nowa.id && (
                <button
                  type="button"
                  className="text-sm text-gray-600 underline dark:text-gray-400"
                  onClick={() => setNowa(PUSTA)}
                >
                  Anuluj
                </button>
              )}
              <button
                type="button"
                className="ml-auto text-sm font-semibold text-accent underline"
                onClick={() => setPokazWiele(!pokazWiele)}
              >
                Wklej wiele naraz
              </button>
            </div>
          </form>
          {pokazWiele && (
            <div className="grid gap-2">
              <textarea
                className={`${POLE} font-mono text-xs`}
                rows={4}
                value={wiele}
                onChange={(e) => setWiele(e.target.value)}
                placeholder={
                  "Jedna opinia w linii: Autor | ocena | treść | źródło | link | data\nAnna K. | 5 | Świetna obsługa | Google | https://maps.app.goo.gl/... | 2026-11-20"
                }
                aria-label="Wiele opinii"
              />
              <button
                type="button"
                className="btn-secondary justify-self-start"
                onClick={() => {
                  const l = parsujWiele(wiele);
                  setU((p) => ({
                    ...p,
                    opinie: [...l, ...p.opinie].slice(0, MAX_OPINII),
                  }));
                  setWiele("");
                  setPokazWiele(false);
                }}
              >
                Dodaj z listy
              </button>
            </div>
          )}
          {u.opinie.length > 0 && (
            <ul className="grid max-h-80 gap-2 overflow-y-auto pr-1">
              {u.opinie.map((o, i) => (
                <li
                  key={o.id}
                  className="flex items-start gap-2 rounded-xl border border-gray-200 p-2.5 text-sm dark:border-gray-700"
                >
                  <span
                    className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                    style={{ background: ZRODLA[o.zrodlo].kolor }}
                  >
                    {ZRODLA[o.zrodlo].znak}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="text-gray-900 dark:text-white">{o.autor}</b>{" "}
                    <span className="text-amber-500">
                      {"★".repeat(o.ocena)}
                    </span>
                    <span className="block truncate text-gray-600 dark:text-gray-400">
                      {o.tekst}
                    </span>
                  </span>
                  <span className="flex shrink-0 gap-1 text-xs">
                    <button
                      type="button"
                      aria-label="W górę"
                      onClick={() => przesun(i, -1)}
                      className="rounded px-1.5 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      aria-label="W dół"
                      onClick={() => przesun(i, 1)}
                      className="rounded px-1.5 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => setNowa(o)}
                      className="rounded px-1.5 py-1 text-accent hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      Edytuj
                    </button>
                    <button
                      type="button"
                      aria-label={`Usuń opinię ${o.autor}`}
                      onClick={() =>
                        ustaw(
                          "opinie",
                          u.opinie.filter((x) => x.id !== o.id),
                        )
                      }
                      className="rounded px-1.5 py-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      ✕
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 p-5">
        <h3 className="text-base font-bold text-gray-900 dark:text-white">
          4. Kod na stronę
        </h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {tryb === "demo"
            ? "Po zakupie dostajesz ten kod z własnym identyfikatorem, a ustawienia z tego podglądu przeniesiesz do panelu jednym kliknięciem. Zmiany w panelu działają na stronie od razu, bez ponownego wklejania."
            : "Wklej w miejscu, gdzie mają być opinie (WordPress: blok „Własny HTML”). Widget sam dopasowuje wysokość. Zmiany zapisane w panelu działają od razu."}
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-gray-950 p-3 text-xs text-gray-100">
          {kod}
        </pre>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {tryb === "panel" ? (
            <>
              <button type="button" className="btn-primary" onClick={zapisz}>
                Zapisz widget
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => kopiuj(kod, "kod")}
              >
                {skopiowane === "kod" ? "Skopiowano" : "Kopiuj kod"}
              </button>
              <button
                type="button"
                className="text-sm text-accent underline"
                onClick={() => kopiuj(ramka, "ramka")}
              >
                {skopiowane === "ramka"
                  ? "Skopiowano"
                  : "Kod bez skryptu (iframe)"}
              </button>
              {zapis && (
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {zapis}
                </span>
              )}
            </>
          ) : (
            <KupOnline id="lead-widget-opinii" />
          )}
        </div>
      </section>
    </div>
  );
}
