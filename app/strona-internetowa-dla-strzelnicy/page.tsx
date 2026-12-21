import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("strzelnicy");

export default function Page() {
  return <StronaBranzowa slug="strzelnicy" />;
}
