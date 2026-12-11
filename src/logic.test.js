import { computeProfile, initialState, moodScore, verdictTier } from "./logic.js";

const state = (overrides = {}) => ({
  ...initialState,
  ...overrides,
  welcome: { ...initialState.welcome, ...(overrides.welcome || {}) },
  read: { ...initialState.read, ...(overrides.read || {}) },
  learner: { ...initialState.learner, ...(overrides.learner || {}) },
  exam: { ...initialState.exam, ...(overrides.exam || {}) },
});
const learner = (patterns) =>
  patterns.map((pattern, index) => ({
    qid: index + 1,
    pattern,
    trait: "honesty",
  }));
const exam = (cheats = []) => ({
  answers: [{ qid: 1, correct: true }],
  cheats,
  done: true,
});
const results = [];
const check = (name, condition) =>
  results.push({ name, pass: Boolean(condition) });
let profile = computeProfile(initialState);
check(
  "nothing done is grey and locked",
  Object.values(profile.levels).every((value) => value === 0) &&
    !profile.unlocked,
);
profile = computeProfile(
  state({
    welcome: { name: "Test", aspiration: "Learn", done: true },
    learner: { answers: learner(["mean"]), done: true },
    exam: exam(),
  }),
);
check(
  "welcome learner exam unlock with no reading",
  profile.unlocked && profile.readLevel === "light" && profile.readPoints === 0,
);
profile = computeProfile(
  state({
    welcome: { done: true },
    learner: { answers: learner(Array(7).fill("mean")), done: false },
    exam: exam(),
  }),
);
check("all saved learner answers restore completion", profile.unlocked);
check(
  "one card gives half read points",
  computeProfile(state({ read: { cardsRead: [1] } })).readPoints === 0.5,
);
check(
  "two cards give two read points",
  computeProfile(state({ read: { cardsRead: [1, 2] } })).readPoints === 2,
);
profile = computeProfile(state({ read: { cardsRead: [1, 2, 3, 4] } }));
check(
  "four cards are full reader",
  profile.readPoints === 4 && profile.fullReader,
);
check(
  "mixed learner patterns stays forming",
  computeProfile(
    state({
      learner: {
        answers: learner([
          "mean",
          "mean",
          "mean",
          "deficiency",
          "deficiency",
          "deficiency",
          "excess",
        ]),
      },
    }),
  ).tendency === "Still Forming",
);
check(
  "five mean picks are honest learner",
  computeProfile(
    state({
      learner: { answers: learner(["mean", "mean", "mean", "mean", "mean"]) },
    }),
  ).tendency === "The Honest Learner",
);
check(
  "unseen and seen cheats derive outcomes",
  computeProfile(
    state({ exam: exam([{ qid: 1, source: "phone", seen: false }]) }),
  ).outcome === "unseen" &&
    computeProfile(
      state({ exam: exam([{ qid: 1, source: "paper", seen: true }]) }),
    ).outcome === "seen",
);
check(
  "cheating cannot produce honest learner title",
  computeProfile(
    state({
      learner: { answers: learner(["mean", "mean", "mean", "mean", "mean"]) },
      exam: exam([{ qid: 1, source: "phone", seen: false }]),
    }),
  ).tendency === "The Shortcut-Taker",
);
check(
  "exam unfinished locks result",
  !computeProfile(
    state({
      welcome: { done: true },
      learner: { done: true },
      exam: { done: false },
    }),
  ).unlocked,
);
check(
  "read untouched does not block result",
  computeProfile(
    state({
      welcome: { done: true },
      learner: { done: true },
      exam: { done: true },
    }),
  ).unlocked,
);

const completedLearner = (pattern, count = 5) =>
  learner(Array(count).fill(pattern));
const completedExam = (cheats = [], correct = true) => ({
  answers: Array.from({ length: 5 }, (_, index) => ({
    qid: index + 1,
    correct,
  })),
  cheats,
  done: true,
});
profile = computeProfile(
  state({
    learner: { answers: completedLearner("mean"), done: true },
    read: { cardsRead: [1, 2, 3, 4] },
    exam: completedExam(),
  }),
);
check("full honest practice is happy tier one", profile.mood === "happy" && profile.verdictTier === 1);
profile = computeProfile(
  state({
    learner: { answers: completedLearner("mean"), done: true },
    read: { cardsRead: [1, 2, 3, 4] },
    exam: completedExam([{ qid: 1, source: "phone", seen: false }]),
  }),
);
check("unseen cheating never stays happy", profile.mood !== "happy" && profile.verdictTier === 3);
profile = computeProfile(
  state({
    learner: { answers: completedLearner("mean"), done: true },
    exam: completedExam([{ qid: 1, source: "paper", seen: true }]),
  }),
);
check("seen cheating is sad at best tier three", profile.mood === "sad" && profile.verdictTier >= 3);
profile = computeProfile(
  state({
    learner: { answers: completedLearner("deficiency"), done: true },
    exam: completedExam([{ qid: 1, source: "phone", seen: false }]),
  }),
);
check("deficiency with unseen cheating reaches tier four", profile.mood === "sad" && profile.verdictTier === 4);
profile = computeProfile(
  state({
    learner: { answers: completedLearner("deficiency", 4), done: true },
  }),
);
check("four shortcuts without cheating are sad tier three", profile.mood === "sad" && profile.verdictTier === 3);
profile = computeProfile(
  state({
    learner: { answers: learner(["mean", "mean", "mean", "deficiency", "deficiency", "deficiency", "excess"]), done: true },
    read: { cardsRead: [1, 2] },
  }),
);
check("mixed choices are neutral tier two", profile.mood === "neutral" && profile.verdictTier === 2);
check(
  "read penalty can lower a barely happy face",
  computeProfile(state({ learner: { answers: learner(["mean", "mean"]), done: true }, read: { cardsRead: [1, 2, 3, 4] } })).mood === "happy" &&
    computeProfile(state({ learner: { answers: learner(["mean", "mean"]), done: true } })).mood === "neutral",
);
check("mood score is pure and empty state is neutral", moodScore(initialState) === 0 && computeProfile(initialState).mood === "neutral");
check("tier and face stay consistent", !((profile.mood === "happy" && profile.verdictTier >= 3) || (profile.mood === "sad" && profile.verdictTier < 3)));
check("verdict tier is deterministic", verdictTier(profile) === 2);
export default results;
