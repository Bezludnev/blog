"use client";

import { useState } from "react";

type Props = {
  as?: "article" | "div" | "li";
  children: React.ReactNode;
  className?: string;
  lift?: number;
};

export function FloatCard({ as = "div", children, className, lift = 8 }: Props) {
  const [hovered, setHovered] = useState(false);
  const Tag = as;
  return (
    <Tag
      className={className ? `about-float ${className}` : "about-float"}
      data-hovered={hovered ? "true" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ "--about-lift": `${lift}px` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
