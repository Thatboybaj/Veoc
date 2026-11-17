/**
 * Joins the last two words with a non-breaking space so a heading or
 * statement can never end on a single orphaned word. Works in every browser,
 * unlike `text-wrap: pretty`, and on text of any length, unlike `balance`.
 */
export function noOrphan(text: string): string {
  const i = text.trimEnd().lastIndexOf(" ");
  return i > 0 ? `${text.slice(0, i)} ${text.slice(i + 1)}` : text;
}
