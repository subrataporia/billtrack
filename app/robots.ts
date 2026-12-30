import type { MetadataRoute } from "next";
import { siteConfig } from "./lib/site";

// Search and AI crawlers that are explicitly allowed (on top of the "*" rule)
const allowedBots = [
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Google
  "Googlebot",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
];

// Served at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", ...allowedBots].map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
