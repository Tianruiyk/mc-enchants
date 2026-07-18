# MC Enchants — full-stack

A Minecraft: Java Edition enchantment reference. Express backend + SQLite state + static frontend, built to run 24/7 under real traffic.

```
server/   Express app (API, static serving, compression, rate limiting)
data/     Content — enchantments.json (43 enchants + categories), anvil.json (22 loadouts)
public/   Frontend — index.html, js/sprites.js (pixel-art engine), js/app.js (fetches the API)
var/      SQLite database (created at runtime; set DATA_DIR to move it)
```

## Run locally

```bash
npm install
npm run dev     # builds Tailwind CSS, then starts http://localhost:3000
```

## API

| Endpoint | What it does |
|---|---|
| `GET /api/enchantments` | All enchantments + categories (+ live vote counts). Supports `?category=` and `?q=` |
| `GET /api/enchantments/:slug` | One enchantment, e.g. `/api/enchantments/mending` |
| `POST /api/enchantments/:slug/like` | Cast a "helpful" vote (rate-limited) |
| `GET /api/anvil` | The optimal anvil combine orders |
| `GET /api/stats` · `POST /api/visit` | Visitor counter + total votes |
| `GET /healthz` | Health check for the hosting platform |

Votes and visits persist in SQLite (`better-sqlite3`, WAL mode). Content is loaded into memory at boot, so reads never touch the disk — a single small instance comfortably serves thousands of concurrent readers.

## Deploy (24/7 hosting)

The app is a single Node process — any Node host works. Easiest path, **Render**:

1. Push this folder to a GitHub repo:
   ```bash
   git init && git add -A && git commit -m "MC Enchants full-stack"
   gh repo create mc-enchants --public --source=. --push
   ```
2. On [render.com](https://render.com): **New → Blueprint**, pick the repo. `render.yaml` configures everything (build, start, health check, persistent disk for the database).
3. That's it — you get `https://mc-enchants.onrender.com`, HTTPS included. Add a custom domain in the service settings if you have one.

Notes:
- The **starter** plan (~$7/mo) keeps the site always-on. The **free** plan also works but sleeps after 15 idle minutes (first visitor waits ~30s) and has no persistent disk, so vote/visit counts reset on redeploy.
- Alternatives: **Railway** (`railway up`, add a volume mounted at `/var/data` and set `DATA_DIR=/var/data`) or **Fly.io** (`fly launch` — the included `Dockerfile` is picked up automatically; `fly volumes create data` and mount at `/data`).
- Scaling further: the frontend and API responses are cache-friendly — putting Cloudflare (free) in front of your domain offloads nearly all static traffic from the server.

## Environment

| Var | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Listen port (hosts set this automatically) |
| `DATA_DIR` | `./var` | Where the SQLite database lives — point at a persistent disk in production |
