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
    date: "2026-12-10",
    headline: "Here is Jensen Huang&#8217;s plan to stop Nvidia chip diversion",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/",
  },
  {
    date: "2026-12-10",
    headline: "Google engineer resigns over ‘reckless pace of AI development’",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/google-engineer-resigns-over-reckless-pace-of-ai-development/",
  },
  {
    date: "2026-12-10",
    headline: "Gemini in Chrome can now automatically apply saved AI skills",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/gemini-in-chrome-can-now-automatically-apply-saved-ai-skills/",
  },
  {
    date: "2026-12-10",
    headline: "Instinct brings its AI agent to Google Messages with RCS support",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/instinct-brings-its-ai-agent-to-google-messages-with-rcs-support/",
  },
  {
    date: "2026-12-10",
    headline: "Sunflower’s AI email app is designed to make your inbox a calmer place",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/sunflowers-ai-email-app-is-designed-to-make-your-inbox-a-calmer-place/",
  },
  {
    date: "2026-12-09",
    headline: "Claude&#8217;s new explore page will let you find artifacts created by your colleagues",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/09/claudes-new-explore-page-will-let-you-find-artifacts-created-by-your-colleagues/",
  },
  {
    date: "2026-12-09",
    headline: "As Google launches its AI agent &#8216;minis,&#8217; Meta&#8217;s Muse comes to Messenger",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger/",
  },
  {
    date: "2026-12-09",
    headline: "ChatGPT is once again Apple&#8217;s most downloaded free iPhone app in the US",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/09/chatgpt-is-once-again-apples-most-downloaded-free-iphone-app-in-the-us/",
  },
  {
    date: "2026-12-09",
    headline: "Founder who sold Fig to Amazon raises $41M to bring vibe coding to businesses",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/09/founder-who-sold-fig-to-amazon-raises-41m-to-bring-vibe-coding-to-businesses/",
  },
  {
    date: "2026-12-09",
    headline: "Billionaire investor Chamath Palihapitiya is betting Arizona will be the next AI data center hotspot",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/09/billionaire-investor-chamath-palihapitiya-is-betting-arizona-will-be-the-next-ai-data-center-hotspot/",
  },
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
