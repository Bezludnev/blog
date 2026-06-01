import type { HowIWorkItem } from "@/lib/site-settings";
import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

import { FloatCard } from "./float-card";
import { StrengthsAntiBio } from "./strengths-anti-bio";

type Props = {
  heading: string;
  image: Media | null;
  items: HowIWorkItem[];
  notForMe: string[];
  strengths: string[];
};

export function ValuesSplit({
  heading,
  image,
  items,
  notForMe,
  strengths,
}: Props) {
  if (items.length === 0 && strengths.length === 0 && notForMe.length === 0) {
    return null;
  }
  return (
    <section className="about-values">
      <div className="about-values-main">
        <h2 className="about-section-title">{heading}</h2>
        {items.length > 0 ? (
          <div className="about-values-cards">
            {items.map((item) => (
              <FloatCard
                as="article"
                className="about-value-card"
                key={item.point}
              >
                <p className="about-value-title">{item.point}</p>
                {item.competency ? (
                  <span className="about-howiwork-competency">
                    {item.competency}
                  </span>
                ) : null}
              </FloatCard>
            ))}
          </div>
        ) : null}
        {strengths.length > 0 || notForMe.length > 0 ? (
          <div className="about-values-contrast">
            <StrengthsAntiBio notForMe={notForMe} strengths={strengths} />
          </div>
        ) : null}
      </div>
      {image ? (
        <FloatCard className="about-values-photo">
          <MediaImage
            className="about-values-image"
            media={image}
            sizes="(min-width: 960px) 18rem, 100vw"
          />
        </FloatCard>
      ) : null}
    </section>
  );
}
