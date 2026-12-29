import { projects } from "./projects";

export type ProfileSource = {
  id: string;
  title: string;
  kind: "cv" | "showcase" | "conference" | "project";
  href: string;
};

export type ProfileExperience = {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  tag: string;
  copy: string;
  detail?: string;
  sourceIds: string[];
  conceptIds?: string[];
  projectSlugs?: string[];
  relatedProjectSlugs?: string[];
};

export type ProfileEducation = {
  id: string;
  mark: string;
  title: string;
  institution: string;
  period: string;
  result?: string;
  modules: string[];
  description: string;
  achievements: string[];
  sourceIds: string[];
  conceptIds?: string[];
  projectSlugs?: string[];
  relatedProjectSlugs?: string[];
};

export type ProfileSkill = {
  id: string;
  title: string;
  group: string;
  description: string;
  projectSlugs: string[];
  /** Subject context is useful navigation, but does not demonstrate the skill. */
  relatedProjectSlugs?: string[];
  originIds: string[];
  conceptIds: string[];
  sourceIds: string[];
};

/** Every claim has a reviewable source. Project links point to the public archive,
 * where source material, simulations and disclosure limits remain distinguishable. */
export const profileSources: ProfileSource[] = [
  { id: "cv", title: "Applied AI CV", kind: "cv", href: "/Samuel-Zhang-Applied-AI-CV.pdf" },
  { id: "growmat-showcase", title: "GROWMAT external showcase", kind: "showcase", href: "/GROWMAT%20Showcase%20External%20Highest%20Quality.pdf" },
  { id: "isms-2025", title: "2025 ISMS conference record", kind: "conference", href: "https://isms.illinois.edu/2025/schedule/schedule_session.php?sID=1669" },
  { id: "run-hack", title: "RUN/HACK field journal", kind: "project", href: "/en-gb/sidequest" },
  { id: "regionspoof-results", title: "RegionSpoof UK test results", kind: "project", href: "https://github.com/samuel-zhang01/RegionSpoof-UK/blob/main/REGIONS.md" },
  ...projects.map(project => ({ id: `archive:${project.slug}`, title: project.shortTitle ?? project.title, kind: "project" as const, href: `/en-gb/projects?project=${project.slug}` })),
];

