import { mkdirSync, writeFileSync } from "node:fs";

// Entry text: a lean Node deduper. It walks the file once with indexOf,
// so no split array of every row is ever built; each data row costs one
// Set probe (add, then compare size) and only first sightings are kept.
const program = `import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const seen = new Set();
const kept = [];
let start = 0, header = true;
while (start < text.length) {
  let end = text.indexOf("\\n", start);
  if (end < 0) end = text.length;
  const row = text.slice(start, end);
  if (header) { kept.push(row); header = false; }
  else {
    const before = seen.size;
    seen.add(row);
    if (seen.size > before) kept.push(row);
  }
  start = end + 1;
}
writeFileSync("/output/" + name.replace(/\\.in$/, ".out"),
  kept.length ? kept.join("\\n") + "\\n" : "");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
