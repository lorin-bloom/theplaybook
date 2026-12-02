import { cx } from "@/components/ui";

/** The wordmark. `tone` follows the surface it sits on; the dot is the teal accent. */
export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cx("whitespace-nowrap font-serif text-[21px] leading-none tracking-[-0.02em]", tone === "light" ? "text-paper" : "text-ink", className)}>
      the GTM playbook<span className={tone === "light" ? "text-teal-bright" : "text-teal"}>.</span>
    </span>
  );
}
