# Size It Up Infinite

Play Size It Up Infinite free in your browser. Drag and resize mystery silhouettes against real-world benchmarks across Classic, Animals, Geography, Pop Culture, and Daily 5 modes.

**Live Web App:** [https://sizeitupinfinite.com/](https://sizeitupinfinite.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://sizeitupinfinite.com/mcp` (server card: `https://sizeitupinfinite.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://sizeitupinfinite.com/
