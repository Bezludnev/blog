import type { HowIWorkItem } from "@/lib/site-settings";
import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

type Props = {
  heading: string;
  image: Media | null;
  items: HowIWorkItem[];
};

export function ValuesSplit({ heading, image, items }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="home-split">
      <div>
        <h2 className="page-title">{heading}</h2>
        <div className="about-values-list">
          {items.map((item) => (
            <div key={item.point}>
              {item.competency ? (
                <h3 className="about-value-title">{item.competency}</h3>
              ) : null}
              <p className="about-value-text">{item.point}</p>
            </div>
          ))}
        </div>
      </div>
      {image ? (
        <MediaImage
          className="about-values-image"
          media={image}
          sizes="(min-width: 960px) 26rem, 100vw"
        />
      ) : null}
    </div>
  );
}
