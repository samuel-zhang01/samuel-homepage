"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useContext, useEffect, useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { profileProjectOrigins as projectOrigins } from "@/data/profileProjectOrigins";
import { profileExperiences, profileEducation, profileSkillGroups, profileSkills, profileAwards, profileLanguages, profileSources } from "@/data/profile";
import { getDocumentLibrary, getProfileSourceHref } from "@/data/documents";
import { desktopFragmentId, focusDesktopFragment } from "@/lib/desktopNavigation";
import { localeSlug, type Locale } from "@/lib/i18n";
import { getApplicationIcon } from "@/lib/iconIdentity";
import { projectActivitySearch } from "@/lib/projectActivity";
import { ClassicModuleLoading, PixelIcon, TranslationBoundary, translateText } from "./DesktopPresentation";
import { ProjectOpenContext, ProjectWindowContext } from "./projects/ProjectWindowContext";

const PdfPreview = dynamic(() => import("@/components/PdfPreview"), {
  loading: ClassicModuleLoading,
});

type ProfileWindowProps = {
  id: "experience" | "skills" | "education" | "documents";
  locale: Locale;
};

export default function ProfileWindow({ id, locale }: ProfileWindowProps) {
  useEffect(() => {
    // A link may open a window before this chunk arrives. Only finish its
    // pending focus move if the user is still on that window's close box.
    const windowRoot = document.querySelector(`[data-app-id="${id}"].is-active`);
    if (windowRoot && window.location.hash && windowRoot.querySelector(".window-close") === document.activeElement) {
      focusDesktopFragment(window.location.hash, windowRoot);
    }
  }, [id]);

  switch (id) {
    case "experience": return <ExperienceApp locale={locale} />;
    case "skills": return <SkillsApp locale={locale} />;
    case "education": return <EducationApp locale={locale} />;
    case "documents": return <DocumentsApp locale={locale} />;
  }
}

function CareerProjectLinks({ originId, locale }: { originId: string; locale: Locale }) {
  const openProject = useContext(ProjectOpenContext);
  const openActivity = useContext(ProjectWindowContext);
  const origin = projectOrigins.find(item => item.id === originId);
  if (!origin) return null;
  const t = (text: string) => translateText(locale, text);
  const projectLinks = origin.projects.map((slug) => {
      const project = projects.find((item) => item.slug === slug);
      const pdf = !project?.demo ? project?.artifacts?.find((artifact) => artifact.kind === "PDF") : undefined;
      return project ? <a key={slug} onClick={event => { if (openProject && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); if (pdf && openActivity) openActivity({ slug, kind: "pdf", artifactHref: pdf.href }); else openProject(slug); } }} className="mac-button" href={pdf ? `/${localeSlug(locale)}/projects${projectActivitySearch({ slug, kind: "pdf", artifactHref: pdf.href })}` : `/${localeSlug(locale)}/projects?project=${slug}`} >
        <span>{t(origin.relatedProjects?.includes(slug) ? "Projects on a related topic" : pdf ? "Open showcase PDF" : "Open project")}</span><strong>{t(project.shortTitle ?? project.title)} →</strong>
      </a> : null;
    });
  return <nav className="career-projects" aria-label={`${t("Explore the work")} · ${t(origin.label)}`} lang={locale}>
    {projectLinks.slice(0, 4)}
    {projectLinks.length > 4 ? <details className="career-projects-more">
      <summary>{t("More related projects")} ({projectLinks.length - 4})</summary>
      <div className="career-projects">{projectLinks.slice(4)}</div>
    </details> : null}
    <a className="mac-button" href={`/${localeSlug(locale)}/projects?view=map&node=${encodeURIComponent(`experience:${originId}`)}`}><span>{t("Related ideas and projects")}</span><strong>{t("View relationship map")} →</strong></a>
  </nav>;
}

function CvNavigation({ locale }: { locale: Locale }) {
  return <nav className="button-row s7-action-row" aria-label={translateText(locale, "Explore the CV")}>
    <a className="mac-button" href={`/${localeSlug(locale)}/experience`}>{translateText(locale, "Experience & career")}</a>
    <a className="mac-button" href={`/${localeSlug(locale)}/education`}>{translateText(locale, "Education & awards")}</a>
    <a className="mac-button" href={`/${localeSlug(locale)}/projects?view=map`}>{translateText(locale, "View relationship map")}</a>
  </nav>;
}

