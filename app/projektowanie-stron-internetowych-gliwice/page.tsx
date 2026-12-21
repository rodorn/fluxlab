import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("gliwice");

export default function Page() {
  return <StronaMiasta slug="gliwice" />;
}
