"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { zapamietajZrodlo } from "@/lib/zrodlo";

// Identyfikator sesji jest losowy i ginie razem z karta. Nie pozwala rozpoznac
// osoby ani powiazac jej wizyt miedzy dniami, a wystarcza, zeby odroznic jedna
// osobe klikajaca po pieciu podstronach od pieciu roznych osob.
function idSesji(): string {
  try {
    const k = "fl_sesja";
    let v = sessionStorage.getItem(k);
    if (!v) {
      v = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem(k, v);
    }
    return v;
  } catch {
    return "";
  }
}

/**
 * Czy to przeglądarka sterowana skryptem, a nie człowiek.
 *
 * Zrzuty ekranu i sprawdzenia wdrożeń robię przeglądarką bez okna, która
 * wykonuje JavaScript tak samo jak zwykła, więc jej wejścia lądowały w
 * liczniku i podbijały statystyki. W raporcie wyszło z tego 61 odsłon i 38
 * osób, choć realnych odwiedzin była garstka. Licznik, który liczy tego, kto
 * go sprawdza, jest gorszy niż brak licznika, bo na jego podstawie
 * podejmuje się decyzje.
 */
function sterowanaSkryptem(): boolean {
  try {
    if (navigator.webdriver) return true;
    // Znacznik testów: utm_source=test_fl nigdy nie trafia do liczb.
    if (/[?&]utm_source=test_fl\b/.test(location.search)) {
      localStorage.setItem("fl_nie_licz", "1");
      return true;
    }
    // Podgląd Tag Assistant i debug GTM to wejścia właściciela strony, nie klientów.
    const odsylacz = document.referrer ? new URL(document.referrer).hostname : "";
    if (
      odsylacz === "tagassistant.google.com" ||
      /[?&](gtm_debug|gtm_auth|gtm_preview)=/.test(location.search)
    ) {
      localStorage.setItem("fl_nie_licz", "1");
      return true;
    }
    return /HeadlessChrome|Puppeteer|Playwright|Lighthouse|InspectionTool|bot|crawler|spider/i.test(
      navigator.userAgent,
    );
  } catch {
    return false;
  }
}

/** Rodzina przeglądarki, na potrzeby rozdzielenia ruchu. Nie zapisujemy
 *  pełnego nagłówka, bo do tego celu nie jest potrzebny. */
function rodzinaPrzegladarki(): string {
  const u = navigator.userAgent;
  if (/Firefox\//.test(u)) return "Firefox";
  if (/Edg\//.test(u)) return "Edge";
  if (/OPR\//.test(u)) return "Opera";
  if (/Chrome\//.test(u)) return "Chrome";
  if (/Safari\//.test(u)) return "Safari";
  return "inna";
}

function rodzinaSystemu(): string {
  const u = navigator.userAgent;
  if (/Android/.test(u)) return "Android";
  if (/iPhone|iPad|iPod/.test(u)) return "iOS";
  if (/Windows/.test(u)) return "Windows";
  if (/Mac OS X/.test(u)) return "macOS";
  if (/Linux/.test(u)) return "Linux";
  return "inny";
}

function Zliczanie() {
  const sciezka = usePathname();
  const parametry = useSearchParams();

  useEffect(() => {
    zapamietajZrodlo();
    try {
      if (!sessionStorage.getItem("fl_t0")) {
        sessionStorage.setItem("fl_t0", String(Date.now()));
      }
    } catch {
      /* brak pamięci sesji: czas do zakupu będzie nieznany */
    }
    if (sterowanaSkryptem()) return;
    // Wyłączenie ustawione na /nie-licz-mnie, dla osób pracujących nad stroną.
    try {
      if (localStorage.getItem("fl_nie_licz") === "1") return;
    } catch {
      /* zablokowana pamięć: liczymy normalnie */
    }
    let zrodlo = "";
    try {
      zrodlo = document.referrer ? new URL(document.referrer).hostname : "";
      if (zrodlo === location.hostname) zrodlo = "";
    } catch {
      zrodlo = "";
    }
    // Wejscie z platnej reklamy Google przychodzi z tym samym odsylaczem co
    // wejscie z wynikow zwyklych, wiec bez tego nie dalo sie ich rozroznic, a
    // to jedyna rzecz, ktorej ma dowiesc proba kampanii. Google dokleja gclid
    // do kazdego klikniecia w reklame, wiec jego obecnosc rozstrzyga sprawe
    // nawet wtedy, gdy ktos zapomni otagowac adresu przez utm.
    // Samo utm_medium=cpc nie wystarcza: tak oznaczone bywaja tez linki z
    // innych zrodel (np. utm_source=chatgpt), a te nie sa reklama Google.
    const zrodloUtm = (parametry.get("utm_source") ?? "").toLowerCase();
    const zReklamy =
      ["gclid", "gbraid", "wbraid"].some((n) => parametry.has(n)) ||
      (parametry.get("utm_medium") === "cpc" && (!zrodloUtm || zrodloUtm === "google"));
    const dane = {
      sciezka,
      zrodlo: zReklamy ? "google-ads" : parametry.get("utm_source") || zrodlo,
      kampania: parametry.get("utm_campaign") ?? (zReklamy ? "ads" : ""),
      tresc: parametry.get("utm_content") ?? "",
      medium: parametry.get("utm_medium") ?? "",
      sesja: idSesji(),
      telefon: window.matchMedia("(max-width: 640px)").matches,
      zdarzenie: "odslona",
      przegladarka: rodzinaPrzegladarki(),
      system: rodzinaSystemu(),
    };
    // Zdarzenia (form_start, klik_tel, aktywny_30s) maja to samo zrodlo co
    // wejscie, ktore otworzylo sesje, choc w ich adresie nie ma juz utm.
    if (dane.zrodlo || dane.kampania || dane.tresc) {
      try {
        sessionStorage.setItem(
          "fl_wejscie",
          JSON.stringify({
            zrodlo: dane.zrodlo,
            kampania: dane.kampania,
            tresc: dane.tresc,
            medium: dane.medium,
          }),
        );
      } catch {
        /* zablokowana pamięć: zdarzenia bez źródła */
      }
    }
    fetch("/api/wizyta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dane),
      keepalive: true,
    }).catch(() => {});
  }, [sciezka, parametry]);

  return null;
}

export default function LicznikWizyt() {
  return (
    <Suspense fallback={null}>
      <Zliczanie />
    </Suspense>
  );
}
