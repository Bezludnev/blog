import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

import { FloatCard } from "./float-card";
import { Parallax } from "./parallax";

type Props = {
  body: null | string;
  heading: null | string;
  photos: Media[];
};

export function OutsideWork({ body, heading, photos }: Props) {
  if (!heading && !body && photos.length === 0) {
    return null;
  }

  return (
    <div className="about-outside">
      <FloatCard className="about-outside-text" lift={4}>
        <h2 className="about-section-title">{heading ?? "Outside work"}</h2>
        {body ? <p className="about-section-body">{body}</p> : null}
      </FloatCard>
      {photos.length > 0 ? (
        <div className="about-outside-photos">
          {photos.map((photo, index) => {
            const image = (
              <MediaImage
                className="about-outside-photo"
                media={photo}
                sizes="144px"
              />
            );
            return index === 0 ? (
              <Parallax key={photo.id} speed={4}>
                {image}
              </Parallax>
            ) : (
              <div key={photo.id}>{image}</div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
