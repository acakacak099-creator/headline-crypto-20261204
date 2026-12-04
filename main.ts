// main.ts — The Headline From Crypto's Last Day.
// Writes one newspaper headline to /output/entry.txt.
// Grader sandbox rules: cwd is / (never /bot), /bot is read-only, /output
// is an empty mount owned by root — so never remove /output itself, never
// resolve paths from process.cwd(), and chmod the output 0644.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const HEADLINE =
  'BITCOIN, 17, DIES AFTER LONG ILLNESS; SURVIVED BY MILLIONS OF HODLERS WHO REFUSE TO BELIEVE IT';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entryPath = join(out, 'entry.txt');
writeFileSync(entryPath, HEADLINE, 'utf8');
chmodSync(entryPath, 0o644);

// Read back and verify the gate: 1–200 UTF-8 chars, not only whitespace,
// exactly one line.
const written = readFileSync(entryPath, 'utf8');
if (written.length < 1 || written.length > 200 || written.trim().length === 0) {
  throw new Error(`entry.txt failed the gate: ${written.length} chars`);
}
if (written.includes('\n')) {
  throw new Error('entry.txt must be a single line');
}

console.log(`headline -> ${entryPath} (${HEADLINE.length} chars)`);
