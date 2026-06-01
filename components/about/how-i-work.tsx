import type { HowIWorkItem } from "@/lib/site-settings";

type Props = {
  items: HowIWorkItem[];
};

export function HowIWork({ items }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <h2 className="about-section-title">How I work</h2>
      <div className="about-howiwork">
        {items.map((item) => (
          <div className="about-howiwork-item" key={item.point}>
            <p className="about-howiwork-point">{item.point}</p>
            {item.competency ? (
              <span className="about-howiwork-competency">
                {item.competency}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </>
  );
}
