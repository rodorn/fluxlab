"use client";
import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const zl = (n: number) =>
  `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;

const KREATOR_MIES = 60;
const KREATOR_H = 20;
const AGENCJA = 5000;
const AGENCJA_H = 4;
const MY = 1050;

export default function KosztTaniejStrony() {
  const [stawka, setStawka] = useState(80);
  const [klient, setKlient] = useState(250);
  const [widac, setWidac] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const ruszyl = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWidac(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ruch = () => {
    if (ruszyl.current) return;
    ruszyl.current = true;
    zglosZdarzenie("tania_kalkulator");
  };

  const opcje = [
    {
      t: "Strona od Fluxlab",
      koszt: MY,
      o: "1 050 zł raz. Twój czas: 15 minut rozmowy.",
      my: true,
    },
    {
      t: "Kreator stron, robisz sam",
      koszt: KREATOR_MIES * 12 + KREATOR_H * stawka,
      o: `Abonament ok. ${KREATOR_MIES} zł/mies. i ok. ${KREATOR_H} h Twojej pracy nad tekstami i układem.`,
    },
    {
      t: "Agencja",
      koszt: AGENCJA + AGENCJA_H * stawka,
      o: `Zwykle 4–8 tys. zł i kilka spotkań (liczymy ${zl(AGENCJA)} i ${AGENCJA_H} h).`,
    },
  ];
  const max = Math.max(...opcje.map((x) => x.koszt));
  const zwrot = Math.max(1, Math.ceil(MY / klient));

  return (
    <section className="container-wide pb-14 md:pb-20">
      <div
        ref={ref}
        className="rounded-3xl border border-accent/40 bg-accent/5 p-6 dark:bg-accent/10 md:p-10"
      >
        <p className="section-label">Policz sam</p>
        <h2 className="h2-sekcji mt-3 text-balance">
          Ile naprawdę kosztuje tania strona w pierwszym roku
        </h2>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
          Najtańsza na fakturze nie zawsze jest najtańsza. Wpisz, ile jest warta
          Twoja godzina pracy, a policzymy koszt z Twoim czasem.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <label className="block">
              <span className="flex items-baseline justify-between text-sm font-semibold text-gray-900 dark:text-white">
                Twoja godzina pracy
                <span className="text-lg text-accent">{zl(stawka)}</span>
              </span>
              <input
                type="range"
                min={30}
                max={300}
                step={10}
                value={stawka}
                onChange={(e) => {
                  setStawka(+e.target.value);
                  ruch();
                }}
                className="mt-3 w-full cursor-pointer accent-[rgb(var(--accent))]"
                aria-label="Twoja godzina pracy w złotych"
              />
            </label>
            <label className="block">
              <span className="flex items-baseline justify-between text-sm font-semibold text-gray-900 dark:text-white">
                Zarabiasz na jednym kliencie
                <span className="text-lg text-accent">{zl(klient)}</span>
              </span>
              <input
                type="range"
                min={50}
                max={3000}
                step={50}
                value={klient}
                onChange={(e) => {
                  setKlient(+e.target.value);
                  ruch();
                }}
                className="mt-3 w-full cursor-pointer accent-[rgb(var(--accent))]"
                aria-label="Zarobek na jednym kliencie w złotych"
              />
            </label>
            <div className="rounded-2xl border border-gray-200 bg-white/80 p-5 dark:border-gray-700 dark:bg-gray-900/60">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Strona za 1 050 zł zwraca się po
              </p>
              <p className="mt-1 text-4xl font-bold text-gray-900 dark:text-white">
                {zwrot} {zwrot === 1 ? "kliencie" : "klientach"}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Przy {zl(klient)} zarobku na kliencie. Każdy następny to już
                czysty zysk.
              </p>
              <a
                href="#kontakt"
                data-cta="tania_kalkulator_zamow"
                className="btn-primary mt-4 w-full text-center"
              >
                Zapytaj o stronę za 1 050 zł
              </a>
            </div>
          </div>

          <ul className="space-y-5">
            {opcje.map((x) => (
              <li key={x.t}>
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`font-semibold ${x.my ? "text-accent" : "text-gray-900 dark:text-white"}`}
                  >
                    {x.t}
                  </span>
                  <span className="text-lg font-bold tabular-nums text-gray-900 dark:text-white">
                    {zl(x.koszt)}
                  </span>
                </div>
                <div className="mt-2 h-4 overflow-hidden rounded-full bg-gray-200/70 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full transition-[width] duration-700 ease-out ${x.my ? "bg-accent" : "bg-gray-400 dark:bg-gray-500"}`}
                    style={{
                      width: widac ? `${(x.koszt / max) * 100}%` : "0%",
                    }}
                  />
                </div>
                <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
                  {x.o}
                </p>
              </li>
            ))}
            <li className="text-xs text-gray-500 dark:text-gray-500">
              Koszt pierwszego roku z wartością Twojego czasu. Domenę (50–150 zł
              rocznie) płacisz w każdym wariancie, więc jej nie liczymy.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
