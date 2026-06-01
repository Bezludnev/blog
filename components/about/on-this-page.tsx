type Props = {
  items: { id: string; label: string }[];
};

export function OnThisPage({ items }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="On this page" className="about-index">
      <p className="about-index-title">On this page</p>
      <div className="about-index-list">
        {items.map((item) => (
          <a className="about-index-link" href={`#${item.id}`} key={item.id}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
