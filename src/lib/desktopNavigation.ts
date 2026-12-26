export function desktopFragmentId(hash: string): string {
  const value = hash.startsWith("#") ? hash.slice(1) : hash;
  try {
    return decodeURIComponent(value);
  } catch {
    // An unknown or malformed fragment is still a valid page destination.
    // Preserve its literal value so missing-anchor focus falls back normally.
    return value;
  }
}

export function focusDesktopFragment(hash: string, container: ParentNode = document): boolean {
  const target = document.getElementById(desktopFragmentId(hash));
  if (!target || !container.contains(target)) return false;
  target.scrollIntoView({ block: "start", behavior: "instant" });
  if (target.tabIndex < 0) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  return true;
}
