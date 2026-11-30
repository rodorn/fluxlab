"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Rynek = "UE" | "USA";
type Problem = {
  priorytet: "wysoki" | "średni" | "niski";
  obszar: string;
  opis: string;
  dzialanie: string;
  kwota: number;
};
type Konto = {
  nazwa: string;
  rynek: Rynek;
  wydatki: number;
  roas: number;
  cel: number;
  problemy: Problem[];
};

const KONTA: Konto[] = [
  {
    nazwa: "Sklep DE",
    rynek: "UE",
    wydatki: 92000,
    roas: 4.1,
    cel: 6,
    problemy: [
      {
        priorytet: "wysoki",
        obszar: "Pomiar",
        opis: "Zakup liczony dwa razy: tag Google Ads i import z GA4 są oba konwersją główną.",
        dzialanie: "Zostawić jedną konwersję główną, drugą jako dodatkową.",
        kwota: 14000,
      },
      {
        priorytet: "wysoki",
        obszar: "Performance Max",
        opis: "38% wydatków PMax idzie na frazy z nazwą marki, które i tak sprzedają z wyszukiwania.",
        dzialanie: "Wykluczenie marki w PMax, osobna kampania na markę.",
        kwota: 9500,
      },
      {
        priorytet: "średni",
        obszar: "Merchant Center",
        opis: "412 produktów odrzuconych za brak GTIN, w tym 37 bestsellerów.",
        dzialanie: "Uzupełnić GTIN w feedzie, regułę w Merchant Center.",
        kwota: 6000,
      },
    ],
  },
  {
    nazwa: "Sklep FR",
    rynek: "UE",
    wydatki: 64000,
    roas: 5.8,
    cel: 6,
    problemy: [
      {
        priorytet: "średni",
        obszar: "Feed",
        opis: "Tytuły produktów po polsku na rynku francuskim w 18% oferty.",
        dzialanie: "Tłumaczenie tytułów i opisów w feedzie dodatkowym.",
        kwota: 3500,
      },
      {
        priorytet: "niski",
        obszar: "Stawki",
        opis: "Docelowy ROAS ustawiony identycznie dla wszystkich grup, mimo różnej marży.",
        dzialanie: "Cele ROAS per grupa produktów według marży.",
        kwota: 2000,
      },
    ],
  },
  {
    nazwa: "Sklep IT",
    rynek: "UE",
    wydatki: 51000,
    roas: 3.2,
    cel: 5,
    problemy: [
      {
        priorytet: "wysoki",
        obszar: "Pomiar",
        opis: "Brak wartości koszyka w konwersji: kampanie optymalizują liczbę, nie przychód.",
        dzialanie: "Przekazywać wartość i walutę w tagu zakupu.",
        kwota: 11000,
      },
      {
        priorytet: "średni",
        obszar: "Wyszukiwanie",
        opis: "21% kosztu na zapytania informacyjne („jak”, „opinie”, „za darmo”).",
        dzialanie: "Lista wykluczeń wspólna dla kont UE.",
        kwota: 4800,
      },
    ],
  },
  {
    nazwa: "Sklep NL",
    rynek: "UE",
    wydatki: 38000,
    roas: 6.9,
    cel: 6,
    problemy: [
      {
        priorytet: "niski",
        obszar: "Rozkład budżetu",
        opis: "Kampania z najwyższym ROAS ograniczona budżetem 9 dni w miesiącu.",
        dzialanie: "Przesunąć budżet z kampanii poniżej celu.",
        kwota: 2500,
      },
    ],
  },
  {
    nazwa: "Store US East",
    rynek: "USA",
    wydatki: 118000,
    roas: 3.6,
    cel: 5,
    problemy: [
      {
        priorytet: "wysoki",
        obszar: "Rynki",
        opis: "Kierowanie „zainteresowani lokalizacją” daje 11% kosztu spoza USA.",
        dzialanie: "Kierowanie tylko na osoby w lokalizacji.",
        kwota: 13000,
      },
      {
        priorytet: "wysoki",
        obszar: "Merchant Center",
        opis: "Koszty wysyłki w feedzie niezgodne ze stroną, produkty z ostrzeżeniem.",
        dzialanie:
          "Ustawić wysyłkę w Merchant Center zgodnie z cennikiem sklepu.",
        kwota: 7500,
      },
      {
        priorytet: "średni",
        obszar: "Performance Max",
        opis: "Jedna grupa zasobów na 2 400 produktów, brak podziału na kategorie.",
        dzialanie: "Grupy zasobów według kategorii i marży.",
        kwota: 5000,
      },
    ],
  },
  {
    nazwa: "Store US West",
    rynek: "USA",
    wydatki: 87000,
    roas: 5.3,
    cel: 5,
    problemy: [
      {
        priorytet: "średni",
        obszar: "Pomiar",
        opis: "Zwroty nie są odejmowane: ROAS zawyżony o około 9%.",
        dzialanie: "Import korekt konwersji z systemu sklepu raz w tygodniu.",
        kwota: 4000,
      },
    ],
  },
  {
    nazwa: "Store CA",
    rynek: "USA",
    wydatki: 29000,
    roas: 2.4,
    cel: 4.5,
    problemy: [
      {
        priorytet: "wysoki",
        obszar: "Struktura",
        opis: "Konto skopiowane z USA: ceny w USD, strona docelowa bez wersji kanadyjskiej.",
        dzialanie: "Feed w CAD i strona docelowa CA albo wstrzymanie konta.",
        kwota: 8000,
      },
    ],
  },
];

