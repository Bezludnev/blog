type RichTextNodeLike = {
  fields?: {
    newTab?: unknown;
    url?: unknown;
  };
  type?: string;
  url?: unknown;
};

export type RichTextLinkFields = {
  href: string;
  newTab: boolean;
};

export function isInlineRichTextNode(node: RichTextNodeLike) {
  return (
    node.type === "text" ||
    node.type === "link" ||
    node.type === "autolink" ||
    node.type === "linebreak"
  );
}

function getTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function getRichTextLinkFields(
  node: RichTextNodeLike,
): RichTextLinkFields | null {
  const href = getTrimmedString(node.fields?.url) || getTrimmedString(node.url);

  if (!href) {
    return null;
  }

  return {
    href,
    newTab: node.fields?.newTab === true,
  };
}
