import type { Metadata } from "next";
import { HomeView } from "@/components/home/HomeView";

/** One-off home page for the Neko sample: same tool, sample links point to /neko. */
export const metadata: Metadata = {
  title: "The GTM Playbook — launch strategy studio",
  robots: { index: false, follow: false },
};

export default function NekoHome() {
  return <HomeView variant="neko" />;
}
