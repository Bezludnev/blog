import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  getRichTextLinkFields,
  isInlineRichTextNode,
} from "./rich-text-rendering.ts";

describe("isInlineRichTextNode", () => {
  it("treats Lexical inline nodes as paragraph-safe children", () => {
    for (const type of ["text", "link", "autolink", "linebreak"]) {
      assert.equal(isInlineRichTextNode({ type }), true);
    }
  });

  it("does not treat block nodes as paragraph-safe children", () => {
    for (const type of ["paragraph", "heading", "list", "block"]) {
      assert.equal(isInlineRichTextNode({ type }), false);
    }
  });
});

describe("getRichTextLinkFields", () => {
  it("reads Payload Lexical link fields", () => {
    assert.deepEqual(
      getRichTextLinkFields({
        type: "link",
        fields: {
          newTab: true,
          url: "https://example.com/post",
        },
      }),
      {
        href: "https://example.com/post",
        newTab: true,
      },
    );
  });

  it("falls back to a direct Lexical URL value", () => {
    assert.deepEqual(
      getRichTextLinkFields({
        type: "autolink",
        url: "https://example.com",
      }),
      {
        href: "https://example.com",
        newTab: false,
      },
    );
  });

  it("returns null for links without a usable URL", () => {
    assert.equal(
      getRichTextLinkFields({
        type: "link",
        fields: {
          url: " ",
        },
      }),
      null,
    );
  });
});
