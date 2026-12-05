"use client";

import { useEffect, useRef, useState } from "react";

/** Liczba, która płynnie dochodzi do nowej wartości przy każdej zmianie.
 *  Przy prefers-reduced-motion i przy pierwszym renderze podaje wartość od razu. */
export default function LiczbaNaZywo({
  wartosc,
  format = (n: number) => String(Math.round(n)),
  czas = 450,
  className,
}: {
  wartosc: number;
  format?: (n: number) => string;
  czas?: number;
  className?: string;
}) {
  const [pokaz, setPokaz] = useState(wartosc);
  const od = useRef(wartosc);
  const pierwszy = useRef(true);

  useEffect(() => {
    if (pierwszy.current) {
      pierwszy.current = false;
      od.current = wartosc;
      setPokaz(wartosc);
      return;
    }
    const ruch = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ruch || !Number.isFinite(wartosc)) {
      od.current = wartosc;
      setPokaz(wartosc);
      return;
    }
    const start = performance.now();
    const z = od.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / czas);
      const e = 1 - Math.pow(1 - p, 3);
      const v = z + (wartosc - z) * e;
      od.current = v;
      setPokaz(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [wartosc, czas]);

  return <span className={className}>{format(pokaz)}</span>;
}
