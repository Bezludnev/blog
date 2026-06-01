import type { GlobalConfig } from "payload";

import { isAdmin } from "../collections/access.ts";
import { revalidateSiteSettingsAfterChange } from "../lib/payload-revalidation.ts";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
    update: isAdmin,
  },
  hooks: {
    afterChange: [revalidateSiteSettingsAfterChange],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      defaultValue: "Personal Engineering Blog",
    },
    {
      name: "headline",
      type: "text",
      required: true,
      defaultValue: "Personal engineering blog",
    },
    {
      name: "bio",
      type: "textarea",
    },
    {
      name: "contactEmail",
      type: "email",
    },
    {
      name: "socialLinks",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "url",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "focusAreas",
      type: "array",
      admin: {
        description:
          "Short tags naming the class of problems you solve (e.g. Distributed systems). Rendered as chips under the home headline.",
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "highlights",
      type: "array",
      admin: {
        description:
          "Concrete proof artifacts: talks, OSS, external publications, shipped outcomes.",
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "url",
          type: "text",
        },
        {
          name: "description",
          type: "textarea",
        },
      ],
    },
    {
      name: "navigation",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "url",
          type: "text",
          required: true,
        },
        {
          name: "newTab",
          type: "checkbox",
        },
      ],
    },
    {
      name: "profileSections",
      type: "array",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          required: true,
        },
      ],
    },
    {
      name: "personal",
      type: "group",
      fields: [
        {
          name: "heading",
          type: "text",
        },
        {
          name: "body",
          type: "textarea",
        },
        {
          name: "photos",
          type: "upload",
          relationTo: "media",
          hasMany: true,
        },
      ],
    },
    {
      name: "portrait",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "bannerImage",
      type: "upload",
      relationTo: "media",
      admin: {
        description:
          "Full-bleed banner background on /about. Optional — falls back to an accent gradient.",
      },
    },
    {
      name: "bannerEyebrow",
      type: "text",
      admin: {
        description: "Small label above the banner heading. Default: 'Get to know'.",
      },
    },
    {
      name: "bannerHeading",
      type: "text",
      admin: { description: "Banner headline. Default: 'Meet {name}'." },
    },
    {
      name: "storyImage",
      type: "upload",
      relationTo: "media",
      admin: { description: "Photo shown in the 'My story' split. Optional." },
    },
    {
      name: "bioLong",
      type: "textarea",
    },
    {
      name: "currentFocus",
      type: "text",
    },
    {
      name: "howIWork",
      type: "array",
      fields: [
        {
          name: "point",
          type: "text",
          required: true,
        },
        {
          name: "competency",
          type: "text",
        },
      ],
    },
    {
      name: "strengths",
      type: "array",
      fields: [
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "notForMe",
      type: "array",
      fields: [
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "lookingFor",
      type: "textarea",
    },
    {
      name: "seoDefaults",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
        },
        {
          name: "description",
          type: "textarea",
        },
        {
          name: "openGraphImage",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
    {
      name: "seoTitle",
      type: "text",
    },
    {
      name: "seoDescription",
      type: "textarea",
    },
  ],
};
