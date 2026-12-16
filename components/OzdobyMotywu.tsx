"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const POMIN =
  "header, footer, nav, [role=dialog], [role=menu], .czat-okno, .glos-okno, .bez-szeryfu";

function podziel(el: HTMLElement) {
  if (el.dataset.szeryf || el.querySelector(".h1-szeryf") || el.closest(POMIN))
    return;
  const teksty = Array.from(el.childNodes).filter(
    (n) => n.nodeType === 3 && n.textContent!.trim(),
  );
  if (
    teksty.length !== 1 ||
    el.children.length > (el.querySelector("br") ? 1 : 0)
  )
    return;
  const wezel = teksty[0] as Text;
  const tekst = wezel.data.replace(/\s+$/, "");
  const slowa = tekst.trim().split(/\s+/);
  if (slowa.length < 2) return;
  let od = tekst.search(/[,:?!]\s+\S/);
  if (od >= 0) od = tekst.indexOf(" ", od) + 1;
  else {
    const ile = slowa.length >= 4 ? 2 : 1;
    od = tekst.length;
    for (let i = 0; i < ile; i++) od = tekst.lastIndexOf(" ", od - 1);
    od += 1;
  }
  if (od <= 0 || od >= tekst.length) return;
  el.dataset.szeryf = "1";
  wezel.data = tekst.slice(0, od);
  const s = document.createElement("span");
  s.className = "h1-szeryf szeryf-naglowek";
  s.textContent = tekst.slice(od);
  wezel.after(s);
}

function Reflektor() {
  const ref = useRef<HTMLDivElement>(null);
  const [xy, setXy] = useState("");
  useEffect(() => {
    let raf = 0;
    const ruch = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--mx", `${e.clientX}px`);
        ref.current?.style.setProperty("--my", `${e.clientY}px`);
        setXy(
          `X ${String(Math.round(e.clientX)).padStart(4, "0")}  Y ${String(Math.round(e.clientY + scrollY)).padStart(5, "0")}`,
        );
      });
    };
    addEventListener("pointermove", ruch, { passive: true });
    return () => removeEventListener("pointermove", ruch);
  }, []);
  return (
    <div ref={ref} className="ht-reflektor" aria-hidden="true">
      <span className="ht-wsp">{xy}</span>
    </div>
  );
}

function Obroty() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ost = scrollY;
    let skos = 0;
    let raf = 0;
    const h = document.documentElement;
    const krok = () => {
      const v = scrollY - ost;
      ost = scrollY;
      skos += (Math.max(-6, Math.min(6, v * 0.08)) - skos) * 0.15;
      h.style.setProperty("--skos", skos.toFixed(2));
      const max = h.scrollHeight - innerHeight;
      ref.current?.style.setProperty(
        "--obroty",
        String(max > 0 ? scrollY / max : 0),
      );
      raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => {
      cancelAnimationFrame(raf);
      h.style.removeProperty("--skos");
    };
  }, []);
  return (
    <div ref={ref} className="pf-obroty" aria-hidden="true">
      <i />
    </div>
  );
}

/** Drugi krój w nagłówkach h1/h2 całej strony oraz efekty motywów poza hero. */
export default function OzdobyMotywu() {
  const sciezka = usePathname();
  const [motyw, setMotyw] = useState<string | undefined>();
  const [mysz, setMysz] = useState(false);

  useEffect(() => {
    const h = document.documentElement;
    const odswiez = () => setMotyw(h.dataset.motyw);
    odswiez();
    setMysz(matchMedia("(hover: hover) and (pointer: fine)").matches);
    const o = new MutationObserver(odswiez);
    o.observe(h, { attributes: true, attributeFilter: ["data-motyw"] });
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    const przejdz = () =>
      document
        .querySelectorAll<HTMLElement>("main h1, main h2")
        .forEach(podziel);
    const t = setTimeout(przejdz, 50);
    let czeka = 0;
    const o = new MutationObserver(() => {
      clearTimeout(czeka);
      czeka = window.setTimeout(przejdz, 200);
    });
    const main = document.querySelector("main");
    if (main) o.observe(main, { childList: true, subtree: true });
    return () => {
      clearTimeout(t);
      clearTimeout(czeka);
      o.disconnect();
    };
  }, [sciezka]);

  const ruch =
    typeof window !== "undefined" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <>
      {motyw === "matrix" && <div className="mx-crt" aria-hidden="true" />}
      {motyw === "hightech" && mysz && ruch && <Reflektor />}
      {motyw === "performance" && <Obroty />}
      {motyw === "oldmoney" && <div className="om-ramka" aria-hidden="true" />}
    </>
  );
}
