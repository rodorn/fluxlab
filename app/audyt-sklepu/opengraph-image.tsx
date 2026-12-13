import { ogObraz, ogRozmiar } from "@/lib/ogObraz";

export const runtime = "edge";

export const alt = "Fluxlab, darmowy audyt sklepu internetowego";
export const size = ogRozmiar;
export const contentType = "image/png";

export default function OGImage() {
  return ogObraz("Darmowy audyt sklepu, raport w 3 minuty", "Audyt sklepu");
}