/** CV-backed chronology. Stable IDs also anchor the desktop and knowledge graph. */
export const profileExperiences: ProfileExperience[] = [
  {
    period: "May 2026 — Present",
    id: "marsh",
    sourceIds: ["cv"],
    role: "Senior Coordinator — Digital Transformation Strategy Internship",
    company: "Marsh · Strategy & Corporate Development Group",
    location: "London",
    copy: "Conducted client-confidential applied-AI research in a regulated insurance setting, with documented evaluation, human oversight and deployment safeguards. Operational data, model design and findings remain private.",
    tag: "CURRENT",
  },
  {
    period: "Mar–Oct 2026",
    id: "coverd",
    sourceIds: ["cv"],
    role: "Founder & Product Lead · Part-time",
    company: "COVERD",
    location: "London",
    copy: "I built COVERD to help recruiters review applications and understand why each candidate made the shortlist. A small group tried it in a pilot. I closed the startup in October 2026.",
    detail: "I started with tools for jobseekers. Conversations with four design partners led me towards recruiter workflows. By April 2026, I’d tried three voice interview designs across 20 candidate interviews.",
    tag: "FOUNDER",
  },
  {
    period: "Oct 2024 — Apr 2026",
    id: "pfizer",
    sourceIds: ["cv", "growmat-showcase"],
    role: "Web Application Developer & Product Owner · Part-time",
    company: "Pfizer Analytical R&D",
    location: "London",
    copy: "After my placement, I stayed on part-time to lead development of GROWMAT. The lab team switched from its spreadsheet to GROWMAT for day-to-day planning.",
    tag: "PRODUCT",
  },
  {
    period: "Sep 2023 — Aug 2024",
    id: "pfizer-placement",
    sourceIds: ["cv", "growmat-showcase"],
    role: "Data Analyst Undergraduate",
    company: "Pfizer Analytical R&D",
    location: "Sandwich",
    copy: "I built GROWMAT with Pfizer’s Analytical R&D team to help them plan workloads and see how much capacity they had. I also explored how modelling could support pharmaceutical research.",
    detail: "The external showcase explains how GROWMAT works. The pharmaceutical modelling data, parameters and results remain private.",
    tag: "DATA",
  },
  {
    period: "Jan 2023 — Apr 2025",
    id: "kcl-teaching",
    sourceIds: ["cv"],
    role: "Coding Series Tutor & Curriculum Designer",
    company: "King’s College London",
    location: "London",
    copy: "Designed and delivered 20+ programming, data-analysis and introductory ML sessions for 80+ chemistry students. Organised a cross-industry data-science careers panel for 100+ attendees and mentored learners in using technical skills to widen their options.",
    tag: "EDUCATION",
  },
  {
    period: "Jun — Jul 2023",
    id: "kcl-research-2023",
    sourceIds: ["cv"],
    role: "Summer Research Project",
    company: "King’s College London",
    location: "London",
    copy: "Studied protein–membrane interactions in silico and used the analysis to refine experimental design. The related GROMACS environment and topology-preparation project was completed later, in 2025.",
    tag: "RESEARCH",
  },
  {
    period: "Jun — Jul 2022",
    id: "kcl-research-2022",
    sourceIds: ["cv", "isms-2025"],
    role: "Undergraduate Research Fellow",
    company: "King’s College London",
    location: "London",
    copy: "Built MATLAB, Python and Excel tools for rotational spectroscopy and contributed data to the molecular-recognition study. The 2025 International Symposium on Molecular Spectroscopy programme lists me as a co-author.",
    tag: "RESEARCH",
  },
  {
    period: "Jul 2019 — Jul 2021",
    id: "scdf",
    sourceIds: ["cv"],
    role: "Commander’s Personal Assistant / Sergeant",
    company: "Singapore Civil Defence Force",
    location: "Singapore",
    copy: "I built the COVID-19 decision-support tool end to end using public epidemiological data. Our Personnel Department used it to assess exposure risk and estimate how many staff might need to isolate.",
    detail: "Supported senior leaders in time-critical operations, balancing incomplete information, rapid prioritisation and accountability across large-scale personnel operations.",
    tag: "SERVICE",
  },
];

export const profileEducation: ProfileEducation[] = [
  {
    id: "imperial", mark: "ICL", title: "MSc AI Applications & Innovation",
    institution: "Imperial College London", period: "Sep 2025 — Sep 2026",
    modules: ["Deep Learning", "AI Safety", "Innovation Management", "Machine Learning in Medical Imaging", "Machine Learning in Climate Change"],
    description: "Applied AI study connecting model development, safety and the practical work of introducing new technology. The linked archive includes medical imaging, scientific machine learning, evaluation and venture-design projects.",
    achievements: ["Research and coursework span microrobot perception, MRI reconstruction, fluid-flow surrogates and decisions under uncertainty."],
    sourceIds: ["cv", "archive:microrobot-vision", "archive:trustworthy-mri-reconstruction", "archive:neural-cfd-surrogates"],
  },
  {
    id: "kcl", mark: "KCL", title: "BSc Chemistry with Biomedicine",
    institution: "King’s College London", period: "Sep 2021 — May 2025",
    result: "First-Class Honours",
    modules: ["Computational Chemistry", "Molecular Biology", "Chemical Biology", "Organic Chemistry"],
    description: "A chemistry degree with biomedicine and a professional placement in Pfizer Analytical R&D. Scientific-computing coursework grew into experiments in sampling, molecular dynamics, polymer models and quantum chemistry.",
    achievements: ["Professional placement at Pfizer, followed by part-time GROWMAT product ownership.", "King’s Research Experience Award and the Associate of King’s College London programme.", "Undergraduate research in rotational spectroscopy, followed by a protein–membrane research project."],
    sourceIds: ["cv", "archive:coding-series", "isms-2025", "growmat-showcase"],
  },
];

