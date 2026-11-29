import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLink } from "@/components/arrow-link";
import { BlogSearch } from "@/components/blog-search";
import { PapersIllustration } from "@/components/illustrations";
import { Pagination } from "@/components/pagination";
import { getPostMeta, PostCard } from "@/components/post-card";
import { PostCover } from "@/components/post-cover";
import { SiteHeader } from "@/components/site-header";
import { isPageOutOfRange, normalizePageParam } from "@/lib/pagination";
import { buildPostTypeFilterHref, normalizePostType } from "@/lib/post-type";
import { getPublicTags, getPublishedPostsPage } from "@/lib/posts";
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
  const [postsPage, tags] = await Promise.all([
    getPublishedPostsPage({ page, query, type }),
    getPublicTags(),
  ]);

  if (isPageOutOfRange(page, postsPage.totalPages, postsPage.totalDocs)) {
    notFound();
  }

  // The newest post is featured only on the unfiltered first page.
  const featured =
    !query && !type && page === 1 ? postsPage.docs[0] : undefined;
  const gridPosts = featured ? postsPage.docs.slice(1) : postsPage.docs;

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <section className="home-split items-center">
          <div>
            <h1 className="page-title">
              Writing about systems that stay understandable.
            </h1>
            <p className="page-lede mt-4">
              Essays and case studies from real work.{" "}
              <a aria-label="RSS feed" className="inline-block" href="/rss.xml">
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="22"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  width="22"
                >
                  <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
                  <circle cx="5" cy="19" r="1" />
                </svg>
              </a>
            </p>
            <BlogSearch
              className="mt-14"
              count={postsPage.totalDocs}
              initialQuery={query}
              type={type}
            />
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
          </div>
          <div className="pop mx-auto w-full max-w-[32rem]">
            <PapersIllustration />
          </div>
        </section>

        <section className="mt-24">
          <h2 className="text-lg font-medium">Search blog by topics</h2>
          <div className="tag-row mt-6 gap-4">
            <Link
              aria-current={type ? undefined : "page"}
              className="tag-pill"
              href={buildPostTypeFilterHref(undefined, query)}
            >
              all
            </Link>
            <Link
              aria-current={type === "essay" ? "page" : undefined}
              className="tag-pill"
              href={buildPostTypeFilterHref("essay", query)}
            >
              essays
            </Link>
            <Link
              aria-current={type === "case-study" ? "page" : undefined}
              className="tag-pill"
              href={buildPostTypeFilterHref("case-study", query)}
            >
              case studies
            </Link>
            {tags.map((tag) => (
              <Link className="tag-pill" href={`/tags/${tag.slug}`} key={tag.id}>
                {tag.name.toLowerCase()}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-18">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium">Articles</h2>
            <span className="muted-copy">
              {postsPage.totalDocs === 1
                ? "1 post"
                : `${postsPage.totalDocs} posts`}
            </span>
          </div>
          {featured ? (
            <article className="blog-featured mt-6">
              <div>
                <p className="text-lg">Featured article</p>
                <h3 className="page-title mt-10">{featured.title}</h3>
                <p className="page-lede-lg mt-5">{getPostMeta(featured)}</p>
                <ArrowLink className="mt-14" href={`/blog/${featured.slug}`}>
                  Read full article
                </ArrowLink>
              </div>
              <PostCover
                post={featured}
                sizes="(min-width: 1024px) 480px, 100vw"
              />
            </article>
          ) : null}
          {gridPosts.length > 0 ? (
            <div className="post-grid mt-12">
              {gridPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : null}
          {postsPage.docs.length === 0 ? (
            <p className="empty-state mt-6">
              {query ? "No posts match this search." : "No published posts yet."}
            </p>
          ) : null}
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
        </section>
      </main>
    </div>
  );
}
