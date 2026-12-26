"use client";

import { useEffect, useState } from "react";

type Komunikat = {
  id: string;
  category: string;
  type: string;
  title: string;
  text: string;
  start?: string;
  end?: string;
};
type Stan = {
  status: string | null;
  komunikaty: Komunikat[];
  api: { ok: boolean; ms: number };
  sprawdzono: string;
};

const godzina = (t: string) =>
  new Date(t).toLocaleString("pl-PL", {
    timeZone: "Europe/Warsaw",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Co znaczy dany stan i co zrobić z fakturą (terminy jak w sekcji „Trzy terminy”). */
function opis(s: Stan): { kolor: string; tytul: string; co: string } {
  if (s.status === "TOTAL_FAILURE")
    return {
      kolor: "bg-red-500",
      tytul: "Całkowita awaria KSeF",
      co: "Wystawiaj faktury poza KSeF. Po awarii całkowitej nie trzeba ich dosyłać.",
    };
  if (s.status === "FAILURE")
    return {
      kolor: "bg-red-500",
      tytul: "Awaria KSeF",
      co: "Wystaw fakturę offline i doślij ją w ciągu 7 dni roboczych od zakończenia awarii.",
    };
  if (s.status === "MAINTENANCE")
    return {
      kolor: "bg-amber-500",
      tytul: "Przerwa techniczna KSeF",
      co: "Wystaw fakturę offline i doślij ją najpóźniej następnego dnia roboczego po zakończeniu przerwy.",
    };
  // Bez Latarni nie wiemy, czy ministerstwo ogłosiło przerwę, a od tego zależy termin dosłania faktury.
  if (s.status === null)
    return {
      kolor: "bg-gray-400",
      tytul: "Nie znamy teraz stanu KSeF",
      co: `Nie udało się odczytać komunikatów ministerstwa. Nasze zapytanie do KSeF ${s.api.ok ? "przeszło, ale to nie wyklucza ogłoszonej przerwy" : "też nie przeszło, więc kłopot może być po naszej stronie"}. Spróbujemy ponownie za minutę.`,
    };
  if (!s.api.ok)
    return {
      kolor: "bg-amber-500",
      tytul: "KSeF nam nie odpowiada",
      co: "Ministerstwo nie ogłosiło awarii, więc obowiązuje tryb offline24: wystaw fakturę i doślij ją najpóźniej następnego dnia roboczego.",
    };
  if (s.status === "AVAILABLE")
    return {
      kolor: "bg-emerald-500",
      tytul: "KSeF działa",
      co: "Jeśli Twój program zgłasza błąd, przyczyna jest raczej w programie, tokenie albo internecie.",
    };
  return {
    kolor: "bg-gray-400",
    tytul: "Nie znamy teraz stanu KSeF",
    co: "Ministerstwo podało stan, którego nie rozpoznajemy. Sprawdź komunikat na ksef.podatki.gov.pl.",
  };
}

/** Stan KSeF na żywo, odświeżany co minutę, gdy karta jest widoczna. */
export default function StanKsef() {
  const [stan, setStan] = useState<Stan | null>(null);
  const [blad, setBlad] = useState(false);

  useEffect(() => {
    let zyje = true;
    const sprawdz = async () => {
      if (document.hidden) return;
      try {
        const r = await fetch("/api/ksef-stan");
        if (!r.ok) throw new Error();
        const d: Stan = await r.json();
        if (zyje) {
          setStan(d);
          setBlad(false);
        }
      } catch {
        if (zyje) setBlad(true);
      }
    };
    sprawdz();
    const t = setInterval(sprawdz, 60_000);
    document.addEventListener("visibilitychange", sprawdz);
    return () => {
      zyje = false;
      clearInterval(t);
      document.removeEventListener("visibilitychange", sprawdz);
    };
  }, []);

  const o = stan && opis(stan);
  const trwa = stan?.komunikaty.find(
    (k) => k.category === stan.status && k.type !== "FAILURE_END",
  );
  const plan = (stan?.komunikaty ?? []).filter(
    (k) =>
      k.category === "MAINTENANCE" &&
      k.start &&
      Date.parse(k.start) > Date.now(),
  );

  return (
    <section
      aria-live="polite"
      className="min-h-48 rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7"
    >
      <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
        Czy KSeF działa teraz?
      </h2>
      {o && stan ? (
        <>
          <p className="mt-2 flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white">
            <span
              aria-hidden
              className={`h-3.5 w-3.5 shrink-0 rounded-full ${o.kolor}`}
            />
            {o.tytul}
          </p>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{o.co}</p>
          {trwa && (
            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              Komunikat ministerstwa: {trwa.text}
            </p>
          )}
          {plan.map((k) => (
            <p
              key={k.id}
              className="mt-3 text-sm text-gray-700 dark:text-gray-300"
            >
              Planowana przerwa: od {godzina(k.start!)}
              {k.end ? ` do ${godzina(k.end)}` : ""}.
            </p>
          ))}
          <p className="mt-4 text-xs text-gray-600 dark:text-gray-400">
            Sprawdzone {godzina(stan.sprawdzono)}. Źródła: Latarnia KSeF
            Ministerstwa Finansów i nasze zapytanie do API KSeF
            {stan.api.ok ? ` (odpowiedź w ${stan.api.ms} ms)` : ""}. Odświeża
            się co minutę.
          </p>
        </>
      ) : (
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          {blad
            ? "Nie udało się teraz sprawdzić. Spróbujemy ponownie za minutę."
            : "Sprawdzamy…"}
        </p>
      )}
    </section>
  );
}
