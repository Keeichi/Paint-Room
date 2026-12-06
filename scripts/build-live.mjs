// Builds the "live" stylesheets that artifacts link to from jsDelivr.
//
//   npm/dist/<slot>.css         one per entry in live.json, e.g. current.css
//   npm/dist/designs/<id>.css   one per design in designs/index.json (pinned)
//
// Each file is the design's tokens.css, then foundation/base.css, then the
// design's extras.css if it has one: the same order as pasting by hand.
// Run with: node scripts/build-live.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
const out = join(root, 'npm', 'dist');
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const ids = JSON.parse(read('designs/index.json'));
const slots = JSON.parse(read('live.json'));
const base = read('foundation/base.css');

const bundle = (id, label) => {
  const extras = existsSync(join(root, 'designs', id, 'extras.css')) ? read(`designs/${id}/extras.css`) : '';
  // tokens.css comes first so its Google Fonts @import stays at the top of the file.
  return [
    read(`designs/${id}/tokens.css`).trim(),
    `/* ---- Paint Room live stylesheet: ${label} = ${id}. Built from the Keeichi/Paint-Room repo. ---- */`,
    base.trim(),
    extras.trim(),
  ].filter(Boolean).join('\n\n') + '\n';
};

const problems = [];
for (const id of ids) if (!ID.test(id) || !existsSync(join(root, 'designs', id, 'tokens.css'))) problems.push(`designs/index.json lists "${id}" but designs/${id}/tokens.css is missing`);
for (const [slot, id] of Object.entries(slots)) {
  if (!ID.test(slot) || slot === 'designs') problems.push(`live.json: "${slot}" is not a usable slot name (lowercase letters, digits, hyphens)`);
  if (!ids.includes(id)) problems.push(`live.json: slot "${slot}" points at "${id}", which is not in designs/index.json`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'designs'), { recursive: true });
for (const id of ids) writeFileSync(join(out, 'designs', `${id}.css`), bundle(id, `designs/${id}`));
for (const [slot, id] of Object.entries(slots)) writeFileSync(join(out, `${slot}.css`), bundle(id, slot));
writeFileSync(join(out, 'live.json'), JSON.stringify(slots, null, 2) + '\n');
console.log(`Built ${ids.length} design(s) and ${Object.keys(slots).length} slot(s): ` + Object.entries(slots).map(([s, i]) => `${s} -> ${i}`).join(', '));
