"use client";

import { useEffect, useRef, useState } from "react";

const ZNAKI =
  "アカサタナハマヤラワ0123456789ABCDEFｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ";

function Deszcz() {
  const plotno = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = plotno.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = 16;
    let kolumny: number[] = [];
    const rozmiar = () => {
      c.width = c.offsetWidth;
      c.height = c.offsetHeight;
      kolumny = Array.from({ length: Math.ceil(c.width / R) }, () =>
        Math.floor((Math.random() * c.height) / R),
      );
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, c.width, c.height);
    };
    rozmiar();
    window.addEventListener("resize", rozmiar);
    let id = 0;
    let ost = 0;
    const klatka = (t: number) => {
      id = requestAnimationFrame(klatka);
      if (t - ost < 55 || document.hidden) return;
      ost = t;
      ctx.fillStyle = "rgba(0, 4, 1, 0.09)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = `${R - 2}px monospace`;
      kolumny.forEach((y, i) => {
        const z = ZNAKI[Math.floor(Math.random() * ZNAKI.length)];
        ctx.fillStyle = Math.random() > 0.96 ? "#d6ffe0" : "#00ff41";
        ctx.fillText(z, i * R, y * R);
        kolumny[i] = y * R > c.height && Math.random() > 0.975 ? 0 : y + 1;
      });
    };
    if (reduce) {
      for (let i = 0; i < 40; i++) klatka(i * 60 + 1000);
      cancelAnimationFrame(id);
    } else id = requestAnimationFrame(klatka);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", rozmiar);
    };
  }, []);
  return <canvas ref={plotno} className="h-full w-full opacity-45" />;
}

const SMUGI = Array.from({ length: 9 }, (_, i) => ({
  top: `${8 + i * 10}%`,
  delay: `${(i * 0.37) % 1.6}s`,
  dur: `${1.1 + (i % 4) * 0.25}s`,
}));


function zebatka(r: number, zeby: number) {
  const wn = r * 0.8;
  const pkt: string[] = [];
  for (let i = 0; i < zeby; i++) {
    const a = (i / zeby) * Math.PI * 2;
    const k = (Math.PI * 2) / zeby;
    for (const [d, rr] of [[-0.3, wn], [-0.18, r], [0.18, r], [0.3, wn]] as const) {
      const b = a + d * k;
      pkt.push(`${(Math.cos(b) * rr).toFixed(1)},${(Math.sin(b) * rr).toFixed(1)}`);
    }
  }
  return `M${pkt.join("L")}Z`;
}

const ZEBATKI = [
  { x: 6, y: 18, r: 92, z: 16, t: "26s", kier: 1 },
  { x: 17.5, y: 36, r: 54, z: 10, t: "15.2s", kier: -1 },
  { x: 92, y: 14, r: 70, z: 13, t: "21s", kier: -1 },
  { x: 84.5, y: 33, r: 40, z: 8, t: "12s", kier: 1 },
  { x: 95, y: 62, r: 110, z: 18, t: "32s", kier: 1 },
];

function Zebatki() {
  return (
    <>
      {ZEBATKI.map((g, i) => (
        <svg
          key={i}
          className="sp-zebatka"
          viewBox={`${-g.r - 2} ${-g.r - 2} ${2 * g.r + 4} ${2 * g.r + 4}`}
          style={{ left: `${g.x}%`, top: `${g.y}%`, width: 2 * g.r, animationDuration: g.t, animationDirection: g.kier > 0 ? "normal" : "reverse" }}
        >
          <path d={zebatka(g.r, g.z)} />
          <circle r={g.r * 0.55} className="sp-zebatka-obr" />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={-g.r * 0.05} y={-g.r * 0.62} width={g.r * 0.1} height={g.r * 0.5} transform={`rotate(${k * 72})`} />
          ))}
          <circle r={g.r * 0.16} className="sp-zebatka-os" />
        </svg>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <i key={i} className="sp-para" style={{ left: `${10 + i * 15}%`, animationDelay: `${i * 1.3}s` }} />
      ))}
    </>
  );
}

