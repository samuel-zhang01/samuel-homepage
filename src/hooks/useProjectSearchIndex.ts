import { useSyncExternalStore } from "react";
import { projects } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { parseProjectSearchIndex, type ProjectSearchIndex } from "@/lib/projectSearch";

type Snapshot = ProjectSearchIndex | "loading" | "failed";
const slugs = projects.map(project => project.slug);
const readPending = () => "loading" as const;
const skipSubscription = () => () => {};

// Only validated public catalogues are retained. Queries stay in their own window.
function createCatalogue(locale: Locale) {
  const listeners = new Set<() => void>();
  let snapshot: Snapshot = "loading";
  let request: AbortController | undefined;

  function publish(next: Snapshot) {
    snapshot = next;
    listeners.forEach(notify => notify());
  }

  async function load() {
    if (request || !listeners.size || snapshot instanceof Map) return;
    const controller = new AbortController();
    request = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15_000);
    publish("loading");
    try {
      const response = await fetch(`/search/project-text-${locale.toLowerCase()}.json`, { signal: controller.signal, credentials: "same-origin" });
      if (!response.ok) throw new Error("Search index unavailable");
      const data: unknown = await response.json();
      controller.signal.throwIfAborted();
      publish(parseProjectSearchIndex(data, slugs));
    } catch {
      if (request === controller) publish("failed");
    } finally {
      window.clearTimeout(timeout);
      if (request === controller) request = undefined;
    }
  }

  function subscribe(notify: () => void) {
    listeners.add(notify);
    if (snapshot === "loading") void load();
    return () => {
      listeners.delete(notify);
      if (listeners.size) return;
      // A dismissed Find must not interrupt Projects, or the next search.
      request?.abort();
      request = undefined;
      if (snapshot === "failed") snapshot = "loading";
    };
  }

  return { subscribe, read: () => snapshot, retry: load };
}

const catalogues = {
  "en-GB": createCatalogue("en-GB"),
  "en-US": createCatalogue("en-US"),
  "zh-CN": createCatalogue("zh-CN"),
  "zh-TW": createCatalogue("zh-TW"),
};

export function useProjectSearchIndex(locale: Locale, enabled: boolean) {
  const catalogue = catalogues[locale];
  const result = useSyncExternalStore(
    enabled ? catalogue.subscribe : skipSubscription,
    enabled ? catalogue.read : readPending,
    readPending,
  );
  return {
    index: result instanceof Map ? result : undefined,
    loading: enabled && result === "loading",
    error: enabled && result === "failed",
    retry: catalogue.retry,
  };
}
