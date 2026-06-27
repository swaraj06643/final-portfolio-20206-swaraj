import { flushSync } from "react-dom";

type Point = { x: number; y: number };

function getMaxRadius({ x, y }: Point) {
  return Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
}

export async function applyThemeTransition(
  updateTheme: () => void,
  nextTheme: "light" | "dark",
  origin: Point
) {
  const { x, y } = origin;
  const maxRadius = getMaxRadius({ x, y });
  const root = document.documentElement;
  const closed = `circle(0px at ${x}px ${y}px)`;
  const open = `circle(${maxRadius}px at ${x}px ${y}px)`;

  const commitTheme = () => {
    flushSync(() => {
      updateTheme();
    });
  };

  if (!document.startViewTransition) {
    commitTheme();
    return;
  }

  root.dataset.themeTransition =
    nextTheme === "dark" ? "to-dark" : "to-light";

  const transition = document.startViewTransition(commitTheme);

  try {
    await transition.ready;

    const animationOptions: KeyframeAnimationOptions = {
      duration: 560,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      fill: "both",
    };

    if (nextTheme === "dark") {
      root.animate(
        { clipPath: [closed, open] },
        {
          ...animationOptions,
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } else {
      root.animate(
        { clipPath: [open, closed] },
        {
          ...animationOptions,
          pseudoElement: "::view-transition-old(root)",
        }
      );
    }

    await transition.finished;
  } finally {
    delete root.dataset.themeTransition;
  }
}

export function getToggleOrigin(button: HTMLButtonElement | null): Point {
  if (!button) {
    return { x: window.innerWidth - 36, y: 36 };
  }

  const rect = button.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}
