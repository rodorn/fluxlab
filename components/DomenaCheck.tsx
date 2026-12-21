"use client";

import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import Przyklady from "@/components/Przyklady";
import SzkieletWyniku from "@/components/SzkieletWyniku";

interface Wynik {
  status: string;
  domena: string;
  werdykt?: "ZIELONY" | "ZOLTY" | "CZERWONY";
  naglowek: string;
  opis?: string;
  abonent?: string | null;
  wygasa?: string | null;
  zarejestrowana?: string | null;
  rejestrator?: string | null;
  serwery?: string[];
  dostawcaDns?: string | null;
  dniDoKonca?: number | null;
  wygladaNaWykonawce?: boolean;
  komentarz?: string;
  strona?: { ip: string; dostawca: string | null; siec: string | null; kraj: string | null } | null;
  poczta?: { dostawca: string | null; serwery: string[] } | null;
  certyfikat?: {
    wystawca: string | null;
    wazneDo: string | null;
    dni: number | null;
    poprawny: boolean;
    blad: string | null;
  } | null;
}

function Kafel({
  etykieta,
  wartosc,
  szczegol,
  uwaga,
  i,
}: {
  etykieta: string;
  wartosc: string;
  szczegol?: string | null;
  uwaga?: boolean;
  i: number;
}) {
  return (
    <div
      style={{ animationDelay: `${i * 90}ms` }}
      className={`animate-fade-up min-w-0 rounded-lg border p-3 ${
        uwaga
          ? "border-red-400/70 bg-red-50 dark:bg-red-950/30"
          : "border-gray-200 bg-white/80 dark:border-gray-700 dark:bg-gray-950/50"
      }`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        {etykieta}
      </p>
      <p
        className={`mt-1 break-words text-base font-bold leading-snug ${
          uwaga ? "text-red-700 dark:text-red-400" : "text-gray-900 dark:text-white"
        }`}
        title={wartosc}
      >
        {wartosc}
      </p>
      {szczegol && (
        <p className="mt-0.5 break-all text-xs text-gray-500 dark:text-gray-400">{szczegol}</p>
      )}
    </div>
  );
}

function MapaAdresu({ w }: { w: Wynik }) {
  const c = w.certyfikat;
  const certZly = !!c && (!c.poprawny || (c.dni !== null && c.dni < 14));
  const brakCert = c === null || c === undefined;
  const miejsca = [
    w.rejestrator ? ["domena", w.rejestrator] : null,
    w.strona?.dostawca ? ["strona", w.strona.dostawca] : null,
    w.poczta?.dostawca ? ["poczta", w.poczta.dostawca] : null,
  ].filter(Boolean) as [string, string][];
  const firmy = Array.from(new Set(miejsca.map(([, f]) => f)));
  if (!w.strona && !w.poczta && brakCert && !w.rejestrator) return null;
  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-gray-900 dark:text-white">
        Gdzie co jest
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Kafel
          i={0}
          etykieta="Domena wykupiona u"
          wartosc={w.rejestrator || (w.status === "OK" ? "brak danych" : "rejestr poza .pl")}
          szczegol={w.dostawcaDns ? `DNS: ${w.dostawcaDns}` : null}
        />
        <Kafel
          i={1}
          etykieta="Strona stoi na"
          wartosc={w.strona?.dostawca || "nie odpowiada"}
          szczegol={w.strona ? `IP ${w.strona.ip}${w.strona.kraj ? `, ${w.strona.kraj}` : ""}` : "brak adresu IP"}
          uwaga={!w.strona}
        />
        <Kafel
          i={2}
          etykieta="Pocztę obsługuje"
          wartosc={w.poczta ? w.poczta.dostawca || "brak poczty" : "brak danych"}
          szczegol={w.poczta?.serwery[0] || null}
        />
        <Kafel
          i={3}
          etykieta="Certyfikat SSL"
          wartosc={
            brakCert
              ? "brak HTTPS"
              : c.dni !== null && c.dni < 0
                ? "wygasł"
                : !c.poprawny
                  ? "nieprawidłowy"
                  : c.wystawca || "jest"
          }
          szczegol={
            c?.wazneDo
              ? `ważny do ${c.wazneDo}${c.dni !== null && c.dni >= 0 ? ` (${c.dni} dni)` : ""}`
              : null
          }
          uwaga={brakCert || certZly}
        />
      </div>
      {firmy.length > 1 && (
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
          Adres firmy jest w {firmy.length} różnych miejscach: {firmy.join(", ")}.
          To lista firm, z którymi rozmawiasz przy awarii, przeniesieniu albo
          zmianie wykonawcy, i każda ma osobne konto i osobny termin płatności.
        </p>
      )}
      {(brakCert || certZly) && (
        <p className="mt-2 text-sm text-red-700 dark:text-red-400">
          {brakCert
            ? "Strona nie odpowiada po HTTPS, więc przeglądarka pokaże ostrzeżenie albo nic. "
            : c && c.dni !== null && c.dni < 0
              ? "Certyfikat wygasł, więc przeglądarka blokuje stronę ostrzeżeniem. "
              : c && !c.poprawny
              ? "Przeglądarka pokaże ostrzeżenie o niebezpiecznym połączeniu. "
              : "Certyfikat zaraz wygaśnie, a wtedy przeglądarka zablokuje stronę. "}
          <a href="/naprawa-https" className="underline underline-offset-2">
            Sprawdź HTTPS dokładnie
          </a>
          .
        </p>
      )}
    </div>
  );
}

