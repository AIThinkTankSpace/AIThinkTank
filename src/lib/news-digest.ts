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
  {
    date: "2026-12-15",
    headline: "Nvidia is latest to challenge Jev with its first open weight decision model",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/",
  },
  {
    date: "2026-12-15",
    headline: "Will a cuter robot get physical AI into homes faster?",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/15/will-a-cuter-robot-get-physical-ai-into-homes-faster/",
  },
  {
    date: "2026-12-15",
    headline: "AI agents are running into a busywork problem",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/15/ai-agents-are-running-into-a-busywork-problem/",
  },
  {
    date: "2026-12-14",
    headline: "Perplexity raises at $35B valuation with participation from Nvidia",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/",
  },
  {
    date: "2026-12-14",
    headline: "OpenAI&#8217;s Skydive offers high-speed voice-controlled computer use",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/",
  },
  {
    date: "2026-12-14",
    headline: "Kara raises $8.2M to cool AI chips with lab-grown diamonds",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/14/kara-raises-8-2m-to-cool-ai-chips-with-lab-grown-diamonds/",
  },
  {
    date: "2026-12-14",
    headline: "Google&#8217;s new Gemini agent takes on Muse and Instinct",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/14/googles-new-gemini-agent-takes-on-muse-and-instinct/",
  },
  {
    date: "2026-12-14",
    headline: "The AI clone economy",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/14/1152838/the-ai-clone-economy/",
  },
  {
    date: "2026-12-13",
    headline: "Claude users’ biggest request is AI safety",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/",
  },
  {
    date: "2026-12-13",
    headline: "There&#8217;s more to the AI viking slop that&#8217;s circulating the internet",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/13/theres-more-to-the-ai-viking-slop-thats-circulating-the-internet/",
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
