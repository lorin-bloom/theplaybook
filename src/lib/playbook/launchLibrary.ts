/**
 * Internal launch library: real AI launches from December 2024 to 2026, used
 * ONLY inside the writing prompt as the strategic foundation and quality bar.
 * It is never rendered on the site, never given research handles and never
 * citable (provenance strips anything that isn't an S/U handle).
 *
 * Rules for entries:
 * - Facts come from the linked sources (checked 2026-12-02). Numbers appear only
 *   when a source states them, attributed to whoever claimed them.
 *   Anything not public is "unknown".
 * - Scores are our judgement, each with a confidence label:
 *     Attention  — how much of the conversation it owned in the first ~2 weeks
 *     Adoption   — public evidence of users, downloads or revenue that followed
 *     Durability — whether the product or positioning still held 6+ months on
 *   "unknown" = no public evidence either way.
 */
import "server-only";

type Level = "high" | "medium" | "low" | "unknown";
type Confidence = "high" | "medium" | "low";
type Score = { level: Level; confidence: Confidence; why: string };

export type Launch = {
  name: string;
  company: string;
  date: string;
  launchType: string;
  scale: "frontier lab" | "big tech" | "funded startup" | "small startup";
  moment: string;
  hook: string;
  channels: string;
  sequence: string;
  results: string;
  scores: { attention: Score; adoption: Score; durability: Score };
  lesson: string;
  flop?: true;
  sources: string[];
};

