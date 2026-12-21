import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("fundacji");

export default function Page() {
  return <StronaBranzowa slug="fundacji" />;
}
