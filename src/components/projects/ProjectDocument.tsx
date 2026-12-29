"use client";

import { portfolioOrigin } from "@/lib/siteOrigin";
import { getProjectText } from "@/lib/projectNarrative";

import { useContext, useState, type MouseEvent, type PointerEvent } from "react";
import { projects, hasEmbeddedProjectDemo, type Project } from "@/data/projects";
import { localeSlug, type Locale } from "@/lib/i18n";
import { projectText, type ProjectCopyTable } from "@/lib/projectCopy";
import { ProjectLocaleProvider } from "./ProjectTranslationBoundary";
import { ProjectCaseBrief, ProjectStoryIntro } from "./ProjectCaseBrief";
import { ProjectWindowContext } from "./ProjectWindowContext";
import { ProjectArtwork } from "./ProjectArtwork";
import ProjectVisualShowcase from "./ProjectVisualShowcase";

import styles from "./ProjectDocument.module.css";

const copy = {
  "Ongoing": ["持续进行", "持續進行"],
  "All projects": ["全部项目", "全部專案"],
  "More actions": ["更多操作", "更多操作"],
  "Connections": ["项目关联", "專案關聯"],
  "Explore the project": ["探索项目", "探索專案"],
  "Open showcase PDF": ["打开展示 PDF", "開啟展示 PDF"],
  "Open PDF": ["打开 PDF", "開啟 PDF"],
  "Share project": ["分享项目", "分享專案"],
  "Copy a link to share this project": ["复制链接，分享此项目", "複製連結，分享此專案"],
  "Opens in a desktop window": ["在桌面窗口中打开", "在桌面視窗中開啟"],
  "Project link": ["项目链接", "專案連結"],
  "Copy link": ["复制链接", "複製連結"],
  "Link copied": ["链接已复制", "連結已複製"],
  "Copy this address": ["复制此地址", "複製此位址"],
  "Project navigation": ["项目导航", "專案導覽"],
  "Part of {project}": ["所属项目：{project}", "所屬專案：{project}"],
  "Chapters": ["章节", "章節"],
  "Read more": ["了解更多", "瞭解更多"],
  "Built with": ["使用的工具", "使用的工具"],
  "Open application": ["打开应用", "開啟應用程式"],
  "Open live website": ["打开在线网站", "開啟線上網站"],
  "Open related application": ["打开相关应用", "開啟相關應用程式"],
  "View repository": ["查看代码库", "查看程式碼儲存庫"],
  "Source code is private.": ["源代码不公开。", "原始碼不公開。"],
  "Source is available under my non-commercial licence.": ["源代码按我的非商业许可证公开。", "原始碼依我的非商業授權條款公開。"],
  "About the demonstration": ["演示说明", "示範說明"],
  "Back to list": ["返回列表", "返回清單"],
  "Open in new tab": ["在新标签页打开", "在新分頁開啟"],
  "Open interactive demo": ["打开交互演示", "開啟互動示範"],
  "Download app": ["下载应用", "下載應用程式"],
  "Closing clears this demo’s unsaved changes.": ["关闭后，此演示中未保存的更改将被清除。", "關閉後，此示範中未儲存的變更將被清除。"],
  "Close demo and return to overview": ["关闭演示并返回概览", "關閉示範並返回概覽"],
  "Return to demo": ["前往交互演示", "前往互動示範"],
  "View full screenshot": ["查看完整截图", "檢視完整截圖"],
} satisfies ProjectCopyTable;

// Native :active can linger after dragging a link, or never start on touch.
// Reflect the press only. The browser still handles clicks, key presses and drags.
function reflectPress({ currentTarget, type, isPrimary, button }: PointerEvent<HTMLElement>) {
  if (isPrimary) currentTarget.toggleAttribute("data-held", type === "pointerdown" && button === 0);
}

const launchFeedback = {
  onPointerDown: reflectPress,
  onPointerUp: reflectPress,
  onPointerCancel: reflectPress,
  onPointerLeave: reflectPress,
};

