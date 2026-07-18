// Screenshots a URL using headless Chrome (no puppeteer needed on this machine).
// Usage: node screenshot.mjs http://localhost:3000 [label] [heightPx]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const url = process.argv[2] ?? 'http://localhost:3000';
const label = process.argv[3];
const height = Number(process.argv[4] ?? 6000);

const outDir = join(fileURLToPath(new URL('.', import.meta.url)), 'temporary screenshots');
mkdirSync(outDir, { recursive: true });

const nums = readdirSync(outDir)
  .map((f) => /^screenshot-(\d+)/.exec(f)?.[1])
  .filter(Boolean)
  .map(Number);
const n = (nums.length ? Math.max(...nums) : 0) + 1;
const out = join(outDir, `screenshot-${n}${label ? `-${label}` : ''}.png`);

const tmp = join(tmpdir(), `mc-shot-${Date.now()}.png`);
execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  `--window-size=1440,${height}`,
  '--force-device-scale-factor=1',
  `--screenshot=${tmp}`,
  '--virtual-time-budget=8000',
  url,
], { stdio: 'pipe' });

if (!existsSync(tmp)) throw new Error('Chrome produced no screenshot');
copyFileSync(tmp, out);
rmSync(tmp);
console.log(out);
