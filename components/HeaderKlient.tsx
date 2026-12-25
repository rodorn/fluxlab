"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import ZnakFl from "./ZnakFl";
import Wyszukiwarka from "./Wyszukiwarka";
import MenuDesktop from "./MenuDesktop";
import LicznikKoszyka from "./LicznikKoszyka";
import type { LinkMenu, PozycjaMenu } from "@/lib/menu";
import { useSciezka } from "@/lib/use-sciezka";
import PasekZamowienia from "./PasekZamowienia";

/** Na telefonie w kategorii pokazujemy tylko 5 linków, po kolei z każdej
 *  kolumny, bo pełna lista przytłaczała. Resztę daje „Zobacz wszystko”.
 *  Cennik zostaje w całości, z nagłówkami i cenami. */
const najwazniejsze = (p: PozycjaMenu): LinkMenu[] => {
  const wynik: LinkMenu[] = [];
  const najdluzsza = Math.max(...p.kolumny.map((k) => k.linki.length));
  for (let i = 0; i < najdluzsza && wynik.length < 5; i++)
    for (const k of p.kolumny)
      if (
        k.linki[i] &&
        k.linki[i].href !== p.href &&
        wynik.length < 5 &&
        !wynik.some((x) => x.href === k.linki[i].href)
      )
        wynik.push(k.linki[i]);
  return wynik;
};

const IKONA_TELEFONU = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.6 2.5H4.2a1.7 1.7 0 0 0-1.7 1.9c.9 7.1 6 12.2 13.1 13.1a1.7 1.7 0 0 0 1.9-1.7v-2.4l-3.4-1.4-1.6 1.6a10.6 10.6 0 0 1-4.6-4.6l1.6-1.6L8 3.9z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const IKONA_WHATSAPP = (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M3.2 16.8l1-3.4a7.4 7.4 0 1 1 2.6 2.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M7.6 6.9c.2-.4.6-.4.8 0l.5 1.2c.1.2 0 .5-.2.7l-.4.4a5 5 0 0 0 2.4 2.4l.4-.4c.2-.2.5-.3.7-.2l1.2.5c.4.2.4.6 0 .8-.5.5-1.2.8-1.9.6a6.6 6.6 0 0 1-4-4c-.2-.7.1-1.4.5-2z"
      fill="currentColor"
    />
  </svg>
);

const IKONA_LUPY = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M14 14l3.5 3.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

