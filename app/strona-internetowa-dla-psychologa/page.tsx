import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("psychologa");

export default function Page() {
  return <StronaBranzowa slug="psychologa" />;
}
