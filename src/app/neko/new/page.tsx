import type { Metadata } from "next";
import { HomeView } from "@/components/home/HomeView";

/** One-off home page for the Neko sample: same tool, sample links point to /neko. */
export const metadata: Metadata = {
  title: "The GTM Playbook — launch strategy studio",
  description: "Original go-to-market plans built on research into your market, grounded in what made the best product launches of the last two years work.",
  robots: { index: false, follow: false },
};

export default function NekoHome() {
  return <HomeView variant="neko" />;
}
