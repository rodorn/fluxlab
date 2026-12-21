import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("silowni");

export default function Page() {
  return <StronaBranzowa slug="silowni" />;
}
