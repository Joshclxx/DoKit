"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_THEME,
  SYSTEM_THEME_QUERY,
  THEME_STORAGE_KEY,
  getThemePreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme";

const ThemeContext = createContext<{
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
}>({ theme: DEFAULT_THEME, resolvedTheme: "light", setTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [{ theme, resolvedTheme, ready }, setThemeState] = useState<{
    theme: ThemePreference;
    resolvedTheme: ResolvedTheme;
    ready: boolean;
  }>({ theme: DEFAULT_THEME, resolvedTheme: "light", ready: false });

  useEffect(() => {
    const media = window.matchMedia(SYSTEM_THEME_QUERY);
    const readStoredTheme = () => {
      let preference: ThemePreference = DEFAULT_THEME;
      try {
        preference = getThemePreference(window.localStorage.getItem(THEME_STORAGE_KEY));
      } catch {
        // Storage may be unavailable; keep the system default usable.
      }
      setThemeState({ theme: preference, resolvedTheme: resolveTheme(preference, media.matches), ready: true });
    };
    const timer = window.setTimeout(readStoredTheme, 0);
    const handleSystemChange = () => {
      setThemeState((current) => {
        if (current.theme !== "system") return current;
        return { ...current, resolvedTheme: resolveTheme(current.theme, media.matches) };
      });
    };
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) readStoredTheme();
    };
    media.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Appearance still applies for this visit when preference storage is disabled.
    }
  }, [ready, resolvedTheme, theme]);

  const setTheme = (nextTheme: ThemePreference) => {
    const resolved = resolveTheme(nextTheme, window.matchMedia(SYSTEM_THEME_QUERY).matches);
    setThemeState({ theme: nextTheme, resolvedTheme: resolved, ready: true });
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
