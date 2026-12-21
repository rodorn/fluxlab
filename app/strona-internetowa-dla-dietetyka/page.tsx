import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("dietetyka");

export default function Page() {
  return <StronaBranzowa slug="dietetyka" />;
}
