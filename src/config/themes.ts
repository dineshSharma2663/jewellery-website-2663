import type { ThemeTokens } from "@/types";

/**
 * Colour themes. Each has a light and a dark set of the same tokens, and every
 * component reads only these tokens, so a theme or mode change re-colours the site.
 *
 *  bg / surface / raised   page, alternate section, cards and inputs
 *  ink / muted             main and secondary text (both pass 4.5:1 on all three surfaces)
 *  metal                   accent: buttons, rules, artwork (onMetal is the text on it)
 *  metalStrong             accent as small text on bg and surface
 *  feature / onFeature     the always-dark bands (rates board, craft story)
 *  featureMetal            accent on feature bands
 *
 * Contrast for every pair above was checked for all ten sets (WCAG AA).
 */
export const themes = {
  kundan: {
    label: "Kundan gold",
    description: "Warm ivory and 22 karat gold. Classic, festive.",
    light: { ink: "#2A2118", muted: "#6B5D4C", bg: "#FBF8F2", surface: "#F3ECDF", raised: "#FFFFFF", metal: "#C2964A", metalStrong: "#81591B", onMetal: "#1F170E", featureMetal: "#C2964A", feature: "#1E1812", onFeature: "#F5EEDF" },
    dark: { ink: "#F3ECDF", muted: "#B8AC97", bg: "#14110D", surface: "#1D1914", raised: "#262019", metal: "#D4AA5E", metalStrong: "#DDB76E", onMetal: "#1A140C", featureMetal: "#D4AA5E", feature: "#0C0A07", onFeature: "#F3ECDF" },
  },
  rose: {
    label: "Rose polki",
    description: "Blush and rose gold. Soft and romantic.",
    light: { ink: "#2E1E1F", muted: "#6E595A", bg: "#FCF7F5", surface: "#F5EAE6", raised: "#FFFFFF", metal: "#C99383", metalStrong: "#8B5241", onMetal: "#2A1714", featureMetal: "#C99383", feature: "#2A1A1C", onFeature: "#F8EDE9" },
    dark: { ink: "#F5E9E5", muted: "#BEABA7", bg: "#171112", surface: "#211819", raised: "#2A2021", metal: "#DDA898", metalStrong: "#E5B5A6", onMetal: "#2A1714", featureMetal: "#DDA898", feature: "#0E0A0A", onFeature: "#F5E9E5" },
  },
  emerald: {
    label: "Emerald jadau",
    description: "Deep green with antique gold. Regal.",
    light: { ink: "#142219", muted: "#4F6156", bg: "#F7F8F3", surface: "#E9EEE5", raised: "#FFFFFF", metal: "#BF9A45", metalStrong: "#755A1C", onMetal: "#14200F", featureMetal: "#BF9A45", feature: "#0F2A1E", onFeature: "#F2F0E4" },
    dark: { ink: "#EDF0E6", muted: "#A7B6AB", bg: "#0B1410", surface: "#121E18", raised: "#18271F", metal: "#CFAE5E", metalStrong: "#D9BA6E", onMetal: "#102016", featureMetal: "#CFAE5E", feature: "#06100B", onFeature: "#EDF0E6" },
  },
  pearl: {
    label: "Pearl silver",
    description: "Cool greys and silver. Modern, minimal.",
    light: { ink: "#1E2226", muted: "#59606A", bg: "#F8F8F7", surface: "#ECEDEE", raised: "#FFFFFF", metal: "#9AA5B0", metalStrong: "#515C67", onMetal: "#14181C", featureMetal: "#9AA5B0", feature: "#1D2227", onFeature: "#F1F2F3" },
    dark: { ink: "#EEF0F2", muted: "#A9B0B7", bg: "#0F1113", surface: "#171A1D", raised: "#1F2327", metal: "#B9C3CC", metalStrong: "#C5CED6", onMetal: "#14181C", featureMetal: "#B9C3CC", feature: "#08090A", onFeature: "#EEF0F2" },
  },
  ruby: {
    label: "Ruby meena",
    description: "Ivory with ruby red. Bold and bridal.",
    light: { ink: "#2B1215", muted: "#6C5356", bg: "#FBF7F4", surface: "#F3E8E3", raised: "#FFFFFF", metal: "#A3283A", metalStrong: "#8E2232", onMetal: "#FFF5F2", featureMetal: "#EDA3AD", feature: "#3A0F18", onFeature: "#F8ECE6" },
    dark: { ink: "#F6E9E6", muted: "#BFA7A9", bg: "#150C0E", surface: "#1F1315", raised: "#29191C", metal: "#E07A86", metalStrong: "#E88994", onMetal: "#2B0E12", featureMetal: "#E07A86", feature: "#0D0607", onFeature: "#F6E9E6" },
  },
} satisfies Record<string, { label: string; description: string; light: ThemeTokens; dark: ThemeTokens }>;

export type ThemeName = keyof typeof themes;
export type ColorMode = "light" | "dark";
export type ModePreference = ColorMode | "system";

export const themeNames = Object.keys(themes) as ThemeName[];
export const THEME_KEY = "rv-theme";
export const MODE_KEY = "rv-mode";
