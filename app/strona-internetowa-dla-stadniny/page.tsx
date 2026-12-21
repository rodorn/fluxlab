import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("stadniny");

export default function Page() {
  return <StronaBranzowa slug="stadniny" />;
}