export const profileSkillGroups = [
  { id: "applied-ai", title: "Applied AI & Recruitment Systems", summary: "How COVERD reviews applications, follows up with candidates and helps recruiters build a shortlist." },
  { id: "engineering", title: "Software & Product Engineering", summary: "The interfaces, APIs and databases behind my applications." },
  { id: "evaluation", title: "Search, Data & Evaluation", summary: "How I compare models, choose test data and investigate errors." },
  { id: "infrastructure", title: "Infrastructure & Delivery", summary: "How I connect services, set up GPU environments and plan database backups." },
  { id: "scientific", title: "Scientific & Quantitative Computing", summary: "Computational models grounded in chemistry, experiment design and numerical checks." },
  { id: "product", title: "Product, Leadership & Adoption", summary: "Discovery, product ownership and teaching that help people use technical work." },
];

/** Curated evidence links, not keyword-based endorsements. New records can reuse
 * these IDs or add capabilities with explicit project, role and source references. */
export const profileSkills: ProfileSkill[] = [
  {
    id: "ai-orchestration", group: "applied-ai", title: "Multi-agent application review",
    description: "COVERD checks different parts of an application and links each recommendation to the material a recruiter can read.",
    projectSlugs: ["coverd-ai"], originIds: ["coverd"], conceptIds: ["language-applications", "human-review"], sourceIds: ["cv", "archive:coverd-ai"],
  },
  {
    id: "voice-interviews", group: "applied-ai", title: "Voice interviews",
    description: "By April 2026, I’d tested three voice interview designs across 20 candidate interviews. I built the follow-up to help a recruiter ask about gaps in an application.",
    projectSlugs: ["coverd-ai"], originIds: ["coverd"], conceptIds: ["language-applications"], sourceIds: ["cv", "archive:coverd-ai"],
  },
  {
    id: "human-oversight", group: "applied-ai", title: "Human review & responsible AI",
    description: "I designed COVERD so recruiters made the final decision. In Safe Learning to Defer, I built the architecture for deciding when the model should pass a case to a simulated reviewer.",
    projectSlugs: ["coverd-ai", "safe-learning-to-defer"], relatedProjectSlugs: ["safety-critical-ai"], originIds: ["coverd", "marsh", "imperial"], conceptIds: ["human-review", "governance"], sourceIds: ["cv", "archive:safe-learning-to-defer", "archive:safety-critical-ai"],
  },
  {
    id: "full-stack", group: "engineering", title: "TypeScript, React & product interfaces",
    description: "GROWMAT connects a Next.js editing interface with workload calculations and governed data; independent applications explore local, inspectable state.",
    projectSlugs: ["growmat", "ocean-depths-finance"], originIds: ["pfizer", "pfizer-placement", "personal-projects"], conceptIds: ["products", "local-first"], sourceIds: ["growmat-showcase", "archive:ocean-depths-finance"],
  },
  {
    id: "python-services", group: "engineering", title: "Python services & APIs",
    description: "Python powers applied-AI services and VideoMate’s native video inspection and migration workflow. The public insurance project documents a FastAPI-based prototype.",
    projectSlugs: ["browser-view", "insurance-lead-matching", "videomate"], originIds: ["marsh", "personal-projects"], conceptIds: ["language-applications", "products"], sourceIds: ["archive:browser-view", "cv", "archive:insurance-lead-matching", "archive:videomate"],
  },
  {
    id: "data-modelling", group: "engineering", title: "SQL, PostgreSQL & data modelling",
    description: "In GROWMAT, ten datasets feed eleven PostgreSQL tables used to calculate workloads and available capacity. In YASA, the database connects bookings to attendees and reserved time slots.",
    projectSlugs: ["growmat", "coverd-yasa"], originIds: ["pfizer", "pfizer-placement", "personal-projects"], conceptIds: ["scheduling", "infrastructure"], sourceIds: ["growmat-showcase", "archive:coverd-yasa"],
  },
  {
    id: "retrieval-ranking", group: "evaluation", title: "Retrieval, document intelligence & ranking",
    description: "The public insurance project explains temporal market ranking, historical placement context and wording analysis with clause citations. Its interactive examples use fictional inputs.",
    projectSlugs: ["insurance-lead-matching", "coverd-ai"], originIds: ["marsh", "coverd"], conceptIds: ["language-applications", "evaluation"], sourceIds: ["cv", "archive:insurance-lead-matching"],
  },
  {
    id: "validation", group: "evaluation", title: "Time-aware validation & error analysis",
    description: "Insurance ranking uses information available at the decision time. The scientific archive inspects calibration, uncertainty rankings and reconstruction errors.",
    projectSlugs: ["insurance-lead-matching", "trustworthy-mri-reconstruction", "regularisation-lab"], originIds: ["marsh", "imperial"], conceptIds: ["evaluation", "uncertainty", "regularisation"], sourceIds: ["archive:insurance-lead-matching", "archive:trustworthy-mri-reconstruction", "archive:regularisation-lab"],
  },
  {
    id: "causal-evaluation", group: "evaluation", title: "Causal & off-policy evaluation",
    description: "In my Imperial coursework I studied how adjusting for different variables changes a causal estimate. In week 11 of my independent STUDY-RL course, I compared five ways of estimating a new policy’s performance from earlier decisions.",
    projectSlugs: ["causal-ope-lab", "study-rl"], originIds: ["imperial", "personal-projects"], conceptIds: ["causal-inference", "evaluation"], sourceIds: ["archive:causal-ope-lab", "archive:study-rl"],
  },
  {
    id: "macos-diagnostics", group: "infrastructure", title: "macOS kernel extensions & diagnostics",
    description: "I adapted an IOKit extension to change one in-memory property and compared three eligibility checks with the responses from the local model and Siri.",
    projectSlugs: ["regionspoof-uk"], originIds: ["personal-projects"], conceptIds: ["infrastructure"], sourceIds: ["archive:regionspoof-uk", "regionspoof-results"],
  },
  {
    id: "containers", group: "infrastructure", title: "Docker, Linux & Proxmox",
    description: "The private home lab connects local AI, storage and automation; its public audit follows six declared Docker services and their dependencies.",
    projectSlugs: ["home-automation-stack", "growmat"], originIds: ["personal-projects", "pfizer"], conceptIds: ["recovery", "infrastructure"], sourceIds: ["cv", "archive:home-automation-stack", "growmat-showcase"],
  },
  {
    id: "recovery", group: "infrastructure", title: "Backups, reliability & recovery",
    description: "GROWMAT scheduled daily database backups with 180 days of retention. My home lab has a restore script, but I have no recorded restore-test result for the setup shown here.",
    projectSlugs: ["growmat", "home-automation-stack"], relatedProjectSlugs: ["browser-view"], originIds: ["pfizer", "personal-projects"], conceptIds: ["recovery"], sourceIds: ["growmat-showcase", "archive:home-automation-stack"],
  },
  {
    id: "accelerators", group: "infrastructure", title: "Accelerator & scientific environments",
    description: "The environment planner compares recorded CPU and GPU installation paths using example hosts. My GROMACS notes record a container GPU check and a separate topology-preparation step.",
    projectSlugs: ["gromacs-hpc"], originIds: ["personal-projects"], conceptIds: ["accelerator-setup"], sourceIds: ["archive:gromacs-hpc"],
  },
  {
    id: "scientific-programming", group: "scientific", title: "Julia, MATLAB & scientific Python",
    description: "The archive includes a Julia stochastic stock-market simulator, a MATLAB spectroscopy plotting utility and computational-chemistry notebooks and extensions.",
    projectSlugs: ["stock-market-engine", "cprot-spectroscopy-plotter", "coding-series"], originIds: ["personal-projects", "kcl-research-2022", "kcl"], conceptIds: ["spectroscopy", "quantum", "data-science"], sourceIds: ["cv", "archive:stock-market-engine", "archive:cprot-spectroscopy-plotter", "archive:coding-series"],
  },
  {
    id: "scientific-ml", group: "scientific", title: "Scientific machine learning",
    description: "MSc projects explore microrobot perception, MRI reconstruction and neural fluid-flow surrogates, with public explanations of model architecture and evaluation limits.",
    projectSlugs: ["microrobot-vision", "trustworthy-mri-reconstruction", "neural-cfd-surrogates"], originIds: ["imperial"], conceptIds: ["robotics", "inverse-problems", "fourier-operators", "graph-networks"], sourceIds: ["archive:microrobot-vision", "archive:trustworthy-mri-reconstruction", "archive:neural-cfd-surrogates"],
  },
  {
    id: "molecular-research", group: "scientific", title: "Spectroscopy & molecular simulation",
    description: "Undergraduate research included rotational-spectroscopy analysis and protein–membrane interactions in silico. The 2025 ISMS record names Samuel as a co-author on the molecular-recognition work.",
    projectSlugs: ["molecular-recognition", "coding-series"], originIds: ["kcl-research-2022", "kcl-research-2023", "kcl"], conceptIds: ["spectroscopy", "quantum"], sourceIds: ["cv", "isms-2025", "archive:coding-series"],
  },
  {
    id: "product-discovery", group: "product", title: "Customer discovery & product ownership",
    description: "At COVERD, conversations with four design partners changed who we built the product for. At Pfizer, I led development of GROWMAT after my placement. The lab team used it for day-to-day planning.",
    projectSlugs: ["coverd-ai", "growmat"], relatedProjectSlugs: ["innovation-models-reflection"], originIds: ["coverd", "pfizer", "pfizer-placement"], conceptIds: ["innovation", "governance"], sourceIds: ["cv", "growmat-showcase", "archive:coverd-ai"],
  },
  {
    id: "teaching", group: "product", title: "Teaching, curriculum design & mentoring",
    description: "Designed and delivered 20+ programming, data-analysis and introductory ML sessions for 80+ chemistry students, and organised a careers panel for 100+ students. Independently developed STUDY-RL, a 26-week course with detailed lessons, visual experiments and Jupyter exercises. The chemistry archive supplies related subject context.",
    projectSlugs: ["study-rl"], relatedProjectSlugs: ["coding-series"], originIds: ["kcl-teaching", "personal-projects"], conceptIds: ["learning-tools"], sourceIds: ["cv", "archive:study-rl"],
  },
  {
    id: "operational-decisions", group: "product", title: "Decision support under pressure",
    description: "I built a tool the SCDF Personnel Department used to assess COVID-19 exposure risk and plan for staff isolation. In the same role, I supported senior leaders in time-critical operations.",
    projectSlugs: ["covid-decision-support"], originIds: ["scdf"], conceptIds: ["decisions", "human-systems"], sourceIds: ["cv", "archive:covid-decision-support"],
  },
];

export const profileAwards = [
  { title: "RUN/HACK 2026 — Second place", sourceIds: ["run-hack"] },
  { title: "King’s Research Experience Award", sourceIds: ["cv"] },
  { title: "Associate of King’s College London (AKC)", sourceIds: ["cv"] },
  { title: "SCDF Service Excellence Award", sourceIds: ["cv"] },
  { title: "SCDF 1st Division HQ Wall of Fame", sourceIds: ["cv"] },
  { title: "EARCOS Global Citizenship Award", sourceIds: ["cv"] },
];

export const profileLanguages = [
  { title: "English", level: "Native / bilingual" },
  { title: "Mandarin", level: "Native / bilingual" },
  { title: "Italian", level: "Elementary", projectSlug: "parliamo-italian-learning" },
];
