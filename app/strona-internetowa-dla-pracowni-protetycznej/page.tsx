import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("pracowni-protetycznej");

export default function Page() {
  return <StronaBranzowa slug="pracowni-protetycznej" />;
}
