"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Płynne przewijanie z bezwładnością, tylko myszką na komputerze i bez
 *  „ogranicz ruch”. Dotyk zostaje natywny. */
export default function PlynnePrzewijanie() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    )
      return;
    // Lenis pomija scroll-margin-top, bez odstępu cel chowa się pod menu.
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      anchors: { offset: -96 },
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