function Strzalka({ otwarte }: { otwarte: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={`transition-transform ${otwarte ? "rotate-180" : ""}`}
    >
      <path
        d="M2 3.5l3 3 3-3"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeaderKlient({
  menu,
  opisy,
  kup,
}: {
  menu: PozycjaMenu[];
  opisy: Record<string, string>;
  /** Strona produktu z płatnością online: przycisk „Kup” zamiast telefonu i wyceny. */
  kup?: string;
}) {
  const sciezka = useSciezka();
  const bezTelefonu = sciezka === "/wlasny-crm";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobGrupa, setMobGrupa] = useState<string | null>(null);
  const [szukaj, setSzukaj] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.hasAttribute("data-reklama")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSzukaj((s) => !s);
        return;
      }
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      setSzukaj(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const przyciskMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      przyciskMenu.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const zamknij = () => {
    setOpen(false);
  };

  const MOB_LINK =
    "block py-2 text-sm text-gray-700 dark:text-gray-200 hover:text-accent transition-colors";

  const PODPIS_GRUPY: Record<string, string> = {
    strony: "nowa strona, naprawa, mail firmowy",
    automatyzacja: "CRM, n8n, raporty, e-commerce",
    narzedzia: "sprawdź NIP, KSeF, stronę, bez opłat",
    produkty: "abonamenty od 19 zł/mies.",
    cennik: "ile kosztuje strona, CRM, automatyzacja",
    wiedza: "poradniki i słownik",
    "o-nas": "realizacje, zmiany, kontakt",
  };

  const mobGrupaPrzycisk = (
    id: string,
    etykieta: string,
    tresc: React.ReactNode,
  ) => (
    <div className="border-b border-gray-100 dark:border-gray-800">
      <button
        type="button"
        aria-expanded={mobGrupa === id}
        aria-controls={`mob-${id}`}
        onClick={() => setMobGrupa((g) => (g === id ? null : id))}
        className="flex w-full items-center justify-between py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200"
      >
        <span className="text-left">
          {etykieta}
          {PODPIS_GRUPY[id] && (
            <span className="block text-xs font-normal text-gray-500 dark:text-white/50">{PODPIS_GRUPY[id]}</span>
          )}
        </span>
        <Strzalka otwarte={mobGrupa === id} />
      </button>
      <div id={`mob-${id}`} hidden={mobGrupa !== id} className="pb-2 pl-3">
        {tresc}
      </div>
    </div>
  );

  return (
    <header
      className={`naglowek-szklo fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-gray-200/60 dark:border-white/10 shadow-sm shadow-gray-900/5"
          : "border-b border-transparent"
      }`}
    >
      {sciezka === "/" && <PasekZamowienia ukryj={scrolled} />}
      {/* Pełna szerokość, bez container-wide */}
      <div className="flex items-center justify-between h-16 px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="znak-link flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white shrink-0"
        >
          <ZnakFl className="znak-ikona h-7 w-7" />
          <span translate="no">
            flux<span className="text-accent">lab</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <MenuDesktop pozycje={menu} opisy={opisy} />

        {/* Right */}
        <div className="hidden xl:flex items-center gap-2 shrink-0 min-[1760px]:gap-3">
          <button
            type="button"
            data-poza-reklama=""
            onClick={() => setSzukaj(true)}
            aria-label="Ctrl K, szukaj na stronie"
            aria-haspopup="dialog"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-2.5 py-1.5 text-gray-500 transition-colors hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/10 dark:text-gray-400 dark:hover:text-white"
          >
            {IKONA_LUPY}
            <span className="hidden text-sm min-[1440px]:inline">Szukaj</span>
            <kbd className="hidden rounded border border-gray-300 px-1 text-[11px] font-sans min-[1760px]:inline dark:border-white/20">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <LicznikKoszyka />
          {!kup && !bezTelefonu && (
          <a
            href="tel:+48665466565"
            aria-label="Zadzwoń: 665 466 565"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-gray-700 transition-colors hover:text-accent dark:text-gray-200"
          >
            {IKONA_TELEFONU}
            <span className="hidden min-[1600px]:inline">665 466 565</span>
          </a>
          )}
          <a
            href="https://wa.me/48665466565?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20fluxlab.pl.%20"
            target="_blank"
            rel="noopener"
            aria-label="Napisz na WhatsApp: 665 466 565"
            className="p-1 text-gray-700 transition-colors hover:text-accent dark:text-gray-200"
          >
            {IKONA_WHATSAPP}
          </a>
          {kup ? (
            <a href="#cennik" className="btn-primary whitespace-nowrap">
              {kup}
            </a>
          ) : (
            <Link href="/kontakt" className="btn-primary">
              Bezpłatna wycena
            </Link>
          )}
        </div>

        {/* Mobile */}
        <div className="xl:hidden flex items-center gap-1">
          {kup ? (
            <a href="#cennik" className="btn-primary whitespace-nowrap px-3 py-1.5 text-sm">
              Kup
            </a>
          ) : bezTelefonu ? null : (
          <a
            href="tel:+48665466565"
            aria-label="Zadzwoń: 665 466 565"
            className="p-2 text-gray-700 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            {IKONA_TELEFONU}
          </a>
          )}
          <a
            href="https://wa.me/48665466565?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20fluxlab.pl.%20"
            target="_blank"
            rel="noopener"
            aria-label="Napisz na WhatsApp: 665 466 565"
            className="p-2 text-gray-700 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            {IKONA_WHATSAPP}
          </a>
          <button
            type="button"
            data-poza-reklama=""
            onClick={() => setSzukaj(true)}
            aria-label="Szukaj na stronie"
            aria-haspopup="dialog"
            className="p-2 text-gray-700 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            {IKONA_LUPY}
          </button>
          <ThemeToggle />
          <LicznikKoszyka />
          <button
            type="button"
            ref={przyciskMenu}
            data-poza-reklama=""
            onClick={() => setOpen(!open)}
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            className="p-2 text-gray-700 dark:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open ? (
                <path
                  d="M5 5l12 12M17 5L5 17"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h16M3 11h16M3 16h16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="menu-mob xl:hidden h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 px-5 py-4">
          <nav aria-label="Menu mobilne" className="flex flex-col">
            <button
              type="button"
              onClick={() => {
                zamknij();
                setSzukaj(true);
              }}
              className="mb-3 flex w-full items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-left text-sm text-gray-500 dark:text-gray-400"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              Czego szukasz? Wpisz usługę lub temat
            </button>
            <div className="mb-3 grid grid-cols-2 gap-2">
              {[
                { nazwa: "Darmowy audyt strony", href: "/audyt-strony" },
                { nazwa: "Cennik", href: menu.find((m) => m.id === "cennik")?.href ?? "/cennik" },
                { nazwa: "Darmowe narzędzia", href: menu.find((m) => m.id === "narzedzia")?.href ?? "/narzedzia" },
                { nazwa: "Kontakt", href: "/kontakt" },
              ].map((x) => (
                <Link
                  key={x.href}
                  href={x.href}
                  onClick={zamknij}
                  className="rounded-xl bg-gray-100 dark:bg-gray-900 px-3 py-3 text-center text-sm font-semibold text-gray-900 dark:text-white"
                >
                  {x.nazwa}
                </Link>
              ))}
            </div>
            {menu.map((p) => (
              <div key={p.id}>
                {mobGrupaPrzycisk(
                  p.id,
                  p.etykieta,
                  <>
                    {(p.id === "cennik"
                      ? p.kolumny
                      : [{ tytul: "", linki: najwazniejsze(p) }]
                    ).map((k, i) => (
                      <div key={i} className="mb-1">
                        {k.tytul && (
                          <p className="pt-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-white/50">
                            {k.tytul}
                          </p>
                        )}
                        {k.linki.map((x) => (
                          <Link
                            key={x.href + (x.cena ?? "")}
                            href={x.href}
                            onClick={zamknij}
                            className={MOB_LINK}
                          >
                            {x.nazwa}
                            {x.cena && (
                              <span className="text-accent"> · {x.cena}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    ))}
                    <Link
                      href={p.href}
                      onClick={zamknij}
                      className="block py-2 text-sm font-semibold text-accent"
                    >
                      Zobacz wszystko →
                    </Link>
                  </>,
                )}
              </div>
            ))}
            <Link
              href="/kontakt"
              onClick={zamknij}
              className="btn-primary mt-4"
            >
              Bezpłatna wycena
            </Link>
          </nav>
        </div>
      )}
      <Wyszukiwarka otwarte={szukaj} onZamknij={() => setSzukaj(false)} />
    </header>
  );
}
