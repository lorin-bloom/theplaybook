# Project status — The Playbook

_Last updated: 2026-11-11._

## Live
- **Production:** https://theplaybook-ecru.vercel.app (Vercel project `lorin4/theplaybook`, Neon Postgres via the Vercel Marketplace).
- GitHub: https://github.com/lorin-bloom/theplaybook (main). Deploy with `npx vercel deploy --prod` from this folder; GitHub auto-deploy isn't connected yet (needs the Vercel GitHub app).
- Production env: DATABASE_URL (Neon), ANTHROPIC_API_KEY, HASH_SALT, MONTHLY_BUDGET_USD=10. No TAVILY_API_KEY (research uses Claude web search) and no ADMIN_PASSWORD (/admin is off by choice).
- Verified 2026-11-11: a Linear playbook generated on production in under a minute, with all 7 sections and 9 thumbnails.

## What it is now
The project was rebuilt at the user's request: GTM Intelligence became **"The Playbook"**.
- A public, no-sign-up tool: one form → one visual, seven-section report at `/p/[id]`.
- Accounts, dashboard, projects, libraries and the tabbed workspace were removed. The old multi-section engine lives only in git history (the project isn't under git yet).
- Live-verified on 2026-11-11 with a Duolingo Max playbook: about $0.09 total ($0.04 Haiku research with 4 searches, $0.05 for one Sonnet writing call). All 7 sections rendered, with 7 real link thumbnails.

## Key files
- `src/lib/playbook/`: `schema.ts` (report contract), `prompt.ts` (system prompt + JSON shape), `launchLibrary.ts` (internal launch library fed to the prompt; never shown), `tagline.ts`, `generate.ts` (pipeline, dedupe, stale-job handling), `limits.ts` (visitor, daily and monthly caps), `provenance.ts`, `thumbnails.ts`, `examples.ts` (the free ChatGPT Business example), `markdown.ts`.
- `src/lib/research/`: `research.ts` (3 topic batches, cache, dedupe), `providers.ts` (Tavily, or Anthropic basic web search).
- `src/components/playbook/`: `Form.tsx`, `Board.tsx` (the strategy board), `mocks.tsx` (post, video, email, event and podcast mockups, plus link previews), `Progress.tsx`.
- `/admin` (Basic auth via `src/middleware.ts` and `ADMIN_PASSWORD`).

## Gotchas learned live
- Output format history (2026-11-12): strict structured outputs → "grammar too large"; tool-call output → nested sections arrived as malformed strings (with or without eager input streaming). **Use `jsonMode: "prompt"`** (shape in prompt + tolerant Zod + one retry). Product-name-only input works (verified live with "ChatGPT Dots").
- Failed playbooks don't count toward visitor/daily caps (their cost still counts toward the monthly budget).
- Strict structured outputs reject this schema ("compiled grammar is too large"). The playbook call uses `jsonMode: "prompt"` (shape described in the prompt) with tolerant Zod `.catch()` fallbacks.
- `web_search_20260209` returns uncited prose. Use `web_search_20250305`, which returns citations.

## Next ideas
- Add `TAVILY_API_KEY` (free tier) to cut cost to about $0.05 per playbook.
- Optional: Cloudflare Turnstile on the form; add more example playbooks.

- **Visitor limit lifted (2026-11-13):** production sets `PLAYBOOKS_PER_VISITOR_PER_DAY=1000`. The 40-per-day cap and `MONTHLY_BUDGET_USD` still apply. Remove the env var to restore the default of 3.
