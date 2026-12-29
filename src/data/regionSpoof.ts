// Same M4 Pro and macOS build (26C91) in both observations.
// See the CH/A and B/A rows in RegionSpoof-UK's REGIONS.md.
export const regionChecks = [
  { label: "GREYMATTER", original: 4, uk: 4 },
  { label: "Siri with App Intents", original: 2, uk: 4 },
  { label: "Foundation Models", original: 2, uk: 4 },
] as const;

export type RegionCheck = (typeof regionChecks)[number];

// This is the visitor's rule, not Apple's eligibility algorithm.
export function evaluateChecks(selected: readonly RegionCheck[], run: "original" | "uk") {
  return selected.length ? selected.every(check => check[run] === 4) : null;
}
