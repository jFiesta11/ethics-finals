import { EMBLEM_SYMBOLS, strength } from "./emblem";

export default function EmblemView({
  traits = {},
  glitch = false,
  large = false,
  crack = "none",
  dim = false,
}) {
  const opacity = (key) => 0.16 + strength(traits, key) * 0.84;
  const className = [
    "emblem",
    large ? "emblem-large" : "",
    glitch ? "emblem-glitch" : "",
    dim ? "emblem-dim" : "",
  ].join(" ");
  const crackPath =
    "M 108 0 L 92 22 L 108 38 L 82 62 L 101 78 L 83 100 L 103 116 L 77 139 L 95 155 L 79 178 L 86 200";
  const crackMark =
    crack === "none" ? null : (
      <svg
        className={`emblem-crack crack-${crack}`}
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <path className="crack-shadow" d={crackPath} />
        <path className="crack-line" d={crackPath} />
        {crack === "large" && (
          <>
            <g className="crack-branch-shadow">
              <path d="M 94 22 L 70 14 L 58 24" />
              <path d="M 83 100 L 59 92 L 47 103" />
              <path d="M 77 139 L 55 132 L 42 143" />
            </g>
            <g className="crack-branches">
              <path d="M 94 22 L 70 14 L 58 24" />
              <path d="M 83 100 L 59 92 L 47 103" />
              <path d="M 77 139 L 55 132 L 42 143" />
            </g>
          </>
        )}
      </svg>
    );
  const hasTraits = Object.values(traits).some((value) => value > 0);
  if (!hasTraits)
    return (
      <div
        className={className + " emblem-empty"}
        role="img"
        aria-label="No traits earned"
      >
        -{" "}
        {crackMark}
      </div>
    );
  return (
    <div className={className} role="img" aria-label="Character emblem">
      <div className="emblem-crosshair" />
      {Object.entries(EMBLEM_SYMBOLS).map(([key, symbol]) => (
        <span
          className={`emblem-symbol emblem-${key}`}
          style={{ color: symbol.color, opacity: opacity(key) }}
          key={key}
        >
          <i className={`hn ${symbol.icon}`} aria-hidden="true" />
          <span className="sr-only">{symbol.label}</span>
        </span>
      ))}
      {crackMark}
    </div>
  );
}
