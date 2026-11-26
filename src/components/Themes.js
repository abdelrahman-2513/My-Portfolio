export const theme = {
  body: "#eef2f6",
  bodyAlt: "#e4ebf2",
  surface: "rgba(255, 255, 255, 0.55)",
  surfaceSolid: "#f7fafc",
  ink: "#0b1220",
  muted: "#5b6575",
  accent: "#0f766e",
  accentSoft: "rgba(15, 118, 110, 0.12)",
  accentStrong: "#0b5f59",
  line: "rgba(11, 18, 32, 0.1)",
  glow: "rgba(15, 118, 110, 0.28)",
  danger: "#c2410c",
  fontDisplay: "'Syne', sans-serif",
  fontBody: "'Figtree', sans-serif",
  radius: "1.25rem",
  max: "1120px",
};

export const lightTheme = {
  body: theme.body,
  text: theme.ink,
  fontFamily: theme.fontBody,
  bodyRgba: "238, 242, 246",
  textRgba: "11, 18, 32",
};

export const DarkTheme = {
  body: theme.ink,
  text: theme.body,
  fontFamily: theme.fontBody,
  textRgba: "238, 242, 246",
  bodyRgba: "11, 18, 32",
};
