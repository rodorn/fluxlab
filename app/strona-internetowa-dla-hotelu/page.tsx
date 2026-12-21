import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("hotelu");

export default function Page() {
  return <StronaBranzowa slug="hotelu" />;
}
