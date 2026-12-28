// Server-safe UI helpers (Helper.tsx is a client module, so keep these separate).

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** Fix casing in service names that come from the data files ("Ai Ml" → "AI ML"). */
export const prettify = (label: string) =>
  label
    .trim()
    .replace(/\bAi\b/g, "AI")
    .replace(/\bMl\b/g, "ML")
    .replace(/\bUI-UX\b/g, "UI/UX");
