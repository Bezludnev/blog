import type { Metadata } from "next";

import { ArrowLink } from "@/components/arrow-link";
import { MailIllustration } from "@/components/illustrations";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { canonicalUrl } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Contact | Personal Engineering Blog",
  description: "Ways to contact the author.",
  alternates: {
    canonical: canonicalUrl("/contact"),
  },
  openGraph: {
    title: "Contact | Personal Engineering Blog",
    description: "Ways to contact the author.",
    url: canonicalUrl("/contact"),
  },
};

export const revalidate = 3600;

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const contactEmail = settings.contactEmail?.trim();

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <section className="home-split items-center">
          <div>
            <h1 className="page-title">Contact me directly.</h1>
            <p className="page-lede mt-4">
              The simplest way to get in touch for project, writing, or
              engineering conversations.
            </p>
          </div>
          <div className="pop mx-auto w-full max-w-[32rem]">
            <MailIllustration />
          </div>
        </section>

        <section className="mt-24">
          <div className="home-band">
            <p className="text-lg">Email</p>
            {contactEmail ? (
              <a className="contact-email" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            ) : (
              <p className="page-lede-lg mt-6 max-w-2xl">
                No public contact email is configured yet. Use the links below
                if they are configured.
              </p>
            )}
          </div>
        </section>

        <section className="mt-24">
          <SocialLinks links={settings.socialLinks} />
        </section>

        <section className="section-header mt-24 mb-0">
          <h2 className="page-title">
            <span className="block">Not ready to write yet?</span>
            <span className="muted-copy block">Get to know me first.</span>
          </h2>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <ArrowLink href="/about">About me</ArrowLink>
            <ArrowLink href="/projects">View projects</ArrowLink>
          </div>
        </section>
      </main>
    </div>
  );
}
