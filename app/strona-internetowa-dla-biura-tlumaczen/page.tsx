import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("biura-tlumaczen");

export default function Page() {
  return <StronaBranzowa slug="biura-tlumaczen" />;
}
