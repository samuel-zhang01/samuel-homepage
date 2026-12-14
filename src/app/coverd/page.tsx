import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/coverd", {
  title: "COVERD — Founder’s Desk",
  description:
    "I built COVERD for recruiters, ran a small pilot and closed the startup in October 2026.",
});

export default function CoverdPage() {
  return <SystemSevenDesktop initialApp="coverd" skipBoot />;
}
