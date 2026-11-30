import type { Metadata } from "next";
import DemoRama from "@/components/DemoRama";
import Demo from "./Demo";

export const metadata: Metadata = {
  title: "Przykład: strona młodzieżowego ośrodka wychowawczego",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/strona-osrodka" },
};

export default function Page() {
  return (
    <DemoRama
      tytul="Makieta strony młodzieżowego ośrodka wychowawczego"
      podtytul="Przełącz „przed” i „po”: obecna strona na telefonie i proponowana makieta."
      stopka="Makieta pokazuje układ i sposób nawigacji. Teksty, daty i dane kontaktowe są przykładowe i do uzupełnienia przez ośrodek."
    >
      <Demo />
    </DemoRama>
  );
}
