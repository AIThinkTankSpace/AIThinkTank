import type { Category } from "./articles";

export interface NewsItem {
  date: string; // "2026-03-15"
  headline: string;
  audiences: Category[]; // which hub pages show this item
  link?: string; // optional external or internal link
}

/**
 * Add new items at the TOP of this array.
 * Keep ~10-15 items max — older ones will be automatically hidden.
 * Each item can target one or more audiences.
 * Always include a source link for credibility.
 */
export const newsItems: NewsItem[] = [
  {
    date: "2026-12-17",
    headline: "How Higgsfield built a fast-growing business around AI video",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/how-higgsfield-built-a-fast-growing-business-around-ai-video/",
  },
  {
    date: "2026-12-17",
    headline: "Meta&#8217;s Muse can now make images and videos, so brace for holiday AI slop",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/",
  },
  {
    date: "2026-12-17",
    headline: "Former AI researchers allege OpenAI and Anthropic bent safety standards to stay competitive",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/",
  },
  {
    date: "2026-12-16",
    headline: "Google launches Titanium, its first dedicated frontier cyber model",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/",
  },
  {
    date: "2026-12-16",
    headline: "State AGs say they don’t need new laws to rein in frontier AI",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/",
  },
  {
    date: "2026-12-16",
    headline: "Ramp’s valuation nearly doubles in six months with $3B raise",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/ramps-valuation-nearly-doubles-in-six-months-with-3b-raise/",
  },
  {
    date: "2026-12-16",
    headline: "Adobe will let Photoshop and Lightroom users turn off generative AI",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/adobe-will-let-photoshop-and-lightroom-users-turn-off-generative-ai/",
  },
  {
    date: "2026-12-16",
    headline: "The Download: The internet&#8217;s bot takeover and introducing AI @ Work",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/16/1148243/the-download-internet-bot-takeover-ai-at-work/",
  },
  {
    date: "2026-12-16",
    headline: "Modernizing enterprise infrastructure for AI",
    audiences: ["ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/16/1148691/modernizing-enterprise-infrastructure-for-ai/",
  },
  {
    date: "2026-12-16",
    headline: "Making data security an advantage in the AI era",
    audiences: ["ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/16/1148156/making-data-security-an-advantage-in-the-ai-era/",
  },
  {
    date: "2026-12-15",
    headline: "Allstate finally admits massive tech outage was caused by AI-driven cyberattacks",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/15/allstate-finally-admits-massive-tech-outage-was-caused-by-ai-driven-cyberattacks/",
  },
  {
    date: "2026-12-15",
    headline: "Goodfire, one of OpenAI&#8217;s safety auditors,  raises $200M at $2.1B valuation",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation/",
  },
];

/**
 * Get news items filtered for a specific hub audience.
 * Returns the most recent `limit` items.
 */
export function getNewsForCategory(category: Category, limit = 5): NewsItem[] {
  return newsItems
    .filter((item) => item.audiences.includes(category))
    .slice(0, limit);
}
