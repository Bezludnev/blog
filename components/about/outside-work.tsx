import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

type Props = {
  body: null | string;
  heading: null | string;
  photos: Media[];
};

export function OutsideWork({ body, heading, photos }: Props) {
  if (!heading && !body && photos.length === 0) {
    return null;
  }

  const [cover, ...thumbs] = photos;

  return (
    <div className="home-split items-center">
      {cover ? (
        <MediaImage
          className="about-outside-photo"
          media={cover}
          sizes="(min-width: 960px) 36rem, 100vw"
        />
      ) : null}
      <div>
        <h2 className="page-title">{heading ?? "Outside work"}</h2>
        {body ? (
          <p className="muted-copy mt-8 max-w-[34em] text-lg leading-relaxed">
            {body}
          </p>
        ) : null}
        {thumbs.length > 0 ? (
          <div className="about-outside-thumbs">
            {thumbs.map((photo) => (
              <MediaImage
                className="about-outside-thumb"
                key={photo.id}
                media={photo}
                sizes="96px"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
