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

export interface Worry {
  id: string;
  label: string; // what the reader taps
  reply: string; // what the page says back
}

export interface Feeling {
  id: string;
  label: string;
  face: "unsure" | "better" | "ready";
  reply: string;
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
  worries: Worry[];
  feelings: Feeling[];
  steps: { when: string; title: string; text: string }[];
  helps: Help[];
  wrong: { text: string; you: string; ai: string; after: string };
  family?: { title: string; text: string; rules: string[] };
  end: { title: string; text: string };
}

export const rolePages: Record<string, RolePageContent> = {
  homemaker: {
    id: "homemaker",
    roleName: "Homemaker",
    metaTitle: "Feeling Unsure About AI? A Calm First Step for Homemakers",
    metaDescription:
      "Try AI safely on this page in 5 minutes. Simple uses for home life, what AI gets wrong, and 3 family rules. Free, no sign-up, simple English.",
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
    worries: [
      {
        id: "too-technical",
        label: "It feels too technical for me",
        reply: "You do not need any tech skills. If you can send a message on your phone, you can use AI. You type, like texting a friend.",
      },
      {
        id: "mistakes",
        label: "I am afraid I will do it wrong",
        reply: "You cannot break it. If an answer is bad, ask again in different words. Nobody sees your practice.",
      },
      {
        id: "children-know-more",
        label: "My children know more than me",
        reply: "That is OK. Ask them to show you once. Or learn a little here, then show them something new.",
      },
      {
        id: "privacy",
        label: "I worry about my privacy",
        reply: "That is a good instinct. Never type bank numbers, passwords or ID numbers. Use AI for everyday questions only.",
      },
      {
        id: "left-behind",
        label: "I feel left behind",
        reply: "You are not behind. Many people are just starting, like you. Ten minutes a week is enough to keep up.",
      },
    ],
    feelings: [
      { id: "unsure", face: "unsure", label: "Still unsure", reply: "That is fine. Try the practice chat once more, slowly. Come back next week for a new small step." },
      { id: "better", face: "better", label: "A little better", reply: "Good. Now try one everyday help above in a real AI app. Just one." },
      { id: "ready", face: "ready", label: "Ready to try", reply: "Wonderful. Open any AI app today and copy one of the everyday helps. You can do this." },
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
      title: "And the children at home?",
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
