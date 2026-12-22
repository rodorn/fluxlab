import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Potwierdzenie tożsamości",
  description: "Potwierdzenie tożsamości nadawcy zgłoszenia.",
  robots: { index: false, follow: false },
};

const BLEDY: Record<string, string> = {
  odmowa: "Logowanie zostało przerwane, więc zgłoszenie nie zostało wysłane. Wróć do formularza i spróbuj ponownie.",
  wygaslo: "Link do potwierdzenia wygasł albo został już użyty. Wróć do formularza i wyślij zgłoszenie jeszcze raz.",
  "1": "Nie udało się potwierdzić tożsamości. Wróć do formularza i spróbuj ponownie za chwilę.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ ok?: string; blad?: string }> }) {
  const q = await searchParams;
  const ok = q.ok === "1";
  return (
    <main className="mx-auto max-w-lg bg-white p-6 text-gray-900">
      <h1 className="text-xl font-bold">{ok ? "Zgłoszenie wysłane" : "Zgłoszenie niewysłane"}</h1>
      <p className="mt-3 text-sm text-gray-700">
        {ok ? "Tożsamość potwierdzona, zgłoszenie dotarło do firmy. Możesz zamknąć tę kartę." : BLEDY[q.blad ?? "1"] ?? BLEDY["1"]}
      </p>
    </main>
  );
}
