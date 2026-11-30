"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const ZAKLADKI = [
  { id: "aktualnosci", nazwa: "Aktualności" },
  { id: "o", nazwa: "O ośrodku" },
  { id: "pedagog", nazwa: "Pedagog i psycholog" },
  { id: "kontakt", nazwa: "Sekretariat" },
  { id: "dostepnosc", nazwa: "Dostępność" },
] as const;

type Id = (typeof ZAKLADKI)[number]["id"];

export default function Demo() {
  const [wersja, setWersja] = useState<"przed" | "po">("po");
  const [zakladka, setZakladka] = useState<Id>("aktualnosci");

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6">
      <p className="inline-block rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Demo: makieta, treści są przykładowe
      </p>
      <div role="tablist" className="mt-4 inline-flex rounded-xl border border-gray-300 dark:border-gray-700 p-1 text-sm font-semibold">
        {(["przed", "po"] as const).map((w) => (
          <button
            key={w}
            type="button"
            role="tab"
            aria-selected={wersja === w}
            onClick={() => {
              setWersja(w);
              zglosZdarzenie(`demo_osrodek_${w}`);
            }}
            className={`rounded-lg px-5 py-2 ${wersja === w ? "bg-indigo-600 text-white" : "text-gray-700 dark:text-gray-300"}`}
          >
            {w === "przed" ? "Przed (obecna strona)" : "Po (makieta)"}
          </button>
        ))}
      </div>

      {wersja === "przed" && (
        <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,320px)_1fr] items-start">
          <div className="overflow-hidden rounded-2xl border-4 border-gray-800 dark:border-gray-600">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/osrodek-przed.jpg" alt="Zrzut obecnej strony na telefonie" width={585} height={950} className="h-auto w-full" />
          </div>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li className="rounded-lg bg-gray-100 dark:bg-gray-900 p-3">
              Strona nie ma ustawienia dla telefonu (brak znacznika viewport): na telefonie wyświetla się jak wersja na komputer o
              szerokości ok. 980 px, więc tekst trzeba przybliżać.
            </li>
            <li className="rounded-lg bg-gray-100 dark:bg-gray-900 p-3">
              Menu to kilkanaście obrazkowych przycisków w lewej kolumnie, a treść zaczyna się dopiero pod nimi.
            </li>
            <li className="rounded-lg bg-gray-100 dark:bg-gray-900 p-3">
              Żółty tekst na brązowym tle z dekoracją ma słaby kontrast, a baner informacji o ciasteczkach zasłania górę strony.
            </li>
            <li className="rounded-lg bg-gray-100 dark:bg-gray-900 p-3">
              Zrzut: ekran iPhone 12, 30.11.2026.
            </li>
          </ul>
        </div>
      )}

      {wersja === "po" && (
        <div className="mt-5 overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950">
          <div className="bg-sky-800 px-4 py-3 text-white">
            <p className="text-lg font-bold">Młodzieżowy Ośrodek Wychowawczy</p>
            <p className="text-sm text-sky-100">Dziewczęta w wieku 13–18 lat</p>
          </div>
          <nav aria-label="Menu makiety" className="flex gap-1 overflow-x-auto border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-1.5">
            {ZAKLADKI.map((z) => (
              <button
                key={z.id}
                type="button"
                aria-current={zakladka === z.id}
                onClick={() => setZakladka(z.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold ${
                  zakladka === z.id ? "bg-sky-800 text-white" : "text-gray-800 dark:text-gray-200"
                }`}
              >
                {z.nazwa}
              </button>
            ))}
          </nav>
          <div className="p-4 text-sm text-gray-800 dark:text-gray-200">
            {zakladka === "aktualnosci" && (
              <div className="space-y-3">
                {[
                  ["Przykładowa aktualność: Dzień otwarty", "Termin i godzina do uzupełnienia. Krótki opis wydarzenia, 2–3 zdania."],
                  ["Przykładowa aktualność: Występ wychowanek", "Opis wydarzenia i zdjęcie. Zdjęcia dodajemy po zgodach opiekunów."],
                  ["Przykładowa aktualność: Zmiana godzin sekretariatu", "Krótka informacja dla rodziców i instytucji."],
                ].map(([t, o]) => (
                  <article key={t} className="rounded-lg border border-gray-200 dark:border-gray-800 p-3">
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">{o}</p>
                    <p className="mt-1 text-xs text-gray-500">Data publikacji: do uzupełnienia</p>
                  </article>
                ))}
              </div>
            )}
            {zakladka === "o" && (
              <div className="space-y-2">
                <h3 className="text-base font-bold">O ośrodku</h3>
                <p>
                  Niepubliczna, całodobowa i całoroczna placówka resocjalizacyjna dla dziewcząt w wieku 13–18 lat (opis na podstawie
                  obecnej strony). Tu: krótki opis celu, zajęć i życia wychowanek, kilka aktualnych zdjęć.
                </p>
              </div>
            )}
            {zakladka === "pedagog" && (
              <div className="space-y-2">
                <h3 className="text-base font-bold">Pokój pedagoga i psychologa</h3>
                <p>Godziny dyżurów dla wychowanek i rodziców: do uzupełnienia.</p>
                <p>Materiały dla rodziców, krótkie poradniki i adres do umówienia rozmowy: do uzupełnienia.</p>
              </div>
            )}
            {zakladka === "kontakt" && (
              <div className="space-y-2">
                <h3 className="text-base font-bold">Sekretariat i kontakt</h3>
                <p>Telefon: 00 000 00 00 (przykład)</p>
                <p>E-mail: sekretariat@example.com (przykład)</p>
                <p>Godziny pracy sekretariatu, adres i mapa dojazdu: do uzupełnienia.</p>
              </div>
            )}
            {zakladka === "dostepnosc" && (
              <div className="space-y-2">
                <h3 className="text-base font-bold">Deklaracja dostępności</h3>
                <p>
                  Strona jest budowana zgodnie ze standardem WCAG 2.1: kontrast tekstu, obsługa klawiatury, opisy zdjęć, czytelna
                  wielkość tekstu na telefonie.
                </p>
                <p>
                  W deklaracji będzie podany status zgodności, data przeglądu oraz osoba i kontakt do zgłaszania problemów (do
                  uzupełnienia przez ośrodek).
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
