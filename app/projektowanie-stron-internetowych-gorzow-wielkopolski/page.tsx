import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("gorzow-wielkopolski");

export default function Page() {
  return <StronaMiasta slug="gorzow-wielkopolski" />;
}
