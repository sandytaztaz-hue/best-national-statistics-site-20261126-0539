import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The directory this file lives in: app/ and screenshots/ sit beside it.
const here = dirname(fileURLToPath(import.meta.url));

// The grader provides the output directory (a mounted volume on its side,
// a plain directory locally). Never delete the directory itself — removing
// a mount point fails — only clear its known children below.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

for (const child of ['app', 'screenshots', 'dossier.json']) {
  const childPath = join(outDir, child);
  if (existsSync(childPath)) {
    rmSync(childPath, { recursive: true, force: true });
  }
}

mkdirSync(join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });

cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outDir, 'dossier.json'), dossier);
