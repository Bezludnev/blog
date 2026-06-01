import type { Media, SiteSetting } from "../payload-types";

import { getMediaUrl } from "./media.ts";

const fallbackSiteName = "Personal Engineering Blog";
const fallbackHeadline = "Personal engineering blog";
const fallbackBio =
  "Personal engineering notes on software delivery, systems, and product engineering.";
const fallbackNavigation: SiteNavigationItem[] = [
  { label: "About", newTab: false, url: "/about" },
  { label: "Projects", newTab: false, url: "/projects" },
  { label: "Feed", newTab: false, url: "/feed" },
  { label: "Blog", newTab: false, url: "/blog" },
  { label: "Contact", newTab: false, url: "/contact" },
];

type OpenGraphImage = Media | string;

type SeoDefaultsInput = {
  description?: null | string;
  openGraphImage?: OpenGraphImage | null;
  title?: null | string;
};

type NavigationInput = {
  label?: null | string;
  newTab?: boolean | null;
  url?: null | string;
};

type FocusAreaInput = {
  label?: null | string;
};

type HighlightInput = {
  description?: null | string;
  label?: null | string;
  url?: null | string;
};

type ProfileSectionInput = {
  body?: null | string;
  title?: null | string;
};

type PersonalInput = {
  body?: null | string;
  heading?: null | string;
  photos?: Array<Media | null | string> | null;
};

export type Highlight = {
  description?: string;
  label: string;
  url?: string;
};

export type Personal = {
  body?: string;
  heading?: string;
  photos: Media[];
};

export type SiteNavigationItem = {
  label: string;
  newTab: boolean;
  url: string;
};

export type SiteSeoDefaults = {
  description: string;
  openGraphImage?: OpenGraphImage;
  title: string;
};

export type ProfileSection = {
  body: string;
  title: string;
};

type SiteSettingsFallbackInput = Partial<
  Pick<SiteSetting, "bio" | "headline" | "name" | "seoDescription" | "seoTitle">
> & {
  focusAreas?: FocusAreaInput[] | null;
  highlights?: HighlightInput[] | null;
  navigation?: NavigationInput[] | null;
  personal?: PersonalInput | null;
  profileSections?: ProfileSectionInput[] | null;
  seoDefaults?: SeoDefaultsInput | null;
};

function hasValue(value: null | string | undefined): value is string {
  return Boolean(value?.trim());
}

function valueOrFallback(value: null | string | undefined, fallback: string) {
  return hasValue(value) ? value : fallback;
}

function isAdminNavigationUrl(url: string) {
  return url === "/admin" || url.startsWith("/admin/");
}

function isPopulatedMedia(value: Media | null | string): value is Media {
  return typeof value === "object" && value !== null;
}

export async function getSiteSettings() {
  const { getPayloadClient } = await import("./payload.ts");
  const payload = await getPayloadClient();

  return payload.findGlobal({
    slug: "site-settings",
  }) as Promise<SiteSetting>;
}

export function getSiteName(settings: SiteSettingsFallbackInput) {
  return valueOrFallback(settings.name, fallbackSiteName);
}

export function getSiteHeadline(settings: SiteSettingsFallbackInput) {
  return valueOrFallback(settings.headline, fallbackHeadline);
}

export function getSiteBio(settings: SiteSettingsFallbackInput) {
  return valueOrFallback(settings.bio, fallbackBio);
}

export function getSiteNavigation(
  settings: SiteSettingsFallbackInput,
): SiteNavigationItem[] {
  const navigation = (settings.navigation || [])
    .map((item) => {
      const label = item.label?.trim();
      const url = item.url?.trim();

      if (!label || !url) {
        return null;
      }

      if (isAdminNavigationUrl(url)) {
        return null;
      }

      return {
        label,
        newTab: item.newTab === true,
        url,
      };
    })
    .filter((item): item is SiteNavigationItem => item !== null);

  return navigation.length > 0 ? navigation : fallbackNavigation;
}

