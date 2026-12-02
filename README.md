# the GTM playbook.

**A smarter go-to-market plan, in minutes.** Original go-to-market plans built on research into your market, grounded in what made the best AI product launches of the last two years work.

Pair your product with a partner brand (optional) for a co-marketing launch, or plan it solo. Tell it what you're marketing, who it's for and what you want to achieve, optionally attach documents, and get a one-page, visual go-to-market playbook. There is no sign-up and no setup.

The report has seven sections, laid out as a creative strategy board:

1. **The Opportunity:** where to focus and why
2. **The Positioning:** the value proposition, three pillars and the key differentiator
3. **The Big Idea:** a named campaign built on a gap competitors leave open, its hook, the look and feel and a mock creative, plus two one-line alternatives (more focused, more ambitious) and why the recommended idea wins
4. **Where to Show Up:** three ranked platforms, each with a tactic, a mock post or video, and a real example link with its thumbnail
5. **Dream Collaborators:** three partners, creators or communities, with the ask
6. **The Story Worth Telling:** the press angle, a sample headline and media opportunities
7. **The Game Plan:** three actions, a timeline and three KPIs

Plus **The Launch** (one moment, the build-up and the launch-day post) and, when the audience includes developers or enterprise buyers, a **Developer / Enterprise Track** (docs, demo, customer proof). The big idea, the launch, each channel and the story carry one honest line: the biggest risk and the earliest signal that it's working. Timings are written relative to launch day ("L-30", "L+14"), and every plan defines its evidence labels (verified, supported, our view).

Each section has a one-line headline, and the reasoning, steps and evidence sit behind "Why this →". Visitors can share the link, print to PDF or download Markdown. A pre-made **example playbook** (ChatGPT Business) costs nothing to view.

---

## Run it

```bash
npm install
cp .env.example .env.local    # add ANTHROPIC_API_KEY (and ideally TAVILY_API_KEY)
npm run dev                   # http://localhost:3000
```

There's no database to install: it uses embedded PGlite (Postgres in WASM) in `.data/`. In production, set `DATABASE_URL` to any Postgres; migrations run automatically.

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm test` | 24 tests; fake AI clients and in-memory DB, so no network and no spend |
| `npm run lint` / `typecheck` | Static checks |
| `AI_MODE=mock npm run dev` | UI work with labelled placeholder output and zero API calls |

`/admin` shows spend, average cost per playbook, a cost breakdown by operation, and recent playbooks. It is protected by HTTP Basic auth with `ADMIN_PASSWORD`; any username works.

---

## How it works

```
form ─▶ /api/playbooks ─▶ dedupe? ─▶ caps ─▶ background pipeline ─▶ /p/[id]
                                                │
   research (3 topic batches, cached) ──────────┤  public queries only
   ONE writing call (Sonnet, medium effort) ────┤  whole report incl. details
   provenance check ────────────────────────────┤  links must be real results
   link-preview thumbnails (og:image) ──────────┘  fetched from pages, no AI
