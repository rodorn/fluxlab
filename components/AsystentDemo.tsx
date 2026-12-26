"use client";

import { aiFetch } from "@/lib/ai-fetch";
import { useRef, useState } from "react";
import { doFormularza } from "@/lib/doFormularza";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Wiad = { r: "u" | "a"; t: string };
type Start = {
  host: string;
  sciezki: string[];
  firma: string;
  odpowie: string[];
  brak: string[];
};

async function wolaj<T>(tresc: object): Promise<T> {
  const r = await aiFetch("/api/asystent-demo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tresc),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Nie udało się. Spróbuj za chwilę.");
  return d as T;
}

const komunikat = (e: unknown) =>
  e instanceof Error ? e.message : "Nie udało się. Spróbuj za chwilę.";

export default function AsystentDemo() {
  const [adres, setAdres] = useState("");
  const [start, setStart] = useState<Start | null>(null);
  const [czyta, setCzyta] = useState(false);
  const [hist, setHist] = useState<Wiad[]>([]);
  const [tekst, setTekst] = useState("");
  const [pisze, setPisze] = useState(false);
  const [blad, setBlad] = useState("");
  const okno = useRef<HTMLDivElement>(null);

  const naDol = () =>
    window.setTimeout(
      () =>
        okno.current?.scrollTo({
          top: okno.current.scrollHeight,
          behavior: "smooth",
        }),
      50,
    );

  async function wczytaj(e: React.FormEvent) {
    e.preventDefault();
    if (!adres.trim() || czyta) return;
    setBlad("");
    setCzyta(true);
    zglosZdarzenie("asystent_demo_start");
    try {
      const d = await wolaj<Start>({ adres });
      setStart(d);
      setHist([]);
      zglosZdarzenie("asystent_demo_gotowy");
    } catch (err) {
      setBlad(komunikat(err));
      zglosZdarzenie("asystent_demo_blad");
    } finally {
      setCzyta(false);
    }
  }

  async function zapytaj(pytanie: string) {
    const t = pytanie.trim();
    if (!t || pisze || !start) return;
    const nowa: Wiad[] = [...hist, { r: "u", t }];
    setHist(nowa);
    setTekst("");
    setBlad("");
    setPisze(true);
    naDol();
    if (!hist.length) zglosZdarzenie("asystent_demo_pytanie");
    try {
      const d = await wolaj<{ odpowiedz: string }>({
        adres: start.host,
        historia: nowa.slice(-11),
      });
      setHist([...nowa, { r: "a", t: d.odpowiedz }]);
    } catch (err) {
      setHist(hist);
      setTekst(t);
      setBlad(komunikat(err));
    } finally {
      setPisze(false);
      naDol();
    }
  }

  function zamow() {
    if (!start) return;
    zglosZdarzenie("asystent_demo_zamow");
    doFormularza(
      `Chcę asystenta AI na stronie ${start.host}.` +
        (start.brak.length
          ? ` Na stronie brakuje odpowiedzi na pytania:\n- ${start.brak.join("\n- ")}`
          : ""),
    );
  }

  const pole =
    "min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white";
  const pytanieKlasa =
    "rounded-full border border-gray-300 px-3 py-2 text-left text-sm text-gray-800 transition hover:border-accent hover:text-accent disabled:opacity-50 dark:border-gray-700 dark:text-gray-200";

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/70 p-5 dark:border-gray-800/80 dark:bg-gray-900/50 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
        Porozmawiaj z asystentem swojej strony
      </h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Wpisz adres. Asystent przeczyta stronę główną i do 5 podstron, a potem
        odpowie jak Twojemu klientowi.
      </p>
      <form onSubmit={wczytaj} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          value={adres}
          onChange={(e) => setAdres(e.target.value)}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={200}
          placeholder="twojafirma.pl"
          aria-label="Adres strony"
          className={pole}
        />
        <button
          type="submit"
          disabled={czyta || !adres.trim()}
          className="btn-primary disabled:opacity-50"
        >
          {czyta ? "Czytam stronę…" : "Uruchom asystenta"}
        </button>
      </form>
      {czyta && (
        <p
          role="status"
          className="mt-3 animate-pulse text-sm text-gray-600 dark:text-gray-400"
        >
          Czytam ofertę, cennik i kontakt. To trwa zwykle kilkanaście sekund.
        </p>
      )}
      {blad && (
        <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">
          {blad}
        </p>
      )}

      {start && !czyta && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <b className="text-gray-900 dark:text-white">
                {start.firma || start.host}
              </b>
              , przeczytane podstrony: {start.sciezki.length}
            </p>
            <div
              ref={okno}
              aria-live="polite"
              className="mt-2 max-h-96 min-h-40 space-y-2 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-950/60"
            >
              <p className="max-w-[88%] rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100">
                Dzień dobry, w czym pomóc?
              </p>
              {hist.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-xl px-3 py-2 text-sm ${
                    m.r === "u"
                      ? "ml-auto w-fit bg-indigo-600 text-white"
                      : "border border-gray-200 bg-white text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                  }`}
                >
                  {m.t}
                </p>
              ))}
              {pisze && (
                <p className="animate-pulse text-sm text-gray-600 dark:text-gray-400">
                  Pisze…
                </p>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {start.odpowie
                .filter((q) => !hist.some((m) => m.t === q))
                .map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={pisze}
                    onClick={() => zapytaj(q)}
                    className={pytanieKlasa}
                  >
                    {q}
                  </button>
                ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                zapytaj(tekst);
              }}
              className="mt-3 flex gap-2"
            >
              <input
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
                maxLength={500}
                placeholder="Zapytaj jak klient"
                aria-label="Pytanie do asystenta"
                className={pole}
              />
              <button
                type="submit"
                disabled={pisze || !tekst.trim()}
                className="btn-secondary disabled:opacity-50"
              >
                Zapytaj
              </button>
            </form>
          </div>
          <div className="rounded-xl border border-accent/40 p-4">
            {start.brak.length > 0 ? (
              <>
                <p className="font-bold text-gray-900 dark:text-white">
                  Tych odpowiedzi nie znaleźliśmy
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Klient może o to zapytać, a na przeczytanych podstronach tego
                  nie ma:
                </p>
                <ul className="mt-3 space-y-2 text-sm text-gray-800 dark:text-gray-200">
                  {start.brak.map((q) => (
                    <li key={q}>„{q}”</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                  We wdrożeniu uzupełniamy je z Twojego cennika i regulaminu.
                </p>
              </>
            ) : (
              <>
                <p className="font-bold text-gray-900 dark:text-white">
                  Taki asystent na Twojej stronie
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  We wdrożeniu dostaje też cennik i regulamin, a trudne rozmowy
                  przekazuje człowiekowi.
                </p>
              </>
            )}
            <button
              type="button"
              onClick={zamow}
              className="btn-primary mt-4 w-full"
            >
              Chcę takiego, od 790 zł
            </button>
          </div>
        </div>
      )}
      <p className="mt-4 text-xs text-gray-600 dark:text-gray-400">
        Odpowiada AI i może się pomylić. Treść strony i pytania przetwarza
        OpenAI, rozmowy nie zapisujemy.
      </p>
    </div>
  );
}
