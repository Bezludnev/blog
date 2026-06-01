type Props = {
  notForMe: string[];
  strengths: string[];
};

export function StrengthsAntiBio({ notForMe, strengths }: Props) {
  if (strengths.length === 0 && notForMe.length === 0) {
    return null;
  }

  return (
    <>
      <h2 className="about-section-title">Strengths &amp; what&apos;s not for me</h2>
      <div className="about-contrast">
        {strengths.length > 0 ? (
          <div className="about-contrast-col">
            <p className="about-contrast-heading">Where I&apos;m strongest</p>
            <ul className="about-contrast-list">
              {strengths.map((text) => (
                <li className="about-contrast-item" data-kind="yes" key={text}>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {notForMe.length > 0 ? (
          <div className="about-contrast-col">
            <p className="about-contrast-heading">Not for me</p>
            <ul className="about-contrast-list">
              {notForMe.map((text) => (
                <li className="about-contrast-item" data-kind="no" key={text}>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </>
  );
}
