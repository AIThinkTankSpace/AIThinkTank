import type { SmallStep } from "@/components/steps/StepFlow";

export const smallSteps: SmallStep[] = [
  {
    id: "what-is-chatgpt",
    week: 1,
    title: "What is ChatGPT, really?",
    intro: "Understand it in 1 minute. Then show your family something tonight.",
    cover: "/steps/step1-cover.webp",
    cards: [
      { text: "ChatGPT is a computer program. You talk to it by typing.", image: "/steps/step1-card1.webp" },
      { text: "It learned from a huge amount of writing: books, websites and articles.", image: "/steps/step1-card2.webp" },
      {
        text: "When you ask something, it guesses the best next words, one by one. Very fast, very well.",
        image: "/steps/step1-card3.webp",
        caption: { before: "The cat sat on the", mark: "mat" },
      },
      { text: "It does not think or feel like a person. It can sound sure, and still be wrong.", image: "/steps/step1-card4.webp" },
    ],
    say: "It doesn't really think. It guesses the next words, very well.",
    sayNote: "Now you can explain it better than most people.",
    showTitle: "Show this tonight",
    showIntro: "At dinner, open ChatGPT or Gemini. Type:",
    prompt: "Write a funny 4-line poem about our family. We have two children, a cat, and someone who loves tea.",
    showNote: "Change the details to fit your family. Read it out loud.",
    done: "You used AI, and you can explain how it works. That is more than many people can.",
    doneImage: "/steps/step1-done.webp",
    nextTitle: "Why does AI sometimes make things up?",
  },
];

export const currentStep = smallSteps[0];
