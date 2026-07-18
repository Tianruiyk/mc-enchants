import express from 'express';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as db from './db.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PORT = Number(process.env.PORT ?? 3000);

// Content is static — load once into memory so requests never touch the disk.
const enchData = JSON.parse(readFileSync(join(ROOT, 'data', 'enchantments.json'), 'utf8'));
const anvilData = JSON.parse(readFileSync(join(ROOT, 'data', 'anvil.json'), 'utf8'));
const validSlugs = new Set(enchData.enchantments.map(e => e.slug));

const app = express();
app.set('trust proxy', 1); // Render/Railway/Fly sit behind a proxy
app.disable('x-powered-by');
app.use(compression());
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.set('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// ---------- API ----------
const api = express.Router();

const writeLimiter = rateLimit({
  windowMs: 60_000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

api.get('/enchantments', (req, res) => {
  const likes = db.likesBySlug();
  let list = enchData.enchantments.map(e => ({ ...e, likes: likes[e.slug] ?? 0 }));
  const { category, q } = req.query;
  if (category && category !== 'all') list = list.filter(e => e.category === category);
  if (q) {
    const needle = String(q).toLowerCase();
    list = list.filter(e =>
      e.name.toLowerCase().includes(needle) ||
      e.description.toLowerCase().includes(needle) ||
      e.items.toLowerCase().includes(needle));
  }
  res.set('Cache-Control', 'no-cache');
  res.json({ categories: enchData.categories, enchantments: list });
});

api.get('/enchantments/:slug', (req, res) => {
  const e = enchData.enchantments.find(x => x.slug === req.params.slug);
  if (!e) return res.status(404).json({ error: 'unknown enchantment' });
  res.json({ ...e, likes: db.likesBySlug()[e.slug] ?? 0 });
});

api.post('/enchantments/:slug/like', writeLimiter, (req, res) => {
  if (!validSlugs.has(req.params.slug)) return res.status(404).json({ error: 'unknown enchantment' });
  res.json({ likes: db.addLike(req.params.slug) });
});

api.get('/anvil', (_req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  res.json(anvilData);
});

api.post('/visit', writeLimiter, (_req, res) => {
  res.json({ visits: db.recordVisit() });
});

api.get('/stats', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(db.stats());
});

app.use('/api', api);
app.get('/healthz', (_req, res) => res.json({ ok: true, uptime: process.uptime() }));

// ---------- Static frontend ----------
app.use(express.static(join(ROOT, 'public'), {
  setHeaders(res, path) {
    if (path.endsWith('.html')) {
      res.set('Cache-Control', 'no-cache'); // always revalidate the shell
    } else {
      res.set('Cache-Control', 'public, max-age=86400'); // css/js revalidate daily
    }
  },
}));

app.use((_req, res) => res.status(404).sendFile(join(ROOT, 'public', 'index.html')));

const server = app.listen(PORT, () => {
  console.log(`MC Enchants listening on http://localhost:${PORT}`);
});

// drain connections on deploy restarts instead of dropping them
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    server.close(() => {
      db.close();
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 5000).unref();
  });
}
