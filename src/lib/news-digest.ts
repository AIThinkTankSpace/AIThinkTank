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
  {
    date: "2026-12-04",
    headline: "Here’s how AI is hijacking the drug industry from the inside",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/04/1150713/heres-how-ai-is-hijacking-the-drug-industry-from-the-inside/",
  },
  {
    date: "2026-12-04",
    headline: "Air-breathing engines are in a race for the lowest Earth orbits",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/04/1150807/air-breathing-electric-propulsion-race-for-very-low-earth-orbit/",
  },
  {
    date: "2026-12-05",
    headline: "OpenAI and Anthropic found ‘weaknesses’ in internet cryptography",
    audiences: ["ai-for-corporates"],
    link: "https://www.theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography",
  },
  {
    date: "2026-12-05",
    headline: "In new SEC filing, Nvidia faults its own bosses as Huang probe continues",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/04/in-new-sec-filing-nvidia-faults-its-own-bosses-as-huang-probe-continues/",
  },
  {
    date: "2026-12-05",
    headline: "OpenAI&#8217;s annualized revenue reportedly hovers at $50B",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/04/openais-annualized-revenue-reportedly-hovers-at-50b/",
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
