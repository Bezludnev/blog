"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { SiteNavigationItem } from "@/lib/site-settings";

function isActive(pathname: string, url: string) {
  if (url === "/") return pathname === "/";

  return pathname === url || pathname.startsWith(`${url}/`);
}

export function SiteNav({ items }: { items: SiteNavigationItem[] }) {
  const pathname = usePathname();

  return (
    <ul className="site-nav-links">
      {items.map((item) => (
        <li key={`${item.label}-${item.url}`}>
          <Link
            aria-current={isActive(pathname, item.url) ? "page" : undefined}
            className="site-nav-link"
            href={item.url}
            rel={item.newTab ? "noreferrer" : undefined}
            target={item.newTab ? "_blank" : undefined}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
