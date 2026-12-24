import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { toBlogSlug } from "../../lib/content-slugs";
import { renderOgImage } from "../../lib/og-image";
import { OG_PAGES } from "../../lib/og-pages";

export async function getStaticPaths() {
  const [posts, projects, experiences, guides, trustCenter] = await Promise.all([
    getCollection("blog"),
    getCollection("projects"),
    getCollection("experiences"),
    getCollection("guides"),
    getCollection("trustCenterGuide"),
  ]);

  return [
    ...Object.entries(OG_PAGES).map(([slug, props]) => ({
      params: { slug },
      props,
    })),
    ...posts.map((post: CollectionEntry<"blog">) => ({
      params: { slug: `blog/${toBlogSlug(post.id)}` },
      props: { title: post.data.title, label: "Blog" },
    })),
    ...projects.map((project: CollectionEntry<"projects">) => ({
      params: { slug: `projects/${project.id}` },
      props: { title: project.data.title, label: "Project" },
    })),
    ...experiences.map(({ id, data }: CollectionEntry<"experiences">) => ({
      params: { slug: `experiences/${id}` },
      props: { title: `${data.role} at ${data.company}`, label: "Experience" },
    })),
    ...guides.map((guide: CollectionEntry<"guides">) => ({
      params: { slug: `guides/${guide.id}` },
      props: { title: guide.data.title, label: "ISO 27001 guide" },
    })),
    ...trustCenter.map((chapter: CollectionEntry<"trustCenterGuide">) => ({
      params: { slug: `guides/trust-center/${chapter.id}` },
      props: { title: chapter.data.title, label: "Trust Center guide" },
    })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const image = await renderOgImage(props.title, props.label);
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/png" },
  });
};
