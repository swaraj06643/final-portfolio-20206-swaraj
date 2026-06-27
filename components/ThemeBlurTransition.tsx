"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";

export function ThemeBlurTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const [revealing, setRevealing] = useState(false);
  const previousTheme = useRef<string | undefined>();

  useEffect(() => {
    if (!resolvedTheme) return;

    if (
      previousTheme.current &&
      previousTheme.current !== resolvedTheme
    ) {
      document.documentElement.classList.add("theme-transition");
      setRevealing(true);
      const timer = window.setTimeout(() => {
        setRevealing(false);
        document.documentElement.classList.remove("theme-transition");
      }, 480);
      previousTheme.current = resolvedTheme;
      return () => window.clearTimeout(timer);
    }

    previousTheme.current = resolvedTheme;
  }, [resolvedTheme]);

  return (
    <>
      {children}
      <AnimatePresence>
        {revealing && (
          <motion.div
            key="theme-blur"
            className="pointer-events-none fixed inset-0 z-[200] bg-background/30 backdrop-blur-md"
            initial={{ opacity: 0, filter: "blur(0px)" }}
            animate={{ opacity: 1, filter: "blur(12px)" }}
            exit={{ opacity: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
