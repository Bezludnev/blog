import type { GlobalConfig } from "payload";

import { isAdmin } from "../collections/access.ts";
import { revalidateStartHereAfterChange } from "../lib/payload-revalidation.ts";

export const StartHere: GlobalConfig = {
  slug: "start-here",
  access: {
    read: () => true,
    update: isAdmin,
  },
  hooks: {
    afterChange: [revalidateStartHereAfterChange],
  },
  fields: [
    {
      name: "groups",
      type: "array",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
        },
        {
          name: "items",
          type: "array",
          fields: [
            {
              name: "ref",
              type: "relationship",
              relationTo: ["posts", "projects"],
            },
            {
              name: "externalUrl",
              type: "text",
            },
            {
              name: "note",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
  ],
};
