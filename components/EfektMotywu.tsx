"use client";

import { useEffect, useRef, useState } from "react";

const ZNAKI = "アカサタナハマヤラワ0123456789ABCDEFｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ";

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
      kolumny = Array.from({ length: Math.ceil(c.width / R) }, () => Math.floor((Math.random() * c.height) / R));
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
      <div className="efekt-motywu efekt-motywu--matrix">{motyw === "matrix" && <Deszcz />}</div>
      <div className="efekt-motywu efekt-motywu--hightech" />
      <div className="efekt-motywu efekt-motywu--performance">
        {motyw === "performance" &&
          SMUGI.map((s, i) => (
            <i key={i} style={{ top: s.top, animationDelay: s.delay, animationDuration: s.dur }} />
          ))}
      </div>
      <div className="efekt-motywu efekt-motywu--oldmoney" />
    </>
  );
}
