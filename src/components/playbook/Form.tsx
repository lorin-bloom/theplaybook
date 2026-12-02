"use client";
/**
 * The brand-pairing composer: your product × an optional partner brand, who
 * it's for and the goal, optional context and documents, and an opt-in
 * "Best" pass. Posts the same multipart form the API has always taken.
 */
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Loader2, Paperclip, X } from "lucide-react";
import { cx } from "@/components/ui";

const QUICK_STARTS: { product: string; partner?: string; audience: string; goal: string }[] = [
  { product: "Duolingo Max", partner: "Spotify", audience: "Adults learning a language for travel", goal: "Grow paid subscriptions" },
  { product: "Linear", audience: "Engineering and product teams at startups", goal: "Win teams moving off Jira" },
  { product: "Oatly", partner: "IKEA", audience: "Young urban households", goal: "Make plant milk the default at home" },
  { product: "Claude Code", audience: "Professional developers", goal: "Grow paid team adoption" },
];

export function PlaybookForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [product, setProduct] = useState("");
  const [partner, setPartner] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("");
  const [tier, setTier] = useState<"standard" | "best">("standard");
  const [more, setMore] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const productRef = useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    if (files.reduce((n, f) => n + f.size, 0) > 4 * 1024 * 1024) {
      setError("Attachments must be under 4 MB in total.");
      setBusy(false);
      return;
    }
    const fd = new FormData(e.currentTarget);
    fd.delete("files");
    files.forEach((f) => fd.append("files", f));
    try {
      const res = await fetch("/api/playbooks", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      router.push(`/p/${data.id}`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const paired = partner.trim().length > 0;

  return (
    <div>
      <form onSubmit={submit} className="rise overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_1px_0_rgba(0,0,0,0.04),0_30px_70px_-40px_rgba(17,19,22,0.35)]">
        {/* The pairing */}
        <div className="grid items-stretch gap-3 p-3 md:grid-cols-[1fr_auto_1fr]">
          <BrandTile label="Your product" hint="Required" htmlFor="f-product">
            <input
              id="f-product"
              ref={productRef}
              name="product"
              required
              minLength={2}
              maxLength={120}
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              autoComplete="off"
              className="w-full bg-transparent font-serif text-[2rem] leading-tight tracking-[-0.02em] text-ink outline-none placeholder:text-ink/25 sm:text-[2.4rem]"
              placeholder="Your product"
            />
          </BrandTile>
          <div className="relative z-10 -my-7 flex items-center justify-center md:my-0 md:px-1" aria-hidden>
            <span className={cx("flex size-12 items-center justify-center rounded-full border font-serif text-2xl transition duration-300", paired ? "rotate-90 border-teal bg-teal text-white" : "border-line bg-panel text-ink/40")}>×</span>
          </div>
          <BrandTile label="Pair with a brand" hint="Optional" htmlFor="f-partner">
            <input
              id="f-partner"
              name="partner"
              maxLength={120}
              value={partner}
              onChange={(e) => setPartner(e.target.value)}
              autoComplete="off"
              className="w-full bg-transparent font-serif text-[2rem] leading-tight tracking-[-0.02em] text-ink outline-none placeholder:text-ink/25 sm:text-[2.4rem]"
              placeholder="A partner brand"
            />
            <p className="mt-1 text-[12.5px] text-muted">{paired ? "We’ll pitch a co-marketing launch." : "Leave empty for a solo launch."}</p>
          </BrandTile>
        </div>

        {/* Audience and goal */}
        <div className="grid border-t border-line sm:grid-cols-2 sm:divide-x sm:divide-line">
          <Line label="For" htmlFor="f-audience">
            <input id="f-audience" name="audience" maxLength={300} value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink/35" placeholder="Who it’s for — e.g. B2B sales teams" />
          </Line>
          <Line label="Goal" htmlFor="f-goal">
            <input id="f-goal" name="goal" maxLength={300} value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink/35" placeholder="e.g. 1,000 sign-ups in 90 days" />
          </Line>
        </div>

        {/* Optional context */}
        <div className="border-t border-line">
          <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="flex w-full items-center justify-between px-5 py-3.5 text-left text-[13.5px] text-muted transition hover:text-ink">
            <span>Add context or documents <span className="text-ink/35">· optional</span></span>
            <ChevronDown className={cx("size-4 transition", more && "rotate-180")} />
          </button>
          <div className={cx("grid transition-all duration-300", more ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden">
              <div className="space-y-3 px-5 pb-5">
                <textarea name="about" maxLength={3000} rows={3} className="block w-full resize-none rounded-lg border border-line bg-paper px-3.5 py-3 text-[15px] leading-snug outline-none transition placeholder:text-ink/35 focus:border-teal" placeholder="What it does, what makes it different, anything we should know." />
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={files.length >= 3} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13px] text-ink/80 transition hover:border-ink/30 disabled:opacity-40">
                    <Paperclip className="size-3.5" /> Attach documents
                  </button>
                  {files.map((f, i) => (
                    <span key={i} className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-stone px-3 py-1.5 text-xs">
                      <span className="truncate">{f.name}</span>
                      <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}><X className="size-3" /></button>
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted">PDF, Word, text or CSV, up to 3 files and 4 MB in total. Read once to write your plan, never stored.</p>
                <input
                  ref={fileRef}
                  name="files"
                  type="file"
                  multiple
                  accept=".pdf,.docx,.txt,.md,.csv"
                  className="sr-only"
                  tabIndex={-1}
                  onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, 3))}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Depth + submit */}
        <div className="flex flex-col gap-4 border-t border-line bg-paper/60 p-3 sm:flex-row sm:items-center sm:justify-between">
          <fieldset className="grid grid-cols-2 gap-1 rounded-xl bg-stone p-1 sm:w-[25rem]">
            <legend className="sr-only">How deep should we go?</legend>
            {(
              [
                ["standard", "Standard", "Ready in about a minute"],
                ["best", "Best", "Deeper strategy pass, ~2 min"],
              ] as const
            ).map(([value, label, help]) => (
              <label key={value} className={cx("cursor-pointer rounded-lg px-3.5 py-2 transition", tier === value ? "bg-panel shadow-sm" : "hover:bg-panel/50")}>
                <input type="radio" name="tier" value={value} checked={tier === value} onChange={() => setTier(value)} className="sr-only" />
                <span className="flex items-center gap-1.5 text-[13.5px] font-medium">
                  {label}
                  {value === "best" && <span className="rounded-full bg-teal-soft px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-teal-deep">Opt in</span>}
                </span>
                <span className="block text-[11.5px] leading-tight text-muted">{help}</span>
              </label>
            ))}
          </fieldset>
          <button disabled={busy} className="group inline-flex h-[3.25rem] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-ink px-6 text-[15px] font-medium text-paper transition hover:bg-teal-deep active:translate-y-px disabled:opacity-70">
            {busy && <Loader2 className="size-4 animate-spin" />}
            {busy ? "Starting…" : paired ? "Draft the co-marketing pitch" : "Draft the launch pitch"}
            {!busy && <ArrowRight className="size-4 text-teal-bright transition group-hover:translate-x-1" />}
          </button>
        </div>
        {error && <p className="border-t border-clay/20 bg-clay-soft px-5 py-3 text-sm text-clay" role="alert">{error}</p>}
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
        <span className="text-muted">Try a pairing</span>
        {QUICK_STARTS.map((q) => (
          <button
            key={q.product}
            type="button"
            aria-label={q.partner ? `Try ${q.product} paired with ${q.partner}` : `Try ${q.product}`}
            onClick={() => {
              setProduct(q.product);
              setPartner(q.partner ?? "");
              setAudience(q.audience);
              setGoal(q.goal);
              productRef.current?.focus();
            }}
            className="rounded-full border border-line bg-panel px-3 py-1 text-ink/80 transition hover:border-teal hover:text-teal-deep"
          >
            {q.product}
            {q.partner && <span className="text-ink/40"> × </span>}
            {q.partner}
          </button>
        ))}
      </div>
    </div>
  );
}

function BrandTile({ label, hint, htmlFor, children }: { label: string; hint: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="group rounded-xl bg-paper px-5 pb-5 pt-4 ring-1 ring-transparent transition focus-within:bg-panel focus-within:ring-teal/50 hover:ring-line">
      <label htmlFor={htmlFor} className="mb-3 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
        <span className="normal-case tracking-normal text-ink/35">{hint}</span>
      </label>
      {children}
    </div>
  );
}

function Line({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="flex cursor-text items-center gap-4 px-5 py-4 transition focus-within:bg-paper/70">
      <span className="w-10 shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</span>
      {children}
    </label>
  );
}
