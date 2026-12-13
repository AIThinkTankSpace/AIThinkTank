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
  {
    date: "2026-12-13",
    headline: "Researchers found that video games like Tetris can hinder AI cyberattacks",
    audiences: ["ai-for-kids"],
    link: "https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/",
  },
  {
    date: "2026-12-12",
    headline: "Researchers derailed AI cyberattacks with video games",
    audiences: ["ai-for-kids"],
    link: "https://www.theverge.com/ai-artificial-intelligence/1055420/researchers-derailed-ai-cyberattacks-with-video-games",
  },
  {
    date: "2026-12-12",
    headline: "OpenAI’s new water and power numbers are missing the big picture",
    audiences: ["ai-for-corporates"],
    link: "https://www.theverge.com/report/1055225/openai-chatgpt-water-electricity-disclosures",
  },
  {
    date: "2026-12-12",
    headline: "Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/",
  },
  {
    date: "2026-12-12",
    headline: "OpenAI reportedly sees major revenue slowdown",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
  },
  {
    date: "2026-12-12",
    headline: "Zoox co-founder&#8217;s newest project is a shape-shifting delivery robot",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/11/zoox-co-founders-newest-project-is-a-shape-shifting-delivery-robot/",
  },
  {
    date: "2026-12-11",
    headline: "The Download: AI&#8217;s IVF gamble and Nvidia&#8217;s anti-smuggling plan",
    audiences: ["ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/11/1152456/the-download-ai-ivf-biocreep-nvidia-chip-smuggling/",
  },
  {
    date: "2026-12-11",
    headline: "AI is infiltrating IVF. We don’t know if it’s actually helping.",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/11/1152260/ai-is-infiltrating-ivf-we-dont-know-if-its-actually-helping/",
  },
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
