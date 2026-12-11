/* Storage warning state is synchronized after each state write. */
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import "./App.css";
import "@hackernoon/pixel-icon-library/fonts/iconfont.css";
import { scenarios, site } from "./content";
import { computeProfile, initialState } from "./logic";
import Welcome from "./components/Welcome";
import Read from "./components/Read";
import Learner from "./components/Learner";
import Exam from "./components/Exam";
import Result from "./components/Result";
import MoodFace from "./components/MoodFace";

const loadState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("u126-state"));
    if (saved)
      return {
        ...initialState,
        ...saved,
        welcome: { ...initialState.welcome, ...saved.welcome },
        read: { ...initialState.read, ...saved.read },
        learner: { ...initialState.learner, ...saved.learner },
        exam: { ...initialState.exam, ...saved.exam },
      };
    return initialState;
  } catch {
    return initialState;
  }
};
const saveState = (state) => {
  try {
    localStorage.setItem("u126-state", JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
};

export default function App() {
  const [state, setState] = useState(loadState);
  const [active, setActive] = useState("Welcome");
  const [flash, setFlash] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [caughtCheat, setCaughtCheat] = useState(false);
  const profile = computeProfile(state);
  useEffect(() => {
    setStorageWarning(!saveState(state));
  }, [state]);
  const updateState = (patch) =>
    setState((current) => ({ ...current, ...patch }));
  const updateWelcome = (user) =>
    updateState({
      welcome: { ...state.welcome, name: user.name, aspiration: user.identity },
    });
  const markWelcomeDone = () =>
    updateState({ welcome: { ...state.welcome, done: true } });
  const updateReads = (cardsRead) =>
    setState((current) => ({
      ...current,
      read: {
        ...current.read,
        cardsRead:
          typeof cardsRead === "function"
            ? cardsRead(current.read.cardsRead)
            : cardsRead,
      },
    }));
  const updateLearner = (answers) =>
    setState((current) => {
      const nextAnswers =
        typeof answers === "function"
          ? answers(current.learner.answers)
          : answers;
      return {
        ...current,
        learner: {
          ...current.learner,
          answers: nextAnswers,
          done: nextAnswers.length === scenarios.length,
        },
      };
    });
  const updateLearnerOptions = (optionOrders) =>
    setState((current) => ({
      ...current,
      learner: { ...current.learner, optionOrders },
    }));
  const updateExam = (exam) =>
    setState((current) => ({
      ...current,
      exam: { ...current.exam, ...exam },
    }));
  const burst = () => {
    setFlash(true);
    window.setTimeout(() => setFlash(false), 3000);
  };
  const caughtCheatBurst = () => {
    burst();
    setCaughtCheat(true);
    window.setTimeout(() => setCaughtCheat(false), 1400);
  };
  const restart = () => {
    if (window.confirm("Reset all progress and start again?")) {
      try {
        localStorage.removeItem("u126-state");
      } catch {
        /* memory reset still applies */
      }
      window.location.reload();
    }
  };
  const greetingName = state.welcome.name.trim();
  const honoredNames = ["julius", "july", "tutor", "july tutor", "juls"];
  const greeting = greetingName
    ? `Hello ${honoredNames.includes(greetingName.toLowerCase()) ? "Sir " : ""}${greetingName}! Glad to see you here!`
    : "";
  const user = { name: state.welcome.name, identity: state.welcome.aspiration };
  return (
    <main className={`canvas ${caughtCheat ? "screen-shake" : ""}`}>
      <aside className="wallpaper-sidebar" aria-label="Course sidebar">
        <div className="sidebar-icon-upd">
          <MoodFace mood={profile.mood} />
        </div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {site.nav.map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => setActive(item)}
            >
              {item === "Read" ? "Read" : item}
            </button>
          ))}
        </nav>
        {storageWarning && (
          <p className="storage-warning">Progress will not be saved.</p>
        )}
      </aside>
      {greetingName && (
        <div className="wallpaper-greeting" key={greeting}>
          {greeting}
        </div>
      )}
      <section className="layout-panel">
        <div
          className={`app ${flash ? "cheat-burst" : ""}`}
          style={{
            "--honesty": profile.levels.honesty,
            "--diligence": profile.levels.diligence,
            "--humility": profile.levels.humility,
            "--courage": profile.levels.courage,
          }}
        >
          <div className="page">
            <div className="page-content">
              {active === "Welcome" && (
                <Welcome
                  user={user}
                  setUser={updateWelcome}
                  go={() => {
                    markWelcomeDone();
                    setActive("Read");
                  }}
                />
              )}
              {active === "Read" && (
                <Read
                  completed={state.read.cardsRead}
                  setCompleted={updateReads}
                />
              )}
              {active === "Learner" && (
                <Learner
                  answers={state.learner.answers}
                  setAnswers={updateLearner}
                  setOptionOrders={updateLearnerOptions}
                  optionOrders={state.learner.optionOrders}
                  locked={!state.welcome.done}
                />
              )}
              {active === "Exam" && (
                <Exam
                  exam={state.exam}
                  setExam={updateExam}
                  cheatBurst={caughtCheatBurst}
                  locked={!state.welcome.done}
                />
              )}
              {active === "Result" && (
                <Result
                  unlocked={profile.unlocked}
                  answers={state.learner.answers}
                  exam={state.exam}
                  user={user}
                  promise={state.promise}
                  setPromise={(promise) => updateState({ promise })}
                  exemplar={state.exemplar}
                  setExemplar={(exemplar) => updateState({ exemplar })}
                  profile={profile}
                  reset={restart}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
