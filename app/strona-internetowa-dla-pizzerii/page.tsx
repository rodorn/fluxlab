import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("pizzerii");

export default function Page() {
  return <StronaBranzowa slug="pizzerii" />;
}
