import type { KonfiguracjaWyceny } from "@/lib/wycenaPdf";

export function kodujWycene(k: KonfiguracjaWyceny): string {
  const bajty = new TextEncoder().encode(JSON.stringify(k));
  let bin = "";
  bajty.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
