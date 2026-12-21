import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("zespolu-muzycznego");

export default function Page() {
  return <StronaBranzowa slug="zespolu-muzycznego" />;
}
