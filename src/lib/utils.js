// Utility: cn (className merge) — same as shadcn utils
export function cn(...inputs) {
  return inputs
    .flatMap(i => (typeof i === "string" ? i : Array.isArray(i) ? i : Object.entries(i || {}).filter(([,v]) => !!v).map(([k]) => k)))
    .filter(Boolean)
    .join(" ");
}
