import { MODE_KEY, THEME_KEY, themeNames, themes, type ThemeName } from "@/config/themes";
import type { ThemeTokens } from "@/types";

const VARS: Record<keyof ThemeTokens, string> = {
  ink: "--t-ink",
  muted: "--t-muted",
  bg: "--t-bg",
  surface: "--t-surface",
  raised: "--t-raised",
  metal: "--t-metal",
  metalStrong: "--t-metal-strong",
  onMetal: "--t-on-metal",
  featureMetal: "--t-feature-metal",
  feature: "--t-feature",
  onFeature: "--t-on-feature",
};

const declarations = (t: ThemeTokens) =>
  (Object.keys(VARS) as Array<keyof ThemeTokens>).map((k) => `${VARS[k]}:${t[k]}`).join(";");

/**
 * CSS for every theme in both modes, keyed by html[data-theme][data-mode].
 * The default theme in light mode also applies to :root, so the page is styled before any script runs.
 */
export function themeCss(defaultTheme: ThemeName): string {
  const base = `:root{${declarations(themes[defaultTheme].light)};color-scheme:light}`;
  const rules = themeNames.flatMap((name) => [
    `[data-theme="${name}"][data-mode="light"]{${declarations(themes[name].light)};color-scheme:light}`,
    `[data-theme="${name}"][data-mode="dark"]{${declarations(themes[name].dark)};color-scheme:dark}`,
  ]);
  return base + rules.join("");
}

/**
 * Runs before first paint: restores the saved theme and resolves the colour mode
 * (saved choice, else the device setting) so there is no flash of the wrong colours.
 */
export function themeInitScript(defaultTheme: ThemeName, allowThemeChoice: boolean): string {
  return `(function(){try{var d=document.documentElement,n=${JSON.stringify(themeNames)},t=${allowThemeChoice ? `localStorage.getItem(${JSON.stringify(THEME_KEY)})` : "null"};d.dataset.theme=t&&n.indexOf(t)>-1?t:${JSON.stringify(defaultTheme)};var m=localStorage.getItem(${JSON.stringify(MODE_KEY)});if(m!=="light"&&m!=="dark")m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.mode=m}catch(e){}})()`;
}
