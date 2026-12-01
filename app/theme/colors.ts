export interface ThemeColors {
  brand: {
    primary: string;
    primaryHover: string;
    dark: string;
    darkElevated: string;
  };
  surface: {
    page: string;
    card: string;
    subtle: string;
    muted: string;
    track: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    onDark: string;
    onDarkMuted: string;
  };
  border: {
    default: string;
    dark: string;
  };
  badge: {
    greenBg: string;
    greenText: string;
    greenBorder: string;
    greenAccent: string;
    yellowBg: string;
    yellowText: string;
    yellowBorder: string;
    yellowAccent: string;
    redBg: string;
    redText: string;
    redBorder: string;
    redAccent: string;
  };
}

export const THEME_COLORS: ThemeColors = {
  brand: {
    primary: "#DC001A",
    primaryHover: "#B50015",
    dark: "#111111",
    darkElevated: "#1A1A1A",
  },
  surface: {
    page: "#F5F5F5",
    card: "#FFFFFF",
    subtle: "#F5F5F5",
    muted: "#EBEBEB",
    track: "#E8E8E8",
  },
  text: {
    primary: "#111111",
    secondary: "#525252",
    muted: "#666666",
    onDark: "#FFFFFF",
    onDarkMuted: "#A3A3A3",
  },
  border: {
    default: "#D4D4D4",
    dark: "#2A2A2A",
  },
  badge: {
    greenBg: "#D4FCE8",
    greenText: "#1A6644",
    greenBorder: "#86E2B3",
    greenAccent: "#15803D",
    yellowBg: "#FEF3D0",
    yellowText: "#7A3B0E",
    yellowBorder: "#F5DA8A",
    yellowAccent: "#B45309",
    redBg: "#FDE4E1",
    redText: "#8B0000",
    redBorder: "#F7B5AE",
    redAccent: "#DC001A",
  },
};

export type ScoreTier = "strong" | "moderate" | "needs-work";

export function getScoreTier(score: number): ScoreTier {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(score) ? score : 0));
  if (clamped >= 70) return "strong";
  if (clamped >= 50) return "moderate";
  return "needs-work";
}

export interface ScoreColorInfo {
  tier: ScoreTier;
  label: string;
  atsSubtitle: string;
  bg: string;
  text: string;
  border: string;
  accent: string;
}

export function getScoreColors(
  score: number,
  colors: ThemeColors = THEME_COLORS
): ScoreColorInfo {
  const tier = getScoreTier(score);

  if (tier === "strong") {
    return {
      tier,
      label: "Strong",
      atsSubtitle: "Strong match",
      bg: colors.badge.greenBg,
      text: colors.badge.greenText,
      border: colors.badge.greenBorder,
      accent: colors.badge.greenAccent,
    };
  }

  if (tier === "moderate") {
    return {
      tier,
      label: "Good start",
      atsSubtitle: "Good start",
      bg: colors.badge.yellowBg,
      text: colors.badge.yellowText,
      border: colors.badge.yellowBorder,
      accent: colors.badge.yellowAccent,
    };
  }

  return {
    tier,
    label: "Needs work",
    atsSubtitle: "Needs improvement",
    bg: colors.badge.redBg,
    text: colors.badge.redText,
    border: colors.badge.redBorder,
    accent: colors.badge.redAccent,
  };
}

export function toCssVars(
  colors: ThemeColors = THEME_COLORS
): Record<string, string> {
  return {
    "--color-brand-red": colors.brand.primary,
    "--color-brand-red-hover": colors.brand.primaryHover,
    "--color-brand-dark": colors.brand.dark,
    "--color-brand-dark-elevated": colors.brand.darkElevated,
    "--color-brand-gray": colors.text.muted,
    "--color-brand-on-dark": colors.text.onDark,
    "--color-brand-on-dark-muted": colors.text.onDarkMuted,
    "--color-brand-silver": colors.border.default,
    "--color-brand-white": colors.surface.page,
    "--color-dark-200": colors.text.secondary,
    "--color-dark-300": colors.text.primary,
    "--color-surface-page": colors.surface.page,
    "--color-surface-card": colors.surface.card,
    "--color-surface-subtle": colors.surface.subtle,
    "--color-surface-muted": colors.surface.muted,
    "--color-surface-track": colors.surface.track,
    "--color-border-default": colors.border.default,
    "--color-border-dark": colors.border.dark,
    "--color-badge-green": colors.badge.greenBg,
    "--color-badge-green-text": colors.badge.greenText,
    "--color-badge-green-border": colors.badge.greenBorder,
    "--color-badge-green-accent": colors.badge.greenAccent,
    "--color-badge-yellow": colors.badge.yellowBg,
    "--color-badge-yellow-text": colors.badge.yellowText,
    "--color-badge-yellow-border": colors.badge.yellowBorder,
    "--color-badge-yellow-accent": colors.badge.yellowAccent,
    "--color-badge-red": colors.badge.redBg,
    "--color-badge-red-text": colors.badge.redText,
    "--color-badge-red-border": colors.badge.redBorder,
    "--color-badge-red-accent": colors.badge.redAccent,
  };
}

export function applyThemeToDocument(colors: ThemeColors): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const vars = toCssVars(colors);
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}
