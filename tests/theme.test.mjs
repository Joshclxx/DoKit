import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { getThemePreference, resolveTheme, themeInitializationScript } from "../lib/theme.ts";

function bootTheme(stored, prefersDark, storageBlocked = false) {
  const attributes = new Map();
  runInNewContext(themeInitializationScript, {
    window: {
      localStorage: {
        getItem(key) {
          assert.equal(key, "dokit-theme");
          if (storageBlocked) throw new Error("Storage is unavailable");
          return stored;
        },
      },
      matchMedia(query) {
        assert.equal(query, "(prefers-color-scheme: dark)");
        return { matches: prefersDark };
      },
    },
    document: {
      documentElement: {
        setAttribute(name, value) { attributes.set(name, value); },
      },
    },
  });
  return attributes.get("data-theme");
}

test("a fresh visit follows the system before the app hydrates", () => {
  assert.equal(bootTheme(null, false), "light");
  assert.equal(bootTheme(null, true), "dark");
});

test("saved System mode follows either operating system appearance", () => {
  assert.equal(bootTheme("system", false), "light");
  assert.equal(bootTheme("system", true), "dark");
});

test("saved Light and Dark preferences override the operating system on reload", () => {
  assert.equal(bootTheme("light", true), "light");
  assert.equal(bootTheme("dark", false), "dark");
});

test("invalid or inaccessible storage falls back to System mode", () => {
  assert.equal(bootTheme("invalid", false), "light");
  assert.equal(bootTheme("invalid", true), "dark");
  assert.equal(bootTheme(null, false, true), "light");
  assert.equal(bootTheme(null, true, true), "dark");
  for (const value of [null, undefined, "invalid", {}, 1]) {
    assert.equal(getThemePreference(value), "system");
  }
});

test("system appearance changes affect System mode and preserve explicit choices", () => {
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("light", false), "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme("dark", true), "dark");
});
