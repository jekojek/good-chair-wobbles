// Grandma's One-Liner — make.fun program/v1 entrypoint.
// Grandma saved you the good chair, and protected it the only
// way that works at a family gathering: a rumour that it wobbles.
// Deterministic: no network, no clock, no randomness. The same
// bytes land in entry.txt on every run, on every machine.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Sweetie, I saved you the good chair and told everyone else it wobbles.';

function fail(message: string): never {
  console.error(`gate fail: ${message}`);
  process.exit(1);
}

function checkLine(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) fail(`entry is ${chars} characters, must be 1..200`);
  if (text.includes('\n')) fail('entry must be a single line');
  if (text.trim().length === 0) fail('entry must not be blank');
  if (text !== text.trim()) fail('entry must not carry edge whitespace');
  if (text.includes('  ')) fail('entry must not carry double spaces');
  if (/[\u0000-\u001f\u007f]/.test(text)) fail('entry contains control characters');
  if (!text.startsWith('Sweetie,')) fail('line must open like grandma');
  if (!text.includes('good chair')) fail('line must name the good chair');
  if (!text.includes('wobbles')) fail('line must land on the wobble');
  if (!text.endsWith('.')) fail('line must end with a full stop');
  return chars;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Read back exactly what was written and enforce the gate on it.
const written = readFileSync(outPath, 'utf8');
if (!written.endsWith('\n')) fail('entry.txt must end with a newline');
const text = written.slice(0, -1);
const chars = checkLine(text);
// Extra guard: grandma's favour must stay a secret from the rest.
if (!text.includes('everyone else')) fail('line must keep the secret audience');
if (text.split(' ').length < 10) fail('line is too thin for the brief');
console.log(`entry.txt written: ${chars}/200 characters`);
console.log(text);
