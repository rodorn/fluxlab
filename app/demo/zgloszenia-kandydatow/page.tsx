import type { Metadata } from "next";
import DemoRama from "@/components/DemoRama";
import Demo from "./Demo";

export const metadata: Metadata = {
  title: "Przykład: zgłoszenia kandydatów",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/zgloszenia-kandydatow" },
};

export default function Page() {
  return (
    <DemoRama
      tytul="Zgłoszenia kandydatów i tablica rekrutera z alertami"
      podtytul="Wyślij zgłoszenie jako kandydat, potem zobacz je na tablicy rekrutera."
    >
      <Demo />
    </DemoRama>
  );
}
