import type { CollectionEntry } from "astro:content";

type ExperienceEntry = CollectionEntry<"experiences">;

/** The most recently started role that has no end date. */
export function getCurrentRole(
  experiences: ExperienceEntry[],
): ExperienceEntry | undefined {
  return experiences
    .filter((experience) => !experience.data.endDate)
    .sort((a, b) => b.data.startDate.valueOf() - a.data.startDate.valueOf())[0];
}
