import { readdir, stat } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const SKIP = new Set([".git", "node_modules"]);

const args = process.argv.slice(2);
const folder = resolve(args.find((arg) => !arg.startsWith("--")) ?? ".");
const topArg = args.find((arg) => arg.startsWith("--top="));
const top = Math.max(1, Math.min(100, Number.parseInt(topArg?.slice(6) ?? "10", 10) || 10));

const byType = new Map();
const largest = [];
const skipped = [];
let files = 0;
let bytes = 0;

async function visit(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    skipped.push(relative(folder, dir) || ".");
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      if (!SKIP.has(entry.name)) await visit(path);
      continue;
    }
    if (!entry.isFile()) continue;
    const size = (await stat(path)).size;
    files += 1;
    bytes += size;
    const type = extname(entry.name).toLowerCase() || "(none)";
    const sum = byType.get(type) ?? { files: 0, bytes: 0 };
    sum.files += 1;
    sum.bytes += size;
    byType.set(type, sum);
    largest.push({ path: relative(folder, path), bytes: size });
    largest.sort((a, b) => b.bytes - a.bytes);
    if (largest.length > top) largest.length = top;
  }
}

await visit(folder);

const types = [...byType.entries()]
  .map(([type, sum]) => ({ type, ...sum }))
  .sort((a, b) => b.bytes - a.bytes);

console.log(JSON.stringify({ folder, files, bytes, byType: types, largest, skipped }, null, 2));
