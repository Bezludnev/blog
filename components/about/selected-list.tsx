import Link from "next/link";

type SelectedItem = {
  description?: null | string;
  href: string;
  title: string;
};

type Props = {
  href: string;
  items: SelectedItem[];
  title: string;
  viewAllLabel?: string;
};

export function SelectedList({ href, items, title, viewAllLabel }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <h2 className="about-section-title">{title}</h2>
      <div className="about-selected">
        {items.map((item) => (
          <div className="about-selected-row" key={item.href}>
            <div>
              <Link className="about-selected-title" href={item.href}>
                {item.title}
              </Link>
              {item.description ? (
                <p className="about-selected-desc">{item.description}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <Link className="about-selected-viewall" href={href}>
        {viewAllLabel ?? "View all"} →
      </Link>
    </>
  );
}
