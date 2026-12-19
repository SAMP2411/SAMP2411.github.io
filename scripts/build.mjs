import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { readdir, rename } from "node:fs/promises";

const root = resolve(import.meta.dirname, "..");
const assetsDir = join(root, "assets");
const parked = [];

try {
  // GitHub Pages output is copied back to the repo root. Hide its old hashed
  // CSS while Vite rebuilds the same ?url asset, then restore it for the site.
  for (const name of await readdir(assetsDir).catch(() => [])) {
    if (!/^styles-.+\.css$/.test(name)) continue;
    const source = join(assetsDir, name);
    const backup = join(tmpdir(), `portfolio-build-${process.pid}-${name}`);
    await rename(source, backup);
    parked.push({ source, backup });
  }

  const result = spawnSync(process.execPath, [join(root, "node_modules/vite/bin/vite.js"), "build"], {
    cwd: root,
    stdio: "inherit",
  });
  process.exitCode = result.status ?? 1;
} finally {
  for (const { source, backup } of parked) {
    await rename(backup, source);
  }
}
