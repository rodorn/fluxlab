import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("slusarza");

export default function Page() {
  return <StronaBranzowa slug="slusarza" />;
}
