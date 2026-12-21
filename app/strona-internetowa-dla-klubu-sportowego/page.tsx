import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("klubu-sportowego");

export default function Page() {
  return <StronaBranzowa slug="klubu-sportowego" />;
}
