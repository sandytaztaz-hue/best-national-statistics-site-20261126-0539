// Korea in Numbers — entry hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ beside this file, and the four
// screenshots of it running are in screenshots/. This program hands the
// entry in: it copies app/ and screenshots/ into the output directory
// and writes output/dossier.json with the make.fun dossier library from
// vendor/makefun-frontend.ts, which the scorer requires byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// It is deterministic: two runs over the same tree write the same bytes.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean output directory so a stale screenshot or file from
// an earlier run can never leak into the entry.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// The scorer's caps, as the kit documents them: the dossier text is
// capped at 160 KiB, at most 4 screenshots of at most 256 KiB each, and
// app/ stays inside 993 files and 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
