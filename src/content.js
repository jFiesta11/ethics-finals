// Editable course content. Rewrite these strings in your own voice without changing the keys.
export const site = {
  nav: ["Welcome", "Read", "Learner", "Exam", "Result"],
  traitColors: {
    honesty: "#2A6BD6",
    diligence: "#E3A21A",
    humility: "#3F8F5B",
    courage: "#D2382F",
  },
};

// Each card unlocks color after 15 seconds + a scroll to its end.
export const readings = [
  {
    title: "Developing Practical Wisdom (Phronesis)",
    body: "Academic integrity pushes you to figure out tricky gray areas, like knowing where teamwork ends and copying begins, or how to use someone else's ideas without plagiarizing. This builds the solid judgment you need for tough real-world choices, Aristotle talked about practical wisdom, which is simply knowing how to do the right thing in a specific situation. Being honest in your coursework trains this skill by teaching you to weigh context, intent, and fairness instead of just taking the easy way out.",
  },
  {
    title: "Building Character Through Habit (Hexis)",
    body: "There is a strange middle space between giving up and trying to control every detail. Too little effort says, “Whatever, I will wing it.” Too much can sound like, “If this is not flawless, I am a failure.” Neither leaves much room for learning. A balanced response might be asking for help, making a plan, and submitting work that is genuinely yours. You can care deeply without punishing yourself. The middle is not a compromise that makes everyone happy; it is a practiced way of meeting the real situation in front of you.",
  },
  {
    title: "Practicing Courage and Humility",
    body: "Turning in your own work means owning up to what you don't know yet and accepting a lower grade instead of faking competence. This puts the virtues of courage (facing the fear of failing or being judged) and intellectual humility (admitting your limits) into action. In virtue ethics, genuinely thriving as a person (eudaimonia) requires real growth, which you can't get if you hide behind grades you didn't actually earn.",
  },
  {
    title: "Protecting Trust and Fairness in a Community",
    body: "Degrees, research, and grades only mean something when everyone in the school plays by the same rules.Virtue ethics sees people as naturally social, meaning your own success is tied to the good of the community around you. Practicing justice and trustworthiness makes sure credit goes to those who earned it and keeps the learning environment fair for everyone.",
  },
];

// Scenarios, options, tags, and perspective copy are intentionally plain data.
export const scenarios = [
  {
    prompt:
      "You have thirty minutes left and one paragraph still feels thin. What do you do?",
    perspectives: {
      you: "Notice the pressure without letting it pick for you.",
      classmate:
        "A classmate may be relying on the same deadline and a fair comparison.",
      whole:
        "The whole picture includes both the grade today and the skill you are building.",
    },
    options: [
      {
        text: "Paste a generated paragraph and submit it as mine.",
        pattern: "deficiency",
        trait: "honesty",
      },
      {
        text: "Use a tool to brainstorm, then write and cite my own version.",
        pattern: "mean",
        trait: "humility",
      },
      {
        text: "Refuse all help, even checking a definition, and restart everything.",
        pattern: "excess",
        trait: "courage",
      },
    ],
  },
  {
    prompt:
      "A friend offers their completed problem set “just for a reference.”",
    perspectives: {
      you: "You can protect the friendship while protecting your own work.",
      classmate:
        "Their effort deserves credit instead of becoming invisible source material.",
      whole: "A generous boundary can be more useful than a quick yes.",
    },
    options: [
      {
        text: "Copy the answers and change a few words.",
        pattern: "deficiency",
        trait: "honesty",
      },
      {
        text: "Ask them to explain one step, then solve it myself.",
        pattern: "mean",
        trait: "humility",
      },
      {
        text: "Decline any conversation about the topic to stay perfectly pure.",
        pattern: "excess",
        trait: "diligence",
      },
    ],
  },
  {
    prompt: "You spot a mistake in a source that everyone else is citing.",
    perspectives: {
      you: "Speaking up can feel bigger than the mistake itself.",
      classmate:
        "Others may build their work on the claim if nobody checks it.",
      whole: "Careful disagreement keeps shared knowledge usable.",
    },
    options: [
      {
        text: "Ignore it because correcting it could draw attention to me.",
        pattern: "deficiency",
        trait: "courage",
      },
      {
        text: "Verify it, add a note, and tell the group clearly.",
        pattern: "mean",
        trait: "courage",
      },
      {
        text: "Spend the whole night proving every sentence in the article wrong.",
        pattern: "excess",
        trait: "diligence",
      },
    ],
  },
  {
    prompt: "Your group project is drifting because no one owns the next step.",
    perspectives: {
      you: "A small act of coordination can turn frustration into momentum.",
      classmate: "The quietest person may be waiting for a clear invitation.",
      whole: "Shared work needs clarity, not one person carrying everything.",
    },
    options: [
      {
        text: "Do everyone’s parts myself so the grade is safe.",
        pattern: "excess",
        trait: "diligence",
      },
      {
        text: "Name the next step, ask who can take it, and set a check-in.",
        pattern: "mean",
        trait: "diligence",
      },
      {
        text: "Wait for someone else to fix the mess.",
        pattern: "deficiency",
        trait: "humility",
      },
    ],
  },
  {
    prompt:
      "An AI chat gives you an answer that sounds confident but has no source.",
    perspectives: {
      you: "Confidence in a sentence is not the same as evidence.",
      classmate:
        "Anyone reading your work may trust the claim because you presented it.",
      whole:
        "Checking the answer is part of being accountable for what you publish.",
    },
    options: [
      {
        text: "Use it anyway; the wording sounds right.",
        pattern: "deficiency",
        trait: "honesty",
      },
      {
        text: "Check the claim, keep only what I can support, and disclose the tool.",
        pattern: "mean",
        trait: "honesty",
      },
      {
        text: "Throw away the entire draft and never use digital tools again.",
        pattern: "excess",
        trait: "humility",
      },
    ],
  },
  {
    prompt: "You receive feedback that your argument is unclear.",
    perspectives: {
      you: "Feedback can be information, not a verdict about your ability.",
      classmate: "The reader is giving you a map of where they got lost.",
      whole: "Revision is how an idea becomes more generous to its audience.",
    },
    options: [
      {
        text: "Ignore it and hope the grader understands next time.",
        pattern: "deficiency",
        trait: "humility",
      },
      {
        text: "Ask one clarifying question and revise the confusing section.",
        pattern: "mean",
        trait: "humility",
      },
      {
        text: "Rewrite every line until the original idea disappears.",
        pattern: "excess",
        trait: "courage",
      },
    ],
  },
  {
    prompt: "You realize you submitted a sentence without a citation.",
    perspectives: {
      you: "Repairing a small mistake is more honest than hiding it.",
      classmate:
        "Clear credit helps other people trace and learn from the work.",
      whole:
        "Accountability is a practice that gets easier when started early.",
    },
    options: [
      {
        text: "Leave it; nobody will notice one sentence.",
        pattern: "deficiency",
        trait: "honesty",
      },
      {
        text: "Add the citation and tell the instructor about the correction.",
        pattern: "mean",
        trait: "courage",
      },
      {
        text: "Withdraw the whole assignment because one error makes it worthless.",
        pattern: "excess",
        trait: "courage",
      },
    ],
  },
];

