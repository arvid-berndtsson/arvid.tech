/** Share image text for pages that are not generated from a content collection. */
export const OG_PAGES: Record<string, { title: string; label: string }> = {
  about: { title: "About Arvid Berndtsson", label: "About" },
  blog: {
    title: "Writing on security, engineering, and building",
    label: "Blog",
  },
  experiences: { title: "Professional experience", label: "Experience" },
  guides: { title: "ISO 27001 in practice", label: "Guide" },
  "guides/trust-center": {
    title: "Why a Trust Center matters",
    label: "Guide",
  },
  home: {
    title: "Information Security Lead & Full-Stack Developer",
    label: "arvid.tech",
  },
  now: { title: "What I'm working on now", label: "Now" },
  projects: { title: "Security, compliance, and products", label: "Projects" },
  recommendations: { title: "What people say", label: "Recommendations" },
  security: { title: "How I work with security", label: "Security" },
  "security-research": {
    title: "Security research and writing",
    label: "Research",
  },
};
