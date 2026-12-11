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
    date: "2026-12-11",
    headline: "SpaceX is building a 64-foot wall around its data center. Will it stop complaints?",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/11/spacex-is-building-a-64-foot-wall-around-its-data-centers-will-it-stop-complaints/",
  },
  {
    date: "2026-12-11",
    headline: "SpaceX-inspired heat pump startup raises $320M to cool data centers",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/",
  },
  {
    date: "2026-12-11",
    headline: "Sex, drugs, and security clearances: The trouble with nationalizing AI",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/11/sex-drugs-and-security-clearances-the-trouble-with-nationalizing-ai/",
  },
  {
    date: "2026-12-11",
    headline: "AI agent Instinct rolls out its own app ahead of WhatsApp removal",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/ai-agent-instinct-rolls-out-its-own-app-ahead-of-whatsapp-removal/",
  },
  {
    date: "2026-12-11",
    headline: "Nvidia&#8217;s stock gives back its Huang bump entirely",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/10/nvidias-stock-gives-back-its-huang-bump-entirely/",
  },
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
