import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Direction = "down" | "external" | "left" | "right";

const ARROW_PATHS: Record<Direction, string> = {
  down: "M12 5v14M6 13l6 6 6-6",
  external: "M7 17 17 7M8 7h9v9",
  left: "M19 12H5M11 6l-6 6 6 6",
  right: "M5 12h14M13 6l6 6-6 6",
};

export function ArrowCircle({ direction = "right" }: { direction?: Direction }) {
  return (
    <span aria-hidden="true" className="circle-button">
      <svg
        data-arrow={direction}
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="22"
      >
        <path d={ARROW_PATHS[direction]} />
      </svg>
    </span>
  );
}

type ArrowLinkProps = {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  href: string;
};

export function ArrowLink({
  children,
  className,
  direction = "right",
  href,
}: ArrowLinkProps) {
  // Left and down arrows lead the label, the others follow it.
  const leading = direction === "left" || direction === "down";
  const circle = <ArrowCircle direction={direction} />;

  return (
    <Link className={cn("arrow-link", className)} href={href}>
      {leading ? circle : null}
      {children}
      {leading ? null : circle}
    </Link>
  );
}
