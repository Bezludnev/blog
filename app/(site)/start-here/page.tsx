import type { Metadata } from "next";
import Link from "next/link";

import { ArrowCircle, ArrowLink } from "@/components/arrow-link";
import { SignpostIllustration } from "@/components/illustrations";
import { SiteHeader } from "@/components/site-header";
import { canonicalUrl } from "@/lib/seo";
import { getStartHere } from "@/lib/start-here";
import {
  getSiteName,
  getSiteSeoDefaults,
  getSiteSettings,
} from "@/lib/site-settings";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = getSiteName(settings);
  const seo = getSiteSeoDefaults(settings);
  const title = `Start here | ${siteName}`;

  return {
    title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl("/start-here"),
    },
    openGraph: {
      title,
      description: seo.description,
      url: canonicalUrl("/start-here"),
    },
  };
}

export default async function StartHerePage() {
  const groups = await getStartHere();

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <section className="home-split items-center">
          <div>
            <h1 className="page-title">Start here.</h1>
            <p className="page-lede mt-4">
              Curated entry points for the writing and projects worth reading
              first.
            </p>
            {groups.length > 0 ? (
              <ArrowLink className="mt-14" direction="down" href="#paths">
                See where to begin
              </ArrowLink>
            ) : null}
          </div>
          <div className="pop mx-auto w-full max-w-[32rem]">
            <SignpostIllustration />
          </div>
        </section>

        {groups.length > 0 ? (
          <div className="scroll-mt-10" id="paths">
            {groups.map((group) => (
              <section
                className="grid gap-x-24 gap-y-8 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:pt-32"
                key={group.title}
              >
                <div>
                  <h2 className="text-[1.875rem] leading-tight">{group.title}</h2>
                  {group.description ? (
                    <p className="muted-copy mt-4 text-lg leading-relaxed">
                      {group.description}
                    </p>
                  ) : null}
                </div>
                <ol className="note-list">
                  {group.items.map((item, index) => (
                    <li key={`${item.href}-${item.note}`}>
                      <Link className="link-row" href={item.href}>
                        <span className="start-row-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="link-row-text">
                          <span className="link-row-title">
                            {/* External items without a title fall back to their url. */}
                            {item.title.replace(/^https?:\/\/(www\.)?/, "")}
                          </span>
                          <span className="start-row-note">{item.note}</span>
                        </span>
                        <ArrowCircle
                          direction={
                            item.href.startsWith("http") ? "external" : "right"
                          }
                        />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <p className="empty-state mt-24">
            No Start here groups configured yet.
          </p>
        )}

        <section className="section-header mt-[clamp(6rem,12vw,12.5rem)] mb-0">
          <h2 className="page-title">
            <span className="block">Want the full list?</span>
            <span className="muted-copy block">Browse everything.</span>
          </h2>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <ArrowLink href="/blog">See the full blog</ArrowLink>
            <ArrowLink href="/projects">See all projects</ArrowLink>
          </div>
        </section>
      </main>
    </div>
  );
}
