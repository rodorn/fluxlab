"use client";

import { usePathname } from "next/navigation";

// Strona glowna z hakiem renderuje sie pod /start/<wariant> (rewrite w proxy.ts),
// a przegladarka widzi "/"; bez tego serwer i klient rysuja co innego.
export function useSciezka(): string {
  const p = usePathname() || "/";
  return p.startsWith("/start/") ? "/" : p;
}
