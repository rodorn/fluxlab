"use client";

import { useEffect, useRef } from "react";

const ZAPYTANIA = [
  "Gabinet, Wola: wycena strony",
  "Warsztat: wolny termin jutro?",
  "Kancelaria: oferta dla firmy",
  "Salon: rezerwacja online",
  "Hurtownia: cennik B2B",
  "Szkoła językowa: zapisy",
  "Dekarz: dach 120 m²",
  "Fizjoterapia: wizyta w sobotę",
  "Biuro rachunkowe: nowa firma",
  "Catering: 40 osób, piątek",
];

/** Hero: światło pod kursorem przesuwa się po literach nagłówka (bez kursora wędruje samo),
 *  a zapytania wpadają do słowa „zapytania”. Działa tylko, gdy hero jest widoczne. */
export default function HeroWow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const warstwa = ref.current;
    const sekcja = warstwa?.parentElement;
    const h1 = sekcja?.querySelector("h1");
    if (!warstwa || !sekcja || !h1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slowa = Array.from(h1.querySelectorAll<HTMLElement>(".h1-sklada"));
    const cel = slowa[slowa.length - 1];
    if (!cel) return;
    h1.classList.add("h1-blask");

    let widoczne = true;
    let raf = 0;
    let px = -1e4;
    let py = -1e4;
    let ostatniRuch = 0;
    const start = performance.now();

    const klatka = (t: number) => {
      raf = 0;
      if (!widoczne || document.hidden) return;
      let x = px;
      let y = py;
      if (t - ostatniRuch > 2500) {
        const r = h1.getBoundingClientRect();
        const s = (t - start) / 1000;
        x = r.left + r.width * (0.5 + 0.48 * Math.sin(s * 0.55));
        y = r.top + r.height * (0.5 + 0.38 * Math.sin(s * 1.1 + 1));
      }
      for (const w of slowa) {
        const r = w.getBoundingClientRect();
        w.style.setProperty("--bx", `${x - r.left}px`);
        w.style.setProperty("--by", `${y - r.top}px`);
      }
      raf = requestAnimationFrame(klatka);
    };
    const ruszaj = () => {
      if (!raf) raf = requestAnimationFrame(klatka);
    };
    const ruch = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      ostatniRuch = performance.now();
    };
    window.addEventListener("pointermove", ruch, { passive: true });
    const wyrzut = (e: Event) => {
      if (maszyna()) lec((e as CustomEvent<{ x: number; y: number }>).detail);
    };
    window.addEventListener("fl:wyrzut", wyrzut);

    let nr = Math.floor(Math.random() * ZAPYTANIA.length);
    let timer = 0;
    let wLocie = 0;
    const maszyna = () => document.documentElement.dataset.motyw === "steampunk";
    const wypusc = () => {
      timer = window.setTimeout(wypusc, 2600 + Math.random() * 1800);
      if (!maszyna()) lec();
    };
    /** Bez punktu startu zapytanie wlatuje zza lewej albo prawej krawędzi;
        w steampunku wylatuje z rury maszyny (zdarzenie fl:wyrzut). */
    const lec = (z?: { x: number; y: number }) => {
      if (!widoczne || document.hidden || wLocie >= (z ? 4 : 3)) return;
      const rs = sekcja.getBoundingClientRect();
      const rc = cel.getBoundingClientRect();
      const telefon = rs.width < 640;
      const chip = document.createElement("div");
      chip.className = "hero-zapytanie";
      chip.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
      chip.append(ZAPYTANIA[nr++ % ZAPYTANIA.length]);
      warstwa.append(chip);
      wLocie++;
      const lewa = z ? z.x < rc.left : Math.random() < 0.5;
      const sx = z
        ? z.x - rs.left - chip.offsetWidth / 2
        : lewa
          ? -chip.offsetWidth - 10
          : rs.width + 10;
      const sy = z
        ? z.y - rs.top - chip.offsetHeight / 2
        : rc.top - rs.top + (Math.random() - 0.5) * (telefon ? 260 : 420);
      const ex = rc.left - rs.left + rc.width / 2 - chip.offsetWidth / 2;
      const ey = rc.top - rs.top + rc.height / 2 - chip.offsetHeight / 2;
      const mx = (sx + ex) / 2;
      const my = z
        ? Math.min(sy, ey) - (telefon ? 10 : 50)
        : Math.min(sy, ey) - (telefon ? 60 : 120) * Math.random() - 40;
      const a = chip.animate(
        [
          {
            transform: `translate(${sx}px,${sy}px) scale(${z ? 0.2 : 1}) rotate(${lewa ? -8 : 8}deg)`,
            opacity: 0,
          },
          {
            transform: `translate(${(sx + mx) / 2}px,${(sy + my) / 2}px) scale(1) rotate(${lewa ? -4 : 4}deg)`,
            opacity: 1,
            offset: 0.25,
          },
          {
            transform: `translate(${mx}px,${my}px) scale(0.9) rotate(0deg)`,
            opacity: 1,
            offset: 0.6,
          },
          { transform: `translate(${ex}px,${ey}px) scale(0.3)`, opacity: 0.2 },
        ],
        {
          duration: telefon ? 2400 : 2900,
          easing: "cubic-bezier(.45,.05,.55,.95)",
        },
      );
      a.onfinish = () => {
        chip.remove();
        wLocie--;
        cel.classList.remove("h1-lyk");
        void cel.offsetWidth;
        cel.classList.add("h1-lyk");
        window.dispatchEvent(new Event("fl:zapytanie"));
        const plus = document.createElement("span");
        plus.className = "hero-plus";
        plus.textContent = "+1";
        plus.style.left = `${rc.right - rs.left - 8}px`;
        plus.style.top = `${rc.top - rs.top}px`;
        warstwa.append(plus);
        plus.addEventListener("animationend", () => plus.remove());
      };
    };

    const obs = new IntersectionObserver(([w]) => {
      widoczne = w.isIntersecting;
      if (widoczne) ruszaj();
    });
    obs.observe(h1);
    const widok = () => {
      if (!document.hidden) ruszaj();
    };
    document.addEventListener("visibilitychange", widok);
    timer = window.setTimeout(wypusc, 1600);
    ruszaj();

    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("pointermove", ruch);
      window.removeEventListener("fl:wyrzut", wyrzut);
      document.removeEventListener("visibilitychange", widok);
      h1.classList.remove("h1-blask");
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    />
  );
}
