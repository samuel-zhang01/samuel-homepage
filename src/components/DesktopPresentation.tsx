"use client";

import { Children, cloneElement, createContext, isValidElement, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { projectText } from "@/lib/projectCopy";
import { desktopCopy } from "./desktopCopy";
import { homepageCopy } from "./homepageCopy";
import { profileCopy } from "./profileCopy";
import { projectMenuCopy } from "./projectMenuCopy";
import { System7Icon, type System7IconKind } from "./System7Icon";

const desktopText = { ...projectMenuCopy, ...desktopCopy, ...profileCopy, ...homepageCopy };

export function translateText(locale: Locale, source: string): string {
  return projectText(locale, desktopText, source);
}

const SystemLocaleContext = createContext<Locale>("en-GB");

export function useSystemLocale(): Locale {
  return useContext(SystemLocaleContext);
}

export function ClassicModuleLoading() {
  const locale = useSystemLocale();
  return <div className="classic-module-loading" role="status"><strong>{translateText(locale, "Opening application…")}</strong><span aria-hidden="true"><i /></span><div className="classic-module-loading__paper" aria-hidden="true"><b /><b /><b /></div></div>;
}

const TRANSLATED_ATTRIBUTES = ["aria-label", "title", "placeholder", "alt"] as const;

function localiseNode(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === "string") return translateText(locale, node);
  if (Array.isArray(node)) {
    // `Children.toArray` flattens nested JSX arrays and gives every element a
    // stable key before localisation clones it. This matters here because the
    // boundary sees both authored sibling lists and the output of mapped lists.
    return Children.toArray(node).map((child) => localiseNode(child, locale));
  }
  if (!isValidElement<Record<string, unknown>>(node)) return node;

  const translatedProps: Record<string, unknown> = {};
  for (const attribute of TRANSLATED_ATTRIBUTES) {
    const value = node.props[attribute];
    if (typeof value === "string") translatedProps[attribute] = translateText(locale, value);
  }
  if ("children" in node.props) {
    translatedProps.children = localiseNode(node.props.children as ReactNode, locale);
  }
  return cloneElement(node, translatedProps);
}

export function TranslationBoundary({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <SystemLocaleContext.Provider value={locale}>
      {localiseNode(children, locale)}
    </SystemLocaleContext.Provider>
  );
}

export function PixelIcon({ kind, small = false }: { kind: System7IconKind; small?: boolean }) {
  return (
    <span className={`pixel-icon pixel-icon--${kind}${small ? " pixel-icon--small" : ""}`} aria-hidden="true">
      <System7Icon kind={kind} miniature={small} />
    </span>
  );
}
