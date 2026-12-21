import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("szewca");

export default function Page() {
  return <StronaBranzowa slug="szewca" />;
}
