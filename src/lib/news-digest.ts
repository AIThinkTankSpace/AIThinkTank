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
  {
    date: "2026-12-04",
    headline: "OpenAI is restricting its independent evaluators, Apollo Research exec says",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/",
  },
  {
    date: "2026-12-04",
    headline: "Jensen Huang&#8217;s testimony has made Nvidia&#8217;s mess a lot bigger",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/04/jensen-huangs-testimony-has-made-nvidias-mess-a-lot-bigger/",
  },
  {
    date: "2026-12-04",
    headline: "The Download: Air-breathing satellites and AI&#8217;s drug industry takeover",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/04/1150892/the-download-air-breathing-satellites-ai-drug-industry/",
  },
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
