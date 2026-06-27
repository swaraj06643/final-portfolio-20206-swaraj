"use client";

import { useEffect, useState } from "react";
import { SectionReveal } from "@/components/SectionReveal";

const SESSION_KEY = "portfolio-visit-counted";
const POLL_MS = 12_000;

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function refresh() {
      const response = await fetch("/api/visitors", { cache: "no-store" });
      const data = (await response.json()) as {
        count: number | null;
        configured?: boolean;
      };

      if (!active) return;

      if (typeof data.count === "number") {
        setCount(data.count);
      }
    }

    async function registerVisit() {
      const alreadyCounted = sessionStorage.getItem(SESSION_KEY);

      if (!alreadyCounted) {
        const response = await fetch("/api/visitors", {
          method: "POST",
          cache: "no-store",
        });
        const data = (await response.json()) as {
          count: number | null;
        };

        if (!active) return;

        if (typeof data.count === "number") {
          setCount(data.count);
          sessionStorage.setItem(SESSION_KEY, "1");
          return;
        }
      }

      await refresh();
    }

    void registerVisit();
    const interval = window.setInterval(() => {
      void refresh();
    }, POLL_MS);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section className="border-t border-border py-16">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-sm text-muted">Thank you for visiting</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight">
            {count === null ? "—" : formatCount(count)}
          </p>
          <p className="mt-2 text-sm text-muted">
            Total visits · updates in real time
          </p>
        </div>
      </SectionReveal>
    </section>
  );
}
