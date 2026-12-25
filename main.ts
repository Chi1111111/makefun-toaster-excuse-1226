// Funniest one-line excuse your toaster would make — make.fun entry generator.
// Writes the one-line excuse to entry.txt and prints JSON.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Sorry I burned it, but you left three weeks of crumbs in my tray and set me to 6 like we were still on speaking terms.";

const MAX_CHARACTERS = 160;
if (entry.length === 0 || entry.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim() !== entry || entry.startsWith('"') || entry.endsWith('"')) {
  throw new Error("Entry must be trimmed and not wrapped in quotes");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
