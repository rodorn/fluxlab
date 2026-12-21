import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("stolarza");

export default function Page() {
  return <StronaBranzowa slug="stolarza" />;
}