export function getSiteSeoDefaults(
  settings: SiteSettingsFallbackInput,
): SiteSeoDefaults {
  return {
    description: valueOrFallback(
      settings.seoDefaults?.description ?? settings.seoDescription,
      getSiteBio(settings),
    ),
    openGraphImage: settings.seoDefaults?.openGraphImage ?? undefined,
    title: valueOrFallback(
      settings.seoDefaults?.title ?? settings.seoTitle,
      getSiteName(settings),
    ),
  };
}

export function getFocusAreas(settings: SiteSettingsFallbackInput): string[] {
  return (settings.focusAreas || [])
    .map((item) => item.label?.trim())
    .filter((label): label is string => Boolean(label));
}

export function getHighlights(
  settings: SiteSettingsFallbackInput,
): Highlight[] {
  return (settings.highlights || [])
    .map<Highlight | null>((item) => {
      const label = item.label?.trim();

      if (!label) {
        return null;
      }

      const highlight: Highlight = { label };
      const description = item.description?.trim();
      const url = item.url?.trim();

      if (description) {
        highlight.description = description;
      }

      if (url) {
        highlight.url = url;
      }

      return highlight;
    })
    .filter((item): item is Highlight => item !== null);
}

export function getProfileSections(
  settings: SiteSettingsFallbackInput,
): ProfileSection[] {
  return (settings.profileSections || [])
    .map((section) => {
      const title = section.title?.trim();
      const body = section.body?.trim();

      if (!title || !body) {
        return null;
      }

      return { body, title };
    })
    .filter((section): section is ProfileSection => section !== null);
}

function cleanString(value: unknown): null | string {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function getCurrentFocus(settings: SiteSetting): null | string {
  return cleanString(settings.currentFocus);
}

export function getBioLong(settings: SiteSetting): null | string {
  return cleanString(settings.bioLong);
}

export function getLookingFor(settings: SiteSetting): null | string {
  return cleanString(settings.lookingFor);
}

export type HowIWorkItem = { competency: null | string; point: string };

export function getHowIWork(settings: SiteSetting): HowIWorkItem[] {
  return (settings.howIWork ?? []).flatMap((item) => {
    const point = cleanString(item?.point);
    if (!point) {
      return [];
    }
    return [{ competency: cleanString(item?.competency), point }];
  });
}

function textList(
  rows: { text?: null | string }[] | null | undefined,
): string[] {
  return (rows ?? []).flatMap((row) => {
    const text = cleanString(row?.text);
    return text ? [text] : [];
  });
}

export function getStrengths(settings: SiteSetting): string[] {
  return textList(settings.strengths);
}

export function getNotForMe(settings: SiteSetting): string[] {
  return textList(settings.notForMe);
}

export function getPortrait(settings: SiteSetting): Media | null {
  return getMediaUrl(settings.portrait) ? (settings.portrait as Media) : null;
}

export function getFocusAreas(settings: SiteSetting): string[] {
  return (settings.focusAreas ?? []).flatMap((row) => {
    const label = cleanString(row?.label);
    return label ? [label] : [];
  });
}

export type PersonalLayer = {
  body: null | string;
  heading: null | string;
  photos: Media[];
};

export function getPersonal(settings: SiteSetting): null | PersonalLayer {
  const personal = settings.personal;
  if (!personal) {
    return null;
  }
  const heading = cleanString(personal.heading);
  const body = cleanString(personal.body);
  const photos = (personal.photos ?? []).filter((p): p is Media =>
    Boolean(getMediaUrl(p)),
  );
  if (!heading && !body && photos.length === 0) {
    return null;
  }
  return { body, heading, photos };
}

export function getPersonal(settings: SiteSettingsFallbackInput): Personal | null {
  const heading = settings.personal?.heading?.trim() || undefined;
  const body = settings.personal?.body?.trim() || undefined;

  if (!heading && !body) {
    return null;
  }

  return {
    body,
    heading,
    photos: (settings.personal?.photos || []).filter(isPopulatedMedia),
  };
}
