import { USLUGI, DATA_USLUG } from "@/lib/cookies-uslugi";

export const runtime = "nodejs";

export function GET() {
  return Response.json(
    { stan: DATA_USLUG, uslugi: USLUGI },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=86400" } },
  );
}
