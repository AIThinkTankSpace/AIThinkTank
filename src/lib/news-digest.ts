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
  {
    date: "2026-12-17",
    headline: "Former AI researchers allege OpenAI and Anthropic bent safety standards to stay competitive",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/",
  },
  {
    date: "2026-12-16",
    headline: "Google launches Titanium, its first dedicated frontier cyber model",
    audiences: ["ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/",
  },
  {
    date: "2026-12-16",
    headline: "State AGs say they don’t need new laws to rein in frontier AI",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/",
  },
  {
    date: "2026-12-16",
    headline: "Ramp’s valuation nearly doubles in six months with $3B raise",
    audiences: ["ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/ramps-valuation-nearly-doubles-in-six-months-with-3b-raise/",
  },
  {
    date: "2026-12-16",
    headline: "Adobe will let Photoshop and Lightroom users turn off generative AI",
    audiences: ["ai-for-kids", "ai-for-teens", "ai-for-corporates"],
    link: "https://techcrunch.com/2026/12/16/adobe-will-let-photoshop-and-lightroom-users-turn-off-generative-ai/",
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
