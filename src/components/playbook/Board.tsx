"use client";
/**
 * The plan, presented like an agency campaign pitch: a cover with contents,
 * then numbered chapters on alternating surfaces so each reads as its own
 * page. Native <details> expanders hold the reasoning (they print open).
 * Older playbooks lack some fields; every newer block is optional.
 */
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Download, Link2, Plus, Printer } from "lucide-react";
import { productOnly, type Claim, type PlaybookReport, type PlaybookSource } from "@/lib/playbook/schema";
import { EVIDENCE_LABELS, TAGLINE } from "@/lib/playbook/tagline";
import { cx } from "@/components/ui";
import { Wordmark } from "./Wordmark";
import { LinkPreview, MockCreative } from "./mocks";

type Props = { id: string; report: PlaybookReport; sources: PlaybookSource[]; thumbnails: Record<string, string>; isExample: boolean; mode: string; tier?: string };
type Tone = "paper" | "panel" | "night";
type IdeaCheck = { risk: string; signal: string } | null | undefined;

export function Board({ id, report: r, sources, thumbnails, isExample, mode, tier }: Props) {
  const byRef = new Map(sources.map((s) => [s.ref, s]));
  const src = (ref: string | null | undefined) => (ref ? byRef.get(ref) : undefined);
  const hasTracks = Boolean(r.tracks?.length);
  const name = productOnly(r);

  const chapters: [string, string][] = [
    ["brief", "The brief"],
    ...(r.pairing ? ([["pairing", "The pairing"]] as [string, string][]) : []),
    ["messaging", "Messaging"],
    ["campaign", "The campaign"],
    ...(r.launch ? ([["launch", "Launch moment"]] as [string, string][]) : []),
    ["activations", "Activations"],
    ...(hasTracks ? ([["tracks", "Launch-day tracks"]] as [string, string][]) : []),
    ["partners", "Partners & talent"],
    ["press", "Earned media"],
    ["plan", "Plan & KPIs"],
  ];
  const idx = (cid: string) => chapters.findIndex(([c]) => c === cid);
  // The campaign and the plan are dark "feature" pages; the rest alternate so no two neighbours match.
  const tone = (cid: string): Tone => (cid === "campaign" || cid === "plan" ? "night" : idx(cid) % 2 ? "panel" : "paper");
  const ch = (cid: string) => ({ id: cid, n: idx(cid) + 1, label: chapters[idx(cid)][1], tone: tone(cid) });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Toolbar id={id} chapters={chapters} />
      <main>
        {/* Cover */}
        <header className="bg-night text-paper">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
              <span>{r.pairing ? "Co-marketing pitch" : "Launch pitch"}</span>
              {tier === "best" && <span className="rounded-full border border-teal-bright/40 px-2 py-0.5 text-teal-bright">Best pass</span>}
              {isExample && <span className="rounded-full border border-white/20 px-2 py-0.5">Concept demo</span>}
              {mode === "mock" && <span className="rounded-full border border-white/20 px-2 py-0.5">Dev placeholder</span>}
            </div>
            <h1 className="rise mt-6 max-w-[16ch] break-words font-serif text-[3.2rem] leading-[0.92] tracking-[-0.04em] sm:text-[5.5rem]">
              {name}
              {r.pairing && (
                <>
                  <span className="mx-3 font-normal italic text-teal-bright">×</span>
                  {r.pairing.partner}
                </>
              )}
            </h1>
            <p className="mt-6 max-w-[50ch] text-[18px] leading-snug text-white/70">{r.oneLiner}</p>
            {isExample && <p className="mt-3 text-[13px] text-white/45">Built from public sources. Independent, not affiliated with OpenAI.</p>}
            <p className="mt-10 max-w-[64ch] border-l-2 border-teal-bright pl-4 text-[13.5px] leading-snug text-white/55">{TAGLINE}</p>

            <nav aria-label="Contents" className="no-print mt-14 grid overflow-hidden rounded-xl border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5">
              {chapters.map(([cid, label], i) => (
                <a key={cid} href={`#${cid}`} className="group border-b border-r border-white/10 bg-night px-4 py-3.5 transition hover:bg-night-2">
                  <span className="font-mono text-[11px] text-teal-bright">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block text-[14px] text-white/80 transition group-hover:text-white">{label}</span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        {/* The brief */}
        <Chapter {...ch("brief")} question="Where should we focus, and why?">
          <p className="max-w-[30ch] text-balance font-serif text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.75rem]">{r.opportunity.headline}</p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <Fact label="Who">{r.opportunity.audience}</Fact>
            <Fact label="Their problem">{r.opportunity.problem}</Fact>
            <Fact label="Why now">{r.opportunity.whyNow}</Fact>
          </dl>
          <More>
            <Bullets items={r.opportunity.rationale} />
            <Evidence claims={r.opportunity.evidence} byRef={byRef} />
          </More>
        </Chapter>

        {/* The pairing (co-marketing only) */}
        {r.pairing && (
          <Chapter {...ch("pairing")} question="Why these two brands belong together">
            <p className="font-serif text-[2.4rem] leading-none tracking-[-0.03em] sm:text-6xl">
              {name} <span className="italic text-teal">×</span> {r.pairing.partner}
            </p>
            <p className="mt-6 max-w-[56ch] text-[19px] leading-snug text-ink/80">{r.pairing.fit}</p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Card label="We bring">{r.pairing.weBring}</Card>
              <Card label="They bring">{r.pairing.theyBring}</Card>
              <Card label="The ask" accent>{r.pairing.ask}</Card>
            </div>
            <p className="mt-4 text-[12.5px] text-muted">A proposal to put to {r.pairing.partner}, not an agreed partnership.</p>
          </Chapter>
        )}

        {/* Messaging */}
        <Chapter {...ch("messaging")} question="What do we say, and what can only we say?">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <p className="text-balance font-serif text-[2.4rem] italic leading-[1.05] tracking-[-0.025em] sm:text-[3.4rem]">
              <span className="text-teal">“</span>
              {r.positioning.valueProposition}
              <span className="text-teal">”</span>
            </p>
            <div className="self-end border-l-2 border-teal pl-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Only we</div>
              <p className="mt-2 text-[16px] leading-snug">{r.positioning.differentiator}</p>
            </div>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-3">
            {r.positioning.pillars.slice(0, 3).map((p, i) => (
              <li key={i} className="rounded-xl border border-line bg-panel p-5">
                <span className="font-mono text-[11px] text-teal">Pillar {i + 1}</span>
                <div className="mt-4 font-serif text-xl leading-tight">{p.name}</div>
                <p className="mt-1.5 text-[14.5px] leading-snug text-ink/70">{p.line}</p>
              </li>
            ))}
          </ol>
          <More>
            <Evidence claims={r.positioning.proof} byRef={byRef} />
          </More>
        </Chapter>

        {/* The campaign */}
        <Chapter {...ch("campaign")} question="The idea we’d pitch">
          <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-bright/15 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-teal-bright">Recommended route</span>
              <p className="mt-5 text-balance font-serif text-[3rem] leading-[0.95] tracking-[-0.035em] sm:text-[4.5rem]">{r.bigIdea.campaignName}</p>
              <p className="mt-5 max-w-[32ch] text-[21px] leading-snug text-white/80">{r.bigIdea.hook}</p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <Fact dark label="The idea">{r.bigIdea.concept}</Fact>
                <Fact dark label="Look & feel">{r.bigIdea.visualDirection}</Fact>
              </div>
            </div>
            <KeyVisual example={r.bigIdea.example} brand={r.pairing ? `${name} × ${r.pairing.partner}` : name} />
          </div>

          {r.bigIdea.gap && (
            <div className="mt-12 max-w-[66ch] rounded-xl border border-white/10 bg-night-2 p-5">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">The opening competitors leave</div>
              <Evidence claims={[r.bigIdea.gap]} byRef={byRef} dark bare large />
            </div>
          )}

          {r.bigIdea.alternatives && (
            <div className="mt-12">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Routes we considered</div>
              <div className="grid gap-3 md:grid-cols-3">
                <Route letter="A" title="Recommended" winner>
                  <span className="font-serif text-xl leading-tight text-white">{r.bigIdea.campaignName}.</span> {r.bigIdea.hook}
                </Route>
                <Route letter="B" title="More focused">{r.bigIdea.alternatives.focused}</Route>
                <Route letter="C" title="More ambitious">{r.bigIdea.alternatives.ambitious}</Route>
              </div>
              <p className="mt-5 max-w-[66ch] text-[15.5px] leading-snug text-white/80">
                <span className="font-medium text-teal-bright">Why route A wins. </span>
                {r.bigIdea.alternatives.whyThisWins}
              </p>
            </div>
          )}
          <Checks check={r.bigIdea.check} dark />
          <More dark>
            <Fact dark label="Why it works">{r.bigIdea.whyItWorks}</Fact>
            {src(r.bigIdea.inspirationRef)?.url && (
              <div className="max-w-sm">
                <LinkPreview url={src(r.bigIdea.inspirationRef)!.url!} title={src(r.bigIdea.inspirationRef)!.title} thumb={thumbnails[src(r.bigIdea.inspirationRef)!.url!]} label="Inspiration" />
                <p className="mt-1.5 text-[13px] text-white/60">{r.bigIdea.inspirationNote}</p>
              </div>
            )}
            <Steps items={r.bigIdea.steps} />
          </More>
        </Chapter>

        {/* Launch moment */}
        {r.launch && (
          <Chapter {...ch("launch")} question="The day everything builds to">
            <div className="grid gap-12 lg:grid-cols-[1fr_21rem]">
              <div>
                <span className="font-mono text-[12px] text-teal">{r.launch.when}</span>
                <p className="mt-2 max-w-[30ch] text-balance font-serif text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">{r.launch.moment}</p>
                <Timeline className="mt-10" items={r.launch.hype.slice(0, 3).map((h) => [h.when, h.move])} />
                <Checks check={r.launch.check} />
              </div>
              <div className="self-start rounded-2xl border border-line bg-panel p-5 shadow-[0_20px_50px_-35px_rgba(17,19,22,0.4)]">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-paper">{name.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate text-sm font-semibold">{name}</div>
                    <div className="text-xs text-muted">Launch-day post</div>
                  </div>
                </div>
                <p className="mt-4 whitespace-pre-line text-[15px] leading-snug">{r.launch.post}</p>
              </div>
            </div>
          </Chapter>
        )}

        {/* Activations */}
        <Chapter {...ch("activations")} question="Where we show up, and exactly what we do there">
          <div className="grid gap-4 md:grid-cols-3">
            {r.channels.slice(0, 3).map((c, i) => {
              const ex = src(c.exampleRef);
              return (
                <article key={i} className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] text-teal">Channel {String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate text-[12px] text-muted">{c.cadence}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-[1.65rem] leading-tight tracking-[-0.015em]">{c.platform}</h3>
                  <p className="mt-1 text-[13px] text-muted">{c.role}</p>
                  <p className="mb-5 mt-3 text-[15px] leading-snug">{c.tactic}</p>
                  <div className="mt-auto">
                    <MockCreative mock={c.mock} brand={name} platform={c.platform} />
                    <Checks check={c.check} compact />
                    <details className="group mt-3">
                      <Summary open="How to run it" />
                      <div className="mt-3 space-y-3 text-sm">
                        <p className="text-[13px] text-muted">{c.format}. For {c.audience}.</p>
                        <Steps items={c.steps} />
                        <p className="text-[13px] text-muted">Measure: {c.kpi}</p>
                        {ex?.url && (
                          <div>
                            <LinkPreview url={ex.url} title={ex.title} thumb={thumbnails[ex.url]} />
                            <p className="mt-1.5 text-[13px] text-muted">{c.exampleNote}</p>
                          </div>
                        )}
                      </div>
                    </details>
                  </div>
                </article>
              );
            })}
          </div>
        </Chapter>

        {/* Developer / enterprise tracks */}
        {hasTracks && (
          <Chapter {...ch("tracks")} question="What wins developers and enterprise buyers on launch day">
            <div className={cx("grid gap-4", r.tracks!.length > 1 && "lg:grid-cols-2")}>
              {r.tracks!.slice(0, 2).map((t, i) => (
                <div key={i} className="rounded-2xl border border-line bg-panel p-6">
                  <h3 className="font-serif text-2xl capitalize">{t.audience}</h3>
                  <dl className="mt-5 divide-y divide-line">
                    {(
                      [
                        ["Docs", t.docs],
                        ["Demo", t.demo],
                        ["Customer proof", t.proof],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{k}</dt>
                        <dd className="text-[14.5px] leading-snug">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Chapter>
        )}

        {/* Partners & talent */}
        <Chapter {...ch("partners")} question="Who could make this bigger, and what we’d ask">
          <div className="grid gap-4 md:grid-cols-3">
            {r.collaborators.slice(0, 3).map((c, i) => {
              const s = src(c.sourceRefs[0]);
              return (
                <article key={i} className="flex flex-col rounded-2xl border border-line bg-panel p-5">
                  <span className="self-start rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-medium capitalize text-ink/70">{c.type}</span>
                  <h3 className="mt-5 font-serif text-2xl leading-tight">{c.name}</h3>
                  <p className="mt-2 text-[14px] leading-snug text-muted">{c.why}</p>
                  <div className="mt-5 border-t border-line pt-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal">The ask</div>
                    <p className="mt-1.5 text-[14.5px] leading-snug">{c.activation}</p>
                  </div>
                  {s?.url && (
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="mt-auto inline-flex items-center gap-1 pt-4 text-[12.5px] font-medium text-teal-deep underline-offset-4 hover:underline">
                      {new URL(s.url).hostname.replace(/^www\./, "")} <ArrowUpRight className="size-3" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </Chapter>

        {/* Earned media */}
        <Chapter {...ch("press")} question="Why anyone would write about this">
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-10">
            <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>The headline we want</span>
              <span className="hidden sm:inline">Page one</span>
            </div>
            <p className="mt-6 max-w-[24ch] text-balance font-serif text-[2.2rem] leading-[1.02] tracking-[-0.025em] sm:text-[3.4rem]">{r.story.sampleHeadline}</p>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-snug text-ink/75">{r.story.angle}</p>
          </div>
          {r.story.opportunities.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[14px]">
              <span className="mr-1 text-muted">Pitch to</span>
              {r.story.opportunities.slice(0, 3).map((o, i) => {
                const s = src(o.sourceRef);
                const cls = "inline-flex items-center gap-1 rounded-full border border-line bg-panel px-3 py-1.5 font-medium";
                return s?.url ? (
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer nofollow" title={o.why} className={cx(cls, "transition hover:border-teal hover:text-teal-deep")}>
                    {o.outlet} <ArrowUpRight className="size-3.5" />
                  </a>
                ) : (
                  <span key={i} title={o.why} className={cls}>{o.outlet}</span>
                );
              })}
            </div>
          )}
          <Checks check={r.story.check} />
          <More>
            <Fact label="Why people will care">{r.story.whyInteresting}</Fact>
            {r.story.risks.length > 0 && <Fact label="Watch out for"><Bullets items={r.story.risks} /></Fact>}
            <Evidence claims={r.story.evidence} byRef={byRef} />
          </More>
        </Chapter>

        {/* Plan & KPIs */}
        <Chapter {...ch("plan")} question="What we do next, and how we’ll know it worked">
          <div className="grid gap-4 sm:grid-cols-3">
            {r.gamePlan.kpis.slice(0, 3).map((k, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-night-2 p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">KPI {i + 1}</div>
                <div className="mt-6 font-serif text-[1.65rem] leading-[1.1] tracking-[-0.015em] text-teal-bright">{k.target}</div>
                <div className="mt-2 text-[14px] leading-snug text-white/75">{k.name}</div>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Do next</div>
              <ol className="space-y-4">
                {r.gamePlan.actions.slice(0, 3).map((a, i) => (
                  <li key={i} className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className="font-serif text-2xl leading-none text-teal-bright">{i + 1}</span>
                    <div>
                      <div className="text-[16px] leading-snug">{a.action}</div>
                      <div className="mt-0.5 text-[13.5px] text-white/55">{a.why}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Timeline</div>
              <Timeline dark items={r.gamePlan.timeline.slice(0, 3).map((t) => [t.when, t.focus])} />
            </div>
          </div>
        </Chapter>
      </main>
      <Footer sources={sources} assumptions={r.assumptions} isExample={isExample} />
    </div>
  );
}

// ---------------------------------------------------------------- pieces

/** A numbered chapter on its own surface: the page-like unit of the pitch. */
function Chapter({ id, n, label, tone, question, children }: { id: string; n: number; label: string; tone: Tone; question: string; children: ReactNode }) {
  const dark = tone === "night";
  return (
    <section id={id} className={cx("scroll-mt-14 border-t", dark ? "border-white/10 bg-night text-paper" : tone === "panel" ? "border-line bg-panel" : "border-line bg-paper")}>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-16">
        <header className="mb-10 flex items-end gap-5 lg:mb-14">
          <span className={cx("font-serif text-[3.25rem] leading-[0.8] tabular-nums tracking-[-0.04em] sm:text-[4.5rem]", dark ? "text-teal-bright" : "text-teal")}>{String(n).padStart(2, "0")}</span>
          <div>
            <h2 className="font-serif text-[1.6rem] leading-tight tracking-[-0.015em] sm:text-[2rem]">{label}</h2>
            <p className={cx("mt-0.5 text-[13.5px]", dark ? "text-white/50" : "text-muted")}>{question}</p>
          </div>
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Steps along a rail: horizontal on wide screens, vertical on phones. The last stop is the finish. */
function Timeline({ items, dark, className }: { items: [string, string][]; dark?: boolean; className?: string }) {
  return (
    <ol className={cx("relative grid gap-6 md:gap-4", items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2", className)}>
      <span aria-hidden className={cx("absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px md:left-0 md:top-[5px] md:h-px md:w-full", dark ? "bg-white/15" : "bg-ink/15")} />
      {items.map(([when, what], i) => {
        const last = i === items.length - 1;
        return (
          <li key={i} className="relative pl-7 md:pl-0 md:pt-7">
            <span className={cx("absolute left-0 top-1 size-[11px] rounded-full border-2 md:top-0", last ? (dark ? "border-teal-bright bg-teal-bright" : "border-teal bg-teal") : dark ? "border-white/40 bg-night" : "border-ink/30 bg-paper")} />
            <div className={cx("font-mono text-[12px]", last ? (dark ? "text-teal-bright" : "text-teal") : dark ? "text-white/50" : "text-muted")}>{when}</div>
            <div className="mt-1 text-[15px] leading-snug">{what}</div>
          </li>
        );
      })}
    </ol>
  );
}

/** One honest line per idea: the biggest risk (clay) and the earliest signal it's working (teal). */
function Checks({ check, dark, compact }: { check: IdeaCheck; dark?: boolean; compact?: boolean }) {
  if (!check) return null;
  const row = (dot: string, label: string, text: string) => (
    <div className="flex gap-2.5">
      <span className={cx("mt-[7px] size-1.5 shrink-0 rounded-full", dot)} />
      <p>
        <span className={dark ? "text-white/50" : "text-muted"}>{label} </span>
        {text}
      </p>
    </div>
  );
  return (
    <div className={cx("grid gap-1.5 text-[13px] leading-snug", compact ? "mt-3" : "mt-8 max-w-[70ch] gap-x-8 sm:grid-cols-2")}>
      {row("bg-clay", "Biggest risk", check.risk)}
      {row(dark ? "bg-teal-bright" : "bg-teal", "Early signal", check.signal)}
    </div>
  );
}

function Summary({ open, dark }: { open: string; dark?: boolean }) {
  return (
    <summary className={cx("inline-flex cursor-pointer list-none items-center gap-1.5 py-1 text-[13.5px] font-medium", dark ? "text-white/70 hover:text-white" : "text-teal-deep hover:text-ink")}>
      <Plus className="size-3.5 transition group-open:rotate-45" />
      <span className="group-open:hidden">{open}</span>
      <span className="hidden group-open:inline">Hide</span>
    </summary>
  );
}

function More({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <details className="group mt-8">
      <Summary open="Why this" dark={dark} />
      <div className={cx("mt-3 max-w-[70ch] space-y-5 border-l pl-5 text-sm", dark ? "border-white/20" : "border-ink/15")}>{children}</div>
    </details>
  );
}

function Fact({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={cx("border-t pt-3", dark ? "border-white/15" : "border-ink/15")}>
      <div className={cx("mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em]", dark ? "text-white/50" : "text-muted")}>{label}</div>
      <div className="text-[15px] leading-snug">{children}</div>
    </div>
  );
}

function Card({ label, accent, children }: { label: string; accent?: boolean; children: ReactNode }) {
  return (
    <div className={cx("rounded-2xl p-5", accent ? "bg-teal text-white" : "border border-line bg-panel")}>
      <div className={cx("font-mono text-[11px] uppercase tracking-[0.14em]", accent ? "text-white/70" : "text-muted")}>{label}</div>
      <p className="mt-4 text-[16px] leading-snug">{children}</p>
    </div>
  );
}

function Route({ letter, title, winner, children }: { letter: string; title: string; winner?: boolean; children: ReactNode }) {
  return (
    <div className={cx("rounded-xl p-5", winner ? "bg-teal-bright/10 ring-1 ring-teal-bright/50" : "bg-night-2 ring-1 ring-white/10")}>
      <div className="flex items-baseline justify-between">
        <span className={cx("font-serif text-3xl leading-none", winner ? "text-teal-bright" : "text-white/35")}>{letter}</span>
        <span className={cx("font-mono text-[10.5px] uppercase tracking-[0.14em]", winner ? "text-teal-bright" : "text-white/45")}>{title}</span>
      </div>
      <p className="mt-4 text-[14.5px] leading-snug text-white/75">{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return <ul className="space-y-1.5">{items.map((t, i) => <li key={i} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-50" /><span>{t}</span></li>)}</ul>;
}

function Steps({ items }: { items: string[] }) {
  return <ol className="space-y-1.5">{items.map((t, i) => <li key={i} className="flex gap-2"><span className="font-mono text-xs leading-5 opacity-60">{i + 1}.</span><span>{t}</span></li>)}</ol>;
}

function Evidence({ claims, byRef, dark, bare, large }: { claims: Claim[]; byRef: Map<string, PlaybookSource>; dark?: boolean; bare?: boolean; large?: boolean }) {
  if (!claims.length) return null;
  return (
    <div>
      {!bare && <div className={cx("mb-2 font-mono text-[11px] uppercase tracking-[0.14em]", dark ? "text-white/50" : "text-muted")}>Evidence</div>}
      <ul className="space-y-2">
        {claims.map((c, i) => {
          const label = c.status === "hypothesis" ? "Our view" : c.status === "verified" ? "Verified" : "Supported";
          return (
            <li key={i} className={cx("flex flex-wrap items-baseline gap-x-2 gap-y-1", large && "text-[17px] leading-snug")}>
              <span
                title={EVIDENCE_LABELS.find(([l]) => l === label)?.[1]}
                className={cx(
                  "shrink-0 rounded-full px-2 py-px text-[10.5px] font-medium",
                  c.status === "verified" ? "bg-teal text-white" : c.status === "supported" ? (dark ? "bg-teal-bright/20 text-teal-bright" : "bg-teal-soft text-teal-deep") : dark ? "text-white/70 ring-1 ring-white/25" : "text-ink/70 ring-1 ring-ink/20",
                )}
              >
                {label}
              </span>
              <span>{c.text}</span>
              {c.sourceRefs.map((ref) => {
                const s = byRef.get(ref);
                return s?.url ? (
                  <a key={ref} href={s.url} target="_blank" rel="noopener noreferrer nofollow" title={s.title} className={cx("font-mono text-[10.5px] underline underline-offset-2", dark ? "text-teal-bright" : "text-teal-deep")}>{ref}</a>
                ) : (
                  <span key={ref} title={s?.title} className="font-mono text-[10.5px] opacity-60">{ref}</span>
                );
              })}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The campaign's key visual, laid out like an agency comp. */
function KeyVisual({ example, brand }: { example: PlaybookReport["bigIdea"]["example"]; brand: string }) {
  return (
    <figure className="self-start">
      <div className="flex min-h-[26rem] flex-col rounded-2xl bg-paper p-7 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          <span className="truncate">{example.format}</span>
          <span className="shrink-0">Key visual</span>
        </div>
        <p className="mt-8 text-balance font-serif text-[2rem] leading-[1.02] tracking-[-0.02em]">{example.headline}</p>
        <p className="mt-4 text-[14px] leading-relaxed text-ink/70">{example.body}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-5">
          <span className="text-[12px] font-semibold">{brand}</span>
          <span className="rounded-full bg-teal px-3.5 py-1.5 text-[13px] font-medium text-white">{example.cta}</span>
        </div>
      </div>
      <figcaption className="mt-2 text-[12px] text-white/45">Illustrative comp, written from the plan.</figcaption>
    </figure>
  );
}

function Toolbar({ id, chapters }: { id: string; chapters: [string, string][] }) {
  const [copied, setCopied] = useState(false);
  const btn = "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13.5px] text-white/75 transition hover:bg-white/10 hover:text-white";
  return (
    <div className="no-print sticky top-0 z-30 border-b border-white/10 bg-night/90 text-paper backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/"><Wordmark tone="light" className="!text-lg" /></Link>
        <nav aria-label="Sections" className="hidden gap-3.5 whitespace-nowrap text-[12.5px] text-white/55 2xl:flex">
          {chapters.map(([href, label]) => <a key={href} href={`#${href}`} className="transition hover:text-white">{label}</a>)}
        </nav>
        <div className="flex items-center">
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className={btn}
          >
            {copied ? <Check className="size-4 text-teal-bright" /> : <Link2 className="size-4" />} {copied ? "Copied" : "Share"}
          </button>
          <button onClick={() => window.print()} aria-label="Save as PDF" title="Save as PDF" className={cx(btn, "max-sm:!hidden")}><Printer className="size-4" /></button>
          <a href={`/api/playbooks/${id}/markdown`} aria-label="Download Markdown" title="Download Markdown" className={cx(btn, "max-sm:!hidden")}><Download className="size-4" /></a>
          <Link href="/" className="ml-2 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-paper px-3 text-[13.5px] font-medium text-ink transition hover:bg-white"><Plus className="size-4" /> New pitch</Link>
        </div>
      </div>
    </div>
  );
}

function Footer({ sources, assumptions, isExample }: { sources: PlaybookSource[]; assumptions: string[]; isExample: boolean }) {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl space-y-4 px-5 py-12 text-sm text-muted sm:px-8">
        <p>{isExample ? "Concept demo curated from public sources." : "Written by AI from public research and what you shared. Check facts before you use them."}</p>
        <dl className="grid gap-2 text-[13px] sm:grid-cols-3">
          {EVIDENCE_LABELS.map(([l, d]) => (
            <div key={l}>
              <dt className="inline font-medium text-ink">{l}</dt> <dd className="inline">= {d}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[13px]">Targets and timings are hypotheses to test. “L-30” means 30 days before launch day.</p>
        {assumptions.length > 0 && (
          <details>
            <summary className="cursor-pointer hover:text-ink">Assumptions we made</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">{assumptions.map((a, i) => <li key={i}>{a}</li>)}</ul>
          </details>
        )}
        {sources.length > 0 && (
          <details>
            <summary className="cursor-pointer hover:text-ink">Based on {sources.length} sources</summary>
            <ol className="mt-2 grid gap-x-6 gap-y-1 md:grid-cols-2 [&>li]:min-w-0">
              {sources.map((s) => (
                <li key={s.ref} className="flex min-w-0 gap-2">
                  <span className="w-7 shrink-0 font-mono text-xs leading-5 text-teal">{s.ref}</span>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex min-w-0 items-center gap-1 truncate hover:text-ink">
                      <span className="truncate">{s.title}</span> <ArrowUpRight className="size-3 shrink-0" />
                    </a>
                  ) : (
                    <span className="truncate">{s.title} (your document)</span>
                  )}
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>
    </footer>
  );
}
