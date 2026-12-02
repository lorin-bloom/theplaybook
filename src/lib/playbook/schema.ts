/**
 * The GTM Playbook: one structured report with seven sections, written in a
 * single model call. Every section has a one-line headline for the board view
 * plus compact detail for the expanders (so expanding costs nothing).
 *
 * Citation fields (sourceRefs / exampleRef / inspirationRef / sourceRef) may
 * only contain handles from the research pack ("S1"…); unknown handles are
 * stripped after generation, so links are always real.
 */
import { z } from "zod";

// Tolerant parsing: unexpected enum values fall back to safe defaults instead of failing the playbook.
export const ClaimStatus = z.enum(["verified", "supported", "hypothesis"]).catch("hypothesis");
export const Claim = z.object({ text: z.string(), status: ClaimStatus, sourceRefs: z.array(z.string()) });
export type Claim = z.infer<typeof Claim>;

/** One honest line per idea: the biggest risk and the earliest signal it's working. */
export const IdeaCheck = z.object({ risk: z.string(), signal: z.string() });
// New fields are optional: playbooks saved before v11 don't have them and must still render.
const check = IdeaCheck.nullish().catch(null);

export const MockKind = z.enum(["social_post", "short_video", "long_video", "email", "article", "event", "podcast", "ad"]).catch("social_post");

export const PlaybookReport = z.object({
  productName: z.string(),
  oneLiner: z.string(),
  opportunity: z.object({
    headline: z.string(),
    audience: z.string(),
    problem: z.string(),
    whyNow: z.string(),
    rationale: z.array(z.string()),
    evidence: z.array(Claim),
  }),
  positioning: z.object({
    valueProposition: z.string(),
    differentiator: z.string(),
    pillars: z.array(z.object({ name: z.string(), line: z.string() })),
    proof: z.array(Claim),
  }),
  bigIdea: z.object({
    campaignName: z.string(),
    hook: z.string(),
    concept: z.string(),
    visualDirection: z.string(),
    example: z.object({ format: z.string(), headline: z.string(), body: z.string(), cta: z.string() }),
    whyItWorks: z.string(),
    steps: z.array(z.string()),
    inspirationRef: z.string().nullable().catch(null),
    inspirationNote: z.string(),
    /** What competitors leave open; the idea is built on it. */
    gap: Claim.nullish().catch(null),
    alternatives: z.object({ focused: z.string(), ambitious: z.string(), whyThisWins: z.string() }).nullish().catch(null),
    check,
  }),
  channels: z.array(
    z.object({
      platform: z.string(),
      role: z.string(),
      tactic: z.string(),
      format: z.string(),
      audience: z.string(),
      cadence: z.string(),
      kpi: z.string(),
      mock: z.object({ kind: MockKind, headline: z.string(), body: z.string() }),
      exampleRef: z.string().nullable().catch(null),
      exampleNote: z.string(),
      steps: z.array(z.string()),
      check,
    }),
  ),
  collaborators: z.array(
    z.object({
      name: z.string(),
      type: z.enum(["partner", "creator", "community", "media"]).catch("partner"),
      why: z.string(),
      activation: z.string(),
      sourceRefs: z.array(z.string()),
    }),
  ),
  story: z.object({
    angle: z.string(),
    whyInteresting: z.string(),
    sampleHeadline: z.string(),
    opportunities: z.array(z.object({ outlet: z.string(), why: z.string(), sourceRef: z.string().nullable().catch(null) })),
    risks: z.array(z.string()),
    evidence: z.array(Claim),
    check,
  }),
  /** The launch moment, planned as if the product hasn't launched yet. Older playbooks have none. */
  launch: z
    .object({
      moment: z.string(),
      when: z.string(),
      hype: z.array(z.object({ when: z.string(), move: z.string() })),
      post: z.string(),
      check,
    })
    .nullable()
    .catch(null),
  gamePlan: z.object({
    actions: z.array(z.object({ action: z.string(), why: z.string() })),
    timeline: z.array(z.object({ when: z.string(), focus: z.string() })),
    kpis: z.array(z.object({ name: z.string(), target: z.string() })),
  }),
  /** Co-marketing only: why the two brands belong together and the ask. */
  pairing: z
    .object({ partner: z.string(), fit: z.string(), weBring: z.string(), theyBring: z.string(), ask: z.string() })
    .nullish()
    .catch(null),
  /** Launch-day tracks for developer and enterprise audiences; empty when neither applies. */
  tracks: z
    .array(z.object({ audience: z.enum(["developers", "enterprise"]).catch("developers"), docs: z.string(), demo: z.string(), proof: z.string() }))
    .nullish()
    .catch(null),
  assumptions: z.array(z.string()),
  /** The model's own grade of the final plan against the launch-library quality bar. Stored, never shown. */
  qualityCheck: z
    .array(z.object({ criterion: z.string(), grade: z.enum(["strong", "ok", "weak"]).catch("ok"), fix: z.string() }))
    .nullish()
    .catch(null),
});
export type PlaybookReport = z.infer<typeof PlaybookReport>;

/** The product's own name, without a partner the model may have appended ("Oatly x IKEA" → "Oatly"). */
export function productOnly(r: Pick<PlaybookReport, "productName" | "pairing">): string {
  if (!r.pairing) return r.productName;
  const partner = r.pairing.partner.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return r.productName.replace(new RegExp(`\\s*(x|×|\\+|&|and|with)\\s*${partner}\\s*$`, "i"), "").trim() || r.productName;
}

export const PlaybookInputs = z.object({
  product: z.string().trim().min(2, "Tell us what you’re marketing.").max(120),
  about: z.string().trim().max(3000).default(""),
  audience: z.string().trim().max(300).default(""),
  goal: z.string().trim().max(300).default(""),
  /** Optional partner brand: turns the plan into a co-marketing launch. */
  partner: z.string().trim().max(120).optional(),
  /** "best" opts in to the slower, deeper (and costlier) strategy pass. */
  tier: z.enum(["standard", "best"]).catch("standard").optional(),
});
export const tierOf = (i: Pick<PlaybookInputs, "tier">) => (i.tier === "best" ? "best" : "standard");
export type PlaybookInputs = z.infer<typeof PlaybookInputs>;

export type PlaybookSource = {
  ref: string;
  title: string;
  url: string | null;
  publisher: string | null;
  publishedAt: string | null;
  excerpt: string;
  origin: "public" | "upload" | "example";
  topic: string;
  /** The page is about the product or its brand family (facts only; never shown in Story). */
  aboutProduct?: boolean;
};
