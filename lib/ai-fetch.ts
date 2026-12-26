/** fetch do trasy z AI. Gdy trasa odmawia i prosi o kontakt (`kontakt: true`), otwiera okno
 *  z polem na e-mail albo telefon (components/OknoLimituAI). Odpowiedź wraca bez zmian. */
export async function aiFetch(url: string, init?: RequestInit): Promise<Response> {
  const r = await fetch(url, init);
  if (r.status === 429 || r.status === 503) {
    r.clone()
      .json()
      .then((d) => {
        if (!d?.kontakt) return;
        let tresc = "";
        try {
          const b = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
          tresc = ["opis", "input", "query", "firma", "adres", "domena", "wiadomosc", "zapytanie"]
            .map((k) => b[k])
            .filter((v): v is string => typeof v === "string" && v.trim() !== "")
            .join(", ")
            .slice(0, 600);
        } catch {}
        window.dispatchEvent(new CustomEvent("fluxlab:limit-ai", { detail: { error: d.error, tresc } }));
      })
      .catch(() => {});
  }
  return r;
}
