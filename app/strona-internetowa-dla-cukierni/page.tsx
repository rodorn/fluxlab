import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("cukierni");

export default function Page() {
  return <StronaBranzowa slug="cukierni" />;
}
