/** Krótki opis urządzenia z nagłówka, do metadanych płatności, np. „telefon iOS Safari”. */
export function urzadzenie(req: Request): string {
  const ua = req.headers.get("user-agent") ?? "";
  if (/HeadlessChrome|curl|python|node/i.test(ua) || !ua) return "skrypt";
  const system = /iPhone|iPad/.test(ua)
    ? "iOS"
    : /Android/.test(ua)
      ? "Android"
      : /Windows/.test(ua)
        ? "Windows"
        : /Mac OS/.test(ua)
          ? "macOS"
          : /Linux/.test(ua)
            ? "Linux"
            : "inny";
  const przegladarka = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Firefox|FxiOS/.test(ua)
        ? "Firefox"
        : /Chrome|CriOS/.test(ua)
          ? "Chrome"
          : /Safari/.test(ua)
            ? "Safari"
            : "inna";
  return `${/Mobi|iPhone|Android/.test(ua) ? "telefon" : "komputer"} ${system} ${przegladarka}`;
}
