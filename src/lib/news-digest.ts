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
    date: "2026-12-18",
    headline: "a16z star Martin Casado on why we shouldn&#8217;t fear an AI security apocalypse",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/18/a16z-star-martin-casado-on-why-we-shouldnt-fear-an-ai-security-apocalypse/",
  },
  {
    date: "2026-12-18",
    headline: "EFF calls on Google to let everyone turn off AI in Search, launches an AI-removing extension",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/18/eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removing-extension/",
  },
  {
    date: "2026-12-18",
    headline: "Anthropic wants to pace AI development. Wall Street is betting on acceleration.",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/18/anthropic-wants-to-pace-ai-development-wall-street-is-betting-on-acceleration/",
  },
  {
    date: "2026-12-18",
    headline: "OpenAI adds live video chat to ChatGPT",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/",
  },
  {
    date: "2026-12-17",
    headline: "The Download: AI&#8217;s year in 10 charts and China&#8217;s grip on rare earths",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://www.technologyreview.com/2026/12/17/1153824/the-download-ai-2026-charts-china-rare-earths/",
  },
  {
    date: "2026-12-18",
    headline: "Thinking Machines launches its real-time AI model in limited preview",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/",
  },
  {
    date: "2026-12-17",
    headline: "Lutnick stands by embattled Nvidia CEO Jensen Huang",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/17/lutnick-stands-by-embattled-nvidia-ceo-jensen-huang/",
  },
  {
    date: "2026-12-17",
    headline: "Mistral takes aim at China’s open AI dominance with two new models",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/",
  },
  {
    date: "2026-12-17",
    headline: "Claude will now let you trigger tasks and write emails by voice",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/",
  },
  {
    date: "2026-12-17",
    headline: "Nvidia&#8217;s board told to testify publicly about chip smuggling next year",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/",
  },
  {
    date: "2026-12-17",
    headline: "How Higgsfield built a fast-growing business around AI video",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/how-higgsfield-built-a-fast-growing-business-around-ai-video/",
  },
  {
    date: "2026-12-17",
    headline: "Meta&#8217;s Muse can now make images and videos, so brace for holiday AI slop",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/",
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
