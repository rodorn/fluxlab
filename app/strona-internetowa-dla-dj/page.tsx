import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("dj");

export default function Page() {
  return <StronaBranzowa slug="dj" />;
}
