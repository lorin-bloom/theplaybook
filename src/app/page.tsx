import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlaybookForm } from "@/components/playbook/Form";
import { Wordmark } from "@/components/playbook/Wordmark";
import { EXAMPLES } from "@/lib/playbook/examples";
import { TAGLINE } from "@/lib/playbook/tagline";

/** What every pitch contains, shown under the composer. */
const CONTENTS = [
  ["The brief", "The one opportunity worth owning, and why now."],
  ["Messaging", "The line, the pillars and what only you can say."],
  ["The campaign", "One recommended route, two alternatives, and why it wins."],
  ["Launch moment", "The day it all builds to, counted from L-30."],
  ["Activations", "Three channels, each with a mock creative."],
  ["Partners & talent", "Creators, communities and potential partners, with the ask."],
  ["Earned media", "The headline we want and who to pitch."],
  ["Plan & KPIs", "What to do next and how you’ll know it’s working."],
];

export default function Home() {
  const example = EXAMPLES[0];
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <Wordmark />
        <div className="flex items-center gap-6 text-[13.5px]">
          <span className="hidden text-muted md:inline">AI launch strategy studio</span>
          {example && (
            <Link href={`/p/${example.id}`} className="group inline-flex items-center gap-1 text-ink/80 transition hover:text-teal-deep">
              See an example pitch <ArrowUpRight className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="grid items-end gap-x-16 gap-y-6 pb-10 pt-8 sm:pt-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-teal">AI launch strategy studio</p>
            <h1 className="text-balance font-serif text-[3.1rem] leading-[0.95] tracking-[-0.035em] sm:text-[4.6rem]">
              Launch your product.
              <br />
              <em className="text-ink/45">Make your mark.</em>
            </h1>
          </div>
          <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-ink/70 lg:pb-2">{TAGLINE}</p>
        </section>

        <PlaybookForm />

        <section className="mt-20 border-t border-line pt-8 sm:mt-24" aria-labelledby="inside">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="inside" className="font-serif text-2xl tracking-[-0.015em]">What’s in the pitch</h2>
            {example && (
              <Link href={`/p/${example.id}`} className="text-[13.5px] text-teal-deep underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
                Read the {example.report.productName} example
              </Link>
            )}
          </div>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {CONTENTS.map(([title, line], i) => (
              <li key={title} className="bg-panel p-5 transition hover:bg-paper">
                <span className="font-mono text-[11px] text-teal">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-6 font-serif text-xl leading-tight">{title}</div>
                <p className="mt-1.5 text-[13.5px] leading-snug text-muted">{line}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-5 py-10 text-[12.5px] text-muted sm:px-8">
        No sign-up. Research uses only public queries built from the names you enter; your notes and documents never go to a search provider, and documents are never stored.
      </footer>
    </div>
  );
}
