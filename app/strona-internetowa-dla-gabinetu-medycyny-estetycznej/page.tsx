import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("gabinetu-medycyny-estetycznej");

export default function Page() {
  return <StronaBranzowa slug="gabinetu-medycyny-estetycznej" />;
}
