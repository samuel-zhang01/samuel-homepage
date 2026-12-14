"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { projectText } from "@/lib/projectCopy";
import { projectVisualShowcaseCopy } from "./copy/projectVisualShowcaseCopy";
import { useProjectLocale } from "./ProjectTranslationBoundary";
import styles from "./ProjectImageViewport.module.css";

type ProjectImageViewportProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  locale?: Locale;
  actions?: ReactNode;
  documentLayout?: boolean;
};

export function ProjectImageViewport({ src, alt, width, height, locale, actions, documentLayout = false }: ProjectImageViewportProps) {
  const contextLocale = useProjectLocale();
  const t = (source: string) => projectText(locale ?? contextLocale, projectVisualShowcaseCopy, source);
  const [inspect, setInspect] = useState(false);
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (documentLayout && inspect) stage.current?.focus();
  }, [documentLayout, inspect]);
  const controls = <div className={documentLayout ? styles.textActions : styles.actions}>
    <button type="button" className={documentLayout ? "s7-link" : "s7-button"} aria-controls={id} onClick={() => setInspect(current => !current)}>
      {t(inspect ? "Fit image" : "Inspect at full size")}
    </button>
    {actions}
  </div>;

  return (
    <>
      {!documentLayout && controls}
      <div
        ref={stage}
        id={id}
        className={styles.imageStage}
        data-inspect={inspect}
        data-document={documentLayout || undefined}
        style={{ "--image-width": `${width}px`, "--image-ratio": width / height } as CSSProperties}
        tabIndex={inspect ? 0 : undefined}
        role={inspect ? "region" : undefined}
        aria-label={inspect ? t("Scroll to inspect the original image.") : undefined}
      >
        <Image unoptimized src={src} alt={alt} width={width} height={height} />
      </div>
      {documentLayout && controls}
    </>
  );
}
