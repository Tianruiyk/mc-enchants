// SQLite state store — holds the mutable bits (votes, visit counter).
// Content itself lives in ../data/*.json and is immutable at runtime.
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const DATA_DIR = process.env.DATA_DIR ?? join(process.cwd(), 'var');
mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(join(DATA_DIR, 'mc-enchants.db'));
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS likes (
    slug  TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS counters (
    key   TEXT PRIMARY KEY,
    value INTEGER NOT NULL DEFAULT 0
  );
`);

const stmts = {
  allLikes: db.prepare('SELECT slug, count FROM likes'),
  addLike: db.prepare(`
    INSERT INTO likes (slug, count) VALUES (?, 1)
    ON CONFLICT(slug) DO UPDATE SET count = count + 1
    RETURNING count
  `),
  totalLikes: db.prepare('SELECT COALESCE(SUM(count), 0) AS total FROM likes'),
  bump: db.prepare(`
    INSERT INTO counters (key, value) VALUES (?, 1)
    ON CONFLICT(key) DO UPDATE SET value = value + 1
    RETURNING value
  `),
  counter: db.prepare('SELECT value FROM counters WHERE key = ?'),
};

export function likesBySlug() {
  return Object.fromEntries(stmts.allLikes.all().map(r => [r.slug, r.count]));
}

export function addLike(slug) {
  return stmts.addLike.get(slug).count;
}

export function stats() {
  return {
    visits: stmts.counter.get('visits')?.value ?? 0,
    totalLikes: stmts.totalLikes.get().total,
  };
}

export function recordVisit() {
  return stmts.bump.get('visits').value;
}

export function close() {
  db.close();
}
