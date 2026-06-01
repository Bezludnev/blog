import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import {
  getBioLong,
  getCurrentFocus,
  getFocusAreas,
  getHowIWork,
  getLookingFor,
  getNotForMe,
  getPersonal,
  getPortrait,
  getFocusAreas,
  getHighlights,
  getPersonal,
  getProfileSections,
  getSiteBio,
  getSiteHeadline,
  getSiteNavigation,
  getSiteName,
  getSiteSeoDefaults,
  getStrengths,
} from "./site-settings.ts";

describe("site settings fallbacks", () => {
  it("uses configured site settings when present", () => {
    const settings = {
      bio: "I build reliable product systems.",
      headline: "Senior product engineer",
      name: "Example.dev",
    };

    assert.equal(getSiteName(settings), "Example.dev");
    assert.equal(getSiteHeadline(settings), "Senior product engineer");
    assert.equal(getSiteBio(settings), "I build reliable product systems.");
  });

  it("uses static fallbacks for missing or blank settings", () => {
    const settings = {
      bio: " ",
      headline: "",
      name: "",
    };

    assert.equal(getSiteName(settings), "Personal Engineering Blog");
    assert.equal(getSiteHeadline(settings), "Personal engineering blog");
    assert.match(getSiteBio(settings), /software delivery/i);
  });

  it("uses configured navigation rows when valid", () => {
    const settings = {
      navigation: [
        { label: " Writing ", url: " /blog " },
        { label: "Admin", url: "/admin" },
        { label: "Elsewhere", newTab: true, url: "https://example.com" },
        { label: " ", url: "/empty-label" },
        { label: "Missing URL", url: " " },
      ],
    };

    assert.deepEqual(getSiteNavigation(settings), [
      { label: "Writing", newTab: false, url: "/blog" },
      { label: "Elsewhere", newTab: true, url: "https://example.com" },
    ]);
  });

    it("falls back to the current static navigation when empty", () => {
        assert.deepEqual(getSiteNavigation({ navigation: [] }), [
            { label: "About", newTab: false, url: "/about" },
            { label: "Projects", newTab: false, url: "/projects" },
            { label: "Feed", newTab: false, url: "/feed" },
            { label: "Blog", newTab: false, url: "/blog" },
            { label: "Contact", newTab: false, url: "/contact" },
        ]);
    });
  it("does not render public links to the admin route", () => {
    const homeSource = readFileSync(
      new URL("../app/(site)/page.tsx", import.meta.url),
      "utf8",
    );

    assert.doesNotMatch(homeSource, /href="\/admin"/);
    assert.doesNotMatch(homeSource, /Open admin/);
  });

  it("prefers SEO defaults and falls back to current site values", () => {
    assert.deepEqual(
      getSiteSeoDefaults({
        bio: "Fallback description",
        name: "Fallback title",
        seoDefaults: {
          description: "Configured description",
          title: "Configured title",
        },
      }),
      {
        description: "Configured description",
        openGraphImage: undefined,
        title: "Configured title",
      },
    );

    assert.deepEqual(
      getSiteSeoDefaults({
        bio: "Fallback description",
        name: "Fallback title",
        seoDefaults: {
          description: " ",
          title: "",
        },
      }),
      {
        description: "Fallback description",
        openGraphImage: undefined,
        title: "Fallback title",
      },
    );
  });

  it("filters blank profile sections", () => {
    const settings = {
      profileSections: [
        { body: "Built operational systems.", title: "Experience" },
        { body: " ", title: "Stack" },
        { body: "Certifications", title: " " },
      ],
    };

    assert.deepEqual(getProfileSections(settings), [
      { body: "Built operational systems.", title: "Experience" },
    ]);
  });

  describe("getFocusAreas", () => {
    it("returns trimmed labels and drops empties", () => {
      assert.deepEqual(
        getFocusAreas({
          focusAreas: [
            { label: "  Distributed systems " },
            { label: "" },
            { label: null },
          ],
        }),
        ["Distributed systems"],
      );
    });

    it("returns [] when missing", () => {
      assert.deepEqual(getFocusAreas({}), []);
    });
  });

  describe("getHighlights", () => {
    it("keeps label, trims, and normalizes optional fields", () => {
      assert.deepEqual(
        getHighlights({
          highlights: [
            { description: "  d ", label: " Talk ", url: " https://x " },
            { label: "No url" },
            { label: "" },
          ],
        }),
        [
          { description: "d", label: "Talk", url: "https://x" },
          { label: "No url" },
        ],
      );
    });
  });

  describe("getPersonal", () => {
    it("returns trimmed copy and populated photos", () => {
      const photo = {
        alt: "Desk",
        createdAt: "2026-05-31T00:00:00.000Z",
        id: "media-1",
        updatedAt: "2026-05-31T00:00:00.000Z",
      };

      assert.deepEqual(
        getPersonal({
          personal: {
            body: "  I write and teach. ",
            heading: " Beyond engineering ",
            photos: [photo, "media-id", null],
          },
        }),
        {
          body: "I write and teach.",
          heading: "Beyond engineering",
          photos: [photo],
        },
      );
    });

    it("returns null when heading and body are empty", () => {
      assert.equal(
        getPersonal({
          personal: {
            body: " ",
            heading: "",
            photos: [
              {
                alt: "Desk",
                createdAt: "2026-05-31T00:00:00.000Z",
                id: "media-1",
                updatedAt: "2026-05-31T00:00:00.000Z",
              },
            ],
          },
        }),
        null,
      );
    });
  });
});