export const LAUNCH_LIBRARY: Launch[] = [
  {
    name: "Claude 3.7 Sonnet + Claude Code research preview",
    company: "Anthropic",
    date: "2025-02-24",
    launchType: "Model release bundled with a new product in limited research preview",
    scale: "frontier lab",
    moment: "Blog post and model card; Claude Code offered as a limited research preview in the terminal.",
    hook: "First hybrid reasoning model; an agentic coding tool that works in your terminal.",
    channels: "Anthropic blog and X, docs, developer press, early users' own posts.",
    sequence: "Research preview (Feb) → general availability at the first developer event (May 22) → IDE extensions, SDK and GitHub integration.",
    results: "Bloomberg (Feb 2026): Claude Code passed $1B annualized run-rate within six months, $2.5B by Feb 2026 per Anthropic. Preview-period usage: unknown.",
    scores: {
      attention: { level: "medium", confidence: "medium", why: "Big in developer circles, modest in mainstream press at the time." },
      adoption: { level: "high", confidence: "high", why: "Run-rate figures disclosed by the company." },
      durability: { level: "high", confidence: "high", why: "Became a core product and the basis for later launches." },
    },
    lesson: "A preview to power users builds proof and word of mouth before the big moment; the product's own output is the demo.",
    sources: ["https://www.anthropic.com/news/claude-3-7-sonnet", "https://www.bloomberg.com/news/articles/2026-02-20/the-surprise-hit-that-made-anthropic-into-an-ai-juggernaut-mlve4nc2", "https://simonwillison.net/2026/Feb/12/anthropic/"],
  },
  {
    name: "Claude 4 + Claude Code GA at Code with Claude",
    company: "Anthropic",
    date: "2025-05-22",
    launchType: "Developer conference keynote: new model family plus product GA",
    scale: "frontier lab",
    moment: "Anthropic's first developer conference, livestreamed; Opus 4 and Sonnet 4 launched and Claude Code went generally available on stage.",
    hook: "Models built for long-running agentic coding work.",
    channels: "Livestreamed keynote, blog, docs, cloud partners (Bedrock, Vertex), developer press and live blogs.",
    sequence: "Preview usage since February → conference day bundles model + GA + IDE beta extensions + SDK + GitHub integration.",
    results: "Pricing published at launch ($15/$75 Opus 4, $3/$15 Sonnet 4 per M tokens). Event attendance and viewership: unknown.",
    scores: {
      attention: { level: "high", confidence: "medium", why: "Broad tech-press coverage and live blogs on the day." },
      adoption: { level: "high", confidence: "medium", why: "Claude Code revenue growth followed GA; split by model unknown." },
      durability: { level: "high", confidence: "medium", why: "Set the pattern for later model launches." },
    },
    lesson: "Bundle the moment: one day with the model, the GA, the integrations and the docs live, so developers can act immediately.",
    sources: ["https://www.anthropic.com/news/claude-4", "https://simonwillison.net/2025/May/22/code-with-claude-live-blog/"],
  },
  {
    name: "\"Keep thinking\" brand campaign",
    company: "Anthropic",
    date: "2025-09-18",
    launchType: "First paid brand campaign",
    scale: "frontier lab",
    moment: "Multimillion-dollar campaign across international markets, made with the agency Mother.",
    hook: "AI that amplifies your thinking rather than replacing it; ends on \"Keep thinking.\"",
    channels: "Brand film, TV, out-of-home, print and social, in multiple markets.",
    sequence: "Years of organic growth → first paid brand platform → later work continued under the same line.",
    results: "Spend reported only as \"multimillion\". Awareness or usage lift: unknown.",
    scores: {
      attention: { level: "medium", confidence: "medium", why: "Strong trade and ad-press coverage; mainstream reach not measured publicly." },
      adoption: { level: "unknown", confidence: "low", why: "No public lift data." },
      durability: { level: "high", confidence: "medium", why: "Adweek reports later work continuing the platform." },
    },
    lesson: "A brand platform works when it states a belief the product can keep proving (people stay the thinkers).",
    sources: ["https://www.axios.com/2025/09/18/anthropic-brand-campaign-claude", "https://www.campaignlive.com/article/anthropic-launches-first-work-with-mother-for-ai-agent-claude/1933083", "https://www.adweek.com/creativity/anthropic-confronts-the-hard-questions-about-ai-responsibility/"],
  },
  {
    name: "Claude Cowork research preview",
    company: "Anthropic",
    date: "2026-01-12",
    launchType: "New product in staged research preview",
    scale: "frontier lab",
    moment: "Announced as \"Claude Code for the rest of your work\": a desktop agent working in a folder you choose, Max subscribers on macOS first.",
    hook: "The agent developers love, now for everyone's files and tasks.",
    channels: "Company blog, X, tutorials, tech press.",
    sequence: "Max (Jan 12) → Pro (Jan 16) → Team and Enterprise (Jan 23) → general availability with governance features (reported Apr 2026).",
    results: "Coverage framed it as a threat to many startups. Usage figures: unknown.",
    scores: {
      attention: { level: "high", confidence: "medium", why: "Wide tech-press coverage in launch week." },
      adoption: { level: "unknown", confidence: "low", why: "No public usage numbers." },
      durability: { level: "medium", confidence: "medium", why: "Reached GA with enterprise features within three months." },
    },
    lesson: "Borrow credibility from a proven product, and widen access in fast, public steps so each step is its own news.",
    sources: ["https://claude.com/blog/cowork-research-preview", "https://www.techcrunch.com/2026/01/12/anthropics-new-cowork-tool-offers-claude-code-without-the-code/"],
  },
  {
    name: "Super Bowl LX: \"Ads are coming to AI. But not to Claude.\"",
    company: "Anthropic",
    date: "2026-02-04 (announced; aired Super Bowl LX)",
    launchType: "Positioning pledge launched with a Super Bowl campaign",
    scale: "frontier lab",
    moment: "Blog pledge that Claude will stay ad-free, then two Super Bowl spots contrasting with a competitor's move to ads.",
    hook: "Ads are coming to AI. But not to Claude.",
    channels: "Company blog, Super Bowl TV spots, press, social.",
    sequence: "Competitor announces ads → pledge published days before the game → spots air → competitor CEO responds publicly.",
    results: "Anthropic estimated ~120 million viewers. Sign-up or usage impact: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Super Bowl reach plus a public response from the competitor's CEO." },
      adoption: { level: "unknown", confidence: "low", why: "No public data." },
      durability: { level: "medium", confidence: "medium", why: "A standing pledge that keeps paying off only while it is kept." },
    },
    lesson: "Turn a competitor's gap into a promise the product can keep, and launch it at the moment the gap is news.",
    sources: ["https://www.axios.com/2026/02/04/anthropic-ads-openai-super-bowl", "https://www.adweek.com/brand-marketing/anthropic-makes-super-bowl-debut-promising-ad-free-ai/"],
  },
  {
    name: "12 Days of OpenAI (incl. Sora public launch)",
    company: "OpenAI",
    date: "2024-12-05 to 2024-12-20",
    launchType: "Serialized daily livestream launches",
    scale: "frontier lab",
    moment: "A short livestream every weekday for 12 days; Sora launched publicly on day 3 (Dec 9); o3 previewed in the finale.",
    hook: "A new launch every day — tune in tomorrow.",
    channels: "Livestreams on YouTube and the website, X, press roundups.",
    sequence: "Teased in advance → daily drops (o1, ChatGPT Search for all, Sora, Siri integration…) → biggest reveal saved for last → bonus holiday Sora access for Plus users.",
    results: "Sora usage and sign-up figures: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Daily coverage for two weeks." },
      adoption: { level: "unknown", confidence: "low", why: "No consolidated public numbers." },
      durability: { level: "medium", confidence: "low", why: "Several launches lasted; the format's lasting effect is unclear." },
    },
    lesson: "Serialization turns many medium launches into one sustained story, as long as the finale is the strongest reveal.",
    sources: ["https://openai.com/12-days/", "https://www.infoq.com/news/2024/12/openai-shipmas-12-days"],
  },
  {
    name: "GPT-4o image generation in ChatGPT",
    company: "OpenAI",
    date: "2025-03-25",
    launchType: "Feature launch inside an existing product",
    scale: "frontier lab",
    moment: "Image generation built into ChatGPT; users spread a style trend (Studio Ghibli-style portraits) themselves.",
    hook: "The output itself: shareable images of you, your pet, your memes.",
    channels: "In-product, user-generated posts on every social network, CEO posts on X.",
    sequence: "Launch to paid users → viral user trend within days → rate limits → rollout to free users.",
    results: "Sam Altman posted that ChatGPT added 1 million users in one hour (Mar 31) — his claim, not independently verified. Paid conversion: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Mainstream trend coverage worldwide." },
      adoption: { level: "high", confidence: "medium", why: "Large sign-up spike, per the CEO's claim." },
      durability: { level: "medium", confidence: "low", why: "Trend faded; the capability stayed." },
    },
    lesson: "When the output is inherently shareable, the users are the channel — plan for capacity and for what people will make.",
    sources: ["https://www.engadget.com/ai/chatgpt-gained-one-million-new-users-in-an-hour-today-201314746.html", "https://decrypt.co/312482/people-melting-openai-gpus-studio-ghibli-memes"],
  },
  {
    name: "GPT-5",
    company: "OpenAI",
    date: "2025-08-07",
    launchType: "Flagship model livestream replacing older models",
    scale: "frontier lab",
    moment: "Livestream launch; GPT-5 replaced the model picker and older models in ChatGPT.",
    hook: "One model that decides how hard to think.",
    channels: "Livestream, blog, X, press.",
    sequence: "Heavy pre-launch hype → livestream with a misleading benchmark chart → user backlash over removed models and tone → GPT-4o restored for paid users the next day → CEO admits a \"bumpy\" rollout.",
    results: "Altman said the router was broken on launch day. Adoption figures for the launch: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Massive coverage, much of it negative." },
      adoption: { level: "unknown", confidence: "low", why: "No launch-specific public data." },
      durability: { level: "low", confidence: "medium", why: "The launch became a case study in how not to roll out." },
    },
    lesson: "Day-one proof must be bulletproof, and never take away something users rely on in the same moment you ask them to celebrate.",
    sources: ["https://venturebeat.com/ai/openai-returns-old-models-to-chatgpt-as-sam-altman-admits-bumpy-gpt-5-rollout", "https://www.theregister.com/2025/08/11/openai_tweaks_gpt5_after_user/"],
  },
  {
    name: "Sora 2 app",
    company: "OpenAI",
    date: "2025-09-30",
    launchType: "New consumer social app, invite-only",
    scale: "frontier lab",
    moment: "iOS app in the US and Canada; free to download but invite-code gated, each new user gets codes to share.",
    hook: "Put yourself (and your friends) in the video.",
    channels: "App Store, X, user-generated videos, invite-code sharing.",
    sequence: "Invite-gated launch → codes shared and resold → No. 1 on the US App Store (Oct 3) → wider access later.",
    results: "OpenAI: 1M downloads in under five days. Appfigures: ~627k iOS downloads in week one. Retention: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Top of the App Store and wide coverage." },
      adoption: { level: "high", confidence: "medium", why: "Download figures from OpenAI and Appfigures." },
      durability: { level: "unknown", confidence: "low", why: "Chart position slipped within days; retention not public." },
    },
    lesson: "Scarcity works when every user becomes a distributor (invites) and the product makes something people want to show.",
    sources: ["https://techcrunch.com/2025/10/09/sora-hit-1m-downloads-faster-than-chatgpt/", "https://www.techspot.com/news/109734-openai-sora-app-rockets-no-1-us-app.html"],
  },
  {
    name: "DeepSeek R1",
    company: "DeepSeek",
    date: "2025-01-20",
    launchType: "Open-weight reasoning model plus free consumer app",
    scale: "funded startup",
    moment: "Model weights and a technical report released; the free app climbed to No. 1 in the US App Store a week later.",
    hook: "Frontier-level reasoning, open and far cheaper.",
    channels: "Hugging Face/GitHub, technical report, app stores, developer and finance press.",
    sequence: "Open weights + paper → developer verification → app goes viral → market reaction (Nvidia fell ~17% on Jan 27).",
    results: "1.6M US downloads by Jan 25 (reported). Training-cost claims are disputed.",
    scores: {
      attention: { level: "high", confidence: "high", why: "Dominated tech and financial news." },
      adoption: { level: "high", confidence: "medium", why: "Chart-topping downloads; long-term usage unclear." },
      durability: { level: "medium", confidence: "medium", why: "Shifted price and openness expectations across the market." },
    },
    lesson: "Proof anyone can check (open weights, a paper) lets independent experts become the launch channel.",
    sources: ["https://www.macrumors.com/2025/01/27/deepseek-ai-app-top-app-store-ios/", "https://www.cbc.ca/lite/story/1.7442382"],
  },
  {
    name: "Manus",
    company: "Manus (Butterfly Effect)",
    date: "2025-03-05",
    launchType: "Founder demo video + invite-only beta",
    scale: "small startup",
    moment: "Co-founder's YouTube demo of a general agent completing real tasks; access by waitlist and invite codes only.",
    hook: "A general AI agent that actually does the work.",
    channels: "YouTube demo, X, invite codes, press.",
    sequence: "Demo video → invite scarcity (codes resold online) → funding round → public registration.",
    results: "Reported waitlist of 2 million within a week. Conversion and retention: unknown.",
    scores: {
      attention: { level: "high", confidence: "medium", why: "Global buzz within days." },
      adoption: { level: "medium", confidence: "low", why: "Waitlist size reported; usage not public." },
      durability: { level: "unknown", confidence: "low", why: "Not enough public evidence." },
    },
    lesson: "An unedited demo of real tasks is the launch; scarcity amplifies it but only proof keeps people.",
    sources: ["https://workos.com/blog/introducing-manus-the-general-ai-agent", "https://www.scmp.com/tech/tech-trends/article/3310122/chinas-manus-ai-offers-free-registration-after-fresh-funding-amid-ai-agent-competition"],
  },
  {
    name: "Lovable",
    company: "Lovable",
    date: "2024-11 (paid product) / rebrand announced Dec 2024",
    launchType: "Rebrand and relaunch after two failed launches",
    scale: "small startup",
    moment: "Relaunched as Lovable (from GPT Engineer) with a prepared Product Hunt launch and promo video.",
    hook: "Build a real app by describing it.",
    channels: "Product Hunt, X, user-built apps shared publicly, open-source community from GPT Engineer.",
    sequence: "Open-source awareness → two launches that didn't stick → new name and positioning → prepared relaunch → public ARR milestones as news.",
    results: "Lovable: $100M ARR eight months after its first $1M (Jul 2025), 2.3M+ active users.",
    scores: {
      attention: { level: "medium", confidence: "medium", why: "Strong in builder communities; mainstream mainly via milestones." },
      adoption: { level: "high", confidence: "high", why: "Company-disclosed ARR and users." },
      durability: { level: "high", confidence: "medium", why: "Growth continued after launch." },
    },
    lesson: "Positioning beats volume: the third launch worked once the name and promise matched what users felt.",
    sources: ["https://lovable.dev/blog/2025-01-28-lovables-two-failed-launches-and-what-we-got-wrong-about-plg", "https://techcrunch.com/2025/07/23/eight-months-in-swedish-unicorn-lovable-crosses-the-100m-arr-milestone"],
  },
  {
    name: "Perplexity Comet",
    company: "Perplexity",
    date: "2025-07-09",
    launchType: "New product gated to top tier + waitlist, later free",
    scale: "funded startup",
    moment: "AI browser launched to $200/month Max subscribers and a small set of waitlist invitees.",
    hook: "Browse at the speed of thought.",
    channels: "Blog, CEO posts on X, waitlist, press.",
    sequence: "Premium-only access → slow invite rollout → free for everyone (Oct 2).",
    results: "TechCrunch: \"millions\" joined the waitlist. Usage after the free launch: unknown.",
    scores: {
      attention: { level: "medium", confidence: "medium", why: "Solid tech coverage." },
      adoption: { level: "unknown", confidence: "low", why: "Only waitlist claims." },
      durability: { level: "unknown", confidence: "low", why: "Not enough public evidence." },
    },
    lesson: "Premium-first access can fund and test a product, but the bigger story is often the later move to free.",
    sources: ["https://perplexity.ai/hub/blog/introducing-comet", "https://techcrunch.com/2025/10/02/perplexitys-comet-ai-browser-now-free-max-users-get-new-background-assistant/"],
  },
  {
    name: "Llama 4",
    company: "Meta",
    date: "2025-04-05",
    launchType: "Open-weight model release",
    scale: "big tech",
    moment: "Weekend release with benchmark claims, including a leaderboard score from a customised experimental variant.",
    hook: "Open models that beat the leaders.",
    channels: "Blog, model cards, leaderboards, X.",
    sequence: "Release → developers find the leaderboard model differs from the public one → leaderboard publishes data and criticises Meta → public model ranks lower.",
    results: "Unmodified Maverick ranked below older rival models on LMArena (TechCrunch). Adoption: unknown.",
    scores: {
      attention: { level: "high", confidence: "medium", why: "Coverage dominated by the benchmark dispute." },
      adoption: { level: "unknown", confidence: "low", why: "No public data." },
      durability: { level: "low", confidence: "medium", why: "Trust damage outlived the launch." },
    },
    lesson: "Proof that can't be reproduced by users backfires; the developer audience will check.",
    flop: true,
    sources: ["https://techcrunch.com/2025/04/11/metas-vanilla-maverick-ai-model-ranks-below-rivals-on-a-popular-chat-benchmark", "https://techcrunch.com/2025/04/06/metas-benchmarks-for-its-new-ai-models-are-a-bit-misleading/"],
  },
  {
    name: "Friend pendant subway campaign",
    company: "Friend",
    date: "2025-09-25",
    launchType: "Out-of-home blitz for a consumer AI device",
    scale: "small startup",
    moment: "Over $1M of New York subway ads (11,000 car cards, 1,000 platform posters) for a $129 AI companion pendant.",
    hook: "An AI friend who's always with you.",
    channels: "Subway out-of-home, then press and social coverage of the backlash.",
    sequence: "Ad blitz → widespread defacement (\"AI is not your friend\") → founder calls it entertaining → competitor parody.",
    results: "Founder claimed an uptick in sales and traffic (no figures). Sales: unknown.",
    scores: {
      attention: { level: "high", confidence: "high", why: "National coverage, mostly of the backlash." },
      adoption: { level: "unknown", confidence: "low", why: "Only the founder's unquantified claim." },
      durability: { level: "low", confidence: "medium", why: "Became shorthand for backlash against AI." },
    },
    lesson: "Attention isn't approval: a message that suggests AI replaces people invites people to push back.",
    flop: true,
    sources: ["https://futurism.com/artificial-intelligence/million-dollar-ai-campaign-defaced", "https://fortune.com/2025/10/01/who-is-avi-schiffmann-friend-ai-pendant-necklace/"],
  },
];

