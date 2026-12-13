import { localeCvAssets, localeSlug, type Locale } from "@/lib/i18n";
import { profileSources } from "./profile";

export type ProfileDocument = {
  id: string;
  title: string;
  meta: string;
  src: string;
  description: string;
  projectSlug?: string;
  originIds: string[];
  sourceIds: string[];
};

/** Public PDFs only; the library and graph share one record per document. */
export const supportingDocuments: ProfileDocument[] = [
  {
    id: "innovation-four-models", title: "My Four Models of Corporate Innovation", meta: "Innovation reflection · English diagram",
    src: "/projects/innovation/four-models.pdf",
    description: "My original diagram compares who owns a new idea with who controls its resources. It accompanies my Imperial innovation-management reflection.",
    projectSlug: "innovation-models-reflection", originIds: ["imperial"], sourceIds: ["archive:innovation-models-reflection"],
  },
  {
    id: "growmat-showcase", title: "GROWMAT — External Showcase", meta: "Enterprise product · English PDF",
    src: "/GROWMAT%20Showcase%20External%20Highest%20Quality.pdf",
    description: "The original external showcase explains GROWMAT’s seven-component architecture, governed data, workload modelling and capacity views.",
    projectSlug: "growmat", originIds: ["pfizer", "pfizer-placement", "kcl"], sourceIds: ["growmat-showcase"],
  },
  {
    id: "study-rl", title: "Reinforcement Learning Study Syllabus", meta: "Course syllabus · English PDF",
    src: "/projects/study-rl/syllabus.pdf",
    description: "The STUDY-RL syllabus sets out 24 core weeks, an applied audit and a causal biology extension. It includes prerequisites and a week-by-week reading plan.",
    projectSlug: "study-rl", originIds: ["personal-projects"], sourceIds: ["archive:study-rl"],
  },
  {
    id: "italian-practice", title: "Italian Practice Workbook", meta: "Language learning · English / Italian PDF",
    src: "/projects/parliamo/practice-workbook.pdf",
    description: "Practise Italian grammar with short explanations, worked examples and exercises. The first lesson covers essere, avere and stare.",
    projectSlug: "parliamo-italian-learning", originIds: ["personal-projects"], sourceIds: ["archive:parliamo-italian-learning"],
  },
  {
    id: "italian-reading", title: "Bilingual Italian Reading Workbook", meta: "Language learning · English / Italian PDF",
    src: "/projects/parliamo/reading-workbook.pdf",
    description: "Read short Italian passages about everyday life, then answer comprehension questions. The opening passage follows a student on his morning commute in London.",
    projectSlug: "parliamo-italian-learning", originIds: ["personal-projects"], sourceIds: ["archive:parliamo-italian-learning"],
  },
];

export function getDocumentLibrary(locale: Locale): ProfileDocument[] {
  return [
    { id: "ai-cv", ...localeCvAssets[locale], description: "The CV records experience, degree subjects, awards and languages; the profile windows connect those records to public work.", originIds: [], sourceIds: ["cv"] },
    ...supportingDocuments,
  ];
}

/** A project-page citation stays a project link. Only an exact PDF source (or
 * the translated CV edition) opens a document, rather than an arbitrary attachment. */
export function getProfileSourceHref(sourceId: string, locale: Locale): string | undefined {
  const source = profileSources.find(item => item.id === sourceId);
  if (!source) return undefined;
  const documents = getDocumentLibrary(locale);
  const sourceIdentity = (href: string) => {
    const url = new URL(href, "https://portfolio.invalid");
    url.hash = "";
    // Ignore only the known local cache revision. Other query parameters and
    // external domains still identify a different cited document.
    if (href.startsWith("/")) url.searchParams.delete("v");
    return url.href;
  };
  const document = source.kind === "cv"
    ? documents.find(item => item.id === "ai-cv" && item.sourceIds.includes(sourceId))
    : documents.find(item => item.sourceIds.includes(sourceId) && sourceIdentity(item.src) === sourceIdentity(source.href));
  if (document) return `/${localeSlug(locale)}/documents#${document.id}`;
  // Only portfolio routes have translated editions. External citations retain
  // their original path, query and fragment, even if they contain /en-gb/.
  return source.href.startsWith("/en-gb/")
    ? `/${localeSlug(locale)}/${source.href.slice("/en-gb/".length)}`
    : source.href;
}
