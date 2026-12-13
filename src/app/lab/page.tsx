import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/lab", {
  title: "Home Lab",
  description: "Explore my home lab and try a six-service map based on its Docker Compose configuration.",
});

export default function LabPage() {
  return <SystemSevenDesktop initialApp="lab" skipBoot />;
}
