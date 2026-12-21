import { NextResponse } from "next/server";
import { Resolver } from "node:dns/promises";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 20;

const resolver = new Resolver({ timeout: 4000, tries: 2 });
resolver.setServers(["1.1.1.1", "8.8.8.8"]);

type Stan = "wolna" | "zajeta" | "nieznany";

async function sprawdz(domena: string): Promise<Stan> {
  try {
    const ns = await resolver.resolveNs(domena);
    return ns.length ? "zajeta" : "nieznany";
  } catch (e) {
    const kod = (e as { code?: string }).code;
    if (kod === "ENOTFOUND") return "wolna";
    if (kod === "ENODATA" || kod === "ESERVFAIL") return "zajeta";
    return "nieznany";
  }
}

export async function POST(req: Request) {
  let domeny: string[] = [];
  try {
    const body = await req.json();
    domeny = Array.isArray(body?.domeny) ? body.domeny : [];
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowe zapytanie." },
      { status: 400 },
    );
  }
  const czyste = [
    ...new Set(
      domeny
        .map((d) => String(d).toLowerCase().trim())
        .filter((d) =>
          /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(pl|com\.pl|eu|com)$/.test(d),
        ),
    ),
  ].slice(0, 16);
  const wyniki = await Promise.all(
    czyste.map(async (d) => [d, await sprawdz(d)] as const),
  );
  return NextResponse.json(
    { wyniki: Object.fromEntries(wyniki) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
