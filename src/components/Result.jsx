import { resultCopy, tierResultCopy } from "../content";
import { EMBLEM_SYMBOLS } from "./emblem";
import EmblemView from "./EmblemView";
import MoodFace from "./MoodFace";

export default function Result({
  unlocked,
  answers,
  exam,
  user,
  promise,
  setPromise,
  exemplar,
  setExemplar,
  profile,
  reset,
}) {
  const tierCopy = tierResultCopy[profile.verdictTier];
  const title =
    profile.verdictTier === 4 ? tierCopy?.tendency : profile.tendency;
  const examOutcome = profile.outcome;
  const aspirationLine = (tierCopy?.closing || "").replace(
    "{aspiration}",
    user.identity || "the person you want to be",
  );
  if (!unlocked)
    return (
      <section className="section locked-result">
        <h2>
          Result
          <br />
          <em>locked.</em>
        </h2>
        <div className="checklist">
          <div
            className={
              profile.unlocked || (user.name && user.identity) ? "checked" : ""
            }
          >
            Welcome
          </div>
          <div className={answers.length === 7 ? "checked" : ""}>Learner</div>
          <div className={exam.done ? "checked" : ""}>Exam</div>
        </div>
      </section>
    );
  return (
    <section className="section result">
      <div className="result-emblem">
        <EmblemView
          traits={profile.levels}
          large
          crack={profile.crack}
          dim={profile.mood === "sad"}
        />
        <MoodFace mood={profile.mood} large />
      </div>
      <section
        className="result-icon-key"
        aria-labelledby="result-icon-key-title"
      >
        <h3 id="result-icon-key-title">What the icons mean</h3>
        <ul>
          {Object.entries(EMBLEM_SYMBOLS).map(([key, symbol]) => (
            <li key={key}>
              <i
                className={`hn ${symbol.icon}`}
                style={{ color: symbol.color }}
                aria-hidden="true"
              />
              <span>
                {symbol.icon.replace("hn-", "")} — {symbol.label}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <h2>
        {user.name || "You"},<br />
        <em>{title}.</em>
      </h2>
      {profile.verdictTier !== 4 && (
        <p className="result-tier-line">{tierCopy?.tendency}</p>
      )}
      <div className="personal-details">
        <p>
          <strong>What kind of person you want to be</strong>
          {user.identity}
        </p>
        <label>
          Promise to your future self
          <input
            value={promise}
            onChange={(event) => setPromise(event.target.value)}
            placeholder="Next time, I will..."
          />
        </label>
        <label>
          Exemplar
          <select
            value={exemplar}
            onChange={(event) => setExemplar(event.target.value)}
          >
            <option>A teacher</option>
            <option>A parent</option>
            <option>A friend</option>
            <option>My future self</option>
          </select>
        </label>
      </div>
      <div className={"exam-outcome " + examOutcome}>
        <span className="outcome-symbol">
          <i
            className={`hn ${examOutcome === "resisted" ? "hn-book-solid" : "hn-eye-cross"}`}
            aria-hidden="true"
          />
        </span>
        <p>{tierCopy?.exam?.[examOutcome]}</p>
      </div>
      <p className="result-read-line">{tierCopy?.reading}</p>
      {(profile.verdictTier >= 3 || profile.mood === "happy") && (
        <p className="result-closing">{aspirationLine}</p>
      )}
      <div className="reveal">
        <h3>{resultCopy.reveal}</h3>
        <p>{resultCopy.revealMap}</p>
      </div>
      <div className="result-actions">
        <button className="text-button" onClick={reset}>
          Retake the experiment
        </button>
      </div>
    </section>
  );
}
