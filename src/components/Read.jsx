import { useEffect, useRef, useState } from "react";
import { readings } from "../content";

export default function Read({ completed, setCompleted }) {
  const [index, setIndex] = useState(0);
  const textRef = useRef(null);
  const reachedEnd = useRef(false);
  const waitedLongEnough = useRef(false);
  const card = readings[index];

  const markRead = () => {
    setCompleted((current) =>
      current.includes(index) ? current : [...current, index],
    );
  };

  useEffect(() => {
    reachedEnd.current = false;
    waitedLongEnough.current = false;
    const markIfComplete = () => {
      setCompleted((current) =>
        current.includes(index) ? current : [...current, index],
      );
    };

    const text = textRef.current;
    if (text && text.scrollHeight <= text.clientHeight + 1) {
      reachedEnd.current = true;
    }

    const timer = window.setTimeout(() => {
      waitedLongEnough.current = true;
      if (reachedEnd.current) markIfComplete();
    }, 15000);

    return () => window.clearTimeout(timer);
  }, [index, setCompleted]);

  const handleScroll = (event) => {
    const text = event.currentTarget;
    if (text.scrollTop + text.clientHeight >= text.scrollHeight - 2) {
      reachedEnd.current = true;
      if (waitedLongEnough.current) markRead();
    }
  };

  return (
    <section className="section">
      <div className="section-head">
        <h2>Developing Virtue Begins as a Learner</h2>
        <span className="flashcard-count">
          {index + 1} / {readings.length}
        </span>
      </div>
      <div className="reading-flashcard">
        <article
          className={`reading-card ${completed.includes(index) ? "done" : ""}`}
        >
          <h3>{card.title}</h3>
          <p
            key={index}
            className="scroll-copy"
            onScroll={handleScroll}
            ref={textRef}
          >
            {card.body}
          </p>
          {completed.includes(index) && (
            <span className="flashcard-status">Read</span>
          )}
        </article>
        <div className="flashcard-controls">
          <button
            type="button"
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
            disabled={index === 0}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() =>
              setIndex((current) => Math.min(readings.length - 1, current + 1))
            }
            disabled={index === readings.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
