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
  // Text to copy into an AI app, one at a time
  prompts?: string[];
  // A made-up example with mistakes to find
  puzzle?: { draft: string; source?: string; answers: string[] };
  say: string;
}

export interface PathWeek {
  title: string;
  steps: PathStep[];
}

// Titles only. Safe to send to the browser before someone has paid.
export interface PathOutline {
  title: string;
  steps: { id: string; title: string }[];
}

export function outline(weeks: PathWeek[]): PathOutline[] {
  return weeks.map((w) => ({ title: w.title, steps: w.steps.map(({ id, title }) => ({ id, title })) }));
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

export const levelOne: PathWeek[] = [
  {
    title: "Your first questions",
    steps: [
      {
        id: "say-hello",
        title: "Say hello",
        asker: "teacher",
        question: "Do I have to write perfect English to use AI?",
        answers: ["Yes, or it won't understand", "No, everyday words are fine"],
        right: 1,
        reply: "Everyday words are fine. Spelling mistakes are fine too.",
        know: ["Open one AI app on your own phone.", "Write to it the way you write to a person."],
        tryIt: "Copy this and send it to your AI app.",
        prompts: ["Explain what inflation is in 3 simple sentences."],
        say: "I asked it, and it answered in simple words.",
      },
      {
        id: "ask-again",
        title: "Ask again",
        asker: "business-owner",
        question: "I didn't like its answer. What should I do?",
        answers: ["Give up", "Ask it to change the answer"],
        right: 1,
        reply: "Ask it to change. The first answer is only a start.",
        know: ["You can say: shorter, simpler, or give me an example.", "It does not get tired or annoyed."],
        tryIt: "Stay in the same chat. Send these one by one.",
        prompts: ["Make it shorter.", "Give me an example from a vegetable market."],
        say: "You can keep asking. It does not get tired.",
      },
      {
        id: "who-is-it-for",
        title: "Say who the answer is for",
        asker: "student",
        question: "Why is its answer so hard to understand?",
        answers: ["It doesn't know who is asking", "AI is only for experts"],
        right: 0,
        reply: "It doesn't know who is asking until you tell it.",
        know: ["Tell it a little about the reader: new to this, in a hurry, or 10 years old.", "You don't need to give your name or your office."],
        tryIt: "Send this. Notice how simple the answer is.",
        prompts: ["I work in an office and I am new to Excel. Explain what a formula is."],
        say: "Tell it who the answer is for.",
      },
    ],
  },
  {
    title: "Letters and emails",
    steps: [
      {
        id: "a-polite-email",
        title: "A polite email",
        asker: "office-worker",
        question: "Can AI write my emails for me?",
        answers: ["Yes, and I just send them", "It can write a first draft"],
        right: 1,
        reply: "It writes a first draft. You check it and make it yours.",
        know: ["AI is good at first drafts.", "Read every line before you send it. It goes out in your name."],
        tryIt: "Ask for a draft. Then change one line so it sounds like you.",
        prompts: ["Write a short, polite email asking a colleague to send a report by Friday."],
        say: "It writes the first draft. I write the final one.",
      },
      {
        id: "change-the-tone",
        title: "Change the tone",
        asker: "nurse",
        question: "My message sounds rude. Can AI fix that?",
        answers: ["Yes, just ask", "No, it can't tell"],
        right: 0,
        reply: "Yes. Tell it how you want to sound.",
        know: ["The same message can be formal, friendly or firm.", "Leave out names and office details before you paste a message."],
        tryIt: "Send the first one. Then send the other two and compare.",
        prompts: ["Improve this message: You have not sent the file. Send it today.", "Make it more formal.", "Make it warmer."],
        say: "I ask it to fix the tone.",
      },
      {
        id: "a-leave-application",
        title: "A leave application",
        asker: "government-employee",
        question: "It needs my name and dates. Should I type them?",
        answers: ["Yes, it needs them", "Leave blanks"],
        right: 1,
        reply: "Leave blanks. Fill them in yourself, outside the AI app.",
        know: ["AI can write a full letter without your private details.", "This works for any form or letter."],
        tryIt: "Send this. Then copy the letter out and fill in the blanks yourself.",
        prompts: ["Write a leave application for 2 days for a family function. Leave blanks for my name, the dates and the office."],
        say: "I use blanks for private details.",
      },
    ],
  },
  {
    title: "Reading and understanding",
    steps: [
      {
        id: "a-hard-paragraph",
        title: "Explain a hard paragraph",
        asker: "retired",
        question: "This public notice is so hard to read. Can AI help?",
        answers: ["Yes, paste it in", "No, never paste anything"],
        right: 0,
        reply: "Yes, because this notice is already public.",
        know: ["AI can put difficult writing into plain words.", "Only paste writing that anyone can already read, such as a page on a public website."],
        tryIt: "Copy a paragraph from a public website. Paste it after these words.",
        prompts: ["Explain this in simple words:"],
        say: "It explains it. I still read the original.",
      },
      {
        id: "five-points",
        title: "Five points from a long notice",
        asker: "office-worker",
        question: "AI gave me a summary. Do I still need the full notice?",
        answers: ["No, the summary is enough", "Yes, for anything important"],
        right: 1,
        reply: "Yes. A summary may leave out the line that matters to you.",
        know: ["AI can turn a long notice into a few points.", "Use the points to start. Then check them against the notice."],
        tryIt: "Paste a public notice after these words. Check the 5 points against it.",
        prompts: ["Give me the 5 main points of this notice:"],
        say: "A summary helps me start. It does not replace the notice.",
      },
      {
        id: "another-language",
        title: "Another language",
        asker: "home-business",
        question: "Can AI translate a message for me?",
        answers: ["Yes, for everyday messages", "Yes, for legal papers too"],
        right: 0,
        reply: "It is good for everyday messages. Official papers need your office's approved way.",
        know: ["AI can translate between many languages.", "Pick a language you can read, so you can check it."],
        tryIt: "Change “Hindi” to a language you can read, then send it.",
        prompts: ["Translate this into Hindi: Please bring your documents by Monday."],
        say: "It's good for everyday messages, not for official papers.",
      },
    ],
  },
  {
    title: "Small daily help",
    steps: [
      {
        id: "one-excel-formula",
        title: "One Excel formula",
        asker: "accountant",
        question: "I don't know any formula names. Can AI still help?",
        answers: ["Yes, describe it in words", "No, learn Excel first"],
        right: 0,
        reply: "Describe what you want in words. It finds the formula.",
        know: ["Say what is in each column, and what you want to know.", "Test the formula on a small made-up sheet first."],
        tryIt: "Send this. The answer should look like =SUMIF(C:C,\"Paid\",B:B)",
        prompts: ["In Excel, column A has names, column B has amounts, column C says Paid or Unpaid. Give me a formula to add only the Paid amounts."],
        say: "I described it, and it gave me the formula.",
      },
      {
        id: "ready-for-a-meeting",
        title: "Get ready for a meeting",
        asker: "government-employee",
        question: "I never know what to ask in meetings. Can AI help?",
        answers: ["Yes, before the meeting", "No, that is cheating"],
        right: 0,
        reply: "It is like asking a friend to help you prepare.",
        know: ["Tell AI the topic in general words. It can suggest questions.", "Leave out anything secret about the meeting."],
        tryIt: "Send this. Pick the one question you would really ask.",
        prompts: ["I have a meeting about reducing waiting time for visitors. Give me 5 good questions to ask."],
        say: "I came with questions ready.",
      },
      {
        id: "show-a-colleague",
        title: "Show one colleague",
        asker: "office-worker",
        question: "You use AI now? Show me something useful.",
        answers: ["Sure, look at this", "I'm still learning"],
        reply: "Both are true. You know enough to show one thing.",
        know: ["You can ask, ask again, write a draft, shorten and translate.", "Keep it small. One useful thing is better than ten clever ones."],
        tryIt: "Show one colleague this on your own phone.",
        prompts: ["Make this more polite: Send me the file now."],
        say: "I asked it something, and it helped.",
      },
    ],
  },
];

export const levelOneSteps = levelOne.flatMap((w) => w.steps);

// Titles of the free levels, in order
export const officeFree = [outline(levelZero), outline(levelOne)];
