"use client";

import { useEffect, useRef, useState } from "react";
import Przyklady from "@/components/Przyklady";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import { readUtm } from "@/lib/zrodlo";
import SzkieletWyniku from "@/components/SzkieletWyniku";
import KupOnline from "@/components/KupOnline";

interface Wynik {
  status: string;
  nip: string;
  verdict: "ZIELONY" | "ZOLTY" | "CZERWONY";
  headline: string;
  detail?: string;
  name?: string;
  statusVat?: string;
  regon?: string;
  krs?: string;
  address?: string;
  registered?: string;
  removed?: string;
  accountsCount?: number;
  warnings?: string[];
}

const KOLOR: Record<
  string,
  { ring: string; bg: string; text: string; label: string }
> = {
  ZIELONY: {
    ring: "border-emerald-500/60",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    text: "text-emerald-700 dark:text-emerald-400",
    label: "Brak sygnałów ostrzegawczych",
  },
  ZOLTY: {
    ring: "border-amber-500/60",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    text: "text-amber-700 dark:text-amber-400",
    label: "Do wyjaśnienia",
  },
  CZERWONY: {
    ring: "border-red-500/60",
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-700 dark:text-red-400",
    label: "Uwaga",
  },
};

export default function NipCheck({ dalej = false }: { dalej?: boolean }) {
  const [nip, setNip] = useState("");
  const [stan, setStan] = useState<"idle" | "ladowanie" | "gotowe" | "blad">(
    "idle",
  );
  const [wynik, setWynik] = useState<Wynik | null>(null);
  const [blad, setBlad] = useState("");
  const [email, setEmail] = useState("");
  const [konto, setKonto] = useState("");
  const [leadStan, setLeadStan] = useState<"idle" | "wysylamy" | "ok" | "blad">(
    "idle",
  );
  const [leadBlad, setLeadBlad] = useState("");

  const zAdresu = useRef(false);
  useEffect(() => {
    if (zAdresu.current) return;
    zAdresu.current = true;
    const z = new URLSearchParams(window.location.search)
      .get("nip")
      ?.replace(/\D/g, "");
    if (z && z.length === 10) void uruchom(z, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sprawdz(e: React.FormEvent) {
    e.preventDefault();
    await uruchom(nip, false);
  }

  // Jedno wejscie dla formularza i dla przyciskow z przykladami, zeby
  // wynik powstawal tak samo niezaleznie od tego, skad przyszedl adres.
  async function uruchom(cel: string, przyklad = true) {
    if (!cel.trim()) return;
    setNip(cel);
    zglosZdarzenie(przyklad ? "uruchomiono_skan_przyklad" : "uruchomiono_skan");
    setStan("ladowanie");
    setBlad("");
    setWynik(null);
    setLeadStan("idle");
    setLeadBlad("");
    try {
      const res = await fetch("/api/sprawdz-nip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nip: cel }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBlad(data?.error || "Nie udało się sprawdzić tego numeru.");
        setStan("blad");
        return;
      }
      setWynik(data);
      setStan("gotowe");
    } catch {
      setBlad("Brak połączenia. Spróbuj ponownie za chwilę.");
      setStan("blad");
    }
  }

  async function zamowRaport(e: React.FormEvent) {
    e.preventDefault();
    if (!wynik) return;
    const kontakt = email.trim();
    const maEmail = kontakt.includes("@");
    if (
      maEmail
        ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)
        : kontakt.replace(/\D/g, "").length < 9
    ) {
      setLeadBlad("Wpisz numer telefonu albo pełny adres e-mail.");
      setLeadStan("blad");
      return;
    }
    setLeadStan("wysylamy");
    setLeadBlad("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: maEmail ? kontakt : "",
          phone: maEmail ? "" : kontakt,
          company: wynik.name || `NIP ${wynik.nip}`,
          problemType: "Weryfikacja kontrahenta",
          problemScale: `Werdykt wstępny: ${wynik.verdict}`,
          message: [
            `Sprawdzany NIP: ${wynik.nip}`,
            wynik.name ? `Nazwa z rejestru: ${wynik.name}` : "",
            `Status VAT: ${wynik.statusVat || "brak danych"}`,
            konto.trim() ? `Konto z faktury do sprawdzenia: ${konto.trim()}` : "",
            `Rachunki w wykazie: ${wynik.accountsCount ?? 0}`,
            wynik.warnings?.length
              ? `Ostrzeżenia: ${wynik.warnings.join(" | ")}`
              : "Brak ostrzeżeń w szybkim sprawdzeniu",
            "Zgłoszenie z darmowego sprawdzenia NIP na stronie.",
          ]
            .filter(Boolean)
            .join("\n"),
          contactPref: maEmail ? "email" : "phone",
          ...readUtm(),
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        setLeadBlad(d?.error || "Nie udało się wysłać zgłoszenia.");
        setLeadStan("blad");
        return;
      }
      setLeadStan("ok");
    } catch {
      setLeadBlad("Brak połączenia. Spróbuj ponownie.");
      setLeadStan("blad");
    }
  }

  const k = wynik ? KOLOR[wynik.verdict] : null;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź firmę teraz, za darmo
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Status VAT, rachunki z białej listy, KRS i CEIDG w kilka sekund. Bez
        konta.
      </p>
      <form onSubmit={sprawdz} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={nip}
          onChange={(e) => setNip(e.target.value)}
          inputMode="numeric"
          placeholder="NIP, na przykład 5260250274"
          aria-label="Numer NIP do sprawdzenia"
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={stan === "ladowanie" || nip.replace(/\D/g, "").length < 10}
          className="btn-primary disabled:opacity-50"
        >
          {stan === "ladowanie" ? "Sprawdzamy..." : "Sprawdź NIP"}
        </button>
      </form>
      <Przyklady
        pozycje={[
          { wartosc: "5252674798", etykieta: "NIP Allegro" },
          { wartosc: "7342867148", etykieta: "NIP CD Projekt" },
        ]}
        onWybor={uruchom}
        zablokowane={stan === "ladowanie"}
        wstep="Bez numeru pod ręką? Zobacz przykład:"
      />

      {stan === "ladowanie" && <SzkieletWyniku />}
      {stan === "blad" && (
        <p className="mt-4 text-sm text-red-700 dark:text-red-400">{blad}</p>
      )}

      {wynik && k && (
        <div className={`mt-5 rounded-xl border ${k.ring} ${k.bg} p-5`}>
          <p className={`text-xs font-bold uppercase tracking-wider ${k.text}`}>
            {k.label}
          </p>
          <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
            {wynik.headline}
          </p>

          {wynik.name && (
            <p className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
              {wynik.name}
            </p>
          )}
          {wynik.detail && (
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {wynik.detail}
            </p>
          )}

          {wynik.status === "znaleziony" && (
            <dl className="mt-4 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              <div className="flex gap-2">
                <dt className="text-gray-500 dark:text-gray-400">
                  Status VAT:
                </dt>
                <dd className="font-medium text-gray-900 dark:text-white">
                  {wynik.statusVat === "Czynny"
                    ? "czynny podatnik VAT"
                    : wynik.statusVat || "brak danych"}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-gray-500 dark:text-gray-400">
                  Zarejestrowany:
                </dt>
                <dd className="font-medium text-gray-900 dark:text-white">
                  {wynik.registered || "brak danych"}
                </dd>
              </div>
              {wynik.removed && (
                <div className="flex gap-2">
                  <dt className="text-gray-500 dark:text-gray-400">
                    Wykreślony:
                  </dt>
                  <dd className="font-medium text-gray-900 dark:text-white">
                    {wynik.removed}
                  </dd>
                </div>
              )}
              <div className="flex gap-2">
                <dt className="text-gray-500 dark:text-gray-400">
                  Rachunki w wykazie:
                </dt>
                <dd className="font-medium text-gray-900 dark:text-white">
                  {wynik.accountsCount ?? 0}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-gray-500 dark:text-gray-400">KRS:</dt>
                <dd className="font-medium text-gray-900 dark:text-white">
                  {wynik.krs || "brak"}
                </dd>
              </div>
            </dl>
          )}

          {wynik.warnings && wynik.warnings.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {wynik.warnings.map((w) => (
                <li
                  key={w}
                  className="text-sm text-gray-700 dark:text-gray-300 before:mr-2 before:content-['•']"
                >
                  {w}
                </li>
              ))}
            </ul>
          )}

          {dalej && wynik.status === "znaleziony" && (
            <p className="mt-4 text-sm">
              <a
                href="/sprawdz-kontrahenta?utm_source=narzedzie&utm_campaign=sprawdzenie-nip"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Płacisz tej firmie? Sprawdź ją przed przelewem
              </a>
            </p>
          )}

          {dalej && (
            <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Chcesz więcej niż jedno sprawdzenie?
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <KupOnline
                  id="monitoring-kontrahentow"
                  className="btn-primary w-full text-center text-sm"
                  etykieta="Pilnuj tego kontrahenta: 29 zł/mies. netto"
                />
                <KupOnline
                  id="raport-kontrahenta"
                  className="btn-secondary w-full text-center text-sm"
                  etykieta="Pełny raport PDF: 19 zł netto"
                />
              </div>
            </div>
          )}

          <div className="mt-5 border-t border-gray-200/70 dark:border-gray-700/70 pt-4">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {wynik.verdict === "ZIELONY"
                ? "Płacisz ponad 15 000 zł? Podaj konto z faktury, za darmo sprawdzimy, czy jest w wykazie. Po przelewie na inne konto, bez zawiadomienia ZAW-NR w 7 dni, tracisz koszt i odpowiadasz za VAT sprzedawcy."
                : "Zanim cokolwiek przelejesz, podaj konto z faktury. Za darmo sprawdzimy, czy należy do tej firmy."}
            </p>

            {leadStan === "ok" ? (
              <p className="mt-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Mamy zgłoszenie. Wynik wyślemy na {email.trim()}, odpisujemy codziennie w godz. 11–24.
              </p>
            ) : (
              <form data-kontaktowy onSubmit={zamowRaport} className="mt-4">
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={40}
                    value={konto}
                    onChange={(e) => setKonto(e.target.value)}
                    placeholder="Numer konta z faktury"
                    aria-label="Numer konta z faktury"
                    className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
                  />
                  <input
                    id="nipcheck-email"
                    type="text" autoComplete="email" inputMode="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail albo telefon *"
                    aria-label="E-mail albo telefon"
                    className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={leadStan === "wysylamy"}
                    className="btn-primary disabled:opacity-50"
                  >
                    {leadStan === "wysylamy"
                      ? "Wysyłamy..."
                      : "Sprawdźcie konto za darmo"}
                  </button>
                </div>
                {leadStan === "blad" && (
                  <p className="mt-2 text-sm text-red-700 dark:text-red-400">
                    {leadBlad}
                  </p>
                )}
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Przesyłamy NIP, numer konta i wynik. Bez zapisu na newsletter.
                </p>
              </form>
            )}
            {!dalej && (
              <div className="mt-5 border-t border-gray-200/70 dark:border-gray-700/70 pt-4">
                <p className="mb-3 text-sm text-gray-700 dark:text-gray-300">
                  Większa umowa albo zaliczka? Raport PDF z 17 źródeł: odpis
                  KRS, zaległości i wiek domeny.
                </p>
                <KupOnline
                  id="raport-kontrahenta"
                  className="btn-secondary w-full text-center text-sm"
                  etykieta="Kup pełny raport: 19 zł netto"
                />
              </div>
            )}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        Dane pochodzą z publicznego wykazu podatników VAT. To analiza danych
        rejestrowych i ocena ryzyka, nie porada prawna ani gwarancja
        wypłacalności.
      </p>
    </div>
  );
}
