import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("katowice");

export default function Page() {
  return <StronaMiasta slug="katowice" />;
}
