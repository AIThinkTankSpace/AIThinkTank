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
    date: "2026-12-04",
    headline: "The biggest obstacle to runaway AI is paying for compute",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/04/the-biggest-obstacle-to-runaway-ai-is-paying-for-compute/",
  },
  {
    date: "2026-12-04",
    headline: "Nvidia CEO Jensen Huang’s credibility takes a beating in the Senate",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/03/nvidia-ceo-jensen-huangs-credibility-takes-a-beating-in-the-senate/",
  },
  {
    date: "2026-12-03",
    headline: "The most important indicator in AI hasn&#8217;t turned red yet",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/03/the-most-important-indicator-in-ai-hasnt-turned-red-yet/",
  },
  {
    date: "2026-12-03",
    headline: "Nvidia CEO Jensen Huang blamed supply chain ‘leakages’ for chip smuggling",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/03/nvidia-ceo-jensen-huang-blamed-supply-chain-leakages-for-chip-smuggling/",
  },
  {
    date: "2026-12-03",
    headline: "Huang explains why Nvidia banned Megaspeed in June 2025",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/03/huang-explains-why-nvidia-banned-megaspeed-in-june-2025/",
  },
  {
    date: "2026-12-03",
    headline: "OpenAI reverses Cursor cutoff after new deal with SpaceX",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/",
  },
  {
    date: "2026-12-02",
    headline: "Bernie Sanders declares AI a &#8216;national emergency&#8217; and calls upon Congress to…",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/02/bernie-sanders-declares-ai-a-national-emergency-and-calls-upon-congress-to-prevent-a-catastrophe-for-humanity/",
  },
  {
    date: "2026-12-02",
    headline: "Perplexity caught an autonomous AI hacker trying to steal tokens",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/",
  },
  {
    date: "2026-12-02",
    headline: "AI software factories still need human help, says Sonar CEO Tariq Shaukat",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/02/ai-software-factories-still-need-human-help-says-sonar-ceo-tariq-shaukat/",
  },
  {
    date: "2026-12-02",
    headline: "Nvidia CEO Jensen Huang’s hearing in a word: Yikes",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/02/nvidia-ceo-jensen-huangs-hearing-in-a-word-yikes/",
  },
  {
    date: "2026-12-01",
    headline: "You can now use Claude by talking to your Apple Watch",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/01/you-can-now-use-claude-by-talking-to-your-apple-watch/",
  },
  {
    date: "2026-12-01",
    headline: "Once worth over $1B, bankrupt Character.AI is poised to sell user data for $10M to an anonymous…",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/01/once-worth-over-1b-bankrupt-character-ai-is-poised-to-sell-user-data-for-10m-to-an-anonymous-bidder/",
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
