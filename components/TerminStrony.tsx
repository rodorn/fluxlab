"use client";
import { useEffect, useState } from "react";

const WOLNE = new Set([
  "2026-12-24",
  "2026-12-25",
  "2026-12-26",
  "2027-01-01",
  "2027-01-06",
  "2027-03-29",
  "2027-05-01",
  "2027-05-03",
  "2027-05-27",
  "2027-08-15",
  "2027-11-01",
  "2027-11-11",
  "2027-12-24",
  "2027-12-25",
  "2027-12-26",
]);

const klucz = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const roboczy = (d: Date) =>
  d.getDay() !== 0 && d.getDay() !== 6 && !WOLNE.has(klucz(d));
const nastepnyRoboczy = (d: Date) => {
  const n = new Date(d);
  do n.setDate(n.getDate() + 1);
  while (!roboczy(n));
  return n;
};
const W = [
  "w niedzielę",
  "w poniedziałek",
  "we wtorek",
  "w środę",
  "w czwartek",
  "w piątek",
  "w sobotę",
];
const dzien = (d: Date) =>
  `${W[d.getDay()]}, ${d.toLocaleDateString("pl-PL", { day: "numeric", month: "long" })}`;

function terminy(teraz: Date) {
  const dzis = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());
  const start =
    roboczy(dzis) && teraz.getHours() < 14 ? dzis : nastepnyRoboczy(dzis);
  return { start, koniec: nastepnyRoboczy(start) };
}

const PLAN: { godz: string; t: string; o: string; dzien: 1 | 2 }[] = [
  {
    dzien: 1,
    godz: "rano",
    t: "Rozmowa, 15 minut",
    o: "Pytamy o usługi, klientów i to, co ma robić strona. Nic nie musisz pisać.",
  },
  {
    dzien: 1,
    godz: "w ciągu dnia",
    t: "Projekt strony głównej",
    o: "Układ pod telefon, kolory, zdjęcia i teksty. Wieczorem dostajesz link do podglądu.",
  },
  {
    dzien: 2,
    godz: "rano",
    t: "Podstrony i formularz",
    o: "Do 5 podstron, formularz na maila albo do CRM, kalendarz spotkań, mapa.",
  },
  {
    dzien: 2,
    godz: "wieczorem",
    t: "Strona działa pod Twoją domeną",
    o: "Certyfikat, mapa strony zgłoszona do Google, poprawki z odbioru.",
  },
];

export default function TerminStrony() {
  const [teraz, setTeraz] = useState<Date | null>(null);
  useEffect(() => setTeraz(new Date()), []);
  const t = teraz ? terminy(teraz) : null;

  return (
    <section className="container-wide pb-14 md:pb-20">
      <div className="rounded-3xl border border-accent/40 bg-accent/5 p-6 dark:bg-accent/10 md:p-10">
        <p className="section-label">Twój termin</p>
        <h2 className="h2-sekcji mt-3 text-balance">
          {t ? (
            <>
              Napiszesz teraz, strona działa{" "}
              <span className="text-accent">{dzien(t.koniec)}</span>
            </>
          ) : (
            "Napiszesz teraz, strona działa za 2 dni robocze"
          )}
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          {t
            ? `Start ${dzien(t.start)}. Liczymy dni robocze, bez świąt. Zgłoszenie do 14:00 zaczynamy tego samego dnia.`
            : "Liczymy dni robocze, bez świąt. Zgłoszenie do 14:00 zaczynamy tego samego dnia."}
        </p>

        <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
          {PLAN.map((p, i) => (
            <li
              key={p.t}
              className="relative rounded-xl border border-gray-200 bg-white/80 p-5 dark:border-gray-700 dark:bg-gray-900/60"
            >
              <span className="flex items-center gap-2.5 text-sm">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="leading-tight">
                  <span className="block font-bold text-accent">
                    {t
                      ? (p.dzien === 1 ? t.start : t.koniec).toLocaleDateString(
                          "pl-PL",
                          {
                            weekday: "short",
                            day: "numeric",
                            month: "numeric",
                          },
                        )
                      : `Dzień ${p.dzien}`}
                  </span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    {p.godz}
                  </span>
                </span>
              </span>
              <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                {p.t}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {p.o}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
