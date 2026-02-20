"use client";

import { useState, useEffect, useRef } from "react";
import RenderHtml from "../RenderHtml";

interface ProductDescriptionProps {
  htmlContent: string;
  className?: string;
}

const ProductDescription = ({
  htmlContent,
  className = "text-lightgray mb-4 md:mb-7 md:text-base",
}: ProductDescriptionProps) => {
  const [isLoading, setIsLoading] = useState(() => !!htmlContent);
  const descriptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!htmlContent) {
      setIsLoading(false);
      return;
    }

    // Set loading to true when content changes
    setIsLoading(true);

    // Check if content has rendered using MutationObserver
    const checkContentReady = () => {
      if (descriptionRef.current) {
        const hasContent =
          descriptionRef.current.children.length > 0 ||
          descriptionRef.current.textContent?.trim().length > 0;
        if (hasContent) {
          setIsLoading(false);
          return true;
        }
      }
      return false;
    };

    let observer: MutationObserver | null = null;
    let timer: NodeJS.Timeout | null = null;

    // Small delay to allow React to render, then check
    const initialCheck = setTimeout(() => {
      if (checkContentReady()) return;

      // Use MutationObserver to detect when content is rendered
      observer = new MutationObserver(() => {
        if (checkContentReady()) {
          observer?.disconnect();
        }
      });

      if (descriptionRef.current) {
        observer.observe(descriptionRef.current, {
          childList: true,
          subtree: true,
          characterData: true,
        });

        // Fallback timeout in case MutationObserver doesn't fire
        timer = setTimeout(() => {
          setIsLoading(false);
          observer?.disconnect();
        }, 500);
      }
    }, 50);

    return () => {
      clearTimeout(initialCheck);
      observer?.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [htmlContent]);

  if (!htmlContent) {
    return null;
  }

  return (
    <div ref={descriptionRef} className={className}>
      {isLoading ? (
        <div className="space-y-2 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
          <div className="h-4 bg-gray-200 rounded w-4/6" />
        </div>
      ) : (
        <RenderHtml htmlContent={htmlContent} />
      )}
    </div>
  );
};

export default ProductDescription;

