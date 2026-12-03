import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sciezki = [];
const przejdz = (dir, segmenty) => {
  const wpisy = readdirSync(dir, { withFileTypes: true });
  if (segmenty.length && wpisy.some((w) => w.isFile() && /^page\.(tsx?|jsx?|mdx)$/.test(w.name))) {
    sciezki.push("/" + segmenty.join("/"));
  }
  for (const w of wpisy) {
    if (!w.isDirectory() || /^[_@.[]/.test(w.name) || w.name === "api") continue;
    const grupa = /^\(.*\)$/.test(w.name);
    przejdz(join(dir, w.name), grupa ? segmenty : [...segmenty, w.name]);
  }
};
przejdz("app", []);
writeFileSync("lib/sciezki.json", JSON.stringify([...new Set(sciezki)].sort(), null, 1) + "\n");
console.log(`sciezki: ${sciezki.length}`);
