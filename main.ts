// PetaAngka — hand-in program (Node 22, standard library only).
//
// The site itself is the plain static files under app/: a browser opens
// app/index.html and everything it needs sits beside it, nothing fetched.
// This program's one job is the hand-in: copy app/ and screenshots/ into
// the output directory and write dossier.json there with the vendored
// make.fun library, so the judges read exactly the site that ships.
//
// vendor/makefun-frontend.ts is the kit's library, byte for byte — the
// scorer rebuilds the dossier with its own copy and compares, so the
// file must stay untouched.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR names the output directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), shotsDir, { recursive: true });
}

// The caps are the scorer's own (see the kit's gate description): the
// dossier text is capped at 160 KiB, at most 4 screenshots of 256 KiB,
// and app/ is limited to 993 entries and 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