function ProfileSourceLinks({ sourceIds, locale }: { sourceIds: string[]; locale: Locale }) {
  return <div className="profile-source-links" role="group" aria-label={translateText(locale, "Record sources")}>
    <span>{translateText(locale, "Sources")}: </span>
    {sourceIds.map(id => {
      const source = profileSources.find(item => item.id === id);
      if (!source) return null;
      const href = getProfileSourceHref(id, locale);
      return <a key={id} href={href}>{translateText(locale, source.title)}</a>;
    })}
  </div>;
}

function ProfileSkillEvidence({ skill, locale }: { skill: (typeof profileSkills)[number]; locale: Locale }) {
  const openProject = useContext(ProjectOpenContext);
  const t = (source: string) => translateText(locale, source);
  return <div className="skill-capability__evidence">
    <div className="button-row s7-action-row" role="group" aria-label={t("Projects using this skill")}>
      {skill.projectSlugs.map(slug => {
        const project = projects.find(item => item.slug === slug);
        if (!project) return null;
        return <a className="mac-button" key={slug} href={`/${localeSlug(locale)}/projects?project=${slug}`} onClick={event => {
          if (openProject && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) { event.preventDefault(); openProject(slug); }
        }}>{t(project.shortTitle ?? project.title)} →</a>;
      })}
      <a className="mac-button" href={`/${localeSlug(locale)}/projects?view=map&node=${encodeURIComponent(`skill:${skill.id}`)}`}>{t("View relationship map")} →</a>
    </div>
    {skill.relatedProjectSlugs?.length ? <div className="button-row s7-action-row" role="group" aria-label={t("Projects on a related topic")}>
      <span>{t("Projects on a related topic")}: </span>
      {skill.relatedProjectSlugs.map(slug => {
        const project = projects.find(item => item.slug === slug);
        return project ? <a className="mac-button" key={slug} href={`/${localeSlug(locale)}/projects?project=${slug}`} onClick={event => {
          if (openProject && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) { event.preventDefault(); openProject(slug); }
        }}>{t(project.shortTitle ?? project.title)} →</a> : null;
      })}
    </div> : null}
    <div className="profile-source-links" role="group" aria-label={t("Linked experience and education")}>
      <span>{t("Experience & education")}: </span>
      {skill.originIds.map(id => {
        const origin = projectOrigins.find(item => item.id === id);
        return origin ? <a key={id} href={`/${localeSlug(locale)}/${origin.section}#${id}`}>{t(origin.label)}</a> : null;
      })}
    </div>
    <ProfileSourceLinks sourceIds={skill.sourceIds} locale={locale} />
  </div>;
}

function ExperienceApp({ locale }: { locale: Locale }) {
  return (
    <TranslationBoundary locale={locale}><div className="experience-app">
      <header className="document-header s7-app-heading">
        <div>
          <span className="eyebrow">PROFESSIONAL HISTORY</span>
          <h3>Building useful intelligence.</h3>
          <p className="profile-intro">Career records from the CV, connected to public work and original showcases.</p>
        </div>
        <a className="mac-button" href={`/${localeSlug(locale)}/documents#ai-cv`}>View CV</a>
        <PixelIcon kind={getApplicationIcon("experience")} />
      </header>
      <div className="career-list">
        {profileExperiences.map((item) => (
          <article className="career-record" id={item.id} key={item.id}>
            <div className="career-period">
              <span>{item.period}</span>
              <em>{item.location}</em>
            </div>
            <div className="career-copy">
              <div className="record-heading">
                <div><h4>{item.role}</h4><p>{item.company}</p></div>
                <span>{item.tag}</span>
              </div>
              <p>{item.copy}</p>
              {item.detail ? <p>{item.detail}</p> : null}
              <CareerProjectLinks originId={item.id} locale={locale} />
              <ProfileSourceLinks sourceIds={item.sourceIds} locale={locale} />
            </div>
          </article>
        ))}
      </div>
      <section className="about-panel" id="personal-projects">
        <h4>Selected independent technical projects</h4>
        <p>The CV highlights a private Proxmox/Docker home lab and a Julia stochastic market-impact simulator. The linked archive also includes personal finance, language learning and reinforcement-learning tools.</p>
        <CareerProjectLinks originId="personal-projects" locale={locale} />
      </section>
    </div></TranslationBoundary>
  );
}


