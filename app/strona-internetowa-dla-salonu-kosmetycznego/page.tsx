import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("salonu-kosmetycznego");

export default function Page() {
  return <StronaBranzowa slug="salonu-kosmetycznego" />;
}
