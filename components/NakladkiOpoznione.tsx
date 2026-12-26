"use client";

import { useEffect, useState } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import KomunikatKonsoli from "@/components/KomunikatKonsoli";
import Czat from "@/components/Czat";
import NowaWersja from "@/components/NowaWersja";
import PrzejscieKarty from "@/components/PrzejscieKarty";
import { useSciezka } from "@/lib/use-sciezka";

export default function NakladkiOpoznione() {
  const [reklama, setReklama] = useState(false);
  const stronaKlienta = useSciezka().startsWith("/w/");
  useEffect(() => {
    setReklama(document.documentElement.hasAttribute("data-reklama"));
  }, []);
  return (
    <>
      <ScrollToTop />
      <KomunikatKonsoli />
      {!reklama && !stronaKlienta && <Czat />}
      <NowaWersja />
      <PrzejscieKarty />
    </>
  );
}
