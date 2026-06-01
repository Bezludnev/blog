import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogSearch } from "@/components/blog-search";
import { Pagination } from "@/components/pagination";
import { PostCard } from "@/components/post-card";
import { SiteHeader } from "@/components/site-header";
import { isPageOutOfRange, normalizePageParam } from "@/lib/pagination";
import { buildPostTypeFilterHref, normalizePostType } from "@/lib/post-type";
import { getPublishedPostsPage } from "@/lib/posts";
import { normalizeSearchQuery } from "@/lib/search";
import { canonicalUrl } from "@/lib/seo";

type Args = {
  searchParams: Promise<{
    page?: string | string[];
    q?: string | string[];
    type?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Writing | Personal Engineering Blog",
  description: "Published writing from this personal engineering blog.",
  alternates: {
    canonical: canonicalUrl("/blog"),
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  openGraph: {
    title: "Writing | Personal Engineering Blog",
    description: "Published writing from this personal engineering blog.",
    url: canonicalUrl("/blog"),
  },
};

export const revalidate = 3600;

export default async function BlogPage({ searchParams }: Args) {
  const { page: pageParam, q, type: typeParam } = await searchParams;
  const query = normalizeSearchQuery(q);
  const page = normalizePageParam(pageParam);
  const type = normalizePostType(
    Array.isArray(typeParam) ? typeParam[0] : typeParam,
  );
  const postsPage = await getPublishedPostsPage({ page, query, type });

  if (isPageOutOfRange(page, postsPage.totalPages, postsPage.totalDocs)) {
    notFound();
  }

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <h1 className="page-title">Writing</h1>
        <p className="page-lede">
          Essays and case studies from the CMS.
        </p>
        <div className="tag-row mt-6">
          <Link
            aria-current={type ? undefined : "page"}
            className="tag-pill"
            href={buildPostTypeFilterHref(undefined, query)}
          >
            All
          </Link>
          <Link
            aria-current={type === "essay" ? "page" : undefined}
            className="tag-pill"
            href={buildPostTypeFilterHref("essay", query)}
          >
            Essays
          </Link>
          <Link
            aria-current={type === "case-study" ? "page" : undefined}
            className="tag-pill"
            href={buildPostTypeFilterHref("case-study", query)}
          >
            Case studies
          </Link>
        </div>
        <BlogSearch initialQuery={query} type={type} />
        {query ? (
          <div className="search-summary">
            <p>
              Search results for{" "}
              <span className="search-summary-term">{query}</span>
            </p>
            <Link className="text-link" href="/blog">
              Clear search
            </Link>
          </div>
        ) : null}
        {postsPage.docs.length > 0 ? (
          <div className="list-panel mt-8">
            {postsPage.docs.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="empty-state mt-10">
            {query ? "No posts match this search." : "No published posts yet."}
          </p>
        )}
        <Pagination
          hasNextPage={postsPage.hasNextPage}
          hasPrevPage={postsPage.hasPrevPage}
          nextPage={postsPage.nextPage}
          page={postsPage.page}
          params={{ type }}
          pathname="/blog"
          prevPage={postsPage.prevPage}
          query={query}
          totalPages={postsPage.totalPages}
        />
      </main>
    </div>
  );
}
