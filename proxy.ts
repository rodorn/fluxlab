import { NextRequest, NextResponse } from "next/server";
import sciezki from "@/lib/sciezki.json";

const ISTNIEJACE = new Set<string>(sciezki);
const PO_DLUGOSCI = [...ISTNIEJACE].sort((a, b) => b.length - a.length);

// Facebook skleja adres z nastepnym slowem posta (/koszt-recznej-obslugi-leadowmailach).
// Sciezka, ktorej nie ma, a zaczyna sie od istniejacej, idzie 301 na te istniejaca
// (najdluzsze dopasowanie), z query (utm).
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (ISTNIEJACE.has(pathname)) return NextResponse.next();
  const cel = PO_DLUGOSCI.find(
    (s) => s.length >= 5 && pathname.startsWith(s) && !"/-.".includes(pathname[s.length]),
  );
  if (!cel) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = cel;
  return NextResponse.redirect(url, 301);
}

export const config = { matcher: ["/((?!_next/|api/|.*\\..*).*)"] };
