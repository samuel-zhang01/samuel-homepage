import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/contact", {
  title: "Contact Samuel Zhang",
  description: "Email me or find me on LinkedIn and GitHub.",
});

export default function ContactPage() {
  return <SystemSevenDesktop initialApp="contact" skipBoot />;
}
