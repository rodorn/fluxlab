import type { Metadata } from "next";
import DemoRama from "@/components/DemoRama";
import Demo from "./Demo";

export const metadata: Metadata = {
  title: "Przykład: rezerwacje rejsów",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/rezerwacje-rejsow" },
};

export default function Page() {
  return (
    <DemoRama
      tytul="Rezerwacje rejsów z godzinami i wolnymi miejscami na statku"
      podtytul="Wybierz dzień i rejs, zarezerwuj grupę i zobacz, co trafia do bazy."
    >
      <Demo />
    </DemoRama>
  );
}
