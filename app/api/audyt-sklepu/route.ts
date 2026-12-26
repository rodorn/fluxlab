import { NextResponse } from "next/server";
import { limitAI } from "@/lib/limit-dobowy";

import { czystaDomena, zmierz } from "@/lib/audyt-pomiar";
import { ocenStrone, potrzebneDostepy, punktacja, wycenNaprawe } from "@/lib/audyt-ocena";
import { materialDo, napiszRaport } from "@/lib/audyt-raport";
import { podpisz } from "@/lib/audyt-podpis";
import type { DaneRaportu } from "@/lib/audyt-mail";
import { zbadajSklep, zmierzSzybkoscSklepu } from "@/lib/sklep-kontrole";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Pomiar dobiera wagę plików, których serwer nie zadeklarował, więc bywa
// dłuższy niż zwykłe sprawdzenie. Sześćdziesiąt sekund to górna granica
// planu i jednocześnie granica cierpliwości człowieka patrzącego na pasek.
export const maxDuration = 300;

/**
 * Prosty licznik zapytań na adres. Trzymany w pamięci funkcji, więc po
 * uśpieniu instancji zeruje się sam. To świadomie nie jest szczelna ochrona,
 * tylko hamulec na przypadkowe zapętlenie i na kogoś, kto wkleiłby ten adres
 * do pętli. Pełny limit wymagałby wspólnej pamięci, a ta jeszcze tu nie stoi.
 */
const LIMIT_NA_GODZINE = 12;
const licznik = new Map<string, { ile: number; od: number }>();

function przekroczonyLimit(ip: string): boolean {
  const teraz = Date.now();
  const wpis = licznik.get(ip);
  if (!wpis || teraz - wpis.od > 3_600_000) {
    licznik.set(ip, { ile: 1, od: teraz });
    return false;
  }
  wpis.ile += 1;
  return wpis.ile > LIMIT_NA_GODZINE;
}

