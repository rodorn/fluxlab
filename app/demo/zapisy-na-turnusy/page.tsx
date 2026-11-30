import type { Metadata } from "next";
import DemoRama from "@/components/DemoRama";
import Demo from "./Demo";

export const metadata: Metadata = {
  title: "Przykład: zapisy na turnusy",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/zapisy-na-turnusy" },
};

export default function Page() {
  return (
    <DemoRama
      tytul="Zapisy na turnusy z licznikiem miejsc i mailem do rodzica"
      podtytul="Wybierz turnus, zapisz dziecko i zobacz, co dostaje rodzic."
    >
      <Demo />
    </DemoRama>
  );
}
