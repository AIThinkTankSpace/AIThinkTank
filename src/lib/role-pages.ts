// Content for the "I am a…" role pages at /for/<role>.
// Writing rules: short sentences (about 12 words or fewer), everyday words,
// explain every AI word the first time, no idioms.

export interface TryItem {
  title: string;
  why: string;
  type: string; // what to type into the AI app
}

export interface RolePageContent {
  id: string;
  roleName: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  readTime: string;
  whatIsAI: string[];
  tryToday: { intro: string; items: TryItem[] };
  safety?: { yes: string[]; watch: string[]; rules: string[] };
  cannotDo: string[];
  words: { word: string; meaning: string }[];
  next: { label: string; text: string; href: string }[];
}

export const rolePages: Record<string, RolePageContent> = {
  parent: {
    id: "parent",
    roleName: "Parent",
    metaTitle: "AI and Your Child: A Calm, Simple Guide for Parents",
    metaDescription:
      "What AI is, 3 safe things to try with your child today, and how to keep your child safe. Simple words, no tech knowledge needed. Free, no sign-up.",
    title: "AI and your child: a calm guide",
    intro:
      "You do not need to be an expert. This page explains AI in simple words. It shows you what to try, and how to keep your child safe.",
    readTime: "About 10 minutes to read",
    whatIsAI: [
      "AI means \"artificial intelligence\". It is a computer program that learns from examples.",
      "It has read a huge amount of text from books and the internet. So it can answer questions and write text.",
      "A \"chatbot\" is an AI you talk to by typing. ChatGPT and Gemini are chatbots.",
      "AI does not think or feel like a person. It guesses the next word, very well.",
      "So it is often helpful. But it can also be wrong, and sound very sure.",
    ],
    tryToday: {
      intro:
        "Try these with your child, sitting together. Use any AI chat app. Copy the words in the grey box.",
      items: [
        {
          title: "Turn homework into a quiz",
          why: "Your child practises. The AI does not do the work for them.",
          type:
            "Ask my child 5 easy questions about fractions. Wait for each answer. Then say if it is right, and explain kindly.",
        },
        {
          title: "Make a short story together",
          why: "It is fun, and it shows that AI can make things up.",
          type:
            "Write a short story about a cat who wants to fly. Use simple words for a 9-year-old. Stop after 5 sentences and ask us what happens next.",
        },
        {
          title: "Catch the AI making a mistake",
          why: "Your child learns to check what AI says. This is the most important skill.",
          type:
            "How many legs does a spider have? Then tell me one fact about spiders that people often get wrong.",
        },
      ],
    },
    safety: {
      yes: [
        "AI can be safe for children when an adult is nearby.",
        "It is good for practice, ideas and simple explanations.",
      ],
      watch: [
        "Most AI chat apps say users must be 13 or older. Check the age rule of each app.",
        "AI can give wrong answers. Check important facts in a book or with a teacher.",
        "Children may share private details without thinking.",
        "Some children copy AI answers for homework. Then they do not learn.",
      ],
      rules: [
        "Use AI in a shared room, not alone behind a closed door.",
        "Never type your full name, address, school or phone number.",
        "Never share photos of yourself or family.",
        "If something feels strange or scary, stop and tell a grown-up.",
        "Use AI to check your work, not to do your work.",
      ],
    },
    cannotDo: [
      "AI does not know your child. You do.",
      "It cannot tell if your child is sad, tired or confused.",
      "It is not a teacher, a doctor or a friend.",
      "It does not always know today's news or local rules.",
      "Your time and attention matter more than any app.",
    ],
    words: [
      { word: "AI", meaning: "A computer program that learns from examples." },
      { word: "Chatbot", meaning: "An AI you talk to by typing, like ChatGPT or Gemini." },
      { word: "Prompt", meaning: "The words you type to ask the AI something." },
    ],
    next: [
      {
        label: "AI games for your child",
        text: "Safe games about AI. No sign-up.",
        href: "/ai-for-kids/explore",
      },
      {
        label: "Set safety controls on AI apps",
        text: "A step-by-step guide for parents.",
        href: "/ai-for-kids/parental-controls-for-ai-apps",
      },
      {
        label: "Homework and AI: what is fair?",
        text: "Where helping ends and cheating starts.",
        href: "/ai-for-teens/ai-for-homework-without-cheating",
      },
    ],
  },
};

export const rolePageIds = Object.keys(rolePages);
