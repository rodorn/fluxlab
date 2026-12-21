import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("lodz");

export default function Page() {
  return <StronaMiasta slug="lodz" />;
}
