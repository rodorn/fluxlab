import { cookiesAktywne, zapiszZgodeCookies } from "@/lib/leady/rdzen";

export const runtime = "nodejs";

const CORS = { "Access-Control-Allow-Origin": "*" };
const TOKEN = /^[A-Za-z0-9_-]{16,64}$/;

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const ok = TOKEN.test(token) && (await cookiesAktywne(token));
  return Response.json({ aktywny: ok }, { status: ok ? 200 : 404, headers: { ...CORS, "Cache-Control": "public, max-age=300" } });
}

/** Archiwum zgód: skrypt wysyła wybór odwiedzającego (text/plain, bez preflight). */
export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  if (!TOKEN.test(token)) return new Response(null, { status: 404, headers: CORS });
  const { kod } = await zapiszZgodeCookies(token, await req.text(), req.headers.get("origin") ?? req.headers.get("referer") ?? "");
  return new Response(null, { status: kod, headers: CORS });
}
