import {
  Barlow,
  Barlow_Condensed,
  Chakra_Petch,
  Cinzel,
  Fraunces,
  Cormorant_Garamond,
  EB_Garamond,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
  VT323,
} from "next/font/google";

const szeryf = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin", "latin-ext"],
  variable: "--f-szeryf",
  display: "swap",
});
const vt = VT323({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--f-vt",
  preload: false,
});
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--f-mono",
  preload: false,
});
const cormorant = Cormorant_Garamond({
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-cormorant",
  preload: false,
});
const garamond = EB_Garamond({
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-garamond",
  preload: false,
});
const barlowWaski = Barlow_Condensed({
  weight: ["500", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-barlow-waski",
  preload: false,
});
const barlow = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-barlow",
  preload: false,
});
const chakra = Chakra_Petch({
  weight: ["400", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-chakra",
  preload: false,
});
const grotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--f-grotesk",
  preload: false,
});

const cinzel = Cinzel({
  weight: ["600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-cinzel",
  preload: false,
});
const fraunces = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--f-fraunces",
  preload: false,
});

export const zmienneFontow = [
  szeryf,
  vt,
  mono,
  cormorant,
  garamond,
  barlowWaski,
  barlow,
  chakra,
  grotesk,
  cinzel,
  fraunces,
]
  .map((f) => f.variable)
  .join(" ");
