"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { MODE_KEY, THEME_KEY, themeNames, themes, type ModePreference, type ThemeName } from "@/config/themes";
import { cn } from "@/lib/cn";

const EVENT = "appearancechange";
const EASE = [0.22, 1, 0.36, 1] as const;

type Appearance = { theme: ThemeName; mode: "light" | "dark"; preference: ModePreference };
const SERVER: Appearance = { theme: site.theme, mode: "light", preference: "system" };

let cache: Appearance = SERVER;
function read(): Appearance {
  const d = document.documentElement;
  const theme = (themeNames as string[]).includes(d.dataset.theme ?? "") ? (d.dataset.theme as ThemeName) : site.theme;
  const mode = d.dataset.mode === "dark" ? "dark" : "light";
  let preference: ModePreference = "system";
  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {}
  // Return the same object while nothing changed, as useSyncExternalStore requires.
  if (cache.theme !== theme || cache.mode !== mode || cache.preference !== preference) cache = { theme, mode, preference };
  return cache;
}

function subscribe(cb: () => void) {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onSystem = () => {
    if (read().preference === "system") applyMode("system");
  };
  window.addEventListener(EVENT, cb);
  mq.addEventListener("change", onSystem);
  return () => {
    window.removeEventListener(EVENT, cb);
    mq.removeEventListener("change", onSystem);
  };
}

function setMeta() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--t-bg").trim();
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

function applyMode(pref: ModePreference) {
  const mode = pref === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : pref;
  document.documentElement.dataset.mode = mode;
  try {
    if (pref === "system") localStorage.removeItem(MODE_KEY);
    else localStorage.setItem(MODE_KEY, pref);
  } catch {}
  setMeta();
  window.dispatchEvent(new Event(EVENT));
}

function applyTheme(name: ThemeName) {
  document.documentElement.dataset.theme = name;
  try {
    if (name === site.theme) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, name);
  } catch {}
  setMeta();
  window.dispatchEvent(new Event(EVENT));
}

const MODES: Array<{ value: ModePreference; label: string }> = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Auto" },
];

/** Dark mode (always available) and, for demos, the colour theme swatches. */
export function ThemeControl({ tone = "page" }: { tone?: "page" | "menu" }) {
  const appearance = useSyncExternalStore(subscribe, read, () => SERVER);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const reduce = useReducedMotion();
  const showThemes = site.features.themeSwitcher;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Appearance: colour theme and dark mode"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
          tone === "page" ? "border-line text-ink hover:border-ink/40" : "border-line text-ink",
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-label="Appearance"
            className="absolute right-0 top-14 z-50 w-[min(21rem,calc(100vw-2.5rem))] origin-top-right overflow-hidden rounded-[6px] border border-line bg-raised text-ink shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="px-5 pb-4 pt-5">
              <p className="text-[0.85rem] font-medium">Mode</p>
              <div role="radiogroup" aria-label="Colour mode" className="mt-2.5 grid grid-cols-3 gap-1 rounded-full bg-surface p-1">
                {MODES.map((m) => {
                  const selected = appearance.preference === m.value;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => applyMode(m.value)}
                      className={cn("relative h-9 rounded-full text-[0.88rem] transition-colors", selected ? "text-on-metal" : "text-muted hover:text-ink")}
                    >
                      {selected ? <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-metal" transition={{ duration: 0.4, ease: EASE }} /> : null}
                      <span className="relative">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {showThemes ? (
              <div className="border-t border-line px-3 pb-3 pt-4">
                <p className="px-2 text-[0.85rem] font-medium">Colour theme</p>
                <div role="radiogroup" aria-label="Colour theme" className="mt-2 grid gap-0.5">
                  {themeNames.map((name) => {
                    const t = themes[name][appearance.mode];
                    const selected = appearance.theme === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => applyTheme(name)}
                        className={cn("flex items-center gap-3.5 rounded-[4px] px-2 py-2.5 text-left transition-colors", selected ? "bg-surface" : "hover:bg-surface/70")}
                      >
                        <span aria-hidden="true" className="flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
                          <span className="h-7 w-3.5" style={{ background: t.bg }} />
                          <span className="h-7 w-3.5" style={{ background: t.metal }} />
                          <span className="h-7 w-3.5" style={{ background: t.feature }} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.92rem] font-medium leading-tight">
                            {themes[name].label}
                            {name === site.theme ? <span className="font-normal text-muted"> (default)</span> : null}
                          </span>
                          <span className="block text-[0.78rem] leading-snug text-muted">{themes[name].description}</span>
                        </span>
                        <span aria-hidden="true" className={cn("h-4 w-4 shrink-0 rounded-full border", selected ? "border-[5px] border-metal" : "border-ink/30")} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
