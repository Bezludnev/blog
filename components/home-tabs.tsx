"use client";

import { useState } from "react";

import { ArrowLink } from "./arrow-link";

const TABS = [
  {
    cta: "Start reading",
    description:
      "Essays on designing for failure and case studies from real engineering work: what broke, what changed, and what I would do again.",
    href: "/blog",
    icon: "M6 10c6-2 12-2 18 2v28c-6-4-12-4-18-2zM42 10c-6-2-12-2-18 2v28c6-4 12-4 18-2zM11 17c3-.6 6-.4 9 1M11 23c3-.6 6-.4 9 1M28 18c3-1.4 6-1.6 9-1M28 24c3-1.4 6-1.6 9-1",
    id: "writing",
    title: "Long-form writing",
  },
  {
    cta: "See the projects",
    description:
      "Small, sharp tools and starter kits. Each one exists because a team kept tripping over the same problem.",
    href: "/projects",
    icon: "M24 5 41 14v20L24 43 7 34V14zM7 14l17 9 17-9M24 23v20",
    id: "projects",
    title: "Things I've shipped",
  },
  {
    cta: "Browse the notes",
    description:
      "Papers, repos and articles I keep coming back to, each with a line on why it matters.",
    href: "/notes",
    icon: "M12 6h24v36l-12-8-12 8zM18 16h12M18 22h8",
    id: "notes",
    title: "Notes worth your time",
  },
];

export function HomeTabs() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const active = TABS.find((tab) => tab.id === activeId) ?? TABS[0];

  return (
    <div className="home-split items-center">
      <div
        aria-label="What you'll find here"
        className="flex flex-col items-start gap-1"
        role="tablist"
      >
        {TABS.map((tab) => {
          const selected = tab.id === active.id;

          return (
            <button
              aria-controls="home-tab-panel"
              aria-selected={selected}
              className="home-tab"
              id={`home-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveId(tab.id)}
              role="tab"
              type="button"
            >
              {tab.id}
              {selected ? (
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="48"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  width="48"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              ) : null}
            </button>
          );
        })}
      </div>
      <div
        aria-labelledby={`home-tab-${active.id}`}
        className="rise min-h-[22rem]"
        id="home-tab-panel"
        key={active.id}
        role="tabpanel"
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="96"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 48 48"
          width="96"
        >
          <path d={active.icon} />
        </svg>
        <h3 className="mt-10 text-3xl font-medium">{active.title}</h3>
        <p className="muted-copy mt-6 max-w-[30em] text-lg leading-relaxed">
          {active.description}
        </p>
        <ArrowLink className="mt-12" href={active.href}>
          {active.cta}
        </ArrowLink>
      </div>
    </div>
  );
}