const zl = (n: number) => n.toLocaleString("pl-PL") + " zł";

export default function DemoAudytu() {
  const [rynek, setRynek] = useState<"wszystkie" | Rynek>("wszystkie");
  const [wybrane, setWybrane] = useState(KONTA[0].nazwa);

  const lista = KONTA.filter((k) => rynek === "wszystkie" || k.rynek === rynek);
  const konto = lista.find((k) => k.nazwa === wybrane) ?? lista[0];
  const wydatki = lista.reduce((s, k) => s + k.wydatki, 0);
  const odzysk = lista.reduce(
    (s, k) => s + k.problemy.reduce((a, p) => a + p.kwota, 0),
    0,
  );
  const ponizej = lista.filter((k) => k.roas < k.cel).length;

  function wybierz(n: string) {
    zglosZdarzenie("demo_audyt_konto");
    setWybrane(n);
  }

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
          Demo: konta i kwoty są przykładowe
        </p>
        <div className="inline-flex overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700">
          {(["wszystkie", "UE", "USA"] as const).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={rynek === r}
              onClick={() => setRynek(r)}
              className={`px-3 py-1.5 text-sm font-semibold ${rynek === r ? "bg-indigo-600 text-white" : "bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-300"}`}
            >
              {r === "wszystkie" ? "Wszystkie" : r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <Kafel etykieta="Wydatki miesięcznie" wartosc={zl(wydatki)} />
        <Kafel
          etykieta="Konta poniżej celu ROAS"
          wartosc={`${ponizej} z ${lista.length}`}
        />
        <Kafel
          etykieta="Do odzyskania miesięcznie"
          wartosc={zl(odzysk)}
          akcent
        />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-xs dark:bg-gray-800">
              <tr>
                <th className="p-2">Konto</th>
                <th className="p-2 text-right">Wydatki</th>
                <th className="p-2 text-right">ROAS / cel</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((k) => {
                const akt = konto?.nazwa === k.nazwa;
                const ok = k.roas >= k.cel;
                return (
                  <tr
                    key={k.nazwa}
                    onClick={() => wybierz(k.nazwa)}
                    className={`cursor-pointer border-t border-gray-100 dark:border-gray-800 ${akt ? "bg-indigo-50 dark:bg-indigo-950/40" : "hover:bg-gray-50 dark:hover:bg-gray-800/50"}`}
                  >
                    <td className="p-2">
                      <span className="font-semibold">{k.nazwa}</span>
                      <span className="ml-1 text-xs text-gray-500">
                        {k.rynek}
                      </span>
                    </td>
                    <td className="p-2 text-right">{zl(k.wydatki)}</td>
                    <td
                      className={`p-2 text-right font-semibold ${ok ? "text-emerald-600" : "text-rose-600"}`}
                    >
                      {k.roas.toFixed(1)} / {k.cel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {konto && (
          <div aria-live="polite">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {konto.nazwa}: {konto.problemy.length}{" "}
              {konto.problemy.length === 1 ? "problem" : "problemy"}
            </h3>
            <ul className="mt-2 space-y-3">
              {konto.problemy.map((p) => (
                <li
                  key={p.opis}
                  className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      {p.obszar}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        p.priorytet === "wysoki"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
                          : p.priorytet === "średni"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                            : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                    >
                      priorytet {p.priorytet}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                    {p.opis}
                  </p>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-semibold">Działanie:</span>{" "}
                    {p.dzialanie}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    około {zl(p.kwota)} miesięcznie
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function Kafel({
  etykieta,
  wartosc,
  akcent,
}: {
  etykieta: string;
  wartosc: string;
  akcent?: boolean;
}) {
  return (
    <div className="rounded-lg bg-gray-100 p-2 dark:bg-gray-800">
      <p className="text-[11px] text-gray-500 dark:text-gray-400">{etykieta}</p>
      <p
        className={`text-sm font-bold sm:text-base ${akcent ? "text-emerald-700 dark:text-emerald-400" : "text-gray-900 dark:text-white"}`}
      >
        {wartosc}
      </p>
    </div>
  );
}