/** What the highest-scoring launches had in common: the grading criteria for every plan. */
export const QUALITY_BAR = [
  { key: "launchMoment", label: "One clear launch moment", test: "A single, nameable moment (event, livestream, drop, pledge) that the whole sequence builds to." },
  { key: "dayOneProof", label: "Day-one proof", test: "On launch day, a reader can check the claim themselves: a demo, open results, real outputs, a pledge they can hold you to. Nothing that can't be reproduced." },
  { key: "demo", label: "The product is the demo", test: "The hero asset shows the product doing the real job (or what people make with it), not a description of it." },
  { key: "sequencing", label: "Sequencing", test: "Clear steps before and after launch day (preview → moment → widening access or follow-up news), each step its own reason to talk." },
  { key: "scaleMatch", label: "Match to company scale", test: "Format, budget and channels fit who is launching: lab-scale moments for labs, scrappy proof for startups." },
  { key: "specificity", label: "Specific to this product", test: "Every tactic fails the swap test: it would not work with any other SaaS product's name in it." },
  { key: "originality", label: "Original", test: "No hook, name, mechanic or stunt is borrowed from a past launch; only the underlying principle is." },
] as const;

/** Compact text for the system prompt. Not a source list: no handles, no URLs. */
export function renderLaunchLibrary(): string {
  const s = (x: Score) => `${x.level} (${x.confidence} confidence)`;
  const entries = LAUNCH_LIBRARY.map(
    (l, i) =>
      `${i + 1}. ${l.name} — ${l.company}, ${l.date}${l.flop ? " [FLOP]" : ""}\n` +
      `   Type: ${l.launchType}. Scale: ${l.scale}.\n` +
      `   Moment: ${l.moment}\n   Hook: ${l.hook}\n   Channels: ${l.channels}\n   Sequence: ${l.sequence}\n   Public results: ${l.results}\n` +
      `   Scores — Attention ${s(l.scores.attention)}; Adoption ${s(l.scores.adoption)}; Durability ${s(l.scores.durability)}.\n` +
      `   Lesson: ${l.lesson}`,
  ).join("\n");
  const bar = QUALITY_BAR.map((q) => `- ${q.key} — ${q.label}: ${q.test}`).join("\n");
  return `${entries}\n\nWhat the top-scoring launches had in common (the quality bar):\n${bar}`;
}
