import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("hostelu");

export default function Page() {
  return <StronaBranzowa slug="hostelu" />;
}
