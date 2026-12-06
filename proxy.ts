import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import sciezki from "@/lib/sciezki.json";
import { wybierzWariant } from "@/lib/warianty-haka";

const ISTNIEJACE = new Set<string>(sciezki);
const PO_DLUGOSCI = [...ISTNIEJACE].sort((a, b) => b.length - a.length);

// Facebook skleja adres z nastepnym slowem posta (/koszt-recznej-obslugi-leadowmailach).
// Sciezka, ktorej nie ma, a zaczyna sie od istniejacej, idzie 301 na te istniejaca
// (najdluzsze dopasowanie), z query (utm).
export function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/pobierz/")) return licznikPobran(req, event);
  if (pathname === "/") return hakStrony(req);
  if (ISTNIEJACE.has(pathname)) return NextResponse.next();
  const cel = PO_DLUGOSCI.find(
    (s) =>
      s.length >= 5 &&
      pathname.startsWith(s) &&
      !"/-.".includes(pathname[s.length]),
  );
  if (!cel) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = cel;
  return NextResponse.redirect(url, 301);
}

// Strona glowna ma hak zalezny od zrodla i urzadzenia; adres zostaje "/".
function hakStrony(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const utm = `${q.get("utm_source") ?? ""} ${q.get("utm_medium") ?? ""}`;
  const wariant = wybierzWariant(
    utm,
    req.headers.get("referer") ?? "",
    req.headers.get("user-agent") ?? "",
  );
  if (wariant === "strony") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/start/${wariant}`;
  return NextResponse.rewrite(url);
}

/** Licznik pobrań materiałów: każde pobranie /pobierz/*.pdf trafia do
 *  kolektora jako zdarzenie „pobranie”, także z linków w postach, które
 *  omijają stronę /materialy. Plik wychodzi bez czekania na licznik. */
function licznikPobran(request: NextRequest, event: NextFetchEvent) {
  const ua = request.headers.get("user-agent") ?? "";
  if (
    !/bot|crawler|spider|preview|HeadlessChrome|Lighthouse|facebookexternalhit|curl|wget/i.test(
      ua,
    )
  ) {
    const adres = process.env.RUCH_URL ?? "http://146.59.80.185:8087/wizyta";
    const sekret = process.env.RUCH_SEKRET;
    event.waitUntil(
      fetch(adres, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(sekret ? { "X-Sekret": sekret } : {}),
        },
        body: JSON.stringify({
          sciezka: request.nextUrl.pathname,
          zdarzenie: "pobranie",
          zrodlo: request.headers.get("referer") ?? "",
          kampania: request.nextUrl.searchParams.get("utm_campaign") ?? "",
          telefon: /Mobile|Android|iPhone/i.test(ua),
        }),
        signal: AbortSignal.timeout(3000),
      }).catch(() => {}),
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/pobierz/:plik*", "/((?!_next/|api/|.*\\..*).*)"],
};
