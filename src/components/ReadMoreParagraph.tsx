"use client";

import React, { useState } from "react";

interface Props {
  /** When provided with hiddenHtml, toggle is placed at this position. Full HTML (with tags) before marker. */
  visibleHtml?: string;
  /** Full HTML (with tags) after marker; shown when "read more" is expanded. */
  hiddenHtml?: string;
  /** Fallback: when no visibleHtml/hiddenHtml split, truncate fullText at this length. */
  fullText?: string;
  className?: string;
  readMoreCollapsedLength?: number;
}

const ReadMoreParagraph = ({
  visibleHtml,
  hiddenHtml,
  fullText: fullTextProp,
  className,
  readMoreCollapsedLength = 100,
}: Props) => {
  const [expanded, setExpanded] = useState(false);

  // Toggle at marker position: visibleHtml + [read more] + hiddenHtml (full HTML with tags preserved)
  if (visibleHtml !== undefined && hiddenHtml !== undefined) {
    const hasHidden = hiddenHtml.length > 0;
    if (!hasHidden) {
      return (
        <p className={className}>
          <span dangerouslySetInnerHTML={{ __html: visibleHtml }} />
        </p>
      );
    }
    return (
      <p className={className}>
        <span dangerouslySetInnerHTML={{ __html: visibleHtml }} />
        {expanded ? (
          <>
            {" "}
            <span dangerouslySetInnerHTML={{ __html: hiddenHtml }} />
            {" "}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="text-primary underline cursor-pointer bg-transparent border-none p-0 font-inherit text-inherit hover:opacity-90"
            >
              show less
            </button>
          </>
        ) : (
          <>
            {" "}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="text-primary underline cursor-pointer bg-transparent border-none p-0 font-inherit text-inherit hover:opacity-90"
            >
              read more
            </button>
          </>
        )}
      </p>
    );
  }

  // Fallback: truncate by character count (when addReadMoreToggle is used without {{ReadMoreToggle}})
  const fullText = fullTextProp ?? "";
  if (fullText.length <= readMoreCollapsedLength) {
    return <p className={className}>{fullText}</p>;
  }

  return (
    <p className={className}>
      {expanded ? fullText : fullText.slice(0, readMoreCollapsedLength)}
      {" "}
      {expanded ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="text-primary underline cursor-pointer bg-transparent border-none p-0 font-inherit text-inherit hover:opacity-90"
        >
          show less
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="text-primary underline cursor-pointer bg-transparent border-none p-0 font-inherit text-inherit hover:opacity-90"
        >
          read more
        </button>
      )}
    </p>
  );
};

export default ReadMoreParagraph;