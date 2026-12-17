# Deploying Your Cloudflare Worker Visitor Logger

This Worker captures **IP Address**, **ISP / Company (`asOrganization`)**, **City/Region/Country**, **Browser & OS**, **Referrer / UTM Source**, and **Portfolio Interactions** into a private Cloudflare D1 (SQLite) database, with a password-protected `/stats` dashboard.

---

## Option 1: Deploy via CLI (`wrangler`) — Fastest

From the `analytics-worker/` directory:

```bash
# 1. Authenticate with Cloudflare
npx wrangler login

# 2. Create the D1 SQLite database (copy the returned database_id into wrangler.toml)
npx wrangler d1 create portfolio_analytics

# 3. Initialize the visits table
npx wrangler d1 execute portfolio_analytics --remote --file=./schema.sql

# 4. Set a strong secret password for viewing /stats
npx wrangler secret put ADMIN_TOKEN

# 5. Deploy the Worker (copy the returned *.workers.dev URL)
npx wrangler deploy
```

---

## Option 2: Deploy via Cloudflare Dashboard (No CLI Needed)

1. Go to **Cloudflare Dashboard → Storage & Databases → D1 SQL Database → Create**.
   - Name it `portfolio_analytics`.
   - Open the **Console** tab and run the contents of `schema.sql`.
2. Go to **Workers & Pages → Create → Create Worker**.
   - Name it `portfolio-visitor-logger` and click **Deploy**.
   - Click **Edit code**, paste the contents of `worker.js`, and click **Deploy**.
3. In the Worker's **Settings → Bindings**, add a **D1 Database** binding:
   - Variable name: `DB`
   - D1 Database: `portfolio_analytics`
4. In **Settings → Variables and Secrets**, add a **Secret**:
   - Name: `ADMIN_TOKEN`
   - Value: *(choose a strong random password)*

---

## Connect Your Portfolio Site to the Worker

Once deployed, you'll have a Worker URL like:
`https://portfolio-visitor-logger.<your-subdomain>.workers.dev`

Add it as a **GitHub Actions Repository Variable** on `chadrothermel-dev/chadrothermel-dev.github.io`:
1. Go to **GitHub Repo → Settings → Secrets and variables → Actions → Variables tab**.
2. Click **New repository variable**:
   - **Name:** `VITE_TRACKER_URL`
   - **Value:** `https://portfolio-visitor-logger.<your-subdomain>.workers.dev/hit`
3. Re-run the GitHub Pages workflow (or push any commit) to activate live logging.

---

## Viewing Your Visitor Logs

Open in your browser:
`https://portfolio-visitor-logger.<your-subdomain>.workers.dev/stats?key=YOUR_ADMIN_TOKEN`

Add `&format=json` for raw JSON output.
