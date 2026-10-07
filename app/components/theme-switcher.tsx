"use client";

import { useEffect, useRef } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { THEME_OPTIONS, type ThemePreference } from "@/lib/theme";
import { useTheme } from "./theme-provider";

const appearances = {
  system: { label: "System", icon: Monitor },
  light: { label: "Light", icon: Sun },
  dark: { label: "Dark", icon: Moon },
};

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const { label, icon: Icon } = appearances[theme];

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !detailsRef.current?.contains(event.target)) {
        if (detailsRef.current) detailsRef.current.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
        summaryRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const selectTheme = (preference: ThemePreference) => {
    setTheme(preference);
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  };

  return (
    <details ref={detailsRef} className="relative shrink-0">
      <summary
        ref={summaryRef}
        aria-label={`Theme: ${label}. Change theme`}
        title={`Theme: ${label}`}
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface-hover hover:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <Icon size={20} aria-hidden="true" />
      </summary>
      <div role="group" aria-label="Theme preference" className="absolute right-0 top-full z-50 mt-2 w-40 rounded-xl border border-border bg-surface p-1 shadow-[var(--shadow-lg)]">
        {THEME_OPTIONS.map((option) => {
          const { label: optionLabel, icon: OptionIcon } = appearances[option];
          return (
            <button key={option} type="button" aria-pressed={theme === option} onClick={() => selectTheme(option)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-surface-hover">
              <OptionIcon size={16} aria-hidden="true" />
              <span className="flex-1">{optionLabel}</span>
              {theme === option && <Check size={16} className="text-accent" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </details>
  );
}
