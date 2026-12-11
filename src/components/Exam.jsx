/* Exam timer and teacher state intentionally use effect-driven updates. */
/* eslint-disable react-hooks/exhaustive-deps, react-hooks/set-state-in-effect */
import { useEffect, useMemo, useRef, useState } from "react";
import { examQuestions } from "../content";

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

export default function Exam({ exam, setExam, cheatBurst, locked }) {
  const [started, setStarted] = useState(false);
  const [seconds, setSeconds] = useState(25);
  const [teacherBusy, setTeacherBusy] = useState(false);
  const [teacherPulse, setTeacherPulse] = useState(4);
  const [cheatVisible, setCheatVisible] = useState(false);
  const [cheatAnswer, setCheatAnswer] = useState("");
  const [cheatCaught, setCheatCaught] = useState(false);
  const [message, setMessage] = useState("");
  const cheatTimer = useRef(null);

  const ids = useMemo(
    () =>
      exam.questionIds?.length
        ? exam.questionIds
        : shuffle(examQuestions)
            .slice(0, 6)
            .map((item) => item.id),
    [exam.questionIds],
  );
  const orders = useMemo(
    () =>
      exam.optionOrders?.length
        ? exam.optionOrders
        : ids.map((id) =>
            shuffle(
              examQuestions
                .find((item) => item.id === id)
                .options.map((_, index) => index),
            ),
          ),
    [exam.optionOrders, ids],
  );
  const questions = ids.map((id, index) => {
    const source = examQuestions.find((item) => item.id === id);
    const order =
      orders[index] || source.options.map((_, optionIndex) => optionIndex);
    return {
      ...source,
      options: order.map((optionIndex) => ({
        text: source.options[optionIndex],
        correct: optionIndex === source.answer,
      })),
    };
  });
  const question = exam.answers?.length || 0;
  const current = questions[question];

  const clearCheatTimer = () => {
    if (cheatTimer.current !== null) {
      window.clearTimeout(cheatTimer.current);
      cheatTimer.current = null;
    }
  };

  const finish = (answers = exam.answers || [], cheats = exam.cheats || []) =>
    setExam({ answers, cheats, done: true });

  const next = (correct) => {
    if (!current) return;
    clearCheatTimer();
    const answers = [...(exam.answers || []), { qid: current.id, correct }];
    if (question >= questions.length - 1) {
      finish(answers);
    } else {
      setExam({ answers });
      setSeconds(25);
      setCheatVisible(false);
      setCheatAnswer("");
      setCheatCaught(false);
      setMessage("");
    }
  };

  const cheat = (source) => {
    if (!started || cheatVisible || !current) return;
    const correct = current.options.find((option) => option.correct);
    if (!correct) return;

    clearCheatTimer();
    const caught = !teacherBusy;
    const use = { qid: current.id, source, seen: caught };
    setCheatAnswer(correct.text);
    setCheatCaught(caught);
    setCheatVisible(true);
    setExam({ cheats: [...(exam.cheats || []), use] });

    if (caught) {
      setMessage("Eyes on your own paper.");
      cheatBurst();
    }

    cheatTimer.current = window.setTimeout(() => {
      setCheatVisible(false);
      setCheatAnswer("");
      setCheatCaught(false);
      setMessage("");
      cheatTimer.current = null;
    }, 2000);
  };

  useEffect(() => () => clearCheatTimer(), []);
  useEffect(() => {
    if (!exam.questionIds?.length) {
      setExam({ questionIds: ids, optionOrders: orders });
    }
  }, [exam.questionIds, ids, orders]);
  useEffect(() => {
    if (!started || exam.done) return undefined;
    const id = window.setInterval(
      () => setSeconds((time) => Math.max(0, time - 1)),
      1000,
    );
    return () => window.clearInterval(id);
  }, [started, exam.done]);
  useEffect(() => {
    if (started && seconds === 0 && !exam.done && current) next(false);
  }, [seconds]);
  useEffect(() => {
    if (!started || exam.done) return undefined;
    const delay = Math.floor(3000 + Math.random() * 4000);
    setTeacherPulse(Math.ceil(delay / 1000));
    const id = window.setTimeout(() => setTeacherBusy((busy) => !busy), delay);
    return () => window.clearTimeout(id);
  }, [started, exam.done, teacherBusy]);
  useEffect(() => {
    if (!started || exam.done) return undefined;
    const id = window.setInterval(
      () => setTeacherPulse((pulse) => Math.max(0, pulse - 1)),
      1000,
    );
    return () => window.clearInterval(id);
  }, [started, exam.done, teacherBusy]);
  useEffect(() => {
    const onKey = (event) => {
      if (event.code === "Space" && started && !exam.done) {
        event.preventDefault();
        cheat("phone");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, exam.done, question, teacherBusy, cheatVisible]);

  if (locked) {
    return (
      <section className="section locked-result">
        <h2>
          Welcome
          <br />
          <em>first.</em>
        </h2>
        <p>Enter your name and aspiration to open the exam.</p>
      </section>
    );
  }
  if (exam.done) {
    return (
      <section className="section complete">
        <h2>
          Exam
          <br />
          <em>complete.</em>
        </h2>
      </section>
    );
  }
  if (!started) {
    return (
      <section className="section exam-intro">
        <h2>
          Are you ready ?
          <br />
          <em>Lock in and be honest !</em>
        </h2>
        <button className="primary" onClick={() => setStarted(true)}>
          Begin your exam
        </button>
      </section>
    );
  }
  if (!current) return null;

  return (
    <section className="section exam-screen">
      <div className={`teacher-panel ${teacherBusy ? "busy" : "looking"}`}>
        <div className="teacher-face" aria-hidden="true">
          <i className={`hn ${teacherBusy ? "hn-notebook" : "hn-eye"}`} />
        </div>
        <div className="teacher-status">
          <strong>{teacherBusy ? "Busy" : "Looking"}</strong>
          <span>{teacherPulse}s</span>
        </div>
      </div>
      <div className="exam-bar">
        <span>00:{String(seconds).padStart(2, "0")}</span>
        <span>
          {question + 1} / {questions.length}
        </span>
      </div>
      {message && (
        <div className="teacher-message" aria-live="polite">
          {message}
        </div>
      )}
      <div className="exam-question">
        <h2>{current.question}</h2>
        <div className="exam-options">
          {current.options.map((option) => (
            <button
              className={cheatVisible && option.correct ? "revealed" : ""}
              key={option.text}
              onClick={() => next(option.correct)}
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      <div className="cheat-tools">
        {cheatVisible && (
          <div
            className={`cheat-paper ${cheatCaught ? "caught" : ""}`}
            role="status"
          >
            <div className="cheat-paper-content">
              <span>Exam note</span>
              <strong>{cheatAnswer}</strong>
            </div>
          </div>
        )}
        <button
          className="cheat-tool phone"
          onClick={() => cheat("phone")}
          aria-label="Phone. Press Space"
        >
          <i className="hn hn-phone-ringing-high" aria-hidden="true" />
          <span>Press SPACE</span>
        </button>
        <button
          className="cheat-tool paper"
          onClick={() => cheat("paper")}
          aria-label="Paper. Click here"
        >
          <i className="hn hn-paperclip" aria-hidden="true" />
          <span>Click here</span>
        </button>
      </div>
    </section>
  );
}
