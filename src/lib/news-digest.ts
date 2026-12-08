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
    date: "2026-12-08",
    headline: "US charges 3 men with diverting Nvidia GPUs to sell to Megaspeed",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/08/us-charges-three-men-with-diverting-nvidia-gpus-to-sell-to-megaspeed/",
  },
  {
    date: "2026-12-08",
    headline: "Nothing&#8217;s $199 notetaking earbuds is the company&#8217;s first bet at AI productivity",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/08/nothings-199-notetaking-earbuds-is-the-companys-first-bet-at-ai-productivity/",
  },
  {
    date: "2026-12-08",
    headline: "Nori launches an AI agent to help families manage their everyday lives",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/08/nori-launches-an-ai-agent-to-help-families-manage-their-everyday-lives/",
  },
  {
    date: "2026-12-08",
    headline: "Nvidia keeps finding out about chip diversion from journalists",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/08/nvidia-keeps-finding-out-about-chip-diversion-from-journalists/",
  },
  {
    date: "2026-12-08",
    headline: "Roblox brings its AI game creation tool Build to the US",
    audiences: ["ai-for-kids"],
    link: "https://techcrunch.com/2026/12/08/roblox-brings-its-ai-game-creation-tool-build-to-the-us/",
  },
  {
    date: "2026-12-07",
    headline: "OpenAI moves to dismiss school shooting lawsuits after judge rejects bid to seal ChatGPT…",
    audiences: ["ai-for-kids", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/",
  },
  {
    date: "2026-12-07",
    headline: "Cohere updates its open source transcription model, launches a nano version",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/",
  },
  {
    date: "2026-12-07",
    headline: "QIZ Security raises $19 million Series A, promising better encryption in a time of cyber anxiety",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/07/qiz-security-raises-19-million-series-a-promising-better-encryption-in-a-time-of-cyber-anxiety/",
  },
  {
    date: "2026-12-06",
    headline: "Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/",
  },
  {
    date: "2026-12-06",
    headline: "Attorney General Todd Blanche doesn&#8217;t think Nvidia committed any crimes",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/06/attorney-general-todd-blanche-doesnt-think-nvidia-committed-any-crimes/",
  },
  {
    date: "2026-12-05",
    headline: "OpenAI and Anthropic say newfound cryptography vulnerabilities ‘aren’t an immediate threat’",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/",
  },
  {
    date: "2026-12-05",
    headline: "YouTube says it’s cutting off ‘fully AI’ tracks from subscription payouts",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/",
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
