export const ZRODLA = {
  google: { nazwa: "Google", kolor: "#4285F4", znak: "G" },
  facebook: { nazwa: "Facebook", kolor: "#1877F2", znak: "f" },
  booksy: { nazwa: "Booksy", kolor: "#00A3AD", znak: "B" },
  znanylekarz: { nazwa: "ZnanyLekarz", kolor: "#00C3A5", znak: "ZL" },
  trustpilot: { nazwa: "Trustpilot", kolor: "#00B67A", znak: "★" },
  allegro: { nazwa: "Allegro", kolor: "#FF5A00", znak: "A" },
  ceneo: { nazwa: "Ceneo", kolor: "#F7931E", znak: "C" },
  oferteo: { nazwa: "Oferteo", kolor: "#E30613", znak: "O" },
  fixly: { nazwa: "Fixly", kolor: "#7A3FE4", znak: "F" },
  olx: { nazwa: "OLX", kolor: "#002F34", znak: "OLX" },
  wlasne: { nazwa: "Klient", kolor: "#6E2CFF", znak: "✓" },
} as const;

export type Zrodlo = keyof typeof ZRODLA;
export type Uklad = "karuzela" | "siatka" | "lista" | "plakietka";

export interface OpiniaW {
  id: string;
  autor: string;
  ocena: number;
  tekst: string;
  data: string;
  zrodlo: Zrodlo;
  link: string;
}

export interface UstWidget {
  tytul: string;
  uklad: Uklad;
  motyw: "jasny" | "ciemny";
  akcent: string;
  zaokr: number;
  minOcena: number;
  sort: "najnowsze" | "najlepsze" | "wlasna";
  ile: number;
  srednia: boolean;
  filtr: boolean;
  auto: boolean;
  googleId: string;
  googleNazwa: string;
  opinie: OpiniaW[];
}

export interface GoogleOcena {
  nazwa: string;
  ocena: number;
  liczba: number;
  url: string;
  id: string;
  adres?: string;
}

export const MAX_OPINII = 40;
export const MAX_TEKST = 1200;

export const DOMYSLNE: UstWidget = {
  tytul: "Co mówią nasi klienci",
  uklad: "karuzela",
  motyw: "jasny",
  akcent: "#6E2CFF",
  zaokr: 16,
  minOcena: 4,
  sort: "najnowsze",
  ile: 12,
  srednia: true,
  filtr: true,
  auto: true,
  googleId: "",
  googleNazwa: "",
  opinie: [],
};

const tekst = (v: unknown, m: number) =>
  String(v ?? "")
    .trim()
    .slice(0, m);
const z = <T extends string>(v: unknown, dozwolone: readonly T[], d: T): T =>
  dozwolone.includes(v as T) ? (v as T) : d;
const liczba = (v: unknown, od: number, doo: number, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(doo, Math.max(od, n)) : d;
};
const link = (v: unknown) => {
  const s = tekst(v, 600);
  return /^https:\/\/[^\s"'<>]+$/.test(s) ? s : "";
};

export function oczysc(wej: unknown): UstWidget {
  const w = (wej && typeof wej === "object" ? wej : {}) as Record<
    string,
    unknown
  >;
  const opinie = (Array.isArray(w.opinie) ? w.opinie : [])
    .slice(0, MAX_OPINII)
    .map(
      (o: Record<string, unknown>, i): OpiniaW => ({
        id: tekst(o?.id, 40) || `o${i}`,
        autor: tekst(o?.autor, 80) || "Klient",
        ocena: liczba(o?.ocena, 1, 5, 5),
        tekst: tekst(o?.tekst, MAX_TEKST),
        data: /^\d{4}-\d{2}-\d{2}$/.test(String(o?.data)) ? String(o.data) : "",
        zrodlo: z(o?.zrodlo, Object.keys(ZRODLA) as Zrodlo[], "wlasne"),
        link: link(o?.link),
      }),
    )
    .filter((o) => o.tekst);
  return {
    tytul: tekst(w.tytul, 80),
    uklad: z(
      w.uklad,
      ["karuzela", "siatka", "lista", "plakietka"] as const,
      DOMYSLNE.uklad,
    ),
    motyw: z(w.motyw, ["jasny", "ciemny"] as const, "jasny"),
    akcent: /^#[0-9a-fA-F]{6}$/.test(String(w.akcent))
      ? String(w.akcent)
      : DOMYSLNE.akcent,
    zaokr: liczba(w.zaokr, 0, 28, DOMYSLNE.zaokr),
    minOcena: liczba(w.minOcena, 1, 5, DOMYSLNE.minOcena),
    sort: z(w.sort, ["najnowsze", "najlepsze", "wlasna"] as const, "najnowsze"),
    ile: liczba(w.ile, 1, MAX_OPINII, DOMYSLNE.ile),
    srednia: w.srednia !== false,
    filtr: w.filtr !== false,
    auto: w.auto !== false,
    googleId: /^[A-Za-z0-9_-]{10,300}$/.test(String(w.googleId))
      ? String(w.googleId)
      : "",
    googleNazwa: tekst(w.googleNazwa, 120),
    opinie,
  };
}

export function parsuj(json: string | undefined): UstWidget | null {
  if (!json) return null;
  try {
    return oczysc(JSON.parse(json));
  } catch {
    return null;
  }
}

export function widoczne(u: UstWidget): OpiniaW[] {
  const l = u.opinie.filter((o) => o.ocena >= u.minOcena);
  if (u.sort === "najnowsze") l.sort((a, b) => b.data.localeCompare(a.data));
  if (u.sort === "najlepsze")
    l.sort((a, b) => b.ocena - a.ocena || b.tekst.length - a.tekst.length);
  return l.slice(0, u.ile);
}

export const linkWystaw = (id: string) =>
  `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}`;

const POLA =
  "id,displayName,formattedAddress,rating,userRatingCount,googleMapsUri";

const naOcene = (p: Record<string, unknown>): GoogleOcena => ({
  id: String(p.id ?? ""),
  nazwa: String((p.displayName as { text?: string })?.text ?? ""),
  adres: String(p.formattedAddress ?? ""),
  ocena: Number(p.rating ?? 0),
  liczba: Number(p.userRatingCount ?? 0),
  url: String(p.googleMapsUri ?? ""),
});

export async function szukajGoogle(q: string): Promise<GoogleOcena[]> {
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": process.env.GOOGLE_API_KEY ?? "",
      "X-Goog-FieldMask": POLA.split(",")
        .map((p) => `places.${p}`)
        .join(","),
    },
    body: JSON.stringify({
      textQuery: q,
      languageCode: "pl",
      regionCode: "PL",
      pageSize: 5,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok)
    throw new Error(`Places ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const d = (await r.json()) as { places?: Record<string, unknown>[] };
  return (d.places ?? []).map(naOcene);
}

export async function ocenaGoogle(id: string): Promise<GoogleOcena | null> {
  if (!id) return null;
  const r = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=pl`,
    {
      headers: {
        "X-Goog-Api-Key": process.env.GOOGLE_API_KEY ?? "",
        "X-Goog-FieldMask": POLA,
      },
      next: { revalidate: 43200 },
      signal: AbortSignal.timeout(8000),
    },
  ).catch(() => null);
  if (!r?.ok) return null;
  return naOcene(await r.json());
}
