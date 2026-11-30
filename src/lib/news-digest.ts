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
    date: "2026-11-30",
    headline: "New AI-driven chemistry discovery points the way to ‘alien science’",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/30/new-ai-driven-chemistry-discovery-points-the-way-to-alien-science/",
  },
  {
    date: "2026-11-30",
    headline: "Google backtracks on controversial AI training policy",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/",
  },
  {
    date: "2026-11-30",
    headline: "Nvidia tightens chip controls with new hires and tracking requirements",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/30/nvidia-tightens-chip-controls-with-new-hires-and-tracking-requirements/",
  },
  {
    date: "2026-11-30",
    headline: "Anthropic delays its next AI model as Amodei calls for laws to slow the frontier",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/",
  },
  {
    date: "2026-11-30",
    headline: "Taiwan’s Gigabyte says Nvidia servers reportedly in China were shipped to Malaysia",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/30/taiwans-gigabyte-says-nvidia-server-reportedly-in-china-was-shipped-to-malaysia/",
  },
  {
    date: "2026-11-28",
    headline: "Anthropic denies that Claude is ‘trained to sabotage work’",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
  },
  {
    date: "2026-11-28",
    headline: "OpenAI’s new countersuit accuses Apple of ‘unlawfully pressuring vendors’",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/28/openais-new-countersuit-accuses-apple-of-unlawfully-pressuring-vendors/",
  },
  {
    date: "2026-11-28",
    headline: "Sakana AI&#8217;s CEO says its homegrown models are about more than Japan&#8217;s national security",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/",
  },
  {
    date: "2026-11-26",
    headline: "42 state AGs are trying to stop Character.AI from selling users’ chats",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.theverge.com/policy/1042620/character-ai-sale-state-ags-block-selling-users-chats",
  },
  {
    date: "2026-11-26",
    headline: "Nvidia hits pause on chip shipments to Southeast Asia",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/",
  },
  {
    date: "2026-11-26",
    headline: "The Download: Better bionic hands and AI’s natural-gas boom",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/11/26/1149934/the-download-better-bionic-hands-ai-natural-gas-boom/",
  },
  {
    date: "2026-11-25",
    headline: "The Download: AI swamping open records, and firefighting for permafrost",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/11/25/1149808/the-download-ai-open-records-permafrost-fires/",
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
