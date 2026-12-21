import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("elektryka");

export default function Page() {
  return <StronaBranzowa slug="elektryka" />;
}