function grzbiet(seed: number, wys: number, szpic: number) {
  let x = 0;
  let d = `M0,400 L0,${wys}`;
  let s = seed;
  const los = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  while (x < 1600) {
    x += 60 + los() * 120;
    const y = wys - los() * szpic;
    d += ` L${x.toFixed(0)},${y.toFixed(0)}`;
  }
  return d + " L1600,400 Z";
}

function las(seed: number, baza: number, wys: number) {
  let s = seed;
  const los = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let d = "";
  for (let x = -20; x < 1620; x += 14 + los() * 18) {
    const h = wys * (0.6 + los() * 0.6);
    const w = h * 0.32;
    for (let p = 0; p < 3; p++) {
      const top = baza - h + p * h * 0.25;
      const bw = w * (0.55 + p * 0.25);
      d += `M${x.toFixed(0)},${top.toFixed(0)} L${(x + bw).toFixed(0)},${(top + h * 0.42).toFixed(0)} L${(x - bw).toFixed(0)},${(top + h * 0.42).toFixed(0)}Z`;
    }
  }
  return d + `M-20,${baza - 4} L1620,${baza - 4} L1620,400 L-20,400Z`;
}

const WARSTWY = [
  { d: grzbiet(7, 150, 110), k: "nt-g1", p: 0.05 },
  { d: grzbiet(21, 210, 90), k: "nt-g2", p: 0.12 },
  { d: las(5, 330, 110), k: "nt-l1", p: 0.2 },
  { d: las(13, 400, 150), k: "nt-l2", p: 0.32 },
];

function Gory() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const p = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ref.current?.style.setProperty("--py", String(Math.min(scrollY, 1200))));
    };
    addEventListener("scroll", p, { passive: true });
    return () => removeEventListener("scroll", p);
  }, []);
  return (
    <div ref={ref} className="nt-krajobraz">
      <div className="nt-slonce" />
      {WARSTWY.map((w) => (
        <svg key={w.k} className={`nt-warstwa ${w.k}`} viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" style={{ ["--p" as string]: w.p }}>
          <path d={w.d} />
        </svg>
      ))}
      <i className="nt-mgla" />
      <i className="nt-mgla nt-mgla--2" />
    </div>
  );
}

/** Tło hero zależne od motywu wybranego w nagłówku (data-motyw na html). */
export default function EfektMotywu() {
  const [motyw, setMotyw] = useState<string | undefined>(undefined);
  useEffect(() => {
    const h = document.documentElement;
    const odswiez = () => setMotyw(h.dataset.motyw);
    odswiez();
    const o = new MutationObserver(odswiez);
    o.observe(h, { attributes: true, attributeFilter: ["data-motyw"] });
    return () => o.disconnect();
  }, []);
  if (!motyw) return null;
  return (
    <>
      <div className="efekt-motywu efekt-motywu--matrix">
        {motyw === "matrix" && <Deszcz />}
      </div>
      <div className="efekt-motywu efekt-motywu--hightech" />
      <div className="efekt-motywu efekt-motywu--performance">
        {motyw === "performance" &&
          SMUGI.map((s, i) => (
            <i
              key={i}
              style={{
                top: s.top,
                animationDelay: s.delay,
                animationDuration: s.dur,
              }}
            />
          ))}
      </div>
      <div className="efekt-motywu efekt-motywu--steampunk">{motyw === "steampunk" && <Zebatki />}</div>
      <div className="efekt-motywu efekt-motywu--natura">{motyw === "natura" && <Gory />}</div>
      <div className="efekt-motywu efekt-motywu--oldmoney">
        {motyw === "oldmoney" && (
          <svg className="om-herb" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path
                id="om-okrag"
                d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
              />
            </defs>
            <circle cx="100" cy="100" r="94" />
            <circle cx="100" cy="100" r="64" />
            <g className="om-herb-napis">
              <text>
                <textPath href="#om-okrag">
                  FLUXLAB · WARSZAWA · ANNO MMXXVI · STRONY I AUTOMATYZACJA ·
                </textPath>
              </text>
            </g>
            <text x="100" y="117" textAnchor="middle" className="om-herb-mono">
              FL
            </text>
          </svg>
        )}
      </div>
    </>
  );
}
