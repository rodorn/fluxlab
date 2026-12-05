import { cookiesAktywne } from "@/lib/leady/rdzen";

export const runtime = "nodejs";

const CORS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" };

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const ok = /^[A-Za-z0-9_-]{16,64}$/.test(token) && (await cookiesAktywne(token));
  return Response.json({ aktywny: ok }, { status: ok ? 200 : 404, headers: CORS });
}
