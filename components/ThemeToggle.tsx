"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { useThemeTransition } from "@/components/ThemeTransitionProvider";
import { getToggleOrigin } from "@/lib/theme-transition";

export function ThemeToggle() {
  const { theme, resolvedTheme } = useTheme();
  const { toggleTheme, setToggleButton } = useThemeTransition();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setToggleButton(buttonRef.current);
    return () => setToggleButton(null);
  }, [setToggleButton, mounted]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "k" && e.key !== "K") return;
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      void toggleTheme(getToggleOrigin(buttonRef.current));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-xs text-muted sm:inline font-mono">K</span>
        <div className="h-8 w-8" />
      </div>
    );
  }

  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";

  return (
    <div className="flex items-center gap-2">
      <span
        className="hidden text-xs text-muted sm:inline font-mono"
        title="Press K to toggle theme"
      >
        K
      </span>
      <button
        ref={buttonRef}
        id="theme-toggle-button"
        type="button"
        onClick={() => void toggleTheme(getToggleOrigin(buttonRef.current))}
        className="relative z-[201] flex h-8 w-8 items-center justify-center rounded-sm text-muted transition-colors hover:text-accent"
        aria-label="Toggle theme"
      >
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -20, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </button>
    </div>
  );
}