export async function POST(request: Request) {
  const start = Date.now();
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "nieznany";
  if (przekroczonyLimit(ip)) {
    return NextResponse.json(
      { error: "Za dużo sprawdzeń z tego adresu. Spróbuj za godzinę." },
      { status: 429 },
    );
  }
  const odmowa = await limitAI(request, "audyt-sklepu");
  if (odmowa) return odmowa;

  let domena = "";
  try {
    const body = await request.json();
    domena = czystaDomena(body?.domena);
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe zapytanie." }, { status: 400 });
  }
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domena)) {
    return NextResponse.json(
      { error: "Podaj sam adres strony, na przykład twojafirma.pl" },
      { status: 400 },
    );
  }

  const [pomiar, sklepowe] = await Promise.all([
    zmierz(domena),
    zbadajSklep(`https://${domena}/`, domena).catch((e) => {
      console.error("audyt sklepu:", domena, e);
      return null;
    }),
  ]);
  const sklep = sklepowe?.sklep ?? null;
  const zostalo = () => 280_000 - (Date.now() - start);
  if (sklep?.strony[0]) sklep.strony[0].lighthouse = pomiar.lighthouse;
  const szybkosc = sklep && pomiar.osiagalna ? await zmierzSzybkoscSklepu(sklep, zostalo) : [];
  const ogolne = ocenStrone(pomiar);
  const maWebp = ogolne.some((x) => x.klucz === "obrazy_stary_format");
  const ustalenia = [
    ...ogolne,
    ...(pomiar.osiagalna
      ? [...(sklepowe?.ustalenia ?? []).filter((x) => !(maWebp && x.klucz === "sklep_brak_webp")), ...szybkosc]
      : []),
  ];
  const waga = { krytyczne: 0, wazne: 1, drobne: 2 } as const;
  ustalenia.sort((a, b) => waga[a.waga] - waga[b.waga] || b.koszt - a.koszt);
  const wycena = wycenNaprawe(ustalenia);
  const punkty = punktacja(ustalenia);
  const dostepy = potrzebneDostepy(ustalenia);

  // Audyt fluxlab.pl to punkt odniesienia w porównaniu po audycie klienta:
  // bez opisu z modelu i bez kopii mailem, bo porównanie bierze tylko wynik.
  const wlasna = domena === "fluxlab.pl";
  const klucz = wlasna ? undefined : process.env.OPENAI_API_KEY;
  // Raport opisowy jest dodatkiem do pomiaru, nie warunkiem. Gdy model nie
  // odpowie, klient i tak dostaje wszystkie ustalenia, kolejność i cenę,
  // bo te nie pochodzą od modelu. Lepszy raport bez eseju niż błąd.
  const opis = klucz
    ? await napiszRaport(
        pomiar,
        ustalenia,
        wycena,
        punkty,
        klucz,
        Math.max(3_000, Math.min(45_000, 295_000 - (Date.now() - start))),
      )
    : null;

  const zbadano = new Date().toISOString();
  const pelne: DaneRaportu = {
    domena,
    punkty,
    zbadano,
    pomiar,
    ustalenia: ustalenia.map((u) => ({ ...u, material: materialDo(u.klucz) })),
    wycena,
    dostepy,
    opis,
    rodzaj: "sklep",
  };
  // Raport wraca do przeglądarki razem z podpisem. Przy prośbie o wysyłkę
  // przyjdzie z powrotem i sprawdzimy, że to dokładnie ten dokument, który
  // policzyliśmy, a nie jego przerobiona wersja.
  const dokument = JSON.stringify(pelne);
  const podpis = podpisz(dokument);

  // Anonimowy audyt nie wysyła już kopii mailem (Paweł 21.10: za dużo maili).
  // To, że ktoś użył narzędzia, widać w raporcie ruchu (audyt_uruchomiony);
  // mail idzie dopiero, gdy ktoś zostawi adres (trasa /wyslij).

  return NextResponse.json({
    podpis,
    dokument,
    domena,
    osiagalna: pomiar.osiagalna,
    zablokowany: pomiar.zablokowany,
    powodBlokady: pomiar.powodBlokady,
    punkty,
    pomiar: {
      ttfbMs: pomiar.ttfbMs,
      pelnyMs: pomiar.pelnyMs,
      statusHtml: pomiar.statusHtml,
      htmlBajty: pomiar.htmlBajty,
      kompresjaHtml: pomiar.kompresjaHtml,
      serwer: pomiar.serwer,
      trescZnakow: pomiar.trescZnakow,
      tytul: pomiar.tytul,
      opisMeta: pomiar.opisMeta,
      h1: pomiar.h1,
      canonical: pomiar.canonical,
      jezyk: pomiar.jezyk,
      noindex: pomiar.noindex,
      og: pomiar.og,
      daneStrukturalne: pomiar.daneStrukturalne,
      sitemap: pomiar.sitemap,
      robots: pomiar.robots,
      obrazy: pomiar.obrazy,
      cert: pomiar.cert,
      poczta: pomiar.poczta,
      mobile: pomiar.mobile,
      kursor: pomiar.kursor,
      lighthouse: sklep?.strony[0]?.lighthouse ?? pomiar.lighthouse,
      technologie: pomiar.technologie,
      zapytania: pomiar.zapytania,
      zasoby: {
        znalezione: pomiar.zasoby.length,
        zwazone: pomiar.zasoby.filter((z) => z.bajty !== null).length,
        najciezsze: pomiar.zasoby
          .filter((z) => z.bajty !== null)
          .sort((a, b) => (b.bajty ?? 0) - (a.bajty ?? 0))
          .slice(0, 5)
          .map((z) => ({
            nazwa: z.adres.split("/").pop()?.slice(0, 60) ?? z.adres,
            rodzaj: z.rodzaj,
            bajty: z.bajty,
          })),
      },
    },
    ustalenia: ustalenia.map((u) => ({ ...u, material: materialDo(u.klucz) })),
    wycena,
    dostepy,
    opis,
    sklep,
  });
}
