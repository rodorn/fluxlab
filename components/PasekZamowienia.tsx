"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const DNI = ["w niedzielę", "w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę"];
const STALE = ["1-1", "1-6", "5-1", "5-3", "8-15", "11-1", "11-11", "12-24", "12-25", "12-26"];

function wielkanoc(r: number) {
  const a = r % 19, b = Math.floor(r / 100), c = r % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mies = Math.floor((h + l - 7 * m + 114) / 31), dzien = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(r, mies - 1, dzien);
}

function wolny(d: Date) {
  if (d.getDay() === 0 || d.getDay() === 6) return true;
  if (STALE.includes(`${d.getMonth() + 1}-${d.getDate()}`)) return true;
  const w = wielkanoc(d.getFullYear());
  const poniedzialek = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 1);
  const bozeCialo = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 60);
  return [poniedzialek, bozeCialo].some((x) => x.toDateString() === d.toDateString());
}

function gotowa() {
  const teraz = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Warsaw" }));
  const d = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());
  for (let n = 0; n < 3; ) {
    d.setDate(d.getDate() + 1);
    if (!wolny(d)) n++;
  }
  return `${DNI[d.getDay()]} ${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function PasekZamowienia({ ukryj }: { ukryj: boolean }) {
  const [data, setData] = useState("");
  useEffect(() => setData(gotowa()), []);
  return (
    <div
      className={`overflow-hidden bg-gray-900 text-white transition-[max-height] duration-300 dark:bg-white/[0.06] ${
        ukryj ? "max-h-0" : "max-h-12"
      }`}
    >
      <p className="px-4 py-2 text-center text-xs sm:text-sm">
        <span className="hidden sm:inline">Strona firmowa od 2 900 zł, gotowa w 3 dni. </span>
        <span className="sm:hidden">Strona od 2 900 zł. </span>
        {data ? `Zamów dziś, gotowa ${data}.` : "Zamów dziś, gotowa w 3 dni robocze."}{" "}
        <Link href="/strony-www" className="whitespace-nowrap font-semibold text-indigo-300 underline-offset-2 hover:underline">
          Zamów →
        </Link>
      </p>
    </div>
  );
}
