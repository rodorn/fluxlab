"use client";

import { useMemo, useState } from "react";
import KupOnline from "@/components/KupOnline";
import { USLUGI, politykaCookiesHtml } from "@/lib/cookies-uslugi";

const KOLORY = ["#4f46e5", "#0ea5e9", "#059669", "#d97706", "#e11d48", "#111827"];
const POLE =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:border-accent";
const ETYKIETA =
  "mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

const attr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function GeneratorBaneru() {
  const [firma, setFirma] = useState("");
  const [polityka, setPolityka] = useState("");
  const [kolor, setKolor] = useState(KOLORY[0]);
  const [gora, setGora] = useState(false);
  const [analityka, setAnalityka] = useState(true);
  const [marketing, setMarketing] = useState(true);
  const [ustawienia, setUstawienia] = useState(false);
  const [skopiowano, setSkopiowano] = useState(false);
  const [uslugi, setUslugi] = useState<string[]>(["ga4"]);
  const [adres, setAdres] = useState("");
  const [nip, setNip] = useState("");
  const [email, setEmail] = useState("");
  const [strona, setStrona] = useState("");
  const [skopiowanoPol, setSkopiowanoPol] = useState(false);
  const przelacz = (id: string) => setUslugi((u) => (u.includes(id) ? u.filter((x) => x !== id) : [...u, id]));

  const atrybuty = useMemo(() => {
    const a: string[] = [];
    if (firma.trim()) a.push(`data-firma="${attr(firma.trim())}"`);
    if (polityka.trim()) a.push(`data-polityka="${attr(polityka.trim())}"`);
    if (kolor !== KOLORY[0]) a.push(`data-kolor="${kolor}"`);
    if (gora) a.push('data-pozycja="gora"');
    if (!analityka) a.push('data-analityka="0"');
    if (!marketing) a.push('data-marketing="0"');
    const wybrane = USLUGI.filter((x) => uslugi.includes(x.id) && ((x.kategoria === "analityka" && analityka) || (x.kategoria === "marketing" && marketing)));
    if (wybrane.length) a.push(`data-uslugi="${wybrane.map((x) => x.id).join(",")}"`);
    return a;
  }, [firma, polityka, kolor, gora, analityka, marketing, uslugi]);

  const tekstPolityki = useMemo(
    () =>
      politykaCookiesHtml({
        firma,
        adres,
        nip,
        email,
        adresStrony: strona,
        uslugi: USLUGI.filter((x) => uslugi.includes(x.id) && ((x.kategoria === "analityka" && analityka) || (x.kategoria === "marketing" && marketing))).map((x) => x.id),
      }),
    [firma, adres, nip, email, strona, uslugi, analityka, marketing],
  );

  const kod = `<script src="https://fluxlab.pl/cookies.js" data-token="TWÓJ-TOKEN"${atrybuty.map((a) => `\n  ${a}`).join("")}></script>`;

  const srcDoc = `<!doctype html><html><body style="margin:0;background:#f3f4f6;font-family:system-ui"><p style="margin:16px;color:#6b7280;font-size:13px">Podgląd na Twojej stronie</p><script src="/cookies.js" data-podglad="${ustawienia ? "ustawienia" : "1"}"${atrybuty.map((a) => ` ${a}`).join("")}></script></body></html>`;

  return (
    <section id="generator" className="mt-8 scroll-mt-24">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200/80 bg-white/60 p-5 dark:border-gray-800/80 dark:bg-gray-900/40">
          <h2 className="h2-sekcji !mt-0 text-left">Ustaw baner i zobacz efekt</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className={ETYKIETA} htmlFor="bc-firma">Nazwa firmy</label>
              <input id="bc-firma" className={POLE} value={firma} maxLength={80} onChange={(e) => setFirma(e.target.value)} placeholder="np. Studio Kowalski" />
            </div>
            <div>
              <label className={ETYKIETA} htmlFor="bc-pol">Adres polityki cookies</label>
              <input id="bc-pol" className={POLE} value={polityka} maxLength={200} onChange={(e) => setPolityka(e.target.value)} placeholder="https://twojastrona.pl/polityka-cookies" />
            </div>
            <div>
              <span className={ETYKIETA}>Kolor</span>
              <div className="flex flex-wrap gap-2">
                {KOLORY.map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-label={`Kolor ${k}`}
                    aria-pressed={kolor === k}
                    onClick={() => setKolor(k)}
                    className={`h-8 w-8 rounded-full border-2 ${kolor === k ? "border-gray-900 dark:border-white" : "border-transparent"}`}
                    style={{ background: k }}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
              <label className="flex items-center gap-2"><input type="checkbox" checked={analityka} onChange={(e) => setAnalityka(e.target.checked)} /> Cookies analityczne</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /> Cookies marketingowe</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={gora} onChange={(e) => setGora(e.target.checked)} /> Baner u góry</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={ustawienia} onChange={(e) => setUstawienia(e.target.checked)} /> Pokaż ustawienia</label>
            </div>
            <div>
              <span className={ETYKIETA}>Usługi na Twojej stronie</span>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
                {USLUGI.map((x) => (
                  <label key={x.id} className="flex items-center gap-2">
                    <input type="checkbox" checked={uslugi.includes(x.id)} onChange={() => przelacz(x.id)} /> {x.nazwa}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Baner pokazuje odwiedzającemu, jakie usługi i pliki cookies stoją za każdą kategorią (wymóg informacyjny RODO).</p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200/80 dark:border-gray-800/80">
          <iframe key={srcDoc} title="Podgląd banera cookies" srcDoc={srcDoc} className="h-[360px] w-full bg-gray-100" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200/80 bg-white/60 p-5 dark:border-gray-800/80 dark:bg-gray-900/40">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">Kod do wklejenia w &lt;head&gt;, przed innymi skryptami</p>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-gray-100 p-3 text-xs text-gray-800 dark:bg-gray-950 dark:text-gray-200">{kod}</pre>
        <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
          Prawdziwy token dostajesz mailem zaraz po zakupie. Skrypty analityczne i reklamowe oznaczasz{" "}
          <code>type=&quot;text/plain&quot; data-fl-zgoda=&quot;analityka&quot;</code> albo <code>&quot;marketing&quot;</code>, a baner uruchamia je dopiero po zgodzie.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <KupOnline id="lead-cookies" className="btn-primary" />
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(kod).then(() => {
                setSkopiowano(true);
                setTimeout(() => setSkopiowano(false), 2000);
              });
            }}
          >
            {skopiowano ? "Skopiowano" : "Kopiuj kod"}
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-200/80 bg-white/60 p-5 dark:border-gray-800/80 dark:bg-gray-900/40">
        <h2 className="h2-sekcji !mt-0 text-left">Polityka cookies do wklejenia</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Uzupełnij dane administratora, a dostaniesz gotową politykę z tabelą wybranych usług, podstawą prawną, informacją o dowodzie zgody i prawami osoby. To szablon: sprawdź go z prawnikiem, zanim opublikujesz.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={ETYKIETA} htmlFor="bc-adres">Adres firmy</label>
            <input id="bc-adres" className={POLE} value={adres} maxLength={160} onChange={(e) => setAdres(e.target.value)} placeholder="ul. Przykładowa 1, 00-001 Warszawa" />
          </div>
          <div>
            <label className={ETYKIETA} htmlFor="bc-nip">NIP</label>
            <input id="bc-nip" className={POLE} value={nip} maxLength={20} onChange={(e) => setNip(e.target.value)} placeholder="0000000000" />
          </div>
          <div>
            <label className={ETYKIETA} htmlFor="bc-email">E-mail w sprawach danych</label>
            <input id="bc-email" type="email" autoComplete="email" inputMode="email" className={POLE} value={email} maxLength={120} onChange={(e) => setEmail(e.target.value)} placeholder="kontakt@twojastrona.pl" />
          </div>
          <div>
            <label className={ETYKIETA} htmlFor="bc-strona">Adres strony</label>
            <input id="bc-strona" className={POLE} value={strona} maxLength={120} onChange={(e) => setStrona(e.target.value)} placeholder="twojastrona.pl" />
          </div>
        </div>
        <textarea readOnly aria-label="Polityka cookies, kod HTML" className="mt-4 h-56 w-full rounded-lg bg-gray-100 p-3 font-mono text-xs text-gray-800 dark:bg-gray-950 dark:text-gray-200" value={tekstPolityki} />
        <button
          type="button"
          className="btn-secondary mt-3"
          onClick={() => {
            navigator.clipboard?.writeText(tekstPolityki).then(() => {
              setSkopiowanoPol(true);
              setTimeout(() => setSkopiowanoPol(false), 2000);
            });
          }}
        >
          {skopiowanoPol ? "Skopiowano" : "Kopiuj politykę (HTML)"}
        </button>
      </div>
    </section>
  );
}
