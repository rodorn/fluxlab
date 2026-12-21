import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("osteopaty");

export default function Page() {
  return <StronaBranzowa slug="osteopaty" />;
}
