type Props = {
  demoUrl?: null | string;
  repositoryUrl?: null | string;
};

export function ProjectLinks({ demoUrl, repositoryUrl }: Props) {
  if (!demoUrl && !repositoryUrl) {
    return null;
  }

  return (
    <div className="action-row mt-10">
      {demoUrl ? (
        <a
          className="action-link action-primary"
          href={demoUrl}
          rel="noreferrer"
          target="_blank"
        >
          Live demo
        </a>
      ) : null}
      {repositoryUrl ? (
        <a
          className="action-link action-secondary"
          href={repositoryUrl}
          rel="noreferrer"
          target="_blank"
        >
          Repository
        </a>
      ) : null}
    </div>
  );
}
