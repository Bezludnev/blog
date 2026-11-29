import Link from "next/link";

import {
  getSiteName,
  getSiteNavigation,
  getSiteSettings,
} from "@/lib/site-settings";
import { SiteNav } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const settings = await getSiteSettings();
  const siteName = getSiteName(settings);
  const navigation = getSiteNavigation(settings);

  return (
    <header className="site-header">
      <nav aria-label="Main" className="site-nav">
        <div className="site-brand-group">
          <Link
            aria-label={`${siteName} home`}
            className="site-brand"
            href="/"
          >
            {siteName}
          </Link>
          <Link
            aria-label="Search posts"
            className="circle-button"
            href="/blog#search"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="20"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
        </div>
        <SiteNav items={navigation} />
        <ThemeToggle />
      </nav>
    </header>
  );
}
