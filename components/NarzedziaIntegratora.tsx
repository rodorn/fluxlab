"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  base64urlDoTekstu,
  dekodujJwt,
  drukujJson,
  hmacSha256,
  interpretujCzas,
  nastepneUruchomienia,
  opiszCron,
  oczyscPodpis,
  parsujCron,
  parsujJson,
  porownajPodpis,
  zbudujCron,
  type KreatorCron,
} from "@/lib/narzedzia-fl/narzedzia-integratora";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Karta = "cron" | "jwt" | "json" | "hmac" | "czas";

const KARTY: { id: Karta; nazwa: string; krotko: string }[] = [
  { id: "cron", nazwa: "Cron", krotko: "Harmonogram" },
  { id: "jwt", nazwa: "JWT", krotko: "Token" },
  { id: "json", nazwa: "JSON", krotko: "Format" },
  { id: "hmac", nazwa: "HMAC", krotko: "Podpis" },
  { id: "czas", nazwa: "Czas", krotko: "Znacznik" },
];

const POLE =
  "w-full min-h-[44px] rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";
const MONO = "font-mono text-[13px] leading-relaxed";
const ETYKIETA = "block text-sm font-medium text-gray-900 dark:text-white";
const PODPOWIEDZ = "mt-1 text-xs text-gray-500 dark:text-gray-400";
const PRZYCISK = "btn-secondary !px-3 !py-2 min-h-[44px] text-sm";
const KARTA_WYNIKU =
  "rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-4";

function Kopiuj({
  tekst,
  etykieta = "Kopiuj",
  zdarzenie,
}: {
  tekst: string;
  etykieta?: string;
  zdarzenie: string;
}) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      disabled={!tekst}
      onClick={async () => {
        zglosZdarzenie(zdarzenie);
        try {
          await navigator.clipboard.writeText(tekst);
          setOk(true);
          setTimeout(() => setOk(false), 2200);
        } catch {
          setOk(false);
        }
      }}
      className={`${PRZYCISK} disabled:opacity-50 print:hidden`}
    >
      {ok ? "Skopiowano" : etykieta}
    </button>
  );
}

function Blad({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
    >
      {children}
    </p>
  );
}

/* ------------------------------------------------------------ ilustracja */

function Ikona({ id }: { id: Karta }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (id) {
    case "cron":
      return (
        <g {...p}>
          <circle cx="0" cy="0" r="12" />
          <path d="M0 -7 V0 L6 4" />
        </g>
      );
    case "jwt":
      return (
        <g {...p}>
          <rect x="-12" y="-12" width="24" height="6" rx="2" />
          <rect x="-12" y="-3" width="24" height="6" rx="2" />
          <rect x="-12" y="6" width="24" height="6" rx="2" />
        </g>
      );
    case "json":
      return (
        <g {...p}>
          <path d="M-4 -12 C-9 -12 -8 -3 -12 0 C-8 3 -9 12 -4 12" />
          <path d="M4 -12 C9 -12 8 -3 12 0 C8 3 9 12 4 12" />
        </g>
      );
    case "hmac":
      return (
        <g {...p}>
          <rect x="-10" y="-2" width="20" height="14" rx="3" />
          <path d="M-6 -2 V-6 A6 6 0 0 1 6 -6 V-2" />
          <path d="M0 3 V7" />
        </g>
      );
    case "czas":
      return (
        <g {...p}>
          <rect x="-12" y="-10" width="24" height="22" rx="3" />
          <path d="M-12 -3 H12 M-6 -13 V-8 M6 -13 V-8" />
          <path d="M-5 4 H-4 M0 4 H1 M5 4 H6" />
        </g>
      );
  }
}

function Schemat({
  aktywna,
  onWybierz,
}: {
  aktywna: Karta;
  onWybierz: (k: Karta) => void;
}) {
  const xs = KARTY.map((_, i) => 38 + i * 71);
  const sciezka = `M${xs[0]} 38 L${xs[4]} 38`;
  return (
    <svg
      viewBox="0 0 360 100"
      className="block h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={sciezka}
        className="stroke-gray-300 dark:stroke-gray-700"
        strokeWidth="2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      {KARTY.map((k, i) => {
        const a = k.id === aktywna;
        return (
          <g
            key={k.id}
            onClick={() => onWybierz(k.id)}
            className="cursor-pointer [&_rect.pole]:transition-all [&_rect.pole]:duration-300 motion-reduce:[&_rect.pole]:transition-none hover:[&_rect.pole]:opacity-80"
            style={{
              transform: a ? "translateY(-2px)" : undefined,
              transition: "transform .25s",
            }}
          >
            <rect
              className={`pole ${a ? "fill-teal-700 stroke-teal-900 dark:stroke-teal-400" : "fill-gray-100 stroke-gray-300 dark:fill-gray-800 dark:stroke-gray-600"}`}
              x={xs[i] - 29}
              y={9}
              width={58}
              height={58}
              rx={14}
              strokeWidth="1.5"
            />
            <g
              transform={`translate(${xs[i]} 38)`}
              className={a ? "text-white" : "text-gray-700 dark:text-gray-200"}
            >
              <Ikona id={k.id} />
            </g>
            <text
              x={xs[i]}
              y={84}
              textAnchor="middle"
              fontSize="11"
              fontWeight={a ? 700 : 500}
              className="fill-gray-800 dark:fill-gray-200"
            >
              {k.nazwa}
            </text>
          </g>
        );
      })}
      <g className="motion-reduce:hidden">
        <circle r="4" fill="#d97706">
          <animateMotion dur="7s" repeatCount="indefinite" path={sciezka} />
        </circle>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ CRON */

