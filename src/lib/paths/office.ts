// Learning path for office and bank staff (includes government employees).
// Words reviewed from AITT-Path-Government-Employee-Levels-0-2.md

export interface PathStep {
  id: string;
  title: string;
  // Which portrait in /public/roles asks the question
  asker: string;
  question: string;
  // Two answers. "right" is left out when both answers are fine.
  answers: [string, string];
  right?: 0 | 1;
  reply: string;
  know: string[];
  never?: string[];
  tryIt: string;
  say: string;
}

export interface PathWeek {
  title: string;
  steps: PathStep[];
}

export const officePath = {
  id: "office-and-bank-staff",
  href: "/for/office-and-bank-staff",
  name: "Office and bank staff",
};

export const levelZero: PathWeek[] = [
  {
    title: "What it is",
    steps: [
      {
        id: "what-is-chatgpt",
        title: "What is ChatGPT, really?",
        asker: "office-worker",
        question: "What is ChatGPT doing when it answers me?",
        answers: ["Thinking like a person", "Guessing the next words"],
        right: 1,
        reply: "It is guessing the next words, very well.",
        know: [
          "ChatGPT is a computer program. You type, and it answers.",
          "It learned from a huge amount of writing. It guesses the best next words.",
        ],
        tryIt: "Explain this in your own words to one person today.",
        say: "It doesn't really think. It guesses the next words.",
      },
      {
        id: "you-already-use-ai",
        title: "You already use AI",
        asker: "business-owner",
        question: "Have you ever used AI?",
        answers: ["Yes", "No, never"],
        reply: "Almost everyone with a phone has, often without knowing.",
        know: [
          "Your phone uses AI when it finishes your sentence. Maps use it to guess traffic.",
          "Many banks use it to notice strange payments.",
        ],
        tryIt: "Find one place on your phone where AI already helps you.",
        say: "We were using AI before we knew its name.",
      },
      {
        id: "ai-is-not-search",
        title: "AI is not the same as search",
        asker: "retired",
        question: "Is ChatGPT the same as a Google search?",
        answers: ["Yes, the same", "No, it is different"],
        right: 1,
        reply: "They are different, though some apps now do both.",
        know: [
          "A search shows you pages that people wrote. A chat app writes a new answer for you.",
          "A new answer can have mistakes.",
        ],
        tryIt: "Search for something on your phone. Is there an answer written by AI at the top?",
        say: "Search finds pages. AI writes an answer.",
      },
    ],
  },
  {
    title: "The names people use",
    steps: [
      {
        id: "which-app",
        title: "ChatGPT, Gemini, Copilot, Claude",
        asker: "teacher",
        question: "There are so many AI apps. Do I need them all?",
        answers: ["Just one", "All of them"],
        right: 0,
        reply: "One is enough to begin.",
        know: [
          "ChatGPT, Gemini, Copilot and Claude come from different companies.",
          "They do similar work. Pick one and stay with it for now.",
        ],
        tryIt: "Check if one of them is already on your phone.",
        say: "They are different brands of the same kind of tool.",
      },
      {
        id: "what-is-a-prompt",
        title: "What is a prompt?",
        asker: "government-employee",
        question: "Everyone says “prompt”. What is it?",
        answers: ["A special computer code", "What you type to AI"],
        right: 1,
        reply: "It is just what you type to AI.",
        know: ["A prompt can be a question or a request.", "You can use everyday words. Spelling mistakes are fine."],
        tryIt: "Think of one question you would ask AI. Write it on paper.",
        say: "A prompt is just what you ask.",
      },
      {
        id: "three-words",
        title: "Three words you will hear",
        asker: "student",
        question: "They said the AI was “hallucinating”. What does that mean?",
        answers: ["It made something up", "It has a virus"],
        right: 0,
        reply: "It made something up.",
        know: [
          "Chatbot: a program you talk to.",
          "Generative AI: AI that makes new words or pictures.",
          "Hallucination: when AI makes something up.",
        ],
        tryIt: "Listen for one of these words in the news this week.",
        say: "Hallucination just means AI made it up.",
      },
    ],
  },
  {
    title: "The worries",
    steps: [
      {
        id: "will-ai-take-my-job",
        title: "Will AI take my job?",
        asker: "office-worker",
        question: "Do you worry that AI will take our jobs?",
        answers: ["Yes, sometimes", "Not really"],
        reply: "Many people wonder about this. Nobody can promise what will happen.",
        know: [
          "AI can do some tasks, such as drafting and sorting.",
          "Your office still needs people to decide, to sign, and to answer for the work.",
        ],
        tryIt: "Write down one task AI could help you with, and one that needs you.",
        say: "It may change some tasks. Someone must still take responsibility.",
      },
      {
        id: "am-i-too-late",
        title: "Am I too late?",
        asker: "grandparent",
        question: "Is it too late for us to learn this?",
        answers: ["Yes, others are far ahead", "No, we can start now"],
        right: 1,
        reply: "It is not too late.",
        know: ["ChatGPT first opened to the public in late 2022. This is new for everyone.", "Many people are still learning, just like you."],
        tryIt: "Ask a colleague if they have used AI, and what for.",
        say: "I'm learning it too, slowly.",
      },
      {
        id: "can-i-break-something",
        title: "Can I break something?",
        asker: "retired",
        question: "What if I press the wrong thing?",
        answers: ["I may break my phone", "I can just close it"],
        right: 1,
        reply: "You can close it at any time.",
        know: ["Asking a question will not break your phone.", "The real risk is typing private information. That is easy to avoid."],
        tryIt: "Open one AI app. Look around. Close it. That is enough for today.",
        say: "I can't break it by asking.",
      },
    ],
  },
  {
    title: "Stay safe",
    steps: [
      {
        id: "what-never-to-type",
        title: "What never to type",
        asker: "government-employee",
        question: "Can I paste a customer's form into ChatGPT?",
        answers: ["Yes, it saves time", "No, never"],
        right: 1,
        reply: "Please never do this. Other people's details are not ours to share.",
        know: ["Never type these into an AI app:"],
        never: ["Customer or citizen details", "Account or ID numbers", "OTPs and passwords", "Office papers that are not public"],
        tryIt: "Think of one paper on your desk. Is it public or not?",
        say: "If I wouldn't put it on the noticeboard, I don't type it.",
      },
      {
        id: "your-office-rule",
        title: "Ask about your office rule",
        asker: "office-worker",
        question: "Are we allowed to use AI at work?",
        answers: ["Let's ask for the rule", "Yes, everyone does it"],
        right: 0,
        reply: "Asking first keeps you safe.",
        know: [
          "Some offices have a rule about AI. Some do not allow it on office computers.",
          "The rule can also cover your own phone, if you type office information.",
        ],
        tryIt: "Ask your senior or IT person: “Do we have a rule about AI apps?”",
        say: "What is our office rule on AI?",
      },
      {
        id: "explain-ai-in-a-minute",
        title: "Explain AI in one minute",
        asker: "teacher",
        question: "You have been learning AI. Can you explain it to me?",
        answers: ["Yes, I can try", "Let me practise first"],
        reply: "Either is fine. Here is all you need.",
        know: [
          "It is a program that answers by guessing the next words.",
          "What you type is called a prompt.",
          "It can be wrong, and private details stay out.",
        ],
        tryIt: "Explain AI to one person in under a minute.",
        say: "I know what AI is.",
      },
    ],
  },
];

export const levelZeroSteps = levelZero.flatMap((w) => w.steps);