type SystemApp = NonNullable<Project["systemApp"]> | "sidequest";
export default function ProjectDocument({ slug, locale, onOpenApp, onOpenProject, onBack, onGraph, embedded = false, active = true }: {
  slug: string; locale: Locale; onOpenApp: (id: SystemApp) => void;
  onBack: () => void; onGraph: (slug: string) => void;
  onOpenProject?: (slug: string) => void;
  embedded?: boolean;
  active?: boolean;
}) {
  const project = projects.find((item) => item.slug === slug);
  const hasDemo = Boolean(project && hasEmbeddedProjectDemo(project));
  const hasLiveApp = Boolean(project?.systemApp && project.access === "public-demo" && !project.websiteUrl);
  const primaryPdf = !project?.demo && !project?.websiteUrl ? project?.artifacts?.find(artifact => artifact.kind === "PDF") : undefined;
  const hasReadingLinks = Boolean(project && (project.artifacts?.some(artifact => artifact !== primaryPdf) || (project.sourceUrl && project.access !== "proprietary") || (project.systemApp && !hasLiveApp && !project.websiteUrl)));
  const openActivity = useContext(ProjectWindowContext);
  const [shareStatus, setShareStatus] = useState("");
  const [shareFallback, setShareFallback] = useState("");
  const t = (source: string) => projectText(locale, copy, source);
  const parent = project?.parentSlug ? projects.find((item) => item.slug === project.parentSlug) : undefined;
  const chapters = projects.filter((item) => item.parentSlug === slug);
  const hrefFor = (target: string) => `/${localeSlug(locale)}/projects?project=${encodeURIComponent(target)}`;
  const follow = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    if (!onOpenProject || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpenProject(target);
  };
  const openDemo = () => openActivity?.({ slug, kind: "demo" });
  const share = async () => {
    const url = new URL(`/${localeSlug(locale)}/projects?project=${encodeURIComponent(slug)}`, portfolioOrigin(window.location)).href;
    try { await navigator.clipboard.writeText(url); setShareFallback(""); setShareStatus("Link copied"); }
    catch { setShareFallback(url); setShareStatus("Copy this address"); }
  };
  if (!project) return null;
  return <ProjectLocaleProvider locale={locale}><article className={`system7-project ${styles.document}`} data-embedded={embedded} lang={locale}>
    <nav className={`s7-toolbar s7-action-row ${styles.toolbar}`} aria-label={t("Project navigation")}>
      {project.websiteUrl && <a {...launchFeedback} className={`s7-button is-primary ${styles.launchAction}`} href={project.websiteUrl} target="_blank" rel="noopener noreferrer">{t("Open live website")} ↗</a>}
      {hasDemo && <button {...launchFeedback} className={`s7-button is-primary ${styles.launchAction}`} onClick={openDemo} title={t("Opens in a desktop window")}>{t("Open interactive demo")} ↗</button>}
      {hasLiveApp && <button {...launchFeedback} className={`s7-button is-primary ${hasDemo ? "" : styles.launchAction}`} onClick={() => onOpenApp(project.systemApp!)} title={t("Opens in a desktop window")}>{t("Open application")} ↗</button>}
      {project.downloadUrl && <a className={`s7-button ${project.demo || hasLiveApp || project.websiteUrl ? "" : "is-primary"}`} href={project.downloadUrl} target="_blank" rel="noopener noreferrer">{project.downloadLabel ? getProjectText(locale, project.downloadLabel) : t("Download app")} ↗</a>}
      {primaryPdf && <button className="s7-button is-primary" onClick={() => openActivity?.({ slug, kind: "pdf", artifactHref: primaryPdf.href })} title={getProjectText(locale, primaryPdf.label)}>{t(slug === "growmat" ? "Open showcase PDF" : "Open PDF")} ↗</button>}
      <button className={`s7-button ${embedded ? styles.backToList : ""}`} onClick={onBack}>← {t(embedded ? "Back to list" : "All projects")}</button>
      {shareStatus && <span role="status">{t(shareStatus)}</span>}
    </nav>
    {shareFallback && <label className={styles.shareFallback}>{t("Project link")}<input readOnly value={shareFallback} onFocus={event => event.target.select()} /></label>}
    <header className={styles.header}>
      <div className={styles.titleRow}>
        <ProjectArtwork project={project} />
        <div>
          <h1>{getProjectText(locale, project.title)}</h1>
          <p className={styles.context}>{getProjectText(locale, project.area)} · {project.year === "ONGOING" ? t("Ongoing") : project.year}</p>
        </div>
      </div>
      <p className={styles.summary}>{getProjectText(locale, project.summary)}</p>
      {parent && <a className={styles.parentLink} href={hrefFor(parent.slug)} onClick={(event) => follow(event, parent.slug)}>
        {projectText(locale, copy, "Part of {project}", { project: getProjectText(locale, parent.title) })}
      </a>}
    </header>
    <div className={project.websiteUrl && project.preview?.gallery ? styles.productBody : undefined}>
      <div><ProjectStoryIntro project={project} locale={locale} /></div>
      <div className={styles.preview}><ProjectVisualShowcase key={slug} project={project} locale={locale} active={active} /></div>
      {chapters.length > 0 && <nav className={styles.chapters} aria-label={t("Chapters")}>
        <h2>{t("Chapters")}</h2>
        <ul>{chapters.map(chapter => <li key={chapter.slug}><a href={hrefFor(chapter.slug)} onClick={(event) => follow(event, chapter.slug)}>
          <ProjectArtwork project={chapter} compact />
          <span><strong>{getProjectText(locale, chapter.title)}</strong><span>{getProjectText(locale, chapter.summary)}</span></span>
          <span aria-hidden="true">›</span>
        </a></li>)}</ul>
      </nav>}
      <ProjectCaseBrief project={project} locale={locale} onExplore={hasDemo ? openDemo : undefined} />
    </div>
    {(hasReadingLinks || project.tools.length > 0) && <section className={styles.resources}>
      <h2>{t(hasReadingLinks ? "Read more" : "Built with")}</h2>
      {hasReadingLinks && <ul className={styles.materials}>
        {project.systemApp && !hasLiveApp && !project.websiteUrl && <li><button type="button" className="s7-link" onClick={() => onOpenApp(project.systemApp!)}>{t("Open related application")} ↗</button></li>}
        {project.artifacts?.filter(artifact => artifact !== primaryPdf).map(artifact => <li key={artifact.href}>
          {artifact.kind === "PDF"
            ? <button type="button" className="s7-link" onClick={() => openActivity?.({ slug, kind: "pdf", artifactHref: artifact.href })} title={t("Opens in a desktop window")}>{getProjectText(locale, artifact.label)} ↗</button>
            : <a className="s7-link" href={artifact.href} target="_blank" rel="noopener noreferrer">{getProjectText(locale, artifact.label)} ↗</a>}
        </li>)}
        {project.sourceUrl && project.access !== "proprietary" && <li><a className="s7-link" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">{t("View repository")} ↗</a></li>}
      </ul>}
      {project.sourceVisibility === "private" && <p className={styles.tools}>{t("Source code is private.")}</p>}
      {project.sourceLicence === "source-available" && <p className={styles.tools}>{t("Source is available under my non-commercial licence.")}</p>}
      {project.tools.length > 0 && <p className={styles.tools}>{hasReadingLinks && <strong>{t("Built with")}</strong>} {project.tools.map(tool => getProjectText(locale, tool)).join(" · ")}</p>}
    </section>}
    {project.privacyNote && !project.demo && <section className={styles.boundary}><h2>{t("About the demonstration")}</h2><p>{getProjectText(locale, project.privacyNote)}</p></section>}
    <details className={styles.secondaryActions}>
      <summary>{t("More actions")}</summary>
      <div className="s7-action-row">
        {embedded && <a className="s7-button" href={`/${localeSlug(locale)}/projects?project=${encodeURIComponent(slug)}`} target="_blank" rel="noopener noreferrer">{t("Open in new tab")} ↗</a>}
        <button className="s7-button" onClick={() => onGraph(slug)}>{t("Connections")} ↗</button>
        <button className="s7-button is-share" onClick={share} title={t("Copy a link to share this project")}>{t("Share project")}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1" /><path d="M15 8V4H4v11h4" /></svg></button>
      </div>
    </details>
  </article></ProjectLocaleProvider>;
}
