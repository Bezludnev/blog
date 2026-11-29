import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/arrow-link";
import { CommentsSection } from "@/components/comments-section";
import { CopyUrlButton } from "@/components/copy-url-button";
import { getPostMeta, PostCard } from "@/components/post-card";
import { PostCover } from "@/components/post-cover";
import { PostViewTracker } from "@/components/post-view-tracker";
import { RichText } from "@/components/rich-text";
import { SiteHeader } from "@/components/site-header";
import { getMediaUrl } from "@/lib/media";
import { getPublishedPostBySlug, getRecentPostsForCards } from "@/lib/posts";
import { canonicalUrl } from "@/lib/seo";
import type { Post, Tag } from "@/payload-types";

type Args = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 3600;

function getTags(post: Post) {
  return (post.tags || []).filter((tag): tag is Tag => {
    return typeof tag === "object" && tag !== null;
  });
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  const coverUrl = getMediaUrl(post.coverImage);
  const url = canonicalUrl(`/blog/${post.slug}`);

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: coverUrl ? [{ url: coverUrl }] : undefined,
      url,
    },
  };
}

export default async function BlogPostPage({ params }: Args) {
  const { slug } = await params;
  const [post, recentPosts] = await Promise.all([
    getPublishedPostBySlug(slug),
    getRecentPostsForCards(3),
  ]);
  const tags = getTags(post);
  const morePosts = recentPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="site-page">
      <SiteHeader />
      <PostViewTracker postSlug={post.slug} />
      <main className="site-main-detail" data-page>
        <article className="blog-detail-shell">
          <header className="blog-detail-hero">
            <ArrowLink className="text-lg" direction="left" href="/blog">
              Back to blog
            </ArrowLink>
            <h1 className="page-title mt-14 lg:text-5xl lg:leading-[1.2]">
              {post.title}
            </h1>
            <p className="page-lede-lg mt-6">{getPostMeta(post)}</p>
          </header>
          <PostCover
            className="blog-detail-cover"
            post={post}
            priority
            sizes="(min-width: 1440px) 1152px, 100vw"
          />
          <div className="blog-detail-content">
            <RichText content={post.content} />
            <div className="blog-detail-footer">
              <div className="tag-row gap-3">
                {tags.map((tag) => (
                  <Link
                    className="tag-pill"
                    href={`/tags/${tag.slug}`}
                    key={tag.id}
                  >
                    {tag.name.toLowerCase()}
                  </Link>
                ))}
              </div>
              <CopyUrlButton
                className="action-link-compact action-secondary cursor-pointer"
                label="Copy link"
                path={`/blog/${post.slug}`}
              />
            </div>
            <CommentsSection postId={post.id} postSlug={post.slug} />
          </div>
        </article>
        {morePosts.length > 0 ? (
          <section className="pt-[clamp(6rem,12vw,12.5rem)]">
            <div className="section-header">
              <h2 className="page-title">
                <span className="block">Done reading?</span>
                <span className="muted-copy block">
                  Here&apos;s what to read next.
                </span>
              </h2>
              <ArrowLink href="/blog">See the full blog</ArrowLink>
            </div>
            <div className="post-grid">
              {morePosts.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
