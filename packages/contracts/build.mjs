import { build } from "esbuild";

await build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "neutral",
  format: "esm",
  outfile: "dist/index.js",
  packages: "external",
  sourcemap: true,
  alias: { src: "./src" },
});
