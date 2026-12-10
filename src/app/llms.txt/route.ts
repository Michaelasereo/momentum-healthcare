import { products, services, site } from "@/lib/site";
import { consultingPages, productIntros, servicePages } from "@/lib/pages";

// llms.txt — a plain-text map of the site for AI assistants (https://llmstxt.org).
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${servicePages[s.slug]?.intro ?? s.short}`),
    ...Object.values(consultingPages).map((p) => `- [${p.title}](${site.url}${p.path}): ${p.intro}`),
    "",
    "## Products",
    ...products.map((p) => `- [${p.title}](${site.url}/products/${p.slug}): ${productIntros[p.slug]}`),
    "",
    "## Company",
    `- [About](${site.url}/about)`,
    `- [Request a demo](${site.url}/request-a-demo)`,
    `- [Contact](${site.url}/contact): ${site.email}`,
    "",
    "## Resources",
    `- [Blog](${site.url}/blog)`,
    `- [Projects](${site.url}/projects)`,
    `- [Reports](${site.url}/reports)`,
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
