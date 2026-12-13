import { sectionMetadata } from "@/lib/routeMetadata";
import SystemSevenDesktop from "@/components/SystemSevenDesktop";

export const metadata = sectionMetadata("/coverd", {
  title: "COVERD — Founder’s Desk",
  description:
    "COVERD is in pilot with recruiters. It reviews applications from their applicant tracking system and explains why candidates made the shortlist. Recruiters make the final decision.",
});

export default function CoverdPage() {
  return <SystemSevenDesktop initialApp="coverd" skipBoot />;
}
