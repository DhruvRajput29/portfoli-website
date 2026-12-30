# Portfolio Admin API (Cloudflare Worker + KV)

This Worker stores your portfolio data in Cloudflare KV so changes made in `/admin` go live immediately for all visitors.

## Setup Steps

1. **Create the KV Namespace** (from the `worker/` directory):
   ```bash
   cd worker
   npx wrangler kv namespace create PORTFOLIO_KV
   ```
   Copy the generated `id` into `worker/wrangler.toml`.

2. **Set your Admin Password/PIN** (stored securely as a Cloudflare Secret):
   ```bash
   npx wrangler secret put ADMIN_PIN
   ```
   *(Optional)* Set a separate signing secret:
   ```bash
   npx wrangler secret put TOKEN_SECRET
   ```

3. **Deploy the Worker**:
   ```bash
   npx wrangler deploy
   ```
   Note the deployed URL (e.g. `https://portfolio-admin-api.<your-subdomain>.workers.dev`).

4. **Connect the Frontend**:
   Add `VITE_API_URL` to your `.env` (or Cloudflare build environment variables):
   ```env
   VITE_API_URL=https://portfolio-admin-api.<your-subdomain>.workers.dev
   ```
   Then rebuild and redeploy your portfolio!
