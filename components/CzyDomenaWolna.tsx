"use client";

import { useState } from "react";
import Link from "next/link";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import Przyklady from "@/components/Przyklady";

type Stan = "wolna" | "zajeta" | "nieznany";

interface Wynik {
  nazwa: string;
  wyniki: { domena: string; stan: Stan; pewne: boolean }[];
  glowna: {
    domena: string;
    wygasa: string | null;
    od: string | null;
    rejestrator: string | null;
    dniDoKonca: number | null;
  } | null;
  propozycje: string[];
}

const ETYKIETA: Record<Stan, { t: string; kl: string }> = {
  wolna: {
    t: "Wolna",
    kl: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300",
  },
  zajeta: {
    t: "Zajęta",
    kl: "bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  },
  nieznany: {
    t: "Brak odpowiedzi",
    kl: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
  },
};

function data(iso: string | null) {
  if (!iso) return "brak danych";
  const [r, m, d] = iso.split("-");
  return `${d}.${m}.${r}`;
}

export default function CzyDomenaWolna() {
  const [wpis, setWpis] = useState("");
  const [stan, setStan] = useState<"idle" | "ladowanie" | "gotowe" | "blad">(
    "idle",
  );
  const [wynik, setWynik] = useState<Wynik | null>(null);
  const [blad, setBlad] = useState("");

  async function uruchom(cel: string) {
    if (!cel.trim()) return;
    setWpis(cel);
    if (stan === "idle") zglosZdarzenie("domena_wolna_sprawdz");
    setStan("ladowanie");
    setBlad("");
    setWynik(null);
    try {
      const res = await fetch("/api/czy-domena-wolna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nazwa: cel }),
      });
      const d = await res.json();
      if (!res.ok) {
        setBlad(d?.error || "Nie udało się sprawdzić tej nazwy.");
        setStan("blad");
        return;
      }
      setWynik(d);
      setStan("gotowe");
    } catch {
      setBlad("Brak połączenia. Spróbuj ponownie za chwilę.");
      setStan("blad");
    }
  }

  const pl = wynik?.wyniki.find((w) => w.domena === `${wynik.nazwa}.pl`);
  const wolnaPl = pl?.stan === "wolna";
  const pierwszaWolna = wynik?.wyniki.find((w) => w.stan === "wolna")?.domena;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź, czy domena jest wolna
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Wpisz nazwę firmy albo adres. Sprawdzamy naraz końcówki .pl, .com.pl,
        .eu i .com, a przy zajętej .pl podajemy z rejestru, do kiedy jest
        opłacona i u którego operatora.
      </p>
      <Przyklady
        pozycje={[
          { wartosc: "piekarnia-kowalski" },
          { wartosc: "fluxlab" },
          { wartosc: "hydraulik.pl" },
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
          aria-label="Nazwa domeny"
          type="text"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          value={wpis}
          onChange={(e) => setWpis(e.target.value)}
          placeholder="nazwafirmy albo nazwafirmy.pl"
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-base text-gray-900 dark:text-white outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={stan === "ladowanie"}
          className="btn-primary disabled:opacity-50"
        >
          {stan === "ladowanie" ? "Sprawdzamy..." : "Sprawdź domenę"}
        </button>
      </form>

      {stan === "blad" && (
        <p className="mt-3 text-sm text-red-700 dark:text-red-400">{blad}</p>
      )}

      {stan === "ladowanie" && (
        <ul className="mt-6 space-y-2" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <li
              key={i}
              className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800/70"
            />
          ))}
        </ul>
      )}

      {wynik && (
        <div className="mt-6">
          <ul className="space-y-2">
            {wynik.wyniki.map((w, i) => (
              <li
                key={w.domena}
                className="animate-[domenaPojaw_.45s_ease-out_both] flex items-center justify-between gap-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="min-w-0 break-all font-mono text-sm text-gray-900 dark:text-white">
                  {w.domena}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${ETYKIETA[w.stan].kl}`}
                >
                  {ETYKIETA[w.stan].t}
                  {w.stan === "wolna" && !w.pewne && "*"}
                </span>
              </li>
            ))}
          </ul>

          {wolnaPl ? (
            <div className="animate-[domenaPojaw_.45s_ease-out_both] mt-5 rounded-xl border border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/30 p-5">
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {wynik.nazwa}.pl jest wolna
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="font-mono text-gray-800 dark:text-gray-200 break-all">
                  https://{wynik.nazwa}.pl
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                Kup ją na swoją firmę u dowolnego operatora, zwykle 50–150 zł
                rocznie. Stronę na tym adresie zrobimy w 2 dni: do 5 podstron za
                1 050 zł netto albo landing od 490 zł.
              </p>
              <a
                href="#kontakt"
                onClick={() => zglosZdarzenie("domena_wolna_cta")}
                className="btn-primary mt-4 inline-flex"
              >
                Chcę stronę na {wynik.nazwa}.pl
              </a>
            </div>
          ) : (
            pl?.stan === "zajeta" && (
              <div className="animate-[domenaPojaw_.45s_ease-out_both] mt-5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/60 p-5">
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {wynik.nazwa}.pl jest zajęta
                </p>
                {wynik.glowna && (
                  <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                    <div className="flex gap-2">
                      <dt className="text-gray-500 dark:text-gray-400">
                        Opłacona do:
                      </dt>
                      <dd className="font-medium tabular-nums text-gray-900 dark:text-white">
                        {data(wynik.glowna.wygasa)}
                        {wynik.glowna.dniDoKonca !== null &&
                          ` (za ${wynik.glowna.dniDoKonca} dni)`}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-gray-500 dark:text-gray-400">Od:</dt>
                      <dd className="font-medium tabular-nums text-gray-900 dark:text-white">
                        {data(wynik.glowna.od)}
                      </dd>
                    </div>
                    <div className="flex gap-2 sm:col-span-2">
                      <dt className="text-gray-500 dark:text-gray-400">
                        Operator:
                      </dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {wynik.glowna.rejestrator || "brak danych"}
                      </dd>
                    </div>
                  </dl>
                )}
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                  Jeśli właściciel jej nie odnowi, po terminie wraca do puli.{" "}
                  <Link
                    href="/skaner-domen"
                    className="font-semibold text-accent underline-offset-2 hover:underline"
                  >
                    Pilnujemy takich domen od 9 zł miesięcznie
                  </Link>
                  . To Twoja domena, a nie wiesz, kto ją trzyma?{" "}
                  <Link
                    href="/wlasnosc-domeny"
                    className="font-semibold text-accent underline-offset-2 hover:underline"
                  >
                    Sprawdź właściciela
                  </Link>
                  .
                </p>
                {(wynik.propozycje.length > 0 || pierwszaWolna) && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Wolne podobne adresy:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        ...new Set([
                          ...(pierwszaWolna ? [pierwszaWolna] : []),
                          ...wynik.propozycje,
                        ]),
                      ].map((d) => (
                        <span
                          key={d}
                          className="rounded-full border border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 font-mono text-xs text-emerald-800 dark:text-emerald-300"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#kontakt"
                      onClick={() => zglosZdarzenie("domena_wolna_cta")}
                      className="mt-4 inline-flex text-sm font-semibold text-accent underline-offset-2 hover:underline"
                    >
                      Pomożemy wybrać adres i zrobimy na nim stronę w 2 dni
                    </a>
                  </div>
                )}
              </div>
            )
          )}

          <style>{`@keyframes domenaPojaw{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Domenę .pl potwierdzamy w rejestrze NASK. Pozostałe końcówki
            sprawdzamy po serwerach DNS: wynik z gwiazdką jest bardzo
            prawdopodobny, ostatecznie potwierdzi go operator przy zakupie.
          </p>
        </div>
      )}
    </div>
  );
}
