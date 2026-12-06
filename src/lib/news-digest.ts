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
