"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Kliknięcia, kursor, przewijanie i czas na sekcjach. Licznik odsłon mówił
// tylko, że ktoś wszedł, a nie co robił, więc nie było wiadomo, dlaczego
// nikt nie wysyła formularza. Bez treści pól i bez identyfikacji osoby.

const INTERAKTYWNE =
  "a,button,input,select,textarea,label,summary,[role=button],[role=tab],[onclick],[data-zdarzenie]";

function pominac(): boolean {
  try {
    if (navigator.webdriver) return true;
    if (
      /HeadlessChrome|Puppeteer|Playwright|Lighthouse|InspectionTool|bot|crawler|spider/i.test(
        navigator.userAgent,
      )
    )
      return true;
    if (/[?&]utm_source=test_fl\b/.test(location.search)) return true;
    if (localStorage.getItem("fl_nie_licz") === "1") return true;
    if (window.self !== window.top) return true;
  } catch {
    return true;
  }
  return /^\/(embed|leady\/panel|panel)/.test(location.pathname);
}

function etykieta(el: Element): string {
  const h = el as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") {
    const i = el as HTMLInputElement;
    return `${tag}:${i.name || i.getAttribute("aria-label") || i.placeholder || i.type || ""}`.slice(
      0,
      60,
    );
  }
  const tekst = (
    h.getAttribute("aria-label") ||
    h.innerText ||
    h.getAttribute("title") ||
    ""
  )
    .replace(/\s+/g, " ")
    .trim();
  const href =
    tag === "a" ? ` →${(el.getAttribute("href") || "").slice(0, 60)}` : "";
  return `${tag}:${tekst.slice(0, 50)}${href}`;
}

function nazwaSekcji(el: Element): string {
  const n = el.querySelector("h1,h2,h3");
  return (
    (
      (el.id ? `#${el.id} ` : "") +
      (n?.textContent ?? "").replace(/\s+/g, " ").trim()
    ).slice(0, 60) || el.tagName.toLowerCase()
  );
}

export default function ZapisRuchow() {
  const sciezka = usePathname();

  useEffect(() => {
    if (pominac()) return;
    let sesja = "";
    try {
      sesja = sessionStorage.getItem("fl_sesja") ?? "";
    } catch {}
    const start = performance.now();
    const t = () => Math.round(performance.now() - start);
    let k: (string | number)[][] = [];
    let m: number[][] = [];
    let p: number[][] = [];
    let maxPrzew = 0;
    let paczka = 0;
    const sek = new Map<string, number>();
    const widoczne = new Map<string, number>();
    let ostatniRuch = 0;
    let ostatniePrzew = 0;
    const serie: { x: number; y: number; t: number }[] = [];

    const wysokosc = () => document.documentElement.scrollHeight;

    function klik(e: MouseEvent) {
      const cel = e.target as Element | null;
      if (!cel) return;
      const inter = cel.closest(INTERAKTYWNE);
      const x = Math.round(e.pageX);
      const y = Math.round(e.pageY);
      const teraz = t();
      serie.push({ x, y, t: teraz });
      while (serie.length && teraz - serie[0].t > 800) serie.shift();
      const szal =
        serie.filter((s) => Math.abs(s.x - x) < 40 && Math.abs(s.y - y) < 40)
          .length >= 3
          ? 1
          : 0;
      // Dane z plików klienta (faktury) nie mogą trafić do licznika.
      const opis = cel.closest("[data-prywatne]")
        ? `${(inter ?? cel).tagName.toLowerCase()}:dane klienta`
        : inter
          ? etykieta(inter)
          : `${cel.tagName.toLowerCase()}:${((cel as HTMLElement).innerText ?? "").replace(/\s+/g, " ").trim().slice(0, 40)} | ${nazwaSekcji(cel.closest("section,footer,header") ?? document.body)}`;
      k.push([teraz, x, y, opis.slice(0, 120), inter ? 0 : 1, szal]);
      if (k.length > 300) k.shift();
    }

    function ruch(e: MouseEvent) {
      const teraz = t();
      if (teraz - ostatniRuch < 150) return;
      ostatniRuch = teraz;
      if (m.length < 2000)
        m.push([teraz, Math.round(e.pageX), Math.round(e.pageY)]);
    }

    function przew() {
      const teraz = t();
      const dol = window.scrollY + window.innerHeight;
      maxPrzew = Math.max(maxPrzew, Math.round((dol / wysokosc()) * 100));
      if (teraz - ostatniePrzew < 500) return;
      ostatniePrzew = teraz;
      if (p.length < 1000) p.push([teraz, Math.round(window.scrollY)]);
    }

    const obs = new IntersectionObserver(
      (wpisy) => {
        for (const w of wpisy) {
          const n = nazwaSekcji(w.target);
          if (w.isIntersecting) widoczne.set(n, performance.now());
          else if (widoczne.has(n)) {
            sek.set(
              n,
              (sek.get(n) ?? 0) + performance.now() - widoczne.get(n)!,
            );
            widoczne.delete(n);
          }
        }
      },
      { threshold: 0.4 },
    );
    const sekcje = () =>
      document.querySelectorAll("main section, main > div > section, footer");
    const podlacz = () => sekcje().forEach((s) => obs.observe(s));
    podlacz();
    const pozniej = window.setTimeout(podlacz, 2000);

    function wyslij(koniec: boolean) {
      const teraz = performance.now();
      for (const [n, od] of widoczne) {
        sek.set(n, (sek.get(n) ?? 0) + teraz - od);
        widoczne.set(n, teraz);
      }
      if (!k.length && !m.length && !p.length && !koniec) return;
      const dane = {
        sesja,
        sciezka,
        nr: paczka++,
        koniec: koniec ? 1 : 0,
        czas_ms: t(),
        szer: window.innerWidth,
        wys_okna: window.innerHeight,
        wys_strony: wysokosc(),
        telefon: window.matchMedia("(max-width: 640px)").matches,
        dotyk: navigator.maxTouchPoints > 0,
        max_przew: maxPrzew,
        k,
        m,
        p,
        sek: Object.fromEntries([...sek].map(([n, ms]) => [n, Math.round(ms)])),
      };
      k = [];
      m = [];
      p = [];
      const tresc = JSON.stringify(dane);
      try {
        if (
          !navigator.sendBeacon(
            "/api/ruchy",
            new Blob([tresc], { type: "text/plain" }),
          )
        )
          fetch("/api/ruchy", {
            method: "POST",
            body: tresc,
            keepalive: true,
          }).catch(() => {});
      } catch {}
    }

    const ukryj = () => {
      if (document.visibilityState === "hidden") wyslij(true);
    };
    const co30 = window.setInterval(() => wyslij(false), 30000);
    document.addEventListener("click", klik, { capture: true, passive: true });
    document.addEventListener("mousemove", ruch, { passive: true });
    window.addEventListener("scroll", przew, { passive: true });
    document.addEventListener("visibilitychange", ukryj);
    window.addEventListener("pagehide", ukryj);
    przew();

    return () => {
      wyslij(true);
      window.clearInterval(co30);
      window.clearTimeout(pozniej);
      obs.disconnect();
      document.removeEventListener("click", klik, { capture: true });
      document.removeEventListener("mousemove", ruch);
      window.removeEventListener("scroll", przew);
      document.removeEventListener("visibilitychange", ukryj);
      window.removeEventListener("pagehide", ukryj);
    };
  }, [sciezka]);

  return null;
}
