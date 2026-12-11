/* Learner stopwatch intentionally uses Date.now and effect-driven state. */
/* eslint-disable react-hooks/purity, react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { scenarios } from "../content";

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const perspectiveOrder = [
  ["You", "you"],
  ["The classmate affected", "classmate"],
  ["The whole picture", "whole"],
];

export default function Learner({
  answers,
  setAnswers,
  locked,
  optionOrders = [],
  setOptionOrders,
}) {
  const [index, setIndex] = useState(answers.length);
  const [options, setOptions] = useState(() => {
    const scenario = scenarios[answers.length];
    const order = optionOrders[answers.length];
    return order
      ? order.map((optionIndex) => scenario.options[optionIndex])
      : shuffle(scenario?.options || []);
  });
  const [started, setStarted] = useState(Date.now());
  const [chosen, setChosen] = useState(null);
  const [perspectiveIndex, setPerspectiveIndex] = useState(0);
  useEffect(() => {
    const scenario = scenarios[index];
    if (!scenario) return;
    const order =
      optionOrders[index] ||
      shuffle(scenario.options.map((_, optionIndex) => optionIndex));
    setOptions(order.map((optionIndex) => scenario.options[optionIndex]));
    if (!optionOrders[index] && setOptionOrders) {
      const nextOrders = [...optionOrders];
      nextOrders[index] = order;
      setOptionOrders(nextOrders);
    }
    setStarted(Date.now());
    setChosen(null);
    setPerspectiveIndex(0);
  }, [index]);
  if (locked)
    return (
      <section className="section locked-result">
        <h2>
          Welcome
          <br />
          <em>first.</em>
        </h2>
        <p>Enter your name and aspiration to open the learner questions.</p>
      </section>
    );
  if (index >= scenarios.length)
    return (
      <section className="section complete">
        <h2>
          You stayed with
          <br />
          <em>the questions.</em>
        </h2>
        <p>Your answers are saved. The next room changes the pressure.</p>
      </section>
    );
  const item = scenarios[index];
  const choose = (option) => {
    setChosen(option);
    setPerspectiveIndex(0);
  };
  const nextPerspective = () => {
    if (perspectiveIndex < perspectiveOrder.length - 1) {
      setPerspectiveIndex(perspectiveIndex + 1);
      return;
    }
    setAnswers((currentAnswers) => [
      ...currentAnswers,
      {
        qid: index + 1,
        pattern: chosen.pattern,
        trait: chosen.trait,
        seconds: Math.round((Date.now() - started) / 1000),
        text: chosen.text,
      },
    ]);
    setIndex(index + 1);
  };
  const [perspectiveLabel, perspectiveKey] = perspectiveOrder[perspectiveIndex];
  return (
    <section className="section">
      <div className="section-head">
        <h2>
          What kind of
          <br />
          <em>learner</em> are you?
        </h2>
      </div>
      <div className="scenario">
        <h3>{item.prompt}</h3>
        {!chosen ? (
          <div className="option-grid">
            {options.map((option) => (
              <button
                className="option"
                key={option.text}
                onClick={() => choose(option)}
              >
                {option.text}
              </button>
            ))}
          </div>
        ) : (
          <div className="visual-novel-dialogue">
            <div className="dialogue-label">{perspectiveLabel}</div>
            <p>{item.perspectives[perspectiveKey]}</p>
            <button className="dialogue-next" onClick={nextPerspective}>
              {perspectiveIndex === perspectiveOrder.length - 1
                ? "Next question"
                : "Next"}{" "}
              <span>↗</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
