import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildPostTypeFilterHref,
  buildPostTypeWhere,
  getPostTypeLabel,
  normalizePostType,
} from "./post-type.ts";

describe("normalizePostType", () => {
  it("accepts known types", () => {
    assert.equal(normalizePostType("case-study"), "case-study");
    assert.equal(normalizePostType("essay"), "essay");
  });

  it("rejects unknown, array, and empty values", () => {
    assert.equal(normalizePostType("x"), undefined);
    assert.equal(normalizePostType(["essay"]), undefined);
    assert.equal(normalizePostType(undefined), undefined);
  });

  it("labels known types and defaults missing values to essay", () => {
    assert.equal(getPostTypeLabel("case-study"), "Case study");
    assert.equal(getPostTypeLabel("essay"), "Essay");
    assert.equal(getPostTypeLabel(undefined), "Essay");
  });

  it("treats missing legacy types as essays in Payload filters", () => {
    assert.deepEqual(buildPostTypeWhere("essay"), {
      or: [
        { type: { equals: "essay" } },
        { type: { exists: false } },
      ],
    });
    assert.deepEqual(buildPostTypeWhere("case-study"), {
      type: { equals: "case-study" },
    });
  });

  it("builds filter URLs while preserving search", () => {
    assert.equal(buildPostTypeFilterHref(undefined, "payload cms"), "/blog?q=payload+cms");
    assert.equal(
      buildPostTypeFilterHref("case-study", "payload cms"),
      "/blog?q=payload+cms&type=case-study",
    );
  });
});
