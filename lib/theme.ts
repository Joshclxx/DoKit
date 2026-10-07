export const THEME_OPTIONS = ["system", "light", "dark"] as const;
export const DEFAULT_THEME = "system";
export const THEME_STORAGE_KEY = "dokit-theme";
export const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

export type ThemePreference = (typeof THEME_OPTIONS)[number];
export type ResolvedTheme = "light" | "dark";

export function getThemePreference(value: unknown): ThemePreference {
  return value === "light" || value === "dark" || value === "system" ? value : DEFAULT_THEME;
}

export function resolveTheme(theme: ThemePreference, prefersDark: boolean): ResolvedTheme {
  return theme === "system" ? (prefersDark ? "dark" : "light") : theme;
}

// Runs in the document head, before hydration, so the first paint uses the saved or system theme.
export const themeInitializationScript = `
  (() => {
    let theme = ${JSON.stringify(DEFAULT_THEME)};
    try {
      const stored = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
      if (${JSON.stringify(THEME_OPTIONS)}.includes(stored)) theme = stored;
    } catch {
      // Browsers can disable storage; System still works for this visit.
    }
    const resolved = theme === "system"
      ? (window.matchMedia(${JSON.stringify(SYSTEM_THEME_QUERY)}).matches ? "dark" : "light")
      : theme;
    document.documentElement.setAttribute("data-theme", resolved);
  })();
`;
