import { moodCopy } from "../content";

export default function MoodFace({ mood = "neutral", large = false }) {
  const face = moodCopy[mood] || moodCopy.neutral;
  return (
    <div
      className={`mood-face mood-${mood} ${large ? "mood-face-large" : ""}`}
      title={face.tooltip}
      aria-label={`${face.label}. ${face.tooltip}`}
      role="img"
      key={mood}
    >
      <i className={`hn ${face.icon}`} aria-hidden="true" />
    </div>
  );
}
