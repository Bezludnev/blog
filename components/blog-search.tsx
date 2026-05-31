import type { PostType } from "@/lib/post-type";

type Props = {
  initialQuery: string;
  type?: PostType;
};

export function BlogSearch({ initialQuery, type }: Props) {
  return (
    <form action="/blog" className="mt-8 flex max-w-2xl gap-3" method="GET">
      {type ? <input name="type" type="hidden" value={type} /> : null}
      <input
        aria-label="Search posts"
        className="form-field min-w-0 flex-1"
        defaultValue={initialQuery}
        name="q"
        placeholder="Search posts"
        type="search"
      />
      <button
        className="action-link action-primary"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}
