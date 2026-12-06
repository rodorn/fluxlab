"use client";

import { useEffect } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

export default function ZdarzenieRaz({ nazwa }: { nazwa: string }) {
  useEffect(() => {
    zglosZdarzenie(nazwa);
  }, [nazwa]);
  return null;
}
