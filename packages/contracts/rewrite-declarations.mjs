import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

// tsc emits `src/...` aliases verbatim in .d.ts. This rewrites them to
// relative paths (ending in `.js`, which consumers map back to `.d.ts`),
// since `src/...` is not resolvable outside this package.
const DIST = fileURLToPath(new URL("./dist/", import.meta.url));

async function* walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(full);
    } else if (entry.name.endsWith(".d.ts")) {
      yield full;
    }
  }
}

async function main() {
  for await (const file of walk(DIST)) {
    const text = await readFile(file, "utf8");
    const rewritten = text.replace(/["']src\/([^"']+)["']/g, (match, spec) => {
      const target = join(DIST, `${spec}.d.ts`);
      let rel = relative(dirname(file), target).replace(/\\/g, "/");
      rel = rel.replace(/\.d\.ts$/, ".js");
      if (!rel.startsWith(".")) rel = `./${rel}`;
      return `"${rel}"`;
    });
    if (rewritten !== text) {
      await writeFile(file, rewritten);
    }
  }
}

main().catch((err) => {
  console.error("rewrite-declarations failed:", err);
  process.exit(1);
});
