type StartHereInput = {
  groups?: StartHereGroupInput[] | null;
};

type StartHereGroupInput = {
  description?: null | string;
  items?: StartHereItemInput[] | null;
  title?: null | string;
};

type StartHereItemInput = {
  externalUrl?: null | string;
  note?: null | string;
  ref?: unknown;
};

type RelationshipRef = {
  relationTo?: unknown;
  value?: unknown;
};

type RelationshipValue = {
  slug?: unknown;
  status?: unknown;
  title?: unknown;
};

export type StartHereItem = {
  href: string;
  note: string;
  title: string;
};

export type StartHereGroup = {
  description?: string;
  items: StartHereItem[];
  title: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function resolveRefItem(ref: unknown, note: string): StartHereItem | null {
  if (!isRecord(ref)) {
    return null;
  }

  const { relationTo, value } = ref as RelationshipRef;

  if (relationTo !== "posts" && relationTo !== "projects") {
    return null;
  }

  if (!isRecord(value)) {
    return null;
  }

  const relationshipValue = value as RelationshipValue;
  const slug =
    typeof relationshipValue.slug === "string"
      ? relationshipValue.slug.trim()
      : "";
  const title =
    typeof relationshipValue.title === "string"
      ? relationshipValue.title.trim()
      : "";

  if (relationshipValue.status !== "published" || !slug || !title) {
    return null;
  }

  return {
    href: relationTo === "posts" ? `/blog/${slug}` : `/projects/${slug}`,
    note,
    title,
  };
}

function resolveItem(item: StartHereItemInput): StartHereItem | null {
  const note = item.note?.trim();

  if (!note) {
    return null;
  }

  const externalUrl = item.externalUrl?.trim();

  if (externalUrl) {
    return {
      href: externalUrl,
      note,
      title: externalUrl,
    };
  }

  return resolveRefItem(item.ref, note);
}

export function resolveStartHereGroups(
  global: StartHereInput | null | undefined,
): StartHereGroup[] {
  return (global?.groups || [])
    .map<StartHereGroup | null>((group) => {
      const title = group.title?.trim();

      if (!title) {
        return null;
      }

      const items = (group.items || [])
        .map(resolveItem)
        .filter((item): item is StartHereItem => item !== null);

      if (items.length === 0) {
        return null;
      }

      const resolvedGroup: StartHereGroup = { items, title };
      const description = group.description?.trim();

      if (description) {
        resolvedGroup.description = description;
      }

      return resolvedGroup;
    })
    .filter((group): group is StartHereGroup => group !== null);
}

export async function getStartHere() {
  const { getPayloadClient } = await import("./payload.ts");
  const payload = await getPayloadClient();
  const startHere = await payload.findGlobal({
    depth: 2,
    slug: "start-here",
  });

  return resolveStartHereGroups(startHere);
}
