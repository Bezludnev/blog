"use client";

import { useState } from "react";

type Props = {
  className?: string;
  label?: string;
  path: string;
};

export function CopyUrlButton({
  className,
  label = "Click to copy url",
  path,
}: Props) {
  const [copied, setCopied] = useState(false);

  function copy() {
    const url = new URL(path, window.location.origin).href;

    // The clipboard API rejects on insecure origins; the label just stays as is.
    navigator.clipboard.writeText(url).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => undefined,
    );
  }

  return (
    <button className={className} onClick={copy} type="button">
      {copied ? "Copied" : label}
    </button>
  );
}
