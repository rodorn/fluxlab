"use client";

import { useEffect, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Zdjecie = {
  nazwa: string;
  przed: number;
  po: number;
  url: string;
  w: number;
  h: number;
};

type Uklad = "siatka" | "mozaika" | "karuzela";

const PRZYKLAD = [
  "/photos/AI_1920.jpg",
  "/photos/CPU_1920.jpg",
  "/photos/data_flow_1920.jpg",
  "/photos/data.jpg",
  "/photos/crm.jpeg",
  "/photos/electronics.jpg",
];

const MAKS = 12;
const BOK = 1600;
const LACZE_4G = 10_000_000 / 8;

const kb = (b: number) =>
  b >= 1_000_000
    ? `${(b / 1_000_000).toFixed(1).replace(".", ",")} MB`
    : `${Math.max(1, Math.round(b / 1000))} kB`;
const sek = (b: number) => `${(b / LACZE_4G).toFixed(1).replace(".", ",")} s`;

async function optymalizuj(plik: Blob, nazwa: string): Promise<Zdjecie> {
  const bmp = await createImageBitmap(plik);
  const s = Math.min(1, BOK / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * s);
  const h = Math.round(bmp.height * s);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const wynik = await new Promise<Blob>((ok, zle) =>
    c.toBlob((b) => (b ? ok(b) : zle(new Error("webp"))), "image/webp", 0.78),
  );
  const lepszy = wynik.size < plik.size ? wynik : plik;
  return {
    nazwa,
    przed: plik.size,
    po: lepszy.size,
    url: URL.createObjectURL(lepszy),
    w,
    h,
  };
}

export default function GaleriaZdjec() {
  const [zdj, setZdj] = useState<Zdjecie[]>([]);
  const [postep, setPostep] = useState<{ z: number; n: number } | null>(null);
  const [blad, setBlad] = useState("");
  const [uklad, setUklad] = useState<Uklad>("mozaika");
  const [duze, setDuze] = useState<number | null>(null);
  const [przyklad, setPrzyklad] = useState(false);
  const pierwsze = useRef(true);
  const plikRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => zdj.forEach((z) => URL.revokeObjectURL(z.url)), [zdj]);

  async function przetworz(
    pliki: { blob: Blob; nazwa: string }[],
    czyPrzyklad: boolean,
  ) {
    if (!pliki.length) return;
    if (pierwsze.current) {
      zglosZdarzenie(czyPrzyklad ? "galeria_przyklad" : "galeria_wgraj");
      pierwsze.current = false;
    }
    setBlad("");
    setDuze(null);
    setPrzyklad(czyPrzyklad);
    const lista = pliki.slice(0, MAKS);
    setPostep({ z: 0, n: lista.length });
    const gotowe: Zdjecie[] = [];
    for (const [i, p] of lista.entries()) {
      try {
        gotowe.push(await optymalizuj(p.blob, p.nazwa));
      } catch {
        /* plik, którego przeglądarka nie odczyta, np. HEIC w Chrome */
      }
      setPostep({ z: i + 1, n: lista.length });
    }
    setPostep(null);
    if (!gotowe.length) {
      setBlad(
        "Nie udało się odczytać tych plików. Wybierz zdjęcia JPG, PNG albo WebP.",
      );
      return;
    }
    if (gotowe.length < lista.length)
      setBlad(
        `Pominęliśmy ${lista.length - gotowe.length} plik(i), których przeglądarka nie odczytała (np. HEIC).`,
      );
    setZdj(gotowe);
  }

  async function zPrzykladu() {
    setPostep({ z: 0, n: PRZYKLAD.length });
    try {
      const pliki = await Promise.all(
        PRZYKLAD.map(async (u) => ({
          blob: await (await fetch(u)).blob(),
          nazwa: u.split("/").pop()!,
        })),
      );
      await przetworz(pliki, true);
    } catch {
      setPostep(null);
      setBlad("Nie udało się pobrać przykładowych zdjęć.");
    }
  }

  const przed = zdj.reduce((a, z) => a + z.przed, 0);
  const po = zdj.reduce((a, z) => a + z.po, 0);
  const mniej = przed ? Math.round((1 - po / przed) * 100) : 0;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Zobacz swoje zdjęcia w galerii na telefonie
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Wybierz do {MAKS} zdjęć. Zmniejszamy je w Twojej przeglądarce tak jak na
        gotowej stronie, pokazujemy, ile ważą przed i po, i jak wyglądają w
        galerii. Zdjęcia nie są nigdzie wysyłane.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => plikRef.current?.click()}
          disabled={!!postep}
          className="btn-primary disabled:opacity-50"
        >
          {postep
            ? `Zmniejszamy ${postep.z}/${postep.n}...`
            : "Wybierz zdjęcia"}
        </button>
        <button
          type="button"
          onClick={zPrzykladu}
          disabled={!!postep}
          className="rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 hover:border-gray-500 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300"
        >
          Zobacz na przykładowych zdjęciach
        </button>
        <input
          ref={plikRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          aria-label="Zdjęcia do galerii"
          onChange={(e) => {
            const f = [...(e.target.files ?? [])].map((x) => ({
              blob: x as Blob,
              nazwa: x.name,
            }));
            e.target.value = "";
            przetworz(f, false);
          }}
        />
      </div>

      {blad && (
        <p className="mt-3 text-sm text-red-700 dark:text-red-400">{blad}</p>
      )}

      {postep && (
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${(postep.z / postep.n) * 100}%` }}
          />
        </div>
      )}

      {!postep && zdj.length > 0 && (
        <div className="galPojaw mt-6 grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="mx-auto w-[260px] md:w-[280px]">
            <div className="rounded-[2.2rem] border-[10px] border-gray-900 bg-white shadow-xl dark:border-gray-700">
              <div className="relative h-[480px] overflow-hidden rounded-[1.6rem] bg-white text-gray-900">
                <div className="px-4 pb-2 pt-4">
                  <p className="text-[15px] font-extrabold">
                    Galeria realizacji
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {zdj.length} zdjęć · {kb(po)}
                  </p>
                </div>
                <div className="h-[420px] overflow-y-auto px-2 pb-3">
                  {uklad === "siatka" && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {zdj.map((z, i) => (
                        <button
                          key={z.url}
                          type="button"
                          onClick={() => setDuze(i)}
                          className="galPojaw aspect-square overflow-hidden rounded-md"
                          style={{ animationDelay: `${i * 50}ms` }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={z.url}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  {uklad === "mozaika" && (
                    <div className="columns-2 gap-1.5">
                      {zdj.map((z, i) => (
                        <button
                          key={z.url}
                          type="button"
                          onClick={() => setDuze(i)}
                          className="galPojaw mb-1.5 block w-full overflow-hidden rounded-md"
                          style={{ animationDelay: `${i * 50}ms` }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={z.url}
                            alt=""
                            className="w-full"
                            style={{ aspectRatio: `${z.w}/${z.h}` }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  {uklad === "karuzela" && (
                    <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2">
                      {zdj.map((z, i) => (
                        <button
                          key={z.url}
                          type="button"
                          onClick={() => setDuze(i)}
                          className="galPojaw h-[300px] w-[200px] flex-none snap-center overflow-hidden rounded-xl"
                          style={{ animationDelay: `${i * 50}ms` }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={z.url}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {duze !== null && zdj[duze] && (
                  <div className="galPojaw absolute inset-0 z-10 flex flex-col bg-black text-white">
                    <div className="flex items-center justify-between px-3 py-2 text-[11px]">
                      <span>
                        {duze + 1} / {zdj.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDuze(null)}
                        className="px-2 text-lg leading-none"
                        aria-label="Zamknij"
                      >
                        ×
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDuze((duze + 1) % zdj.length)}
                      className="flex flex-1 items-center justify-center"
                      aria-label="Następne zdjęcie"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={zdj[duze].url}
                        alt=""
                        className="max-h-full max-w-full"
                      />
                    </button>
                    <p className="px-3 py-2 text-center text-[10px] text-gray-400">
                      Dotknij, żeby przejść dalej
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Układ galerii
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(["mozaika", "siatka", "karuzela"] as Uklad[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => {
                    setUklad(u);
                    setDuze(null);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize ${
                    u === uklad
                      ? "border-accent bg-accent/10 text-gray-900 dark:text-white"
                      : "border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-400"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Przed
                </p>
                <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                  {kb(przed)}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Po
                </p>
                <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                  {kb(po)}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-950">
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Mniej
                </p>
                <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                  {mniej}%
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[
                ["Bez optymalizacji", przed, "bg-red-400"],
                ["Na naszej stronie", po, "bg-emerald-500"],
              ].map(([t, b, k]) => (
                <div key={t as string}>
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                    <span>{t}</span>
                    <span className="font-semibold">
                      {sek(b as number)} na 4G
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                    <div
                      className={`galPasek h-full rounded-full ${k}`}
                      style={{
                        width: `${Math.max(3, ((b as number) / przed) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-4 max-h-40 space-y-1 overflow-y-auto text-xs text-gray-600 dark:text-gray-400">
              {zdj.map((z) => (
                <li key={z.url} className="flex justify-between gap-3">
                  <span className="truncate">{z.nazwa}</span>
                  <span className="flex-none">
                    {kb(z.przed)} →{" "}
                    <b className="text-gray-900 dark:text-white">{kb(z.po)}</b>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
              {przyklad
                ? "Przykładowe zdjęcia są już zmniejszone. Zdjęcie prosto z telefonu waży 3–5 MB i traci zwykle ponad 90%."
                : "Dłuższy bok 1 600 px, format WebP. Na stronie dochodzą jeszcze mniejsze wersje dla telefonów i ładowanie dopiero przy przewinięciu."}{" "}
              Czas liczony dla łącza 10 Mb/s.
            </p>

            <a
              href="#kontakt"
              onClick={() => zglosZdarzenie("galeria_cta")}
              className="btn-primary mt-5 inline-flex w-full justify-center"
            >
              Chcę stronę z taką galerią za 1 050 zł
            </a>
          </div>
          <style>{`@keyframes galPojaw{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.galPojaw{animation:galPojaw .4s ease-out both}@keyframes galPasek{from{width:0}}.galPasek{animation:galPasek .9s cubic-bezier(.2,.8,.2,1) both}`}</style>
        </div>
      )}
    </div>
  );
}
