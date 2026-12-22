import type { CollectionEntry } from "astro:content";

type BlogEntry = CollectionEntry<"blog">;

/**
 * Posts that share tags with the given post. Rare tags count for more than
 * common ones, and newer posts win ties.
 */
export function getRelatedPosts(
  post: BlogEntry,
  allPosts: BlogEntry[],
  limit = 3,
): BlogEntry[] {
  const tagCounts = new Map<string, number>();
  for (const { data } of allPosts) {
    for (const tag of data.tags ?? []) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }

  const ownTags = new Set(post.data.tags ?? []);
  return allPosts
    .filter((other) => other.id !== post.id && !other.data.noindex)
    .map((other) => ({
      other,
      score: (other.data.tags ?? [])
        .filter((tag: string) => ownTags.has(tag))
        .reduce(
          (sum: number, tag: string) => sum + 1 / (tagCounts.get(tag) ?? 1),
          0,
        ),
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.other.data.date.valueOf() - a.other.data.date.valueOf(),
    )
    .slice(0, limit)
    .map(({ other }) => other);
}