const MOTYW: Record<string, { ramka: string; tlo: string; tekst: string; etykieta: string }> = {
  ZIELONY: {
    ramka: "border-emerald-500/60",
    tlo: "bg-emerald-50 dark:bg-emerald-950/30",
    tekst: "text-emerald-700 dark:text-emerald-400",
    etykieta: "Wygląda poprawnie",
  },
  ZOLTY: {
    ramka: "border-amber-500/60",
    tlo: "bg-amber-50 dark:bg-amber-950/30",
    tekst: "text-amber-700 dark:text-amber-400",
    etykieta: "Do sprawdzenia",
  },
  CZERWONY: {
    ramka: "border-red-500/60",
    tlo: "bg-red-50 dark:bg-red-950/30",
    tekst: "text-red-700 dark:text-red-400",
    etykieta: "Termin goni",
  },
};

export default function DomenaCheck() {
  const [domena, setDomena] = useState("");
  const [stan, setStan] = useState<"idle" | "ladowanie" | "gotowe" | "blad">("idle");
  const [wynik, setWynik] = useState<Wynik | null>(null);
  const [blad, setBlad] = useState("");
  const [email, setEmail] = useState("");
  const [leadStan, setLeadStan] = useState<"idle" | "wysylamy" | "ok" | "blad">("idle");
  const [leadBlad, setLeadBlad] = useState("");

  async function sprawdz(e: React.FormEvent) {
    e.preventDefault();
    await uruchom(domena);
  }

  // Jedno wejscie dla formularza i dla przyciskow z przykladami, zeby
  // wynik powstawal tak samo niezaleznie od tego, skad przyszedl adres.
  async function uruchom(cel: string) {
    if (!cel.trim()) return;
    setDomena(cel);
    zglosZdarzenie("uruchomiono_skan");
    setStan("ladowanie");
    setBlad("");
    setWynik(null);
    setLeadStan("idle");
    try {
      const res = await fetch("/api/sprawdz-domene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domena: cel }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBlad(data?.error || "Nie udało się sprawdzić tej domeny.");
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

  async function zamow(e: React.FormEvent) {
    e.preventDefault();
    if (!wynik) return;
    setLeadStan("wysylamy");
    setLeadBlad("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          company: wynik.domena,
          problemType: "Własność domeny",
          problemScale: `Werdykt: ${wynik.werdykt}, dni do wygaśnięcia: ${wynik.dniDoKonca}`,
          message: [
            `Domena: ${wynik.domena}`,
            `Abonent w rejestrze: ${wynik.abonent || "ukryty"}`,
            `Wygasa: ${wynik.wygasa || "brak danych"} (za ${wynik.dniDoKonca} dni)`,
            `Zarejestrowana: ${wynik.zarejestrowana || "brak danych"}`,
            `Rejestrator: ${wynik.rejestrator || "brak danych"}`,
            `Serwery DNS: ${(wynik.serwery || []).join(", ") || "brak"}`,
            `Strona: ${wynik.strona?.dostawca || "brak"} (${wynik.strona?.ip || "-"})`,
            `Poczta: ${wynik.poczta?.dostawca || "brak"}`,
            `SSL: ${wynik.certyfikat ? `${wynik.certyfikat.wystawca}, do ${wynik.certyfikat.wazneDo}${wynik.certyfikat.poprawny ? "" : ", nieprawidłowy"}` : "brak"}`,
          ].join("\n"),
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
      setLeadBlad("Brak połączenia. Spróbuj ponownie za chwilę.");
      setLeadStan("blad");
    }
  }

  const m = wynik?.werdykt ? MOTYW[wynik.werdykt] : null;

  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź, do kogo należy domena i gdzie jest wykupiona
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        W rejestrze domen wpisany jest jeden podmiot i to on decyduje o adresie,
        stronie i całej poczcie firmowej. Bywa, że jest nim firma, która kiedyś
        robiła stronę, a nie sama firma. Sprawdzamy to w publicznym rejestrze,
        razem z operatorem domeny, datą wygaśnięcia, hostingiem strony,
        dostawcą poczty i certyfikatem SSL.
      </p>
      <Przyklady
        pozycje={[
          { wartosc: "fluxlab.pl" },
          { wartosc: "allegro.pl" },
          { wartosc: "x-kom.pl" },
        ]}
        onWybor={uruchom}
        zablokowane={stan === "ladowanie"}
      />
      <form onSubmit={sprawdz} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Adres strony"
          type="text"
          inputMode="url"
          required
          value={domena}
          onChange={(e) => setDomena(e.target.value)}
          placeholder="twojafirma.pl"
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={stan === "ladowanie"}
          className="btn-primary disabled:opacity-50"
        >
          {stan === "ladowanie" ? "Sprawdzamy..." : "Sprawdź domenę"}
        </button>
      </form>

      {stan === "ladowanie" && <SzkieletWyniku />}
      {stan === "blad" && (
        <p className="mt-3 text-sm text-red-700 dark:text-red-400">{blad}</p>
      )}

      {wynik && wynik.status !== "OK" && (
        <div className="mt-6 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/60 p-5">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {wynik.naglowek}
          </p>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{wynik.opis}</p>
          {wynik.status === "INNA_KONCOWKA" && <MapaAdresu w={wynik} />}
        </div>
      )}

      {wynik && wynik.status === "OK" && m && (
        <div className={`mt-6 rounded-xl border ${m.ramka} ${m.tlo} p-5`}>
          <p className={`text-xs font-bold uppercase tracking-wider ${m.tekst}`}>
            {m.etykieta}
          </p>
          <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
            {wynik.naglowek}
          </p>

          <dl className="mt-4 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            <div className="flex gap-2">
              <dt className="text-gray-500 dark:text-gray-400">Abonent:</dt>
              <dd className="font-medium text-gray-900 dark:text-white">
                {wynik.abonent || "ukryty w rejestrze"}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-gray-500 dark:text-gray-400">Wygasa:</dt>
              <dd className="font-medium text-gray-900 dark:text-white tabular-nums">
                {wynik.wygasa || "brak danych"}
                {wynik.dniDoKonca !== null && ` (za ${wynik.dniDoKonca} dni)`}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-gray-500 dark:text-gray-400">Zarejestrowana:</dt>
              <dd className="font-medium text-gray-900 dark:text-white tabular-nums">
                {wynik.zarejestrowana || "brak danych"}
              </dd>
            </div>
            {wynik.dostawcaDns && (
              <div className="flex gap-2 sm:col-span-2">
                <dt className="shrink-0 text-gray-500 dark:text-gray-400">Serwery DNS:</dt>
                <dd className="min-w-0 font-medium text-gray-900 dark:text-white">
                  {wynik.dostawcaDns}
                  <span className="block break-all text-xs font-normal text-gray-500 dark:text-gray-400">
                    {(wynik.serwery || []).join(", ")}
                  </span>
                </dd>
              </div>
            )}
          </dl>

          <MapaAdresu w={wynik} />

          {wynik.rejestrator && (
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              Domena jest wykupiona u operatora {wynik.rejestrator}: tam płaci się
              za odnowienie i tam abonent dostaje kod do przeniesienia.
              {wynik.dostawcaDns &&
                ` Serwery DNS wskazują ${wynik.dostawcaDns}, czyli zwykle miejsce, gdzie ustawia się stronę i pocztę.`}
            </p>
          )}

          <p className="mt-4 rounded-lg bg-white/70 dark:bg-gray-950/50 p-3 text-sm text-gray-800 dark:text-gray-200">
            {wynik.komentarz}
          </p>

          <div className="mt-5 border-t border-gray-200/70 dark:border-gray-700/70 pt-4">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {wynik.werdykt === "ZIELONY"
                ? "Nie mamy Ci tu nic do sprzedania. Jeśli chcesz, możemy pilnować terminu i tego, czy abonent się nie zmienił, ale to wszystko."
                : "Przeniesienie domeny na właściwą firmę to procedura papierowa: wniosek o zmianę abonenta, dokumenty rejestrowe i transfer do konta, do którego masz dostęp. Zajmuje się tym rejestrator, a my prowadzimy sprawę i pilnujemy terminów."}
            </p>

            {leadStan === "ok" ? (
              <p className="mt-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Mamy zgłoszenie razem z wynikiem. Odpiszemy na {email}, zwykle tego
                samego dnia.
              </p>
            ) : (
              <form data-kontaktowy onSubmit={zamow} className="mt-4">
                <label
                  htmlFor="domena-email"
                  className="block text-sm font-medium text-gray-900 dark:text-white"
                >
                  Podaj maila, odeślemy co dokładnie zrobić w tej sprawie
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="domena-email"
                    type="email" autoComplete="email" inputMode="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="twoj@email.pl"
                    className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={leadStan === "wysylamy"}
                    className="btn-primary disabled:opacity-50"
                  >
                    {leadStan === "wysylamy" ? "Wysyłamy..." : "Wyślij zgłoszenie"}
                  </button>
                </div>
                {leadStan === "blad" && (
                  <p className="mt-2 text-sm text-red-700 dark:text-red-400">{leadBlad}</p>
                )}
              </form>
            )}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        Dane pochodzą z publicznego rejestru domen. Przy osobach fizycznych
        rejestr ukrywa nazwę i wtedy nie da się tego ustalić z zewnątrz. To
        sprawdzenie stanu rejestru, nie ocena prawna umów z wykonawcą. Szukasz
        nowego adresu?{" "}
        <a href="/czy-domena-jest-wolna" className="underline underline-offset-2 hover:text-accent">
          Sprawdź, czy domena jest wolna
        </a>
        .
      </p>
    </div>
  );
}
