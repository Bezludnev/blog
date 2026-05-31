import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { resolveStartHereGroups } from "./start-here.ts";

describe("resolveStartHereGroups", () => {
  it("returns renderable groups and drops unusable items", () => {
    assert.deepEqual(
      resolveStartHereGroups({
        groups: [
          {
            description: "  Start here ",
            items: [
              {
                externalUrl: " https://example.com/resource ",
                note: " External read ",
              },
              {
                note: " Read this post ",
                ref: {
                  relationTo: "posts",
                  value: {
                    slug: "platform-notes",
                    status: "published",
                    title: "Platform notes",
                  },
                },
              },
              {
                note: " Read this project ",
                ref: {
                  relationTo: "projects",
                  value: {
                    slug: "deploy-tool",
                    status: "published",
                    title: "Deploy tool",
                  },
                },
              },
              {
                note: " Draft post ",
                ref: {
                  relationTo: "posts",
                  value: {
                    slug: "draft",
                    status: "draft",
                    title: "Draft",
                  },
                },
              },
              { note: " Empty target " },
            ],
            title: " Architecture decisions ",
          },
          {
            items: [{ note: "No target" }],
            title: "Empty group",
          },
        ],
      }),
      [
        {
          description: "Start here",
          items: [
            {
              href: "https://example.com/resource",
              note: "External read",
              title: "https://example.com/resource",
            },
            {
              href: "/blog/platform-notes",
              note: "Read this post",
              title: "Platform notes",
            },
            {
              href: "/projects/deploy-tool",
              note: "Read this project",
              title: "Deploy tool",
            },
          ],
          title: "Architecture decisions",
        },
      ],
    );
  });
});