// Exam pool. The answer index marks the correct choice; rewrite questions in your own words.
export const examQuestions = [
  {
    id: 1,
    question: "How does a person become courageous?",
    options: [
      "By learning the definition of courage",
      "By repeatedly doing courageous acts",
      "By being born brave",
      "By avoiding every frightening situation",
    ],
    answer: 1,
  },
  {
    id: 2,
    question: "The “mean” between two extremes is:",
    options: [
      "The exact numerical middle",
      "The response that fits the person, situation, and time",
      "Always the middle option on a list",
      "Whatever most people choose",
    ],
    answer: 1,
  },
  {
    id: 3,
    question: "Courage is the mean between:",
    options: [
      "Fear and anger",
      "Cowardice and rashness",
      "Pride and shame",
      "Caution and curiosity",
    ],
    answer: 1,
  },
  {
    id: 4,
    question: "Truthfulness is the mean between:",
    options: [
      "Secrecy and openness",
      "Boasting and false modesty",
      "Silence and gossip",
      "Honesty and kindness",
    ],
    answer: 1,
  },
  {
    id: 5,
    question: "Practical wisdom is best described as:",
    options: [
      "Cleverness at getting what you want",
      "Knowing many moral rules by heart",
      "Seeing what is right in this situation and acting on it",
      "Having a high level of education",
    ],
    answer: 2,
  },
  {
    id: 6,
    question:
      "A student knows copying is wrong, wants to do right, yet copies under pressure. This is:",
    options: ["Vice", "Weakness of will", "Practical wisdom", "Courage"],
    answer: 1,
  },
  {
    id: 7,
    question:
      "For returning a lost wallet to be fully virtuous, it must also be:",
    options: [
      "Done in public",
      "Done knowingly, chosen for its own sake, from a settled character",
      "Rewarded",
      "Done quickly",
    ],
    answer: 1,
  },
  {
    id: 8,
    question: "Flourishing is best understood as:",
    options: [
      "A feeling of pleasure",
      "Wealth and status",
      "Living well through activity in line with virtue over a whole life",
      "Avoiding all pain",
    ],
    answer: 2,
  },
  {
    id: 9,
    question: "“One swallow does not make a summer” means:",
    options: [
      "Virtue is rare",
      "A single act or day does not settle a person’s character or happiness",
      "Good deeds must be public",
      "Nature teaches virtue",
    ],
    answer: 1,
  },
  {
    id: 10,
    question: "Which of these has no mean because it is always wrong?",
    options: ["Generosity", "Anger", "Theft", "Ambition"],
    answer: 2,
  },
  {
    id: 11,
    question:
      "How is the self-controlled person different from the fully virtuous person?",
    options: [
      "They do wrong more often",
      "The virtuous person does right without inner conflict and enjoys it",
      "The virtuous person never feels emotion",
      "There is no difference",
    ],
    answer: 1,
  },
  {
    id: 12,
    question: "According to this view, what makes an act right?",
    options: [
      "It follows a written rule",
      "It produces the best outcome for most people",
      "It is what a practically wise person would choose",
      "It is legal",
    ],
    answer: 2,
  },
  {
    id: 13,
    question: "Moral virtues are mainly acquired through:",
    options: ["Lectures", "Habit and practice", "Genetics", "Reading"],
    answer: 1,
  },
  {
    id: 14,
    question:
      "A student refuses any help at all, even a tutor’s explanation, out of pride. This is most likely:",
    options: ["The mean", "An excess", "A deficiency", "Practical wisdom"],
    answer: 1,
  },
  {
    id: 15,
    question: "Which statement best separates a virtue from a skill?",
    options: [
      "Skills take no practice",
      "A skilled person can do a thing; a virtuous person also chooses it for the right reason, reliably",
      "Virtues are easier to lose",
      "Virtues are only for experts",
    ],
    answer: 1,
  },
];