function SkillsApp({ locale }: { locale: Locale }) {
  useEffect(() => {
    const openLinkedSkill = () => {
      const id = desktopFragmentId(window.location.hash);
      if (!profileSkills.some(skill => skill.id === id)) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };
    openLinkedSkill();
    window.addEventListener("hashchange", openLinkedSkill);
    window.addEventListener("popstate", openLinkedSkill);
    return () => {
      window.removeEventListener("hashchange", openLinkedSkill);
      window.removeEventListener("popstate", openLinkedSkill);
    };
  }, []);

  return (
    <TranslationBoundary locale={locale}><div className="skills-app">
      <header className="control-panel-intro s7-app-heading">
        <div><h3>Skills in practice.</h3><p>Open a capability to see the work, experience and sources behind it.</p></div>
        <PixelIcon kind={getApplicationIcon("skills")} />
      </header>
      <div className="control-groups">
        {profileSkillGroups.map((group) => (
          <section className="control-group" key={group.id} aria-labelledby={`skills-heading-${group.id}`}>
            <h4 id={`skills-heading-${group.id}`}>{group.title}</h4>
            <p className="skill-summary">{group.summary}</p>
            <div className="skill-capabilities">
              {profileSkills.filter(skill => skill.group === group.id).map(skill => (
                <details className="skill-capability" id={skill.id} key={skill.id} onFocus={event => {
                  if (event.target === event.currentTarget) event.currentTarget.open = true;
                }}>
                  <summary>{skill.title}</summary>
                  <p>{skill.description}</p>
                  <ProfileSkillEvidence skill={skill} locale={locale} />
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div></TranslationBoundary>
  );
}

function EducationApp({ locale }: { locale: Locale }) {
  return (
    <TranslationBoundary locale={locale}><div className="education-app">
      <header className="document-header s7-app-heading">
        <div><span className="eyebrow">EDUCATION</span><h3>Science, computation &amp; enterprise.</h3></div>
        <a className="mac-button" href={`/${localeSlug(locale)}/documents#ai-cv`}>View CV</a>
        <PixelIcon kind={getApplicationIcon("education")} />
      </header>
      {profileEducation.map(degree => (
        <section className="education-record" key={degree.id}>
          <div className={`degree-card${degree.id === "imperial" ? " degree-card--imperial" : ""}`} id={degree.id}>
            <div className="degree-mark">
              {degree.id === "imperial" || degree.id === "kcl" ? <Image
                src={degree.id === "imperial" ? "/brands/imperial.svg" : "/brands/kcl.svg"}
                width={220}
                height={80}
                unoptimized
                alt=""
                aria-hidden="true"
              /> : degree.mark}
            </div>
            <div><span>{degree.period}</span><h4>{degree.title}</h4><p>{degree.institution}{degree.result && <> · {degree.result}</>}</p></div>
          </div>
          <div className="education-detail">
            <p>{degree.description}</p>
            <h4>Degree subjects</h4>
            <ul className="education-modules">{degree.modules.map(module => <li key={module}>{module}</li>)}</ul>
            <h4>Alongside the degree</h4>
            <ul>{degree.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul>
            <CareerProjectLinks originId={degree.id} locale={locale} />
            <ProfileSourceLinks sourceIds={degree.sourceIds} locale={locale} />
          </div>
        </section>
      ))}
      <div className="education-columns">
        <section>
          <h4>Honours &amp; awards</h4>
          <ul className="education-awards">{profileAwards.map(award => <li key={award.title}>{award.title}<ProfileSourceLinks sourceIds={award.sourceIds} locale={locale} /></li>)}</ul>
        </section>
        <section>
          <h4>Languages</h4>
          <dl className="language-list">{profileLanguages.map(language => <div key={language.title}><dt>{language.title}</dt><dd>{language.level}</dd></div>)}</dl>
          <ProfileSourceLinks sourceIds={["cv"]} locale={locale} />
          <a className="mac-button" href={`/${localeSlug(locale)}/projects?project=parliamo-italian-learning`}>Explore language-learning work →</a>
        </section>
      </div>
    </div></TranslationBoundary>
  );
}

function DocumentsApp({ locale }: { locale: Locale }) {
  const [activeDocumentId, setActiveDocumentId] = useState("ai-cv");
  const documentLibrary = useMemo(() => getDocumentLibrary(locale), [locale]);
  const activeDocument = documentLibrary.find((document) => document.id === activeDocumentId) ?? documentLibrary[0];

  useEffect(() => {
    const selectFromAddress = () => {
      const id = desktopFragmentId(window.location.hash);
      if (documentLibrary.some(document => document.id === id)) setActiveDocumentId(id);
    };
    selectFromAddress();
    window.addEventListener("hashchange", selectFromAddress);
    window.addEventListener("popstate", selectFromAddress);
    return () => {
      window.removeEventListener("hashchange", selectFromAddress);
      window.removeEventListener("popstate", selectFromAddress);
    };
  }, [documentLibrary]);

  return (
    <TranslationBoundary locale={locale}><div className="documents-app">
      <aside className="documents-library s7-scroll" aria-label={translateText(locale, "Document library")}>
        <div className="documents-library__title">
          <div><span>LIBRARY</span><strong>{documentLibrary.length} documents</strong></div>
          <PixelIcon kind={getApplicationIcon("documents")} />
        </div>
        {documentLibrary.map((document) => (
          <button
            type="button"
            id={document.id}
            key={document.id}
            className={activeDocument.id === document.id ? "is-active" : ""}
            aria-pressed={activeDocument.id === document.id}
            onFocus={() => {
              // Desktop links focus their requested anchor after updating the
              // address. Ordinary Tab traversal must leave the chosen PDF alone.
              if (/\/documents\/?$/.test(window.location.pathname) && desktopFragmentId(window.location.hash) === document.id) setActiveDocumentId(document.id);
            }}
            onClick={() => {
              setActiveDocumentId(document.id);
              const url = new URL(window.location.href);
              url.hash = document.id;
              window.history.replaceState(window.history.state, "", url);
            }}
          >
            <PixelIcon kind="document" />
            <span><strong>{document.title}</strong><small>{document.meta}</small></span>
          </button>
        ))}
      </aside>
      <section className="documents-preview s7-scroll">
        <div className="documents-toolbar">
          <span>{activeDocument.title}</span>
          <span className="documents-toolbar__hint">Scroll continuously to read every page; zoom when needed.</span>
          <a className="mac-button" href={activeDocument.src} download>{activeDocument.id === "ai-cv" ? "Download CV" : "Save a copy"}</a>
        </div>
        <PdfPreview key={activeDocument.id} src={activeDocument.src} title={translateText(locale, activeDocument.title)} locale={locale} />
        <div className="documents-context">
          {activeDocument.id === "ai-cv" ? <CvNavigation locale={locale} /> : <nav className="button-row s7-action-row" aria-label={translateText(locale, "Explore the work")}>
            {activeDocument.projectSlug ? <a className="mac-button" href={`/${localeSlug(locale)}/projects?project=${activeDocument.projectSlug}`}>{translateText(locale, "Open related project")} →</a> : null}
            <a className="mac-button" href={`/${localeSlug(locale)}/projects?view=map&node=${encodeURIComponent(`document:${activeDocument.id}`)}`}>{translateText(locale, "View relationship map")} →</a>
          </nav>}
          <p className="document-description">{activeDocument.description}</p>
        </div>
        <p className="documents-fallback">
          Prefer your browser&apos;s full PDF tools? <a href={activeDocument.src}>Open this document in the current tab</a>.
        </p>
      </section>
    </div></TranslationBoundary>
  );
}
