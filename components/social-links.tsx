import { ArrowCircle } from "./arrow-link";

export type SocialLink = {
  label?: null | string;
  url?: null | string;
};

type Props = {
  links?: null | SocialLink[];
};

function getValidLinks(links: Props["links"]) {
  return (links || []).flatMap((link) => {
    const label = link.label?.trim();
    const url = link.url?.trim();

    if (!label || !url) {
      return [];
    }

    return [{ label, url }];
  });
}

export function SocialLinks({ links }: Props) {
  const validLinks = getValidLinks(links);

  if (validLinks.length === 0) {
    return null;
  }

  return (
    <>
      <h2 className="mb-6 text-lg font-medium">Elsewhere</h2>
      <ul className="note-list">
        {validLinks.map((link) => (
          <li key={`${link.label}-${link.url}`}>
            <a
              className="contact-row"
              href={link.url}
              rel="noreferrer"
              target="_blank"
            >
              <span className="contact-row-text">
                <span className="contact-row-label">{link.label}</span>
                <span className="contact-row-url">
                  {link.url.replace(/^https?:\/\/(www\.)?/, "")}
                </span>
              </span>
              <ArrowCircle direction="external" />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
