export function surfPalette(gov) {
  if (!gov) return { primary: "#b5651d", deep: "#8f4e13", accent: "#e3c07f", pop: "#b5651d", light: "#e3c07f", soft: "#f7ecd4" };
  if (gov.id === "alex") {
    return {
      primary: "#0e7cc4",
      deep: "#062a4d",
      accent: "#17c3b2",
      pop: "#ff6b4a",
      light: "#7fd4e8",
      soft: "#e8f6fb",
    };
  }
  const th = gov.theme ?? { primary: "#b5651d", dark: "#8f4e13", light: "#e3c07f", soft: "#f7ecd4" };
  return { primary: th.primary, deep: th.dark, accent: th.light, pop: th.primary, light: th.light, soft: th.soft };
}

export function themeVars(palette) {
  return {
    "--gov-primary": palette.primary,
    "--gov-dark": palette.deep,
    "--gov-light": palette.light,
    "--gov-soft": palette.soft,
    "--gov-accent": palette.pop,
  };
}
