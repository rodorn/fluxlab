"use client";

import { useEffect, useRef } from "react";

// Moduł zęba wspólny dla wszystkich kół, żeby zęby naprawdę się zazębiały.
const M = 7;

type Kolo = {
  id: string;
  z: number;
  x: number;
  y: number;
  /** Koło, z którym się zazębia (brak = koło napędowe). */
  od?: string;
  szprychy?: number;
};

type Stan = Kolo & { r: number; i: number; c: number };

function profil(z: number) {
  const r = (M * z) / 2;
  const ra = r + M;
  const rf = r - 1.25 * M;
  const k = (Math.PI * 2) / z;
  const p: string[] = [];
  for (let i = 0; i < z; i++) {
    const a = i * k;
    for (const [d, rr] of [
      [-0.5, rf],
      [-0.29, rf],
      [-0.17, ra],
      [0.17, ra],
      [0.29, rf],
    ] as const) {
      const b = a + d * k;
      p.push(
        `${(Math.cos(b) * rr).toFixed(2)},${(Math.sin(b) * rr).toFixed(2)}`,
      );
    }
  }
  return `M${p.join("L")}Z`;
}

/** Ustawia przełożenia i fazy: koło napędzane obraca się przeciwnie
    w stosunku liczby zębów, a ząb trafia dokładnie we wrąb. */
function przekladnia(kola: Kolo[], ox: number, oy: number) {
  const m = new Map<string, Stan>();
  for (const k of kola) {
    const r = (M * k.z) / 2;
    if (!k.od) {
      m.set(k.id, { ...k, x: k.x + ox, y: k.y + oy, r, i: 1, c: 0 });
      continue;
    }
    const a = m.get(k.od)!;
    // x podane jako kąt (stopnie) względem koła napędzającego
    const th = (k.x * Math.PI) / 180;
    const d = a.r + r;
    const x = a.x + Math.cos(th) * d;
    const y = a.y + Math.sin(th) * d;
    const q = a.z / k.z;
    m.set(k.id, {
      ...k,
      x,
      y,
      r,
      i: -a.i * q,
      c: -q * a.c + th * (1 + q) + Math.PI + Math.PI / k.z,
    });
  }
  return m;
}

const LEWY: Kolo[] = [
  { id: "a", z: 26, x: 120, y: 130, szprychy: 6 },
  { id: "b", z: 12, x: 38, y: 0, od: "a", szprychy: 4 },
  { id: "c", z: 14, x: 95, y: 0, od: "b", szprychy: 4 },
  { id: "d", z: 9, x: 200, y: 0, od: "a", szprychy: 3 },
];

const PRAWY: Kolo[] = [
  { id: "p", z: 16, x: 90, y: 250, szprychy: 5 },
  { id: "q", z: 10, x: -40, y: 0, od: "p", szprychy: 4 },
  { id: "s", z: 16, x: 40, y: 0, od: "q", szprychy: 5 },
  { id: "t", z: 22, x: -95, y: 0, od: "q", szprychy: 6 },
];

function Kola({ m, pref }: { m: Map<string, Stan>; pref: string }) {
  return (
    <>
      {[...m.values()]
        .map((k) => (
          <g key={k.id} data-kolo={`${pref}${k.id}`}>
            <path d={profil(k.z)} className="sp-kolo" />
            <circle r={k.r - 2.2 * M} className="sp-kolo-wnetrze" />
            {Array.from({ length: k.szprychy ?? 4 }, (_, i) => (
              <rect
                key={i}
                x={-M * 0.45}
                y={-(k.r - 2.2 * M)}
                width={M * 0.9}
                height={k.r - 2.2 * M}
                transform={`rotate(${(i * 360) / (k.szprychy ?? 4)})`}
                className="sp-szprycha"
              />
            ))}
            <circle r={M * 1.3} className="sp-os" />
            <circle r={M * 0.45} className="sp-os-srodek" />
          </g>
        ))}
    </>
  );
}

const L = przekladnia(LEWY, 0, 0);
const P = przekladnia(PRAWY, 0, 0);
const c = L.get("c")!;
const pp = P.get("p")!;
const ss = P.get("s")!;

const DL_KORBOWODU = 150;
const R_KORBY = 34;

/** Mechanizm w tle hero motywu steampunk: zazębione koła, korbowód z tłokiem,
    wiązar łączący dwa koła i manometr reagujący na przewijanie. */