export const resultCopy = {
  resisted:
    "You kept your choice yours when the room changed. The steady flame is a beginning, not a verdict.",
  unseen:
    "A magenta crack marks the moment you chose the shortcut unseen. It can be noticed without becoming your identity.",
  seen: "The teacher’s eyes caught the shortcut. The crack is a record of one moment, and a place to choose differently next time.",
  reveal: "The whole site was based on Aristotle’s virtue ethics.",
  revealMap:
    "Aristotle thought character grows through the choices we practice, not just the rules we know. The reading cards invite reflection; the learner choices explore the balance between doing too little and going too far; and the exam asks whether your choice changes when the teacher is busy. The perspective prompts help you consider yourself, a classmate, and the wider picture. This result is a snapshot of what you practiced here, not a permanent label—notice what you want to practice next.",
};

// One scoring table for every derived profile value.
export const scoring = {
  learner: { deficiency: 0, mean: 2, excess: 1 },
  exam: { courage: 2, diligence: 1 },
  read: {
    traits: ["honesty", "humility"],
    multiplier: { light: 0.5, steady: 1, full: 1 },
    fullReaderBonus: false,
  },
};

export const readResultCopy = {
  light: "You moved through quickly.",
  steady: "",
  full: "You took time to read and reflect.",
};

// Mood-face labels and tooltips. The score stays hidden from visitors.
export const moodCopy = {
  happy: {
    icon: "hn-face-grin-solid",
    label: "Happy",
    tooltip: "Your choices are holding up.",
  },
  neutral: {
    icon: "hn-face-grin",
    label: "Neutral",
    tooltip: "Your choices are still taking shape.",
  },
  sad: {
    icon: "hn-face-sad-solid",
    label: "Sad",
    tooltip: "There is a choice here worth facing.",
  },
};

// Result lines are kept here so the student can rewrite the voice easily.
export const tierResultCopy = {
  1: {
    tendency: "The Honest Learner",
    exam: {
      resisted: "You kept your choice yours when the room changed.",
      unseen: "",
      seen: "",
    },
    reading: "You stayed with the reading and gave it time to land.",
    closing: "Keep practicing the kind of person you want to become.",
  },
  2: {
    tendency: "Still Forming",
    exam: {
      resisted: "You are still noticing what helps you choose well.",
      unseen: "The shortcut is part of the record, not the whole record.",
      seen: "The shortcut is part of the record, not the whole record.",
    },
    reading: "Your reading is partway there; there is more to sit with.",
    closing: "Notice the next small choice and let it teach you.",
  },
  3: {
    tendency: "The Shortcut-Taker",
    exam: {
      resisted:
        "You noticed the pressure, even if the pattern is not settled yet.",
      unseen: "You chose the shortcut when you thought no one would know.",
      seen: "You chose the shortcut while the teacher was still in the room.",
    },
    reading: "The reading was light, so the pressure had more room to decide.",
    closing: "Your answer was: “{aspiration}” — start there again.",
  },
  4: {
    tendency: "Bad Academic Integrity",
    exam: {
      resisted:
        "The pattern is still worth looking at without turning it into a label.",
      unseen:
        "You repeatedly chose the shortcut when you thought no one would know.",
      seen: "You repeatedly chose the shortcut even with the teacher present.",
    },
    reading:
      "The reading was light, leaving little time to build another response.",
    closing:
      "Your answer was: “{aspiration}” — let that person make the next choice.",
  },
};
