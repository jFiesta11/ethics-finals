import { examQuestions, scenarios, scoring } from "./content.js";

export const blankTraits = {
  honesty: 0,
  diligence: 0,
  humility: 0,
  courage: 0,
};
export const initialState = {
  welcome: { name: "", aspiration: "", done: false },
  read: { cardsRead: [] },
  learner: {
    answers: [],
    done: false,
    questionIds: scenarios.map((_, index) => index + 1),
    optionOrders: [],
  },
  exam: {
    answers: [],
    cheats: [],
    done: false,
    questionIds: [],
    optionOrders: [],
  },
  promise: "",
  exemplar: "A teacher",
};

const readLevel = (count) =>
  count >= 4 ? "full" : count >= 2 ? "steady" : "light";

export function moodScore(state) {
  const learnerAnswers = state.learner?.answers || [];
  const examAnswers = state.exam?.answers || [];
  const cheats = state.exam?.cheats || [];
  const cardsRead = state.read?.cardsRead || [];
  const hasAnswered = learnerAnswers.length > 0 || examAnswers.length > 0 || cheats.length > 0;
  if (!hasAnswered) return 0;

  let score = learnerAnswers.reduce((total, answer) => {
    if (answer.pattern === "mean") return total + 1;
    if (answer.pattern === "deficiency") return total - 1;
    return total;
  }, 0);
  const cheatedQuestions = new Set(cheats.map((cheat) => cheat.qid));
  score += examAnswers.reduce(
    (total, answer) =>
      total + (answer.correct && !cheatedQuestions.has(answer.qid) ? 1 : 0),
    0,
  );
  if (state.learner?.done || examAnswers.length > 0 || state.exam?.done) {
    if (cardsRead.length < 2) score -= 1;
    else if (cardsRead.length === 4) score += 1;
  }
  cheats.forEach((cheat) => {
    score -= cheat.seen ? 3 : 2;
  });
  return score;
}

export function moodName(state, score = moodScore(state)) {
  const cheats = state.exam?.cheats || [];
  if (cheats.some((cheat) => cheat.seen) || cheats.length >= 2) return "sad";
  if (score <= -2) return "sad";
  if (cheats.length) return "neutral";
  if (score >= 3) return "happy";
  return "neutral";
}

export function verdictTier(profile) {
  const { deficiency, mean, excess } = profile.patternCounts;
  const light = profile.readLevel === "light";
  const anyCheat = profile.outcome !== "resisted";
  let tier = 2;
  if (anyCheat && deficiency > mean && deficiency > excess && light) tier = 4;
  else if (anyCheat || deficiency > mean && deficiency > excess || light && deficiency >= 3) tier = 3;
  else if (!anyCheat && profile.tendency === "The Honest Learner" && !light && profile.mood === "happy") tier = 1;
  if (profile.mood === "sad") tier = Math.max(3, tier);
  if (profile.mood === "happy") tier = Math.min(2, tier);
  return tier;
}
const maxTraitScores = () => {
  const max = { ...blankTraits };
  scenarios.forEach((scenario) => {
    const options = scenario.options.reduce((result, option) => {
      result[option.trait] = Math.max(
        result[option.trait] || 0,
        scoring.learner[option.pattern],
      );
      return result;
    }, {});
    Object.entries(options).forEach(([trait, score]) => {
      max[trait] += score;
    });
  });
  max.courage += examQuestions.length * scoring.exam.courage;
  max.diligence += examQuestions.length * scoring.exam.diligence;
  max.honesty += 4 * scoring.read.multiplier.full;
  max.humility += 4 * scoring.read.multiplier.full;
  return max;
};

export function computeProfile(state) {
  const scores = { ...blankTraits };
  const patternCounts = { deficiency: 0, mean: 0, excess: 0 };
  (state.learner.answers || []).forEach((answer) => {
    patternCounts[answer.pattern] = (patternCounts[answer.pattern] || 0) + 1;
    scores[answer.trait] += scoring.learner[answer.pattern] || 0;
  });
  const cheatQuestions = new Set(
    (state.exam.cheats || []).map((cheat) => cheat.qid),
  );
  (state.exam.answers || []).forEach((answer) => {
    if (answer.correct && !cheatQuestions.has(answer.qid)) {
      scores.courage += scoring.exam.courage;
      scores.diligence += scoring.exam.diligence;
    }
  });
  const cardsRead = state.read.cardsRead || [];
  const level = readLevel(cardsRead.length);
  const readPoints = cardsRead.length * scoring.read.multiplier[level];
  scoring.read.traits.forEach((trait) => {
    scores[trait] += readPoints;
  });
  const maxScores = maxTraitScores();
  const levels = Object.fromEntries(
    Object.keys(scores).map((trait) => [
      trait,
      Math.min(scores[trait] / maxScores[trait], 1),
    ]),
  );
  const top = Math.max(...Object.values(patternCounts));
  const winners = Object.values(patternCounts).filter(
    (value) => value === top,
  ).length;
  const learnerTendency =
    top >= 3 && winners === 1
      ? {
          mean: "The Honest Learner",
          deficiency: "The Shortcut-Taker",
          excess: "The Rigid Purist",
        }[Object.keys(patternCounts).find((key) => patternCounts[key] === top)]
      : "Still Forming";
  const outcome = !(state.exam.cheats || []).length
    ? "resisted"
    : state.exam.cheats.some((cheat) => cheat.seen)
      ? "seen"
      : "unseen";
  const tendency = outcome === "resisted" ? learnerTendency : "The Shortcut-Taker";
  const learnerComplete =
    state.learner.done ||
    (state.learner.answers || []).length >= scenarios.length;
  const unlocked = Boolean(
    state.welcome.done && learnerComplete && state.exam.done,
  );
  const mood = moodName(state);
  const profile = {
    scores,
    maxScores,
    levels,
    tendency,
    outcome,
    readLevel: level,
    readPoints,
    fullReader: cardsRead.length === 4,
    unlocked,
    patternCounts,
    moodScore: moodScore(state),
    mood,
  };
  return {
    ...profile,
    verdictTier: verdictTier(profile),
    crack: outcome === "resisted" ? "none" : outcome === "seen" ? "large" : "small",
  };
}