export default function MechanizmSteampunk() {
  const lewyRef = useRef<SVGSVGElement>(null);
  const prawyRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const lewy = lewyRef.current;
    const prawy = prawyRef.current;
    if (!lewy || !prawy) return;
    const el = (s: SVGSVGElement, q: string) => s.querySelector<SVGElement>(q)!;
    const koloL = [...L.values()].map((k) => ({
      k,
      g: el(lewy, `[data-kolo="l${k.id}"]`),
    }));
    const koloP = [...P.values()].map((k) => ({
      k,
      g: el(prawy, `[data-kolo="p${k.id}"]`),
    }));
    const korbowod = el(lewy, ".sp-korbowod");
    const tlok = el(lewy, ".sp-tlok");
    const czop = el(lewy, ".sp-czop");
    const wiazar = el(prawy, ".sp-wiazar");
    const czopy = prawy.querySelectorAll<SVGElement>(".sp-czop");
    const wskazowka = el(prawy, ".sp-wskazowka");
    const para = el(lewy, ".sp-wylot");
    const licznik = el(prawy, ".sp-licznik");
    let zapytania = 0;
    let ostSkok = 0;
    const doliczone = () => {
      zapytania++;
      licznik.textContent = String(zapytania).padStart(3, "0");
      cisnienie = Math.min(1, cisnienie + 0.3);
    };
    window.addEventListener("fl:zapytanie", doliczone);

    const ruch = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let kat = 0;
    let predkosc = 1;
    let cisnienie = 0;
    let ostY = scrollY;
    let ostT = performance.now();
    let raf = 0;
    let widoczny = true;

    const rysuj = () => {
      for (const { k, g } of [...koloL, ...koloP]) {
        const a = ((k.i * kat + k.c) * 180) / Math.PI;
        g.setAttribute(
          "transform",
          `translate(${k.x.toFixed(1)} ${k.y.toFixed(1)}) rotate(${a.toFixed(2)})`,
        );
      }
      // Korba na kole c pcha tłok w poziomym cylindrze.
      const fc = c.i * kat + c.c;
      const px = c.x + Math.cos(fc) * R_KORBY;
      const py = c.y + Math.sin(fc) * R_KORBY;
      const dy = py - c.y;
      const tx = px + Math.sqrt(DL_KORBOWODU ** 2 - dy * dy);
      korbowod.setAttribute("x1", px.toFixed(1));
      korbowod.setAttribute("y1", py.toFixed(1));
      korbowod.setAttribute("x2", tx.toFixed(1));
      korbowod.setAttribute("y2", c.y.toFixed(1));
      czop.setAttribute("cx", px.toFixed(1));
      czop.setAttribute("cy", py.toFixed(1));
      tlok.setAttribute("transform", `translate(${tx.toFixed(1)} 0)`);
      const skok = (tx - (c.x + DL_KORBOWODU - R_KORBY)) / (2 * R_KORBY);
      para.style.opacity = String(Math.max(0, skok - 0.6) * 2.2);
      // Pełny suw tłoka wypycha z rury kopertę z zapytaniem (leci do nagłówka, HeroWow).
      if (skok > 0.97 && ostSkok <= 0.97) {
        const r = para.getBoundingClientRect();
        if (r.width)
          window.dispatchEvent(
            new CustomEvent("fl:wyrzut", {
              detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
            }),
          );
      }
      ostSkok = skok;
      // Wiązar jak w parowozie: koła p i s obracają się tak samo.
      const fp = pp.i * kat;
      const wx = Math.cos(fp) * 30;
      const wy = Math.sin(fp) * 30;
      wiazar.setAttribute("x1", (pp.x + wx).toFixed(1));
      wiazar.setAttribute("y1", (pp.y + wy).toFixed(1));
      wiazar.setAttribute("x2", (ss.x + wx).toFixed(1));
      wiazar.setAttribute("y2", (ss.y + wy).toFixed(1));
      czopy[0].setAttribute("cx", (pp.x + wx).toFixed(1));
      czopy[0].setAttribute("cy", (pp.y + wy).toFixed(1));
      czopy[1].setAttribute("cx", (ss.x + wx).toFixed(1));
      czopy[1].setAttribute("cy", (ss.y + wy).toFixed(1));
      const drgania = Math.sin(kat * 23) * cisnienie * 2.5;
      wskazowka.setAttribute(
        "transform",
        `rotate(${(-120 + cisnienie * 240 + drgania).toFixed(1)})`,
      );
    };

    const krok = (t: number) => {
      const dt = Math.min(0.05, (t - ostT) / 1000);
      ostT = t;
      const v = Math.abs(scrollY - ostY) / Math.max(dt, 0.001);
      ostY = scrollY;
      const cel = 1 + Math.min(7, v / 250);
      predkosc += (cel - predkosc) * (cel > predkosc ? 0.25 : 0.03);
      const bazowe = 0.15 + (predkosc - 1) / 6;
      cisnienie += (bazowe - cisnienie) * Math.min(1, dt * 1.2);
      kat += dt * 0.75 * predkosc;
      rysuj();
      raf = requestAnimationFrame(krok);
    };

    rysuj();
    if (ruch) return () => window.removeEventListener("fl:zapytanie", doliczone);
    const start = () => {
      cancelAnimationFrame(raf);
      if (!widoczny || document.hidden) return;
      ostT = performance.now();
      ostY = scrollY;
      raf = requestAnimationFrame(krok);
    };
    const io = new IntersectionObserver(([e]) => {
      widoczny = e.isIntersecting;
      start();
    });
    io.observe(lewy.parentElement!);
    document.addEventListener("visibilitychange", start);
    return () => {
      io.disconnect();
      window.removeEventListener("fl:zapytanie", doliczone);
      document.removeEventListener("visibilitychange", start);
      cancelAnimationFrame(raf);
    };
  }, []);

  const cylX = c.x + DL_KORBOWODU - R_KORBY - 22;
  const cylW = 2 * R_KORBY + 60;

  return (
    <>
      <svg
        ref={lewyRef}
        className="sp-mechanizm sp-mechanizm--lewy"
        viewBox="-20 -20 520 460"
        aria-hidden="true"
      >
        <rect
          x={cylX}
          y={c.y - 20}
          width={cylW}
          height={40}
          rx={6}
          className="sp-cylinder"
        />
        {[0.2, 0.5, 0.8].map((f) => (
          <rect
            key={f}
            x={cylX + cylW * f - 3}
            y={c.y - 24}
            width={6}
            height={48}
            rx={2}
            className="sp-obrecz"
          />
        ))}
        <path
          d={`M${cylX + cylW} ${c.y - 8} h26 v-70 h18`}
          className="sp-rura"
        />
        <circle
          cx={cylX + cylW + 52}
          cy={c.y - 78}
          r={16}
          className="sp-wylot"
        />
        <g className="sp-tlok">
          <rect x={-6} y={c.y - 15} width={18} height={30} rx={3} />
        </g>
        <Kola m={L} pref="l" />
        <line className="sp-korbowod" />
        <circle r={7} className="sp-czop" />
      </svg>
      <svg
        ref={prawyRef}
        className="sp-mechanizm sp-mechanizm--prawy"
        viewBox="-20 -20 440 420"
        aria-hidden="true"
      >
        <g transform="translate(300 70)" className="sp-manometr">
          <path d="M0 62 v50 h90" className="sp-rura" />
          <circle r={62} className="sp-manometr-obudowa" />
          <circle r={52} className="sp-manometr-tarcza" />
          {Array.from({ length: 13 }, (_, i) => {
            const a = ((-120 + i * 20 - 90) * Math.PI) / 180;
            const d = i % 3 === 0 ? 12 : 6;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 46}
                y1={Math.sin(a) * 46}
                x2={Math.cos(a) * (46 - d)}
                y2={Math.sin(a) * (46 - d)}
                className={
                  i >= 10
                    ? "sp-podzialka sp-podzialka--czerwona"
                    : "sp-podzialka"
                }
              />
            );
          })}
          <text y={17} textAnchor="middle" className="sp-manometr-napis">
            ZAPYTANIA
          </text>
          <rect x={-19} y={23} width={38} height={15} rx={2} className="sp-licznik-okno" />
          <text y={34.5} textAnchor="middle" className="sp-licznik">
            000
          </text>
          <g className="sp-wskazowka">
            <path d="M-2.5 6 L0 -42 L2.5 6 Z" />
          </g>
          <circle r={5} className="sp-os" />
        </g>
        <Kola m={P} pref="p" />
        <line className="sp-wiazar" />
        <circle r={6} className="sp-czop" />
        <circle r={6} className="sp-czop" />
      </svg>
    </>
  );
}
