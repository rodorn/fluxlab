import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("biura-rachunkowego");

export default function Page() {
  return <StronaBranzowa slug="biura-rachunkowego" />;
}
