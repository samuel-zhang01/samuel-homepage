import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/documents", {
  title: "Documents",
  description: "Read my CV, the GROWMAT showcase and my Italian and reinforcement learning notes.",
});

export default function DocumentsPage() {
  return <SystemSevenDesktop initialApp="documents" skipBoot />;
}
