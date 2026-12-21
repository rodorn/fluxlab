import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("czestochowa");

export default function Page() {
  return <StronaMiasta slug="czestochowa" />;
}
