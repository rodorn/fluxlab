import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("barbera");

export default function Page() {
  return <StronaBranzowa slug="barbera" />;
}
