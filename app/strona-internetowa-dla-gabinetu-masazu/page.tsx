import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("gabinetu-masazu");

export default function Page() {
  return <StronaBranzowa slug="gabinetu-masazu" />;
}
