export const siteOrigin = "https://samuelzhang.dev";

// Keep local previews on their own port. Public aliases share one canonical URL.
export function portfolioOrigin({ hostname, origin }: Pick<Location, "hostname" | "origin">) {
  return ["samuelzhang.dev", "www.samuelzhang.dev", "me.samuelzhang.co.uk"].includes(hostname)
    ? siteOrigin
    : origin;
}
