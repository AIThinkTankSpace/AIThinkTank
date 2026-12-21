// "I am a…" roles for the homepage. Each role shows 3 free starting points.
// Links point to existing guides for now; role pages come later.

export interface RoleLink {
  label: string;
  href: string;
}

export interface Role {
  id: string;
  name: string;
  intro: string;
  page?: string; // simple-English role page, when ready
  pageLabel?: string;
  links: RoleLink[];
}

export const roles: Role[] = [
  {
    id: "homemaker",
    name: "Homemaker",
    intro: "Use AI for everyday jobs at home, at your own pace.",
    page: "/for/homemaker",
    links: [
      { label: "AI in plain words", href: "/ai-for-corporates/ai-glossary-in-plain-english" },
      { label: "Is ChatGPT safe for my child?", href: "/ai-for-kids/is-chatgpt-safe-for-children" },
      { label: "How to set safety controls on AI apps", href: "/ai-for-kids/parental-controls-for-ai-apps" },
    ],
  },
  {
    id: "teacher",
    name: "Teacher",
    intro: "Explain AI to your class and set fair rules for homework.",
    links: [
      { label: "How to explain AI to a child", href: "/ai-for-kids/how-to-explain-ai-to-a-10-year-old" },
      { label: "Homework and AI: what is fair?", href: "/ai-for-teens/ai-for-homework-without-cheating" },
      { label: "Free tool: is this AI use OK?", href: "/tools/homework-zone" },
    ],
  },
  {
    id: "office-worker",
    name: "Office or bank worker",
    intro: "Save time on everyday tasks like emails and notes.",
    page: "/for/office-and-bank-staff",
    pageLabel: "Start here: 12 small free steps",
    links: [
      { label: "ChatGPT at work: a simple guide", href: "/ai-for-corporates/chatgpt-at-work-practical-guide-for-professionals" },
      { label: "AI tools anyone at work can use", href: "/ai-for-corporates/ai-tools-any-manager-can-use-today" },
      { label: "AI and jobs: what will really change?", href: "/ai-for-corporates/ai-and-jobs-what-will-actually-change" },
    ],
  },
  {
    id: "government-employee",
    name: "Government employee",
    intro: "Use AI carefully, and keep private information safe.",
    page: "/for/office-and-bank-staff",
    pageLabel: "Start here: 12 small free steps",
    links: [
      { label: "ChatGPT at work: a simple guide", href: "/ai-for-corporates/chatgpt-at-work-practical-guide-for-professionals" },
      { label: "Keeping data private when using AI", href: "/ai-for-corporates/ai-security-and-data-privacy-for-business-leaders" },
      { label: "AI in plain words", href: "/ai-for-corporates/ai-glossary-in-plain-english" },
    ],
  },
  {
    id: "business-owner",
    name: "Shop or business owner",
    intro: "Small, low-cost ways AI can help your business.",
    links: [
      { label: "AI tools you can use today", href: "/ai-for-corporates/ai-tools-any-manager-can-use-today" },
      { label: "Common AI mistakes to avoid", href: "/ai-for-corporates/ai-mistakes-companies-make-and-how-to-avoid-them" },
      { label: "Keeping customer data safe", href: "/ai-for-corporates/ai-security-and-data-privacy-for-business-leaders" },
    ],
  },
  {
    id: "skilled-worker",
    name: "Skilled worker",
    intro: "Electrician, tailor, driver, beautician or cook: small ways AI can help with messages and prices.",
    links: [
      { label: "AI in plain words", href: "/ai-for-corporates/ai-glossary-in-plain-english" },
      { label: "AI tools you can use today", href: "/ai-for-corporates/ai-tools-any-manager-can-use-today" },
      { label: "AI and jobs: what will really change?", href: "/ai-for-corporates/ai-and-jobs-what-will-actually-change" },
    ],
  },
  {
    id: "nurse",
    name: "Nurse or health worker",
    intro: "Understand what patients and families are asking AI, and keep patient details private.",
    links: [
      { label: "AI in plain words", href: "/ai-for-corporates/ai-glossary-in-plain-english" },
      { label: "Keeping data private when using AI", href: "/ai-for-corporates/ai-security-and-data-privacy-for-business-leaders" },
      { label: "ChatGPT at work: a simple guide", href: "/ai-for-corporates/chatgpt-at-work-practical-guide-for-professionals" },
    ],
  },
  {
    id: "grandparent",
    name: "Retired or grandparent",
    intro: "Learn what AI is, at your own pace, and what the children around you are using.",
    links: [
      { label: "AI in plain words", href: "/ai-for-corporates/ai-glossary-in-plain-english" },
      { label: "How to explain AI to a child", href: "/ai-for-kids/how-to-explain-ai-to-a-10-year-old" },
      { label: "Is ChatGPT safe for children?", href: "/ai-for-kids/is-chatgpt-safe-for-children" },
    ],
  },
];

export const tipOfTheWeek = {
  date: "20 December 2026",
  title: "Ask AI to explain a long letter",
  steps: [
    "Copy the text of a long letter or notice.",
    "Paste it into an AI app and type: \"Explain this in 5 short sentences.\"",
    "Never paste bank, card or ID numbers.",
  ],
};
