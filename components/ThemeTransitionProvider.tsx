"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import { applyThemeTransition, getToggleOrigin } from "@/lib/theme-transition";

type ThemeTransitionContextValue = {
  toggleTheme: (origin?: { x: number; y: number }) => Promise<void>;
  setToggleButton: (node: HTMLButtonElement | null) => void;
};

const ThemeTransitionContext =
  createContext<ThemeTransitionContextValue | null>(null);

export function ThemeTransitionProvider({ children }: { children: ReactNode }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  const toggleTheme = useCallback(
    async (origin?: { x: number; y: number }) => {
      const current = theme === "system" ? resolvedTheme : theme;
      const isDark = current === "dark";
      const nextTheme = isDark ? "light" : "dark";
      const point = origin ?? getToggleOrigin(toggleRef.current);

      await applyThemeTransition(
        () => setTheme(nextTheme),
        nextTheme,
        point
      );
    },
    [resolvedTheme, setTheme, theme]
  );

  const setToggleButton = useCallback((node: HTMLButtonElement | null) => {
    toggleRef.current = node;
  }, []);

  return (
    <ThemeTransitionContext.Provider value={{ toggleTheme, setToggleButton }}>
      {children}
    </ThemeTransitionContext.Provider>
  );
}

export function useThemeTransition() {
  const context = useContext(ThemeTransitionContext);
  if (!context) {
    throw new Error("useThemeTransition must be used within ThemeTransitionProvider");
  }
  return context;
}
