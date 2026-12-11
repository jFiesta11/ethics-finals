// Symbol configuration uses the installed HackerNoon Pixel Icon Library.
export const EMBLEM_SYMBOLS = {
  honesty: {
    color: "#2A6BD6",
    label: "Honesty",
    icon: "hn-eye",
  },
  diligence: {
    color: "#E3A21A",
    label: "Diligence",
    icon: "hn-sun",
  },
  humility: {
    color: "#3F8F5B",
    label: "Humility",
    icon: "hn-cog",
  },
  courage: {
    color: "#D2382F",
    label: "Courage",
    icon: "hn-fire",
  },
};

export const strength = (traits, key) => Math.min(1, traits?.[key] || 0);
