"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Widok = dynamic(() => import("@/components/EfektMotywuWidok"), { ssr: false });

/** Tło hero zależne od motywu wybranego w nagłówku (data-motyw na html); efekty ładują się dopiero przy włączonym motywie. */
export default function EfektMotywu() {
  const [motyw, setMotyw] = useState<string | undefined>(undefined);
  useEffect(() => {
    const h = document.documentElement;
    const odswiez = () => setMotyw(h.dataset.motyw);
    odswiez();
    const o = new MutationObserver(odswiez);
    o.observe(h, { attributes: true, attributeFilter: ["data-motyw"] });
    return () => o.disconnect();
  }, []);
  if (!motyw) return null;
  return <Widok motyw={motyw} />;
}
