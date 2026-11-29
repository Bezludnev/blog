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
      <h2 className="page-title">
        <span className="block">Where I do my best work.</span>
        <span className="muted-copy block">And what isn&apos;t for me.</span>
      </h2>
      <div className="about-contrast">
        {strengths.length > 0 ? (
          <div>
            <h3 className="about-contrast-heading">Where I&apos;m strongest</h3>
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
          <div>
            <h3 className="about-contrast-heading">Not for me</h3>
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
