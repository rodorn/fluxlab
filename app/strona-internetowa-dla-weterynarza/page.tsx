import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("weterynarza");

export default function Page() {
  return <StronaBranzowa slug="weterynarza" />;
}
