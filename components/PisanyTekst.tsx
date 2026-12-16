"use client";

import { useEffect, useRef, useState } from "react";

/** Tekst pisany znak po znaku, gdy sekcja wejdzie w widok, tylko raz na sesję. Układ stoi
 *  od początku, bo cały tekst jest w drzewie, a nieujawniona część ma przezroczystość 0. */
export default function PisanyTekst({
  tekst,
  id,
}: {
  tekst: string;
  id: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(tekst.length);

  useEffect(() => {
    const klucz = `pisany:${id}`;
    try {
      if (sessionStorage.getItem(klucz)) return;
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    setN(0);
    let timer = 0;
    const obs = new IntersectionObserver(
      (wpisy) => {
        if (!wpisy.some((w) => w.isIntersecting)) return;
        obs.disconnect();
        try {
          sessionStorage.setItem(klucz, "1");
        } catch {}
        let i = 0;
        timer = window.setInterval(() => {
          i += 1;
          setN(i);
          if (i >= tekst.length) window.clearInterval(timer);
        }, 32);
      },
      { threshold: 0.6 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      window.clearInterval(timer);
    };
  }, [tekst, id]);

  const przecinek = tekst.search(/[,:?!]\s/);
  let k = przecinek > 0 ? przecinek + 2 : tekst.length;
  const lacznik = tekst
    .slice(k)
    .match(/^(któr[aey]|którzy|co|że|bo|aby|żeby|gdy|kiedy|zanim|jak|gdzie) (?=\S)/i);
  if (lacznik) k += lacznik[0].length;
  const odcinek = (a: number, b: number) => {
    const m = Math.min(Math.max(n, a), b);
    return (
      <>
        {tekst.slice(a, m)}
        <span className={m < b ? "opacity-0" : ""}>{tekst.slice(m, b)}</span>
      </>
    );
  };

  return (
    <span ref={ref}>
      {odcinek(0, k)}
      {k < tekst.length && (
        <span className="h1-szeryf szeryf-naglowek">
          {odcinek(k, tekst.length)}
        </span>
      )}
    </span>
  );
}