describe("about dossier helpers", () => {
  it("getCurrentFocus returns trimmed value or null", () => {
    assert.equal(
      getCurrentFocus({ currentFocus: "  Building X  " } as never),
      "Building X",
    );
    assert.equal(getCurrentFocus({ currentFocus: "   " } as never), null);
    assert.equal(getCurrentFocus({} as never), null);
  });

  it("getBioLong returns trimmed value or null", () => {
    assert.equal(getBioLong({ bioLong: "  long bio  " } as never), "long bio");
    assert.equal(getBioLong({ bioLong: " " } as never), null);
    assert.equal(getBioLong({} as never), null);
  });

  it("getLookingFor returns trimmed value or null", () => {
    assert.equal(
      getLookingFor({ lookingFor: "  remote roles  " } as never),
      "remote roles",
    );
    assert.equal(getLookingFor({ lookingFor: "" } as never), null);
    assert.equal(getLookingFor({} as never), null);
  });

  it("getHowIWork keeps valid points and normalizes competency", () => {
    assert.deepEqual(
      getHowIWork({
        howIWork: [
          { point: "  systems thinking ", competency: " critical thinking " },
          { point: "   ", competency: "x" },
          { point: "writes & explains", competency: "  " },
        ],
      } as never),
      [
        { competency: "critical thinking", point: "systems thinking" },
        { competency: null, point: "writes & explains" },
      ],
    );
    assert.deepEqual(getHowIWork({} as never), []);
  });

  it("getStrengths / getNotForMe drop empties and trim", () => {
    assert.deepEqual(
      getStrengths({ strengths: [{ text: " a " }, { text: " " }] } as never),
      ["a"],
    );
    assert.deepEqual(getNotForMe({} as never), []);
  });

  it("getPortrait returns the media value when it has a url, else null", () => {
    const media = { id: "1", url: "/x.jpg" };
    assert.equal(getPortrait({ portrait: media } as never), media);
    assert.equal(getPortrait({ portrait: "1" } as never), null);
    assert.equal(getPortrait({} as never), null);
  });

  it("getFocusAreas trims labels and drops empties", () => {
    assert.deepEqual(
      getFocusAreas({
        focusAreas: [{ label: " Reliability " }, { label: " " }],
      } as never),
      ["Reliability"],
    );
    assert.deepEqual(getFocusAreas({} as never), []);
  });

  it("getPersonal returns normalized heading/body/photos or null", () => {
    const photo = { id: "9", url: "/cat.jpg" };
    assert.deepEqual(
      getPersonal({
        personal: { body: " cats ", heading: " Outside work ", photos: [photo] },
      } as never),
      { body: "cats", heading: "Outside work", photos: [photo] },
    );
    assert.equal(getPersonal({} as never), null);
    assert.equal(
      getPersonal({
        personal: { body: " ", heading: " ", photos: [] },
      } as never),
      null,
    );
  });
});
