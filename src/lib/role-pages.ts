// Content for the "I am a…" role pages at /for/<role>.
// Writing rules: short sentences (about 12 words or fewer), everyday words,
// explain every AI word the first time, no idioms. Speak to the reader as the learner.

export interface Convo {
  chip: string; // button label in the practice chat
  you: string;
  ai: string; // use \n for line breaks
}

export interface Help {
  title: string;
  say: string; // words to copy into an AI app
}

export interface RolePageContent {
  id: string;
  roleName: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  headlineMark: string; // end of the headline, shown with a marigold highlight
  lede: string;
  promises: string[];
  convos: Convo[];
  steps: { when: string; title: string; text: string }[];
  helps: Help[];
  wrong: { text: string; you: string; ai: string; after: string };
  family?: { title: string; text: string; rules: string[] };
  end: { title: string; text: string };
}

export const rolePages: Record<string, RolePageContent> = {
  parent: {
    id: "parent",
    roleName: "Parent",
    metaTitle: "Feeling Unsure About AI? A Calm First Step for Parents",
    metaDescription:
      "Try AI safely on this page in 5 minutes. Simple everyday uses, what AI gets wrong, and 3 family rules. Free, no sign-up, simple English.",
    headline: "Feeling unsure about AI?",
    headlineMark: "Most people do.",
    lede: "You are not late. You cannot break it. Try one small thing right here, on this page.",
    promises: ["Free. No sign-up.", "Simple words, one step at a time.", "This practice chat saves nothing."],
    convos: [
      {
        chip: "Plan 5 easy dinners",
        you: "Plan 5 easy dinners for my family this week. Cheap and simple.",
        ai: "Here are 5 easy dinners:\nMonday: rice with vegetables\nTuesday: egg curry with bread\nWednesday: lentil soup\nThursday: pasta with tomato\nFriday: bean wraps\nDo you want a shopping list too?",
      },
      {
        chip: "Explain a confusing letter",
        you: "Explain this letter in 3 short sentences: \"Your water bill payment is overdue. Please pay by 30 June to avoid a late fee.\"",
        ai: "You have not paid your water bill yet.\nPlease pay before 30 June.\nIf you pay late, you pay extra money.",
      },
      {
        chip: "Write to my child's teacher",
        you: "Help me write a kind message to my son's teacher. He was sick and missed 2 days.",
        ai: "Dear teacher,\nMy son was sick on Monday and Tuesday. He is better now. Please tell me if he missed any homework.\nThank you.",
      },
    ],
    steps: [
      { when: "today", title: "Your first try", text: "Use the practice chat above. Then try the same words in a real AI app." },
      { when: "this week", title: "Three everyday helps", text: "Use AI for small jobs at home. One each day." },
      { when: "next week", title: "A new small step", text: "A new tip waits for you here every week." },
    ],
    helps: [
      { title: "Write a polite message", say: "Help me write a short, polite message to my landlord. The kitchen tap is broken." },
      { title: "Understand a bill", say: "Explain this bill in 3 short sentences. Tell me what I must do." },
      { title: "Plan your day", say: "I have school pickup at 3, shopping and cooking. Make a simple plan for my afternoon." },
    ],
    wrong: {
      text: "It can sound very sure and still be wrong. So check important things.",
      you: "When is the school holiday?",
      ai: "The holiday starts on 12 April.",
      after: "AI does not know your school. Ask the school. Trust yourself first.",
    },
    family: {
      title: "And your child?",
      text: "Three family rules are enough to start. Print them. Put them on the fridge.",
      rules: ["Use AI in a shared room.", "Never type your name or address.", "Check your work. Don't copy it."],
    },
    end: {
      title: "You did your first step.",
      text: "Next week there is a new small step here. Bookmark this page, or come back from The Practice Ground.",
    },
  },
};

export const rolePageIds = Object.keys(rolePages);
