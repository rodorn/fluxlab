"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  format: (x: number) => string;
  className?: string;
  czas?: number;
};

/**
 * Liczba, która przy zmianie wartości płynnie dochodzi do nowej (ease-out).
 * Przy prefers-reduced-motion i przy pierwszym renderze pokazuje wartość od razu.
 */
export default function LiczbaPlynna({ value, format, className, czas = 450 }: Props) {
  const [pokazana, setPokazana] = useState(value);
  const aktualna = useRef(value);
  const klatka = useRef(0);

  useEffect(() => {
    const cel = Number.isFinite(value) ? value : 0;
    const od = aktualna.current;
    if (od === cel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      aktualna.current = cel;
      setPokazana(cel);
      return;
    }
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / czas);
      const e = 1 - Math.pow(1 - k, 3);
      const v = od + (cel - od) * e;
      aktualna.current = v;
      setPokazana(v);
      if (k < 1) klatka.current = requestAnimationFrame(tick);
    };
    klatka.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(klatka.current);
  }, [value, czas]);

  return <span className={`tabular-nums ${className ?? ""}`}>{format(pokazana)}</span>;
}
