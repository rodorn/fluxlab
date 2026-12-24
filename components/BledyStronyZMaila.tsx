const OPISY: Record<string, string> = {
  status: "Strona główna zwróciła błąd podczas naszego sprawdzenia.",
  zly_cert:
    "Certyfikat SSL jest ustawiony tak, że część przeglądarek pokazuje ostrzeżenie przed wejściem.",
  brak_https:
    "Strona otwiera się bez kłódki (HTTPS), więc przeglądarka oznacza ją jako „Niezabezpieczona”.",
  brak_mobile:
    "Na telefonie strona wyświetla się w wersji komputerowej, pomniejszona.",
  przestarzala:
    "Część strony korzysta z Flasha, więc w tym miejscu widać puste pole.",
  stary_wp:
    "Strona działa na starej wersji WordPressa bez bieżących poprawek bezpieczeństwa.",
  stara_joomla:
    "Strona działa na Joomli, która nie dostaje już poprawek bezpieczeństwa.",
  cert_konczy: "Certyfikat SSL niedługo wygasa.",
  mieszana:
    "Część elementów ładuje się bez szyfrowania, więc przeglądarka może oznaczać stronę jako częściowo zabezpieczoną.",
  stary_jquery:
    "Biblioteka jQuery na stronie ma znane luki, poprawione w nowszych wersjach.",
  wolna: "Kod strony głównej długo się pobiera, zanim cokolwiek się wyświetli.",
  stary_rok: "W stopce widnieje stary rok, więc strona wygląda na nieaktualną.",
  brak_tytulu:
    "Strona nie ma tytułu, więc w Google i na karcie przeglądarki nie widać nazwy firmy.",
  brak_opisu:
    "Strona nie ma opisu dla Google, więc w wynikach pojawia się przypadkowy fragment tekstu.",
};

async function sprawdz(domena: string): Promise<string[]> {
  try {
    const r = await fetch(`http://${domena}/`, {
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; FluxLabAudyt/1.0; +https://fluxlab.pl)",
      },
      next: { revalidate: 86400 },
    });
    if (!r.ok) return ["status"];
    const html = (await r.text()).slice(0, 400_000);
    const kody: string[] = [];
    if (!r.url.startsWith("https://")) kody.push("brak_https");
    if (!/<meta[^>]+name=["']?viewport/i.test(html)) kody.push("brak_mobile");
    const tytul = html.match(/<title[^>]*>([^<]*)<\/title>/i);
    if (!tytul || !tytul[1].trim()) kody.push("brak_tytulu");
    const opis =
      html.match(
        /<meta[^>]+name=["']?description["']?[^>]+content=["']([^"']*)/i,
      ) ??
      html.match(
        /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']?description/i,
      );
    if (!opis || !opis[1].trim()) kody.push("brak_opisu");
    return kody;
  } catch {
    return [];
  }
}

const JEDNOLITEROWE = /(^|[\s(„])([aiouwzAIOUWZ]|\d+)[ ](?=\S)/g;
const twarde = (t: string) =>
  t.replace(JEDNOLITEROWE, "$1$2\u00a0").replace(JEDNOLITEROWE, "$1$2\u00a0");

export default async function BledyStronyZMaila({
  domena,
  kody,
}: {
  domena: string;
  kody: string[];
}) {
  const lista = (kody.length ? kody : await sprawdz(domena)).filter(
    (k) => OPISY[k],
  );
  if (!lista.length) return null;
  return (
    <div className="mx-auto mb-6 max-w-md lg:mx-0 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left dark:border-amber-900 dark:bg-amber-950/40">
      <p className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
        Co znaleźliśmy na {domena}
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {lista.slice(0, 4).map((k) => (
          <li key={k}>{twarde(OPISY[k])}</li>
        ))}
      </ul>
    </div>
  );
}
