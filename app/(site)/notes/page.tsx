import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CuratedLinkCard } from "@/components/curated-link-card";
import { Pagination } from "@/components/pagination";
import { SiteHeader } from "@/components/site-header";
import { getPublishedCuratedLinksPage } from "@/lib/curated-links";
import { isPageOutOfRange, normalizePageParam } from "@/lib/pagination";
import { canonicalUrl } from "@/lib/seo";
import {
  getSiteName,
  getSiteSeoDefaults,
  getSiteSettings,
} from "@/lib/site-settings";

type Args = {
  searchParams: Promise<{
    page?: string | string[];
  }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = getSiteName(settings);
  const seo = getSiteSeoDefaults(settings);
  const title = `Notes | ${siteName}`;

  return {
    title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl("/notes"),
    },
    openGraph: {
      title,
      description: seo.description,
      url: canonicalUrl("/notes"),
    },
  };
}

export const revalidate = 3600;

export default async function NotesPage({ searchParams }: Args) {
  const { page: pageParam } = await searchParams;
  const page = normalizePageParam(pageParam);
  const linksPage = await getPublishedCuratedLinksPage({ page });

  if (isPageOutOfRange(page, linksPage.totalPages, linksPage.totalDocs)) {
    notFound();
  }

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <h1 className="page-title">Notes</h1>
        <p className="page-lede">
          Articles, videos, tools, and repositories worth saving.
        </p>
        {linksPage.docs.length > 0 ? (
          <div className="list-panel mt-8">
            {linksPage.docs.map((item) => (
              <CuratedLinkCard item={item} key={item.id} />
            ))}
          </div>
        ) : (
          <p className="empty-state mt-10">
            No curated links published yet.
          </p>
        )}
        <Pagination
          hasNextPage={linksPage.hasNextPage}
          hasPrevPage={linksPage.hasPrevPage}
          nextPage={linksPage.nextPage}
          page={linksPage.page}
          pathname="/notes"
          prevPage={linksPage.prevPage}
          totalPages={linksPage.totalPages}
        />
      </main>
    </div>
  );
}
