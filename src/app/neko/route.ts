import { NEKO_SAMPLE_HTML } from "@/lib/samples/neko";

/** The Neko Spot Check sample: a static, hand-written plan. Its "New plan" links go to /neko/new. */
export const dynamic = "force-static";

export function GET() {
  return new Response(NEKO_SAMPLE_HTML, {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" },
  });
}
