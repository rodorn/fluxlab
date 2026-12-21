import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("krakow");

export default function Page() {
  return <StronaMiasta slug="krakow" />;
}
