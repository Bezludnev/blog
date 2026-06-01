"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  as?: "div" | "section";
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function Reveal({ as = "div", children, className, id }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // CSS forces the element visible under reduced motion; no state needed.
      return;
    }
    const hasIntersectionObserver =
      typeof window.IntersectionObserver !== "undefined";
    if (!hasIntersectionObserver) {
      const frameId = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(frameId);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      className={`about-reveal${shown ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      id={id}
      ref={ref as never}
    >
      {children}
    </Tag>
  );
}
