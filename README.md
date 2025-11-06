# Social Job Search (Butwal, Nepal)

Web app that finds public job vacancy posts from Facebook, LinkedIn and Instagram near Butwal, Nepal using site-specific search queries. Works with SerpAPI (recommended) or DuckDuckGo fallback.

## Quick Start

1. Install deps

```bash
npm install
```

2. (Optional) Configure `.env.local`

```bash
cp .env.example .env.local
# Add SERPAPI_KEY for best results
```

3. Build

```bash
npm run build
```

4. Run locally

```bash
npm start
```

Open http://localhost:3000

## Deploy (Vercel)

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-7bdaaa1c
```

Production URL: https://agentic-7bdaaa1c.vercel.app

## Notes
- No scraping of private data. Only public search results are used.
- SERPAPI is preferred for stability and relevance.
- DuckDuckGo fallback may be rate limited; results can vary.
