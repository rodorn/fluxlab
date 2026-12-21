import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("apteki");

export default function Page() {
  return <StronaBranzowa slug="apteki" />;
}
