import type { MetadataRoute } from "next";
import { getJobs, getPosts, getProjects, getReports } from "@/lib/content";
import { staticPaths } from "@/lib/pages";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, reports, jobs] = await Promise.all([getPosts(), getProjects(), getReports(), getJobs()]);
  const paths = [
    ...staticPaths,
    ...posts.map((p) => `/blog/${p.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...reports.map((r) => `/reports/${r.slug}`),
    ...jobs.filter((j) => j.momentum).map((j) => `/careers/${j.slug}`),
  ];
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" || path.startsWith("/blog") ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
