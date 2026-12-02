import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";




const outputDir = fileURLToPath(new URL("../.output/", import.meta.url));
const target = fileURLToPath(new URL("../.output/package.json", import.meta.url));

await mkdir(outputDir, { recursive: true });

const pkg = {
  name: "v64-digital-portfolio",
  version: "1.0.0",
  private: true,
  type: "module",
  description: "V64 Digital — Mr Damilare portfolio, built with Nitro node-server and inlined static assets.",
  main: "server/index.mjs",
  scripts: {
    start: "node server/index.mjs",
  },
  engines: {
    node: ">=22",
  },
};

await writeFile(target, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
console.log("Prepared .output/package.json for Hostinger (start: server/index.mjs).");
