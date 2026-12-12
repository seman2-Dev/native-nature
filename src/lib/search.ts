export interface Searchable {
  /** Common, scientific and local names. */
  names: string[];
  keywords: string[];
  text: string[];
}

/** Lower case without Latin accents. Other scripts are left intact. */
export const normalize = (value: string) => value.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** 0 means no match. Every word of the query must appear somewhere (partial words count). */
export function scoreMatch(item: Searchable, query: string): number {
  const q = normalize(query);
  if (!q) return 1;
  const names = item.names.filter(Boolean).map(normalize);
  const keywords = normalize(item.keywords.join(" | "));
  const text = normalize(item.text.join(" | "));
  let total = names.includes(q) ? 200 : names.some((n) => n.startsWith(q)) ? 80 : 0;

  for (const word of q.split(/\s+/)) {
    const score = names.some((n) => n.startsWith(word) || n.includes(` ${word}`)) ? 60
      : names.some((n) => n.includes(word)) ? 40
      : keywords.includes(word) ? 20
      : text.includes(word) ? 5 : 0;
    if (!score) return 0;
    total += score;
  }
  return total;
}

/** Matching items, best first; ties keep their original order. */
export const search = <T extends Searchable>(items: T[], query: string): T[] =>
  items.map((item) => ({ item, score: scoreMatch(item, query) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item);
