// What a person sees when they tap their own picture. Everything stays in the panel.
export interface Focus {
  words: { term: string; meaning: string; atWork: string }[];
  usesTitle: string;
  uses: { where: string; text: string; source: string; href: string }[];
  rule: string;
  prints: { title: string; text: string; image: string; files: { label: string; file: string }[] }[];
}

export const focus: Record<string, Focus> = {
  "government-employee": {
    words: [
      { term: "Prompt", meaning: "What you type to AI.", atWork: "“Make this letter shorter” is a prompt." },
      { term: "Chatbot", meaning: "A program you talk to by typing.", atWork: "Many public websites now use one to answer common questions." },
      { term: "Hallucination", meaning: "When AI makes something up.", atWork: "It may give you a rule number that does not exist." },
      { term: "Deepfake", meaning: "A false voice, photo or video made with AI.", atWork: "A “senior officer” on a call may not be real. Call back on a known number." },
    ],
    usesTitle: "Governments are already using AI",
    uses: [
      {
        where: "India",
        text: "Bhashini uses AI to translate between Indian languages, so more people can use public services in their own language.",
        source: "Press Information Bureau",
        href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2182427",
      },
      {
        where: "United Kingdom",
        text: "20,000 government staff tried an AI helper for three months. They said it saved them about 26 minutes a day.",
        source: "GOV.UK, 2025",
        href: "https://www.gov.uk/government/news/landmark-government-trial-shows-ai-could-save-civil-servants-nearly-2-weeks-a-year",
      },
      {
        where: "Singapore",
        text: "The government made its own AI helper, called Pair, for public officers to write and research with.",
        source: "GovTech Singapore",
        href: "https://tech.gov.sg/products-and-services/for-government-agencies/productivity-and-marketing/pair",
      },
    ],
    rule: "Some offices do not allow it. In 2025, India's finance ministry told its staff not to use apps like ChatGPT on office devices. Ask what your office rule is first.",
    prints: [
      {
        title: "For your desk",
        text: "Write your name and fold. Visitors see that you are learning AI.",
        image: "/printables/desk-card-preview.webp",
        files: [
          { label: "With a man", file: "desk-card-office-1.pdf" },
          { label: "With a woman", file: "desk-card-office-2.pdf" },
        ],
      },
      {
        title: "For the noticeboard",
        text: "What never to paste into AI. Useful for the whole office.",
        image: "/printables/noticeboard-office-preview.webp",
        files: [{ label: "Open the poster", file: "noticeboard-office.pdf" }],
      },
      {
        title: "5 things to ask AI",
        text: "Easy questions to try at work. Keep it near your desk.",
        image: "/printables/five-things-office-preview.webp",
        files: [{ label: "Open the page", file: "five-things-office.pdf" }],
      },
      {
        title: "Check AI in 3 steps",
        text: "For the whole team, before anyone sends an AI draft.",
        image: "/printables/check-ai-office-preview.webp",
        files: [{ label: "Open the poster", file: "check-ai-office.pdf" }],
      },
    ],
  },
};