const PRESETY = [
  { w: "*/5 * * * *", n: "Co 5 minut" },
  { w: "0 * * * *", n: "Co godzinę" },
  { w: "0 8 * * 1-5", n: "Dni robocze 8:00" },
  { w: "30 2 * * *", n: "Codziennie 2:30" },
  { w: "0 9 * * 1", n: "Poniedziałek 9:00" },
  { w: "0 0 1 * *", n: "1. dnia miesiąca" },
];

const DNI_SELECT = [
  "niedziela",
  "poniedziałek",
  "wtorek",
  "środa",
  "czwartek",
  "piątek",
  "sobota",
];

function Zegar({ data }: { data: Date | null }) {
  const h = data ? data.getHours() % 12 : 0;
  const m = data ? data.getMinutes() : 0;
  const katH = (h + m / 60) * 30;
  const katM = m * 6;
  const przejscie = "transform .7s cubic-bezier(.3,.7,.3,1)";
  return (
    <svg
      viewBox="0 0 100 100"
      className="block h-auto w-24 shrink-0 sm:w-28"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        className="fill-gray-50 stroke-gray-400 dark:fill-gray-900 dark:stroke-gray-500"
        strokeWidth="3"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="9"
          x2="50"
          y2={i % 3 === 0 ? 17 : 13}
          className="stroke-gray-500 dark:stroke-gray-400"
          strokeWidth={i % 3 === 0 ? 3 : 1.5}
          transform={`rotate(${i * 30} 50 50)`}
          strokeLinecap="round"
        />
      ))}
      <g
        style={{
          transform: `rotate(${katH}deg)`,
          transformOrigin: "50px 50px",
          transition: przejscie,
        }}
        className="motion-reduce:!transition-none"
      >
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="26"
          className="stroke-gray-900 dark:stroke-white"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>
      <g
        style={{
          transform: `rotate(${katM}deg)`,
          transformOrigin: "50px 50px",
          transition: przejscie,
        }}
        className="motion-reduce:!transition-none"
      >
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="14"
          stroke="#0f766e"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <circle cx="50" cy="50" r="4" fill="#0f766e" />
    </svg>
  );
}

const dwie = (n: number) => String(n).padStart(2, "0");
const dataKrotko = (d: Date) =>
  new Intl.DateTimeFormat("pl-PL", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d) +
  ", " +
  dwie(d.getHours()) +
  ":" +
  dwie(d.getMinutes());

