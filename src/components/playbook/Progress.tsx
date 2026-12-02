"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { cx } from "@/components/ui";
import { Wordmark } from "./Wordmark";

const STEPS = [
  { match: /market|Starting/i, label: "Researching the market" },
  { match: /campaign|creator|press/i, label: "Finding campaigns, creators and press" },
  { match: /Writing/i, label: "Writing the pitch" },
  { match: /examples/i, label: "Adding real examples" },
];

export function Progress({ id, product, initialStage }: { id: string; product: string; initialStage: string | null }) {
  const router = useRouter();
  const [stage, setStage] = useState(initialStage ?? "Starting");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      try {
        const res = await fetch(`/api/playbooks/${id}`, { cache: "no-store" });
        const data = await res.json();
        if (data.status === "done") return router.refresh();
        if (data.status === "error") return setError(data.error ?? "Something went wrong.");
        if (data.stage) setStage(data.stage);
      } catch {}
      timer = setTimeout(poll, 2000);
    };
    timer = setTimeout(poll, 1500);
    return () => clearTimeout(timer);
  }, [id, router]);

  const current = Math.max(0, STEPS.findIndex((s) => s.match.test(stage)));
  const pct = Math.round(((current + 0.5) / STEPS.length) * 100);
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8"><Link href="/"><Wordmark /></Link></header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">{error ? "We hit a problem" : "In the studio"}</p>
        <h1 className="rise mt-3 break-words font-serif text-[2.6rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl">{product}</h1>
        {error ? (
          <div className="mt-8">
            <p className="rounded-xl bg-clay-soft p-4 text-sm text-clay" role="alert">{error}</p>
            <Link href="/" className="mt-4 inline-block text-sm text-teal-deep underline underline-offset-4">Try again</Link>
          </div>
        ) : (
          <>
            <div className="mt-10 h-1 overflow-hidden rounded-full bg-stone" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress">
              <div className="h-full rounded-full bg-teal transition-[width] duration-1000 ease-out" style={{ width: `${pct}%` }} />
            </div>
            <ol className="mt-8 space-y-3" aria-live="polite">
              {STEPS.map((s, i) => (
                <li key={s.label} className="flex items-center gap-3 text-[15px]">
                  <span className={cx("flex size-6 items-center justify-center rounded-full border", i < current ? "border-teal bg-teal text-white" : i === current ? "border-teal text-teal" : "border-line text-ink/30")}>
                    {i < current ? <Check className="size-3.5" /> : i === current ? <Loader2 className="size-3.5 animate-spin" /> : <span className="font-mono text-[10px]">{i + 1}</span>}
                  </span>
                  <span className={i <= current ? "text-ink" : "text-ink/40"}>{s.label}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[13px] text-muted">Usually about a minute, a little longer for a Best pass. This page updates by itself.</p>
          </>
        )}
      </main>
    </div>
  );
}
