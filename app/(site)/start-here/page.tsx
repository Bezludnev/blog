import type { Metadata } from "next";
import Link from "next/link";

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
        <h1 className="page-title">Start here</h1>
        <p className="page-lede">
          Curated entry points for the writing and projects worth reading first.
        </p>
        {groups.length > 0 ? (
          <div className="mt-10 space-y-12">
            {groups.map((group) => (
              <section key={group.title}>
                <h2 className="card-title">{group.title}</h2>
                {group.description ? (
                  <p className="muted-copy mt-3 max-w-2xl">
                    {group.description}
                  </p>
                ) : null}
                <div className="list-panel mt-6">
                  {group.items.map((item) => (
                    <article
                      className="card-item"
                      key={`${item.href}-${item.note}`}
                    >
                      <h3 className="profile-section-title">
                        <Link className="title-link" href={item.href}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="muted-copy mt-3 leading-7">{item.note}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="empty-state mt-10">
            No Start here groups configured yet.
          </p>
        )}
      </main>
    </div>
  );
}
