import type { CollectionEntry } from "astro:content";

type BlogEntry = CollectionEntry<"blog">;

/** Ordered from most to least specific: a post is listed under the first match. */
export const SECURITY_TOPICS = [
  {
    label: "Privacy and Digital Sovereignty",
    tags: ["privacy", "digital-sovereignty"],
  },
  {
    label: "Threats and Malware",
    tags: ["threat-intelligence", "malware", "supply-chain"],
  },
  {
    label: "Governance and Compliance",
    tags: ["compliance", "governance", "iso-27001", "soc2"],
  },
  {
    label: "Application and Infrastructure Security",
    tags: ["security", "incident-response", "penetration-testing"],
  },
];

function topicForPost(post: BlogEntry): string | undefined {
  const tags = post.data.tags ?? [];
  return SECURITY_TOPICS.find((topic) =>
    topic.tags.some((tag) => tags.includes(tag)),
  )?.label;
}

/** Security-related posts, newest first. */
export function getSecurityPosts(posts: BlogEntry[]): BlogEntry[] {
  return posts
    .filter((post) => topicForPost(post) !== undefined)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Security posts grouped by topic, leaving out topics without posts. */
export function groupSecurityPosts(posts: BlogEntry[]) {
  return SECURITY_TOPICS.map(({ label }) => ({
    label,
    posts: getSecurityPosts(posts).filter(
      (post) => topicForPost(post) === label,
    ),
  })).filter((group) => group.posts.length > 0);
}
