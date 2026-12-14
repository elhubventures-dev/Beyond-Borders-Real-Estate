import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

/**
 * User-agent tokens checked against vendor docs (Dec 2026):
 * OpenAI: OAI-SearchBot, GPTBot, ChatGPT-User — https://developers.openai.com/api/docs/bots
 * Anthropic: ClaudeBot, Claude-User, Claude-SearchBot
 * Perplexity: PerplexityBot, Perplexity-User
 * Google: Googlebot, Google-Extended
 * Microsoft: Bingbot
 * Apple: Applebot-Extended
 * Common Crawl: CCBot
 *
 * A named group does not inherit the * group, so each group repeats the preview disallow.
 * Search and training bots are both allowed, by owner choice.
 */
const agents = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: agents.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: "/email-preview/",
    })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