```

- **Research** runs three batches: `market` (product facts, competitors, how the company launches), `examples` (marketing made by competitors and adjacent brands) and `people` (independent creators, podcasts, newsletters, communities). Each source keeps its batch, and code only lets a link appear where its batch belongs. Research uses Tavily if `TAVILY_API_KEY` is set. Otherwise it uses Claude Haiku with the web-search tool (up to 3 searches per batch, so up to 9 per playbook); only the passages the tool actually returned are kept, so links can't be invented. Search queries are built from the product name and audience only; the private description and uploaded documents never go to a search provider. Results are cached for 14 days and shared across playbooks.
- **Launch library (internal):** `src/lib/playbook/launchLibrary.ts` holds 15 real AI launches from the last two years (mostly Anthropic and OpenAI, a few startups, two flops): launch type, scale, moment, hook, channels, sequence and public results with source links, scored on Attention, Adoption and Durability with a confidence label. Anything not public is "unknown". It goes into the system prompt as the strategic foundation and quality bar. It is never shown on the site, has no citation handles, and the prompt forbids citing, naming or copying it.
- **Depth:** Standard plans write at medium effort (`EFFORT_PLAYBOOK`). Visitors can opt in to **Best**, which writes at high effort (`EFFORT_PLAYBOOK_BEST`) with a larger token budget, at roughly twice the writing cost. The tier is part of the dedupe hash, so a Best plan is never served from a cached Standard one.
- **Co-marketing:** with a partner brand, research adds one public query about the partner, the prompt requires a big idea that needs both brands, and the plan gains a "The pairing" chapter (fit, what each brand brings, the ask). It never claims the partner has agreed.
- **Writing:** a single call (Sonnet) produces the whole report plus the expandable detail. The model drafts the plan, grades it against what the top-scoring launches had in common (one launch moment, day-one proof, the product as the demo, sequencing, match to company scale, specificity, originality), fixes the gaps, then writes the JSON. Its final grades are stored as `qualityCheck` and not shown. The exact JSON shape is described in the prompt, because this schema is too large for strict structured outputs. The response is validated with tolerant Zod parsing: unknown enum values fall back to defaults.
- **Provenance:** every link (`exampleRef`, `inspirationRef`, `sourceRefs`) must be one of the research handles; anything else is stripped. Claims without a source are shown as "our view", never as "verified".
- **Uploads:** PDF, DOCX, TXT, Markdown and CSV, up to 3 files of 5 MB each. They are read in memory and never stored; about 40k characters of text are passed to the writing call, with a note if a document was truncated. Uploaded text is treated as untrusted data (prompt-injection defences).
- **Safety:** an SSRF-guarded fetcher for previews, per-visitor rate limits based on a salted IP hash (the raw IP is never stored), security headers, and unguessable playbook IDs that aren't indexed by search engines.

## Cost: built for a public portfolio demo

Measured live on 2026-12-02, without Tavily. **Standard (the default): about $0.20 per new playbook** (Oatly × IKEA): $0.12 for research (3 batches, 10 searches on Haiku, one extra for the partner brand) and $0.08 for the writing call at medium effort. **Best (opt-in): about $0.29** (Claude Code): the same research plus $0.18 for a high-effort writing call (~15k output tokens, most of it the draft-grade-fix reasoning). With Tavily's free tier research is about $0, so Standard costs **about $0.08** and Best about $0.18.

| Lever | Effect |
|---|---|
| One writing call instead of a chain of calls (the quality check happens inside it) | The research isn't re-sent repeatedly; the biggest saving |
| Details written in the same call | Opening "Why this" costs nothing |
| Tavily free tier, or Haiku with up to 3 searches per batch | Research costs $0 with Tavily, a few cents with Haiku |
| Research cache (14 days, shared) | Same product again costs only the writing call |
| Identical inputs return the saved playbook | Repeats cost $0 and don't count toward limits |
| Pre-made example playbooks | Most visitors cost $0 |
| Thumbnails and mockups drawn from data | No image-generation cost |
| Caps: 3 per visitor per day, 40 per day, `MONTHLY_BUDGET_USD` hard stop | Worst case is bounded; the budget is checked again before every paid call |

At the default caps, the absolute worst month is the `MONTHLY_BUDGET_USD` you set (default $15). That's about 75 Standard playbooks without Tavily, or about 180 with it.

## Deploy

The app needs a long-lived Node server, because generation runs in the background for about 30–60 seconds. Railway, Render, Fly.io or a small VM all work.

1. Set `ANTHROPIC_API_KEY`, `TAVILY_API_KEY` (recommended), `ADMIN_PASSWORD`, `HASH_SALT` (any random string), `MONTHLY_BUDGET_USD`, and `DATABASE_URL` (Postgres).
2. `npm ci && npm run build && npm start`.
3. Behind a proxy, make sure `X-Forwarded-For` carries the client IP, so per-visitor limits work.

The rate limiter and background jobs run in-process. For multiple instances, use Redis for rate limiting and a queue for jobs.

## Limitations

- Visitor limits are per IP, so a determined abuser could rotate IPs. The global daily and monthly caps still bound total spend. Adding Cloudflare Turnstile would add bot protection.
- Thumbnails depend on sites exposing `og:image`; cards fall back to a styled link.
- The example playbook is hand-curated from public sources, as an independent concept.
- The launch library is a snapshot (checked 2026-12-02). Add new launches to it as they happen; its scores are judgement calls, labelled with confidence.