function PanelCron({
  wyrazenie,
  ustaw,
}: {
  wyrazenie: string;
  ustaw: (v: string) => void;
}) {
  const [teraz, setTeraz] = useState<Date | null>(null);
  const [k, setK] = useState<KreatorCron>({
    tryb: "robocze",
    co: 15,
    godzina: 8,
    minuta: 0,
    dzienTygodnia: 1,
    dzienMiesiaca: 1,
  });
  useEffect(() => setTeraz(new Date()), [wyrazenie]);

  const wynik = useMemo(() => parsujCron(wyrazenie), [wyrazenie]);
  const biegi = useMemo(
    () => (wynik.ok && teraz ? nastepneUruchomienia(wynik.cron, teraz, 5) : []),
    [wynik, teraz],
  );

  function zmienKreator(zmiana: Partial<KreatorCron>) {
    const nowy = { ...k, ...zmiana };
    setK(nowy);
    ustaw(zbudujCron(nowy));
    zglosZdarzenie("integrator_cron_kreator");
  }
  const lista = (
    n: string,
    v: number,
    min: number,
    max: number,
    onChange: (x: number) => void,
    sufiks: string,
  ) => (
    <div>
      <label htmlFor={`cr-${n}`} className={ETYKIETA}>
        {n}
      </label>
      <div className="mt-1 flex items-center gap-2">
        <input
          id={`cr-${n}`}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={v}
          onChange={(e) =>
            onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))
          }
          className={POLE}
        />
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {sufiks}
        </span>
      </div>
    </div>
  );

  const opis = wynik.ok ? opiszCron(wynik.cron) : "";
  const tekstDoKopii = wynik.ok
    ? `${wyrazenie.trim()}\n${opis}\nNajbliższe: ${biegi.map(dataKrotko).join("; ")}`
    : "";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 print:hidden">
        <div>
          <label htmlFor="cr-wyr" className={ETYKIETA}>
            Wyrażenie cron
          </label>
          <input
            id="cr-wyr"
            type="text"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            value={wyrazenie}
            onChange={(e) => ustaw(e.target.value)}
            aria-invalid={!wynik.ok}
            className={`${POLE} mt-1 ${MONO}`}
          />
          <p className={PODPOWIEDZ}>
            Pięć pól: minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia.
            Obsługuję też skróty (@daily) i nazwy (MON, JAN).
          </p>
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Gotowe harmonogramy"
        >
          {PRESETY.map((p) => (
            <button
              key={p.w}
              type="button"
              onClick={() => ustaw(p.w)}
              aria-pressed={wyrazenie.trim() === p.w}
              className="min-h-[40px] rounded-full border border-gray-300 px-3 text-xs font-medium text-gray-800 transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-teal-700 aria-pressed:bg-teal-700 aria-pressed:text-white dark:border-gray-700 dark:text-gray-200"
            >
              {p.n}
            </button>
          ))}
        </div>
        <fieldset className="rounded-xl border border-gray-200 p-3 dark:border-gray-800">
          <legend className="px-1 text-sm font-bold text-gray-900 dark:text-white">
            Kreator
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="cr-tryb" className={ETYKIETA}>
                Jak często
              </label>
              <select
                id="cr-tryb"
                value={k.tryb}
                onChange={(e) =>
                  zmienKreator({ tryb: e.target.value as KreatorCron["tryb"] })
                }
                className={`${POLE} mt-1`}
              >
                <option value="minuty">Co kilka minut</option>
                <option value="godziny">Co kilka godzin</option>
                <option value="dziennie">Codziennie o stałej porze</option>
                <option value="robocze">W dni robocze o stałej porze</option>
                <option value="tygodniowo">Raz w tygodniu</option>
                <option value="miesiecznie">Raz w miesiącu</option>
              </select>
            </div>
            {(k.tryb === "minuty" || k.tryb === "godziny") &&
              lista(
                "Co ile",
                k.co,
                1,
                k.tryb === "minuty" ? 59 : 23,
                (co) => zmienKreator({ co }),
                k.tryb === "minuty" ? "min" : "godz.",
              )}
            {k.tryb !== "minuty" &&
              k.tryb !== "godziny" &&
              lista(
                "Godzina",
                k.godzina,
                0,
                23,
                (godzina) => zmienKreator({ godzina }),
                "",
              )}
            {k.tryb !== "minuty" &&
              lista(
                "Minuta",
                k.minuta,
                0,
                59,
                (minuta) => zmienKreator({ minuta }),
                "",
              )}
            {k.tryb === "tygodniowo" && (
              <div>
                <label htmlFor="cr-dt" className={ETYKIETA}>
                  Dzień tygodnia
                </label>
                <select
                  id="cr-dt"
                  value={k.dzienTygodnia}
                  onChange={(e) =>
                    zmienKreator({ dzienTygodnia: Number(e.target.value) })
                  }
                  className={`${POLE} mt-1`}
                >
                  {DNI_SELECT.map((d, i) => (
                    <option key={d} value={i}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {k.tryb === "miesiecznie" &&
              lista(
                "Dzień miesiąca",
                k.dzienMiesiaca,
                1,
                31,
                (dzienMiesiaca) => zmienKreator({ dzienMiesiaca }),
                "",
              )}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="min-w-0 space-y-4">
        {!wynik.ok ? (
          <Blad>{wynik.blad}</Blad>
        ) : (
          <>
            <div className={`${KARTA_WYNIKU} flex items-center gap-4`}>
              <Zegar data={biegi[0] ?? null} />
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Po ludzku
                </p>
                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                  {opis}
                </p>
                <p
                  className={`mt-2 break-all text-gray-600 dark:text-gray-400 ${MONO}`}
                >
                  {wyrazenie.trim()}
                </p>
              </div>
            </div>
            <div className={`${KARTA_WYNIKU} min-h-[13rem]`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Następne 5 uruchomień
                </h3>
                <Kopiuj
                  tekst={tekstDoKopii}
                  etykieta="Kopiuj wynik"
                  zdarzenie="integrator_cron_kopiuj"
                />
              </div>
              {!teraz ? (
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                  Liczę…
                </p>
              ) : biegi.length === 0 ? (
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                  To wyrażenie nie uruchomi się w ciągu najbliższych 8 lat, na
                  przykład dlatego, że wskazuje 30 lutego. Sprawdź dzień
                  miesiąca i miesiąc.
                </p>
              ) : (
                <ol className="mt-3 space-y-1.5">
                  {biegi.map((d, i) => (
                    <li
                      key={d.getTime()}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="tabular-nums text-gray-900 dark:text-white">
                        <span className="mr-2 text-gray-400">{i + 1}.</span>
                        {dataKrotko(d)}
                      </span>
                      <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
                        {zaIle(d, teraz)}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Czas lokalny Twojej przeglądarki. Serwer z inną strefą (często
                UTC) uruchomi zadanie o innej godzinie na ścianie.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function zaIle(d: Date, od: Date): string {
  const s = Math.round((d.getTime() - od.getTime()) / 1000);
  if (s < 3600) return `za ${Math.max(1, Math.round(s / 60))} min`;
  if (s < 86400)
    return `za ${Math.floor(s / 3600)} godz. ${Math.round((s % 3600) / 60)} min`;
  const dni = Math.floor(s / 86400);
  return `za ${dni} ${dni === 1 ? "dzień" : "dni"}`;
}

/* ------------------------------------------------------------------- JWT */

function przykladowyJwt(): string {
  const b = (o: unknown) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o))))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  const t = Math.floor(Date.now() / 1000);
  return `${b({ alg: "HS256", typ: "JWT" })}.${b({ sub: "user_1042", name: "Anna Nowak", role: "admin", iat: t - 600, exp: t + 3000 })}.podpis_przykladowy_nie_prawdziwy`;
}

function PanelJwt() {
  const [token, setToken] = useState("");
  const [teraz, setTeraz] = useState<Date | null>(null);
  useEffect(() => {
    setTeraz(new Date());
    setToken(przykladowyJwt());
  }, []);
  const w = useMemo(
    () => (teraz ? dekodujJwt(token, teraz) : null),
    [token, teraz],
  );

  const kolor =
    !w || !w.ok
      ? ""
      : w.status === "wazny"
        ? "border-green-700 bg-green-50 text-green-900 dark:border-green-700 dark:bg-green-950/40 dark:text-green-200"
        : w.status === "wygasl"
          ? "border-red-700 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          : "border-amber-700 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3 print:hidden">
        <label htmlFor="jw-token" className={ETYKIETA}>
          Token JWT
        </label>
        <textarea
          id="jw-token"
          rows={9}
          spellCheck={false}
          autoComplete="off"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIs…"
          className={`${POLE} ${MONO} break-all`}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={PRZYCISK}
            onClick={() => setToken(przykladowyJwt())}
          >
            Wstaw przykład
          </button>
          <button
            type="button"
            className={PRZYCISK}
            onClick={() => setToken("")}
            disabled={!token}
          >
            Wyczyść
          </button>
        </div>
        <p className={PODPOWIEDZ}>
          Token jest odczytywany w przeglądarce i nie trafia do adresu strony
          ani na serwer.
        </p>
      </div>

      <div aria-live="polite" className="min-w-0 space-y-4">
        {!teraz ? (
          <div
            className={`${KARTA_WYNIKU} min-h-[10rem] text-sm text-gray-500`}
          >
            Liczę…
          </div>
        ) : !w || !w.ok ? (
          <Blad>{w && !w.ok ? w.blad : ""}</Blad>
        ) : (
          <>
            <div className={`rounded-xl border-2 p-4 ${kolor}`}>
              <p className="text-sm font-bold">
                {w.status === "wazny"
                  ? "Ważny według zegara"
                  : w.status === "wygasl"
                    ? "Wygasły"
                    : w.status === "jeszcze-nie"
                      ? "Jeszcze nie obowiązuje"
                      : "Bez daty ważności"}
              </p>
              <p className="mt-1 text-sm">{w.statusOpis}</p>
              <Os
                iat={w.iat}
                nbf={w.nbf}
                exp={w.exp}
                teraz={teraz.getTime() / 1000}
              />
            </div>
            <ul className="space-y-1 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
              {w.ostrzezenia.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            {w.daty.length > 0 && (
              <div className={KARTA_WYNIKU}>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Daty w tokenie
                </h3>
                <dl className="mt-2 space-y-2">
                  {w.daty.map((d) => (
                    <div key={d.klucz} className="text-sm">
                      <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        {d.opis}
                      </dt>
                      <dd className="text-gray-900 dark:text-white">
                        {d.lokalnie}{" "}
                        <span className="text-gray-500 dark:text-gray-400">
                          ({d.wzgledny})
                        </span>
                      </dd>
                      <dd
                        className={`text-gray-500 dark:text-gray-400 ${MONO} text-xs`}
                      >
                        {d.iso}, {d.sek}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={KARTA_WYNIKU}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Nagłówek{w.alg ? `, ${w.alg}` : ""}
                  </h3>
                  <Kopiuj
                    tekst={w.naglowekJson}
                    zdarzenie="integrator_jwt_kopiuj"
                  />
                </div>
                <pre
                  className={`mt-2 whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200 ${MONO}`}
                >
                  {w.naglowekJson}
                </pre>
              </div>
              <div className={KARTA_WYNIKU}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Treść (payload)
                  </h3>
                  <Kopiuj
                    tekst={w.trescJson}
                    zdarzenie="integrator_jwt_kopiuj"
                  />
                </div>
                <pre
                  className={`mt-2 whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200 ${MONO}`}
                >
                  {w.trescJson}
                </pre>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Podpis ma {w.podpisDlugosc} znaków base64url. Sprawdzenie, czy
              jest prawdziwy, wymaga klucza i należy do serwera.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/** Oś czasu tokenu: od wystawienia do wygaśnięcia, z markerem „teraz”. */
function Os({
  iat,
  nbf,
  exp,
  teraz,
}: {
  iat: number | null;
  nbf: number | null;
  exp: number | null;
  teraz: number;
}) {
  const start = iat ?? nbf;
  if (start === null && exp === null) return null;
  const punkty = [start, exp, teraz].filter((x): x is number => x !== null);
  let lo = Math.min(...punkty);
  let hi = Math.max(...punkty);
  if (hi - lo < 1) hi = lo + 1;
  const luz = (hi - lo) * 0.06;
  lo -= luz;
  hi += luz;
  const W = 320;
  const x = (v: number) => 10 + ((v - lo) / (hi - lo)) * (W - 20);
  const od = start ?? lo;
  const doo = exp ?? hi;
  const przebyte = Math.max(0, Math.min(teraz, doo) - od);
  return (
    <svg
      viewBox={`0 0 ${W} 54`}
      className="mt-3 block h-auto w-full max-w-[420px]"
      role="img"
      aria-label="Oś czasu tokenu: wystawienie, teraz i wygaśnięcie"
    >
      <line
        x1={x(od)}
        x2={x(doo)}
        y1="24"
        y2="24"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <line
        x1={x(od)}
        x2={x(od + przebyte)}
        y1="24"
        y2="24"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        style={{ transition: "all .5s" }}
      />
      <line
        x1={x(teraz)}
        x2={x(teraz)}
        y1="10"
        y2="38"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x={x(teraz)}
        y="50"
        textAnchor="middle"
        fontSize="10"
        fill="currentColor"
        fontWeight="700"
      >
        teraz
      </text>
      {start !== null && (
        <text
          x={x(start)}
          y="8"
          textAnchor="start"
          fontSize="10"
          fill="currentColor"
        >
          {iat !== null ? "iat" : "nbf"}
        </text>
      )}
      {exp !== null && (
        <text
          x={x(exp)}
          y="8"
          textAnchor="end"
          fontSize="10"
          fill="currentColor"
        >
          exp
        </text>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ JSON */

const PRZYKLAD_JSON =
  '{"zamowienie":{"id":1042,"klient":{"email":"anna@example.pl","nip":null},"pozycje":[{"sku":"A-1","ilosc":2,"cena":49.9},{"sku":"B-7","ilosc":1,"cena":120}],"oplacone":true}}';
const PRZYKLAD_BLAD =
  '{\n  "zamowienie": {\n    "id": 1042,\n    "klient": "Anna"\n    "oplacone": true,\n  }\n}';

function PanelJson() {
  const [tekst, setTekst] = useState(PRZYKLAD_JSON);
  const [wciecie, setWciecie] = useState<"2" | "4" | "tab" | "0">("2");
  const [sortuj, setSortuj] = useState(false);
  const pole = useRef<HTMLTextAreaElement>(null);
  const w = useMemo(() => parsujJson(tekst), [tekst]);
  const wyjscie = w.ok
    ? drukujJson(
        w.wezel,
        wciecie === "tab" ? "tab" : (Number(wciecie) as 0 | 2 | 4),
        sortuj,
      )
    : "";
  const bajty = useMemo(() => new TextEncoder().encode(tekst).length, [tekst]);

  function doBledu() {
    if (w.ok || !pole.current) return;
    pole.current.focus();
    pole.current.setSelectionRange(
      w.blad.pozycja,
      Math.min(tekst.length, w.blad.pozycja + 1),
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3 print:hidden">
        <label htmlFor="js-in" className={ETYKIETA}>
          JSON do sprawdzenia
        </label>
        <textarea
          ref={pole}
          id="js-in"
          rows={12}
          spellCheck={false}
          autoComplete="off"
          value={tekst}
          onChange={(e) => setTekst(e.target.value)}
          aria-invalid={!w.ok}
          className={`${POLE} ${MONO} whitespace-pre`}
          wrap="off"
        />
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="js-w" className={ETYKIETA}>
              Wcięcie
            </label>
            <select
              id="js-w"
              value={wciecie}
              onChange={(e) => setWciecie(e.target.value as typeof wciecie)}
              className={`${POLE} mt-1 !w-auto`}
            >
              <option value="2">2 spacje</option>
              <option value="4">4 spacje</option>
              <option value="tab">Tabulator</option>
              <option value="0">Bez wcięć (minifikacja)</option>
            </select>
          </div>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-gray-900 dark:text-white">
            <input
              type="checkbox"
              checked={sortuj}
              onChange={(e) => setSortuj(e.target.checked)}
              className="h-5 w-5 accent-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            />
            Sortuj klucze
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={PRZYCISK}
            onClick={() => setTekst(PRZYKLAD_JSON)}
          >
            Przykład poprawny
          </button>
          <button
            type="button"
            className={PRZYCISK}
            onClick={() => setTekst(PRZYKLAD_BLAD)}
          >
            Przykład z błędem
          </button>
          <button
            type="button"
            className={PRZYCISK}
            disabled={!w.ok}
            onClick={() => setTekst(wyjscie)}
          >
            Zastosuj w polu
          </button>
        </div>
        <p className={PODPOWIEDZ}>
          Liczby zostają zapisane tak jak je wpisano, więc duże identyfikatory
          nie tracą cyfr. Dane nie opuszczają przeglądarki.
        </p>
      </div>

      <div aria-live="polite" className="min-w-0 space-y-4">
        {w.ok ? (
          <>
            <div className="rounded-xl border-2 border-green-700 bg-green-50 p-4 text-green-900 dark:bg-green-950/40 dark:text-green-200">
              <p className="text-sm font-bold">Poprawny JSON</p>
              <p className="mt-1 text-sm">
                {w.klucze} {w.klucze === 1 ? "pole" : "pól"}, zagnieżdżenie{" "}
                {w.glebokosc + 1} {w.glebokosc === 0 ? "poziom" : "poziomy"},{" "}
                {bajty.toLocaleString("pl-PL")} bajtów na wejściu,{" "}
                {new TextEncoder()
                  .encode(wyjscie)
                  .length.toLocaleString("pl-PL")}{" "}
                na wyjściu.
              </p>
            </div>
            <div className={KARTA_WYNIKU}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  {wciecie === "0" ? "Zminifikowany" : "Sformatowany"}
                </h3>
                <Kopiuj tekst={wyjscie} zdarzenie="integrator_json_kopiuj" />
              </div>
              <pre
                className={`mt-2 max-h-[22rem] overflow-auto whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200 print:max-h-none ${MONO}`}
              >
                {wyjscie}
              </pre>
            </div>
          </>
        ) : (
          <div className="rounded-xl border-2 border-red-700 bg-red-50 p-4 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
            <p className="text-sm font-bold">
              Błąd w linii {w.blad.linia}, kolumnie {w.blad.kolumna}
            </p>
            <p className="mt-1 text-sm">{w.blad.komunikat}</p>
            {w.blad.wskazowka && (
              <p className="mt-1 text-sm">{w.blad.wskazowka}</p>
            )}
            {w.blad.fragment !== "" && (
              <pre
                className={`mt-3 overflow-x-auto rounded-lg bg-white/70 p-2 text-red-950 dark:bg-black/30 dark:text-red-100 ${MONO}`}
              >
                <span className="select-none text-red-700 dark:text-red-300">
                  {String(w.blad.linia).padStart(3, " ")} |{" "}
                </span>
                {w.blad.fragment.length > 120
                  ? w.blad.fragment.slice(
                      Math.max(0, w.blad.kolumna - 40),
                      w.blad.kolumna + 60,
                    )
                  : w.blad.fragment}
                {"\n"}
                <span className="select-none">{"      "}</span>
                {" ".repeat(
                  w.blad.fragment.length > 120
                    ? Math.min(w.blad.kolumna - 1, 40)
                    : w.blad.kolumna - 1,
                )}
                ^
              </pre>
            )}
            <button
              type="button"
              onClick={doBledu}
              className={`${PRZYCISK} mt-3 print:hidden`}
            >
              Pokaż miejsce w polu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ HMAC */

const SNIPPET = `const crypto = require("node:crypto");

function podpisZgodny(surowaTresc, sekret, otrzymany) {
  const oczekiwany = crypto
    .createHmac("sha256", sekret)
    .update(surowaTresc) // dokładnie te bajty, które przyszły
    .digest("hex");
  const a = Buffer.from(oczekiwany);
  const b = Buffer.from(otrzymany);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`;

function PanelHmac() {
  const [sekret, setSekret] = useState("whsec_przyklad_123");
  const [tresc, setTresc] = useState('{"event":"order.paid","id":1042}');
  const [znacznik, setZnacznik] = useState("");
  const [otrzymany, setOtrzymany] = useState("");
  const [wynik, setWynik] = useState<{
    hex: string;
    base64: string;
    base64url: string;
  } | null>(null);
  const [blad, setBlad] = useState("");
  const [pokazSekret, setPokazSekret] = useState(false);

  const podpisywane =
    znacznik.trim() !== "" ? `${znacznik.trim()}.${tresc}` : tresc;

  useEffect(() => {
    let aktualne = true;
    if (!globalThis.crypto?.subtle) {
      setBlad(
        "Ta przeglądarka nie udostępnia Web Crypto na tej stronie (potrzebne jest połączenie HTTPS).",
      );
      return;
    }
    if (sekret === "") {
      setWynik(null);
      setBlad("");
      return;
    }
    hmacSha256(sekret, podpisywane)
      .then((r) => {
        if (aktualne) {
          setWynik(r);
          setBlad("");
        }
      })
      .catch(() => aktualne && setBlad("Nie udało się wyliczyć podpisu."));
    return () => {
      aktualne = false;
    };
  }, [sekret, podpisywane]);

  const { podpis: czysty, prefiks } = oczyscPodpis(otrzymany);
  const zgodnosc =
    wynik && otrzymany.trim() !== "" ? porownajPodpis(otrzymany, wynik) : null;
  const wspolne = wynik && otrzymany.trim() !== "" && zgodnosc === null;
  const podpowiedz =
    wspolne && wynik
      ? czysty.toLowerCase() === czysty.trim().toLowerCase() &&
        czysty.length !== 64 &&
        /^[0-9a-f]+$/i.test(czysty)
        ? `Otrzymany podpis ma ${czysty.length} znaków hex, a SHA-256 daje 64. Może to inny algorytm (SHA-1 ma 40, SHA-512 128).`
        : "Najczęstsze przyczyny: inny sekret, treść zmieniona po drodze (formatowanie JSON, białe znaki, kodowanie), albo podpis liczony z dodanym znacznikiem czasu."
      : "";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 print:hidden">
        <div>
          <label htmlFor="hm-sekret" className={ETYKIETA}>
            Sekret webhooka
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="hm-sekret"
              type={pokazSekret ? "text" : "password"}
              spellCheck={false}
              autoComplete="off"
              value={sekret}
              onChange={(e) => setSekret(e.target.value)}
              className={`${POLE} ${MONO}`}
            />
            <button
              type="button"
              onClick={() => setPokazSekret((x) => !x)}
              aria-pressed={pokazSekret}
              className={`${PRZYCISK} shrink-0`}
            >
              {pokazSekret ? "Ukryj" : "Pokaż"}
            </button>
          </div>
          <p className={PODPOWIEDZ}>
            Traktowany jako tekst UTF-8. Nigdzie nie jest wysyłany ani
            zapisywany w adresie.
          </p>
        </div>
        <div>
          <label htmlFor="hm-tresc" className={ETYKIETA}>
            Treść żądania (surowe body)
          </label>
          <textarea
            id="hm-tresc"
            rows={6}
            spellCheck={false}
            value={tresc}
            onChange={(e) => setTresc(e.target.value)}
            className={`${POLE} mt-1 ${MONO}`}
          />
        </div>
        <div>
          <label htmlFor="hm-czas" className={ETYKIETA}>
            Znacznik czasu (opcjonalnie, styl Stripe)
          </label>
          <input
            id="hm-czas"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={znacznik}
            onChange={(e) => setZnacznik(e.target.value)}
            placeholder="np. 1796477400"
            className={`${POLE} mt-1 ${MONO}`}
          />
          <p className={PODPOWIEDZ}>
            Gdy wpiszesz, podpisujemy ciąg „znacznik.treść”, jak robi to Stripe.
          </p>
        </div>
        <div>
          <label htmlFor="hm-otrz" className={ETYKIETA}>
            Podpis z nagłówka do sprawdzenia
          </label>
          <input
            id="hm-otrz"
            type="text"
            spellCheck={false}
            autoComplete="off"
            value={otrzymany}
            onChange={(e) => setOtrzymany(e.target.value)}
            placeholder="sha256=… albo sam podpis"
            className={`${POLE} mt-1 ${MONO}`}
          />
          <div className="mt-2">
            <button
              type="button"
              disabled={!wynik}
              onClick={() => wynik && setOtrzymany(wynik.hex)}
              className={PRZYCISK}
            >
              Wstaw poprawny podpis (próba)
            </button>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="min-w-0 space-y-4">
        {blad ? (
          <Blad>{blad}</Blad>
        ) : !wynik ? (
          <div
            className={`${KARTA_WYNIKU} min-h-[8rem] text-sm text-gray-600 dark:text-gray-400`}
          >
            Wpisz sekret i treść żądania, a pokażę podpis HMAC SHA-256.
          </div>
        ) : (
          <>
            {otrzymany.trim() !== "" && (
              <div
                className={`rounded-xl border-2 p-4 ${zgodnosc ? "border-green-700 bg-green-50 text-green-900 dark:bg-green-950/40 dark:text-green-200" : "border-red-700 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"}`}
              >
                <p className="text-sm font-bold">
                  {zgodnosc ? "Podpisy są zgodne" : "Podpisy się nie zgadzają"}
                </p>
                <p className="mt-1 text-sm">
                  {zgodnosc
                    ? `Zgodność w zapisie ${zgodnosc === "hex" ? "szesnastkowym" : zgodnosc === "base64" ? "base64" : "base64url"}${prefiks ? `, prefiks „${prefiks}” pominięty` : ""}.`
                    : podpowiedz}
                </p>
              </div>
            )}
            <div className={KARTA_WYNIKU}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Szesnastkowo (hex)
                </h3>
                <Kopiuj tekst={wynik.hex} zdarzenie="integrator_hmac_kopiuj" />
              </div>
              <p
                className={`mt-2 break-all text-gray-800 dark:text-gray-200 ${MONO}`}
              >
                {wynik.hex}
              </p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Base64
                </h3>
                <Kopiuj
                  tekst={wynik.base64}
                  zdarzenie="integrator_hmac_kopiuj"
                />
              </div>
              <p
                className={`mt-2 break-all text-gray-800 dark:text-gray-200 ${MONO}`}
              >
                {wynik.base64}
              </p>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Podpisano{" "}
                {new TextEncoder()
                  .encode(podpisywane)
                  .length.toLocaleString("pl-PL")}{" "}
                bajtów. Jedna spacja lub znak nowego wiersza więcej zmienia cały
                podpis.
              </p>
            </div>
            <details className="rounded-xl border border-gray-200 p-3 dark:border-gray-800 print:hidden">
              <summary className="min-h-[40px] cursor-pointer py-2 text-sm font-semibold text-gray-900 dark:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                Jak sprawdzić podpis w Node.js
              </summary>
              <pre
                className={`mt-2 overflow-x-auto text-gray-800 dark:text-gray-200 ${MONO}`}
              >
                {SNIPPET}
              </pre>
              <Kopiuj
                tekst={SNIPPET}
                etykieta="Kopiuj kod"
                zdarzenie="integrator_hmac_kod"
              />
            </details>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ CZAS */

function PanelCzas({
  wartosc,
  ustaw,
}: {
  wartosc: string;
  ustaw: (v: string) => void;
}) {
  const [teraz, setTeraz] = useState<Date | null>(null);
  useEffect(() => setTeraz(new Date()), [wartosc]);
  const w = useMemo(
    () => (teraz ? interpretujCzas(wartosc, teraz) : null),
    [wartosc, teraz],
  );
  const wiersze =
    w && w.ok
      ? [
          ["Sekundy (Unix)", String(w.sek)],
          ["Milisekundy", String(w.ms)],
          ["ISO 8601, UTC", w.iso],
          ["UTC", w.utc],
          ["Warszawa", w.warszawa],
          ["Twoja strefa", w.lokalnie],
        ]
      : [];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3 print:hidden">
        <label htmlFor="cz-in" className={ETYKIETA}>
          Znacznik czasu lub data
        </label>
        <input
          id="cz-in"
          type="text"
          spellCheck={false}
          autoComplete="off"
          value={wartosc}
          onChange={(e) => ustaw(e.target.value)}
          placeholder="1796477400 albo 2026-12-05 14:30"
          className={`${POLE} ${MONO}`}
        />
        <p className={PODPOWIEDZ}>
          Liczby do 11 cyfr to sekundy, dłuższe to milisekundy. Datę podaj jako
          2026-12-05 14:30 (czas lokalny) lub z literą Z na końcu (UTC).
        </p>
        <button
          type="button"
          className={PRZYCISK}
          onClick={() => ustaw(String(Math.floor(Date.now() / 1000)))}
        >
          Wstaw teraz
        </button>
      </div>
      <div aria-live="polite" className="min-w-0">
        {!w ? (
          <div
            className={`${KARTA_WYNIKU} min-h-[14rem] text-sm text-gray-500`}
          >
            Liczę…
          </div>
        ) : !w.ok ? (
          <Blad>{w.blad}</Blad>
        ) : (
          <div className={`${KARTA_WYNIKU} min-h-[14rem]`}>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Rozpoznano: {w.jednostka === "data" ? "datę" : w.jednostka}.{" "}
              {w.wzgledny.charAt(0).toUpperCase() + w.wzgledny.slice(1)}.
            </p>
            <dl className="mt-3 space-y-2">
              {wiersze.map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
                      {k}
                    </dt>
                    <dd
                      className={`break-all text-gray-900 dark:text-white ${MONO}`}
                    >
                      {v}
                    </dd>
                  </div>
                  <Kopiuj tekst={v} zdarzenie="integrator_czas_kopiuj" />
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- całość */

function czytajHash(): { t?: Karta; c?: string; u?: string } {
  const h = window.location.hash.replace(/^#/, "");
  const p = new URLSearchParams(h.includes("=") ? h : `t=${h}`);
  const t = p.get("t");
  const ok = KARTY.some((k) => k.id === t);
  return {
    t: ok ? (t as Karta) : undefined,
    c: p.get("c") ?? undefined,
    u: p.get("u") ?? undefined,
  };
}

export default function NarzedziaIntegratora() {
  const [karta, setKarta] = useState<Karta>("cron");
  const [cron, setCron] = useState("0 8 * * 1-5");
  const [czas, setCzas] = useState("1796477400");
  const [gotowe, setGotowe] = useState(false);
  const przyciski = useRef<Record<string, HTMLButtonElement | null>>({});
  const uzyto = useRef(false);

  useEffect(() => {
    const wczytaj = () => {
      const h = czytajHash();
      if (h.t) setKarta(h.t);
      if (h.c !== undefined) setCron(h.c);
      if (h.u !== undefined) setCzas(h.u);
    };
    wczytaj();
    setCzas((c) =>
      window.location.hash.includes("u=")
        ? c
        : String(Math.floor(Date.now() / 1000)),
    );
    setGotowe(true);
    window.addEventListener("hashchange", wczytaj);
    return () => window.removeEventListener("hashchange", wczytaj);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      p.set("t", karta);
      if (karta === "cron") p.set("c", cron);
      if (karta === "czas") p.set("u", czas);
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#${p.toString()}`,
      );
    }, 300);
    return () => clearTimeout(t);
  }, [gotowe, karta, cron, czas]);

  const wybierz = useCallback((k: Karta, fokus = false) => {
    setKarta(k);
    if (!uzyto.current) {
      uzyto.current = true;
      zglosZdarzenie("integrator_uzycie");
    }
    zglosZdarzenie(`integrator_karta_${k}`);
    if (fokus) przyciski.current[k]?.focus();
  }, []);

  function klawisz(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const mapa: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: KARTY.length - 1,
    };
    if (!(e.key in mapa)) return;
    e.preventDefault();
    wybierz(KARTY[(mapa[e.key] + KARTY.length) % KARTY.length].id, true);
  }

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/70 p-4 dark:border-gray-800/80 dark:bg-gray-900/50 sm:p-6 md:p-8 print:border-0 print:p-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Narzędzia integratora
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
            Pięć narzędzi do codziennej pracy z automatyzacjami i webhookami.
            Wszystko liczy się w Twojej przeglądarce, nic nie jest wysyłane na
            serwer.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className={`${PRZYCISK} print:hidden`}
        >
          Drukuj / zapisz PDF
        </button>
      </div>

      <div className="mx-auto mt-5 max-w-[560px] print:hidden">
        <Schemat aktywna={karta} onWybierz={wybierz} />
      </div>

      <div
        role="tablist"
        aria-label="Narzędzia integratora"
        className="mt-3 flex gap-1 overflow-x-auto border-b border-gray-200 dark:border-gray-800 print:hidden"
      >
        {KARTY.map((k, i) => (
          <button
            key={k.id}
            ref={(el) => {
              przyciski.current[k.id] = el;
            }}
            id={`ni-tab-${k.id}`}
            role="tab"
            type="button"
            aria-selected={karta === k.id}
            aria-controls={`ni-panel-${k.id}`}
            tabIndex={karta === k.id ? 0 : -1}
            onClick={() => wybierz(k.id)}
            onKeyDown={(e) => klawisz(e, i)}
            className="relative min-h-[44px] shrink-0 whitespace-nowrap px-4 text-sm font-semibold text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent aria-selected:text-teal-800 aria-selected:after:absolute aria-selected:after:inset-x-2 aria-selected:after:bottom-0 aria-selected:after:h-0.5 aria-selected:after:bg-teal-700 dark:text-gray-400 dark:hover:text-white dark:aria-selected:text-teal-300 dark:aria-selected:after:bg-teal-400"
          >
            {k.nazwa}
            <span className="ml-1.5 hidden text-xs font-normal text-gray-500 sm:inline dark:text-gray-400">
              {k.krotko}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[24rem]">
        {KARTY.map((k) => (
          <div
            key={k.id}
            id={`ni-panel-${k.id}`}
            role="tabpanel"
            aria-labelledby={`ni-tab-${k.id}`}
            hidden={karta !== k.id}
          >
            {k.id === "cron" && <PanelCron wyrazenie={cron} ustaw={setCron} />}
            {k.id === "jwt" && <PanelJwt />}
            {k.id === "json" && <PanelJson />}
            {k.id === "hmac" && <PanelHmac />}
            {k.id === "czas" && <PanelCzas wartosc={czas} ustaw={setCzas} />}
          </div>
        ))}
      </div>
    </div>
  );
}
