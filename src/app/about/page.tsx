import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/about", {
  title: "About Samuel Zhang",
  description:
    "I’m Samuel Zhang, an applied AI engineer in London. Explore my work in laboratory planning, recruitment and research.",
});

export default function AboutPage() {
  return <SystemSevenDesktop initialApp="about" skipBoot />;
}
