import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, PerplexityBot)
// are all allowed on public pages; the CMS is blocked.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
