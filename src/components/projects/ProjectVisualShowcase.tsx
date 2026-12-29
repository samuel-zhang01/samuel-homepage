"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { getProjectText } from "@/lib/projectNarrative";
import { projectText } from "@/lib/projectCopy";
import { projectShowcaseImages } from "@/data/projectShowcaseImages";
import { projectConceptScience } from "@/data/projectConceptScience";
import { projectConceptProducts } from "@/data/projectConceptProducts";
import { projectShowcaseImagesCopy } from "./copy/projectShowcaseImagesCopy";
import { projectConceptScienceCopy } from "./copy/projectConceptScienceCopy";
import { projectConceptProductsCopy } from "./copy/projectConceptProductsCopy";
import { projectVisualShowcaseCopy as copy } from "./copy/projectVisualShowcaseCopy";
import { ProjectImageViewport } from "./ProjectImageViewport";
import { ProjectConceptScience } from "./ProjectConceptScience";
import { ProjectConceptProducts } from "./ProjectConceptProducts";
import { ProjectCopy } from "./ProjectTranslationBoundary";
import { useScientificExperimentClock } from "./useScientificExperimentClock";
import styles from "./ProjectVisualShowcase.module.css";

export default function ProjectVisualShowcase({ project, locale, active = true }: { project: Project; locale: Locale; active?: boolean }) {
  const images = [...(project.preview ? [project.preview, ...(project.preview.gallery ?? [])] : []), ...(projectShowcaseImages[project.slug] ?? [])].filter((image, index, all) => all.findIndex(candidate => candidate.src === image.src) === index);
  const science = projectConceptScience[project.slug as keyof typeof projectConceptScience];
  const product = projectConceptProducts[project.slug as keyof typeof projectConceptProducts];
  const concept = science ?? product;
  const conceptCopy = science ? projectConceptScienceCopy : projectConceptProductsCopy;
  const t = (source: string) => projectText(locale, copy, source);
  const describe = (source: string) => projectText(locale, conceptCopy, source);
  const imageText = (source: string) => source in projectShowcaseImagesCopy ? projectText(locale, projectShowcaseImagesCopy, source) : getProjectText(locale, source);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduceEffects, setReduceEffects] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const sceneId = useId();
  const lastStep = (concept?.steps.length ?? 1) - 1;
  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => setInView(entries.some(entry => entry.isIntersecting)), { threshold: 0.1 });
    observer.observe(element);
    const updatePreference = () => setReduceEffects(document.documentElement.dataset.reduceEffects === "true");
    updatePreference();
    const preference = new MutationObserver(updatePreference);
    preference.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduce-effects"] });
    return () => { observer.disconnect(); preference.disconnect(); };
  }, []);
  const motionAllowed = useScientificExperimentClock(playing && active && inView && step < lastStep && !reduceEffects, () => setStep(previous => Math.min(lastStep, previous + 1)), 1700);
  useEffect(() => { if (step === lastStep) setPlaying(false); }, [lastStep, step]);
  const selectStep = (next: number) => { setPlaying(false); setStep(next); };
  const togglePlayback = () => {
    if (step === lastStep) setStep(0);
    setPlaying(previous => !previous);
  };
  const compactFigures = images.length > 1 && images.every(image => (image.width ?? 543) <= 500);
  if (!images.length && !concept) return null;
  return <ProjectCopy copy={copy} locale={locale}><section className={styles.showcase} data-product={project.websiteUrl && project.preview?.gallery ? true : undefined} aria-label={t("See the project")} data-reduced={reduceEffects || !motionAllowed}>
    {images.length > 0 && <section className={styles.gallery}>
      <h2 className="s7-heading">{t("Images & results")}</h2>
      <div className={compactFigures ? styles.compactFigures : styles.figures}>
        {images.map(image => <figure key={image.src} className={styles.figure}>
          <figcaption>
            {image.label && <h3>{imageText(image.label)}</h3>}
            <p>{imageText(image.caption)}</p>
          </figcaption>
          <ProjectImageViewport
            src={image.src}
            alt={imageText(image.alt)}
            width={image.width ?? 543}
            height={image.height ?? 172}
            locale={locale}
            documentLayout
            actions={<>
              <a className="s7-link" href={image.src} target="_blank" rel="noopener noreferrer">{t("Open full image")} ↗</a>
              {"source" in image && image.source && <a className="s7-link" href={image.source as string} target="_blank" rel="noopener noreferrer">{t("Read the original")} ↗</a>}
            </>}
          />
        </figure>)}
      </div>
    </section>}
    {concept && <section className={styles.concept}>
      <h2 className="s7-heading">{describe(concept.title)}</h2>
      <div ref={scene} id={sceneId} className={styles.scene} data-step={step} data-playing={playing && motionAllowed && !reduceEffects && inView && active}>
        {science ? <ProjectConceptScience slug={project.slug} step={step} locale={locale} /> : <ProjectConceptProducts slug={project.slug} step={step} locale={locale} />}
      </div>
      <p className={styles.playback}>
        {motionAllowed && !reduceEffects && <button type="button" className="s7-link" aria-controls={sceneId} onClick={togglePlayback}>{t(playing ? "Pause" : "Play the idea")}</button>}
        {step < lastStep && <button type="button" className="s7-link" aria-controls={sceneId} onClick={() => selectStep(step + 1)}>{t("Next step")}</button>}
        <span role="status">{projectText(locale, copy, "Step {step} of {total}", { step: step + 1, total: concept.steps.length })}</span>
      </p>
      <ol className={styles.steps}>
        {concept.steps.map((item, index) => <li key={item.name}>
          <button type="button" className="s7-link" aria-pressed={step === index} aria-controls={sceneId} onClick={() => selectStep(index)}>{describe(item.name)}</button>
          <p>{describe(item.caption)}</p>
        </li>)}
      </ol>
      {concept.note && <p className={styles.note}>{describe(concept.note)}</p>}
    </section>}
  </section></ProjectCopy>;
}
