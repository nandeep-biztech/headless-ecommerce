"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const ArtworkDetailContainer = dynamic(
  () => import("./ArtworkDetailContainer"),
  {
    ssr: false,
  }
);

interface ArtworkDetailContainerWrapperProps {
  urlKey: string;
  artworkUrlKey: string;
}

// Use intersection observer to load when in viewport
const ArtworkDetailContainerWrapper = ({
  urlKey,
  artworkUrlKey,
}: ArtworkDetailContainerWrapperProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasFetchedRef = useRef(false);

  // Intersection observer to detect when component is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFetchedRef.current) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "50px" } // Start loading 50px before visible
    );

    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, []);

  // Show content with smooth transition
  return (
    <div ref={observerRef} className={!isVisible ? "min-h-[400px]" : ""}>
      {isVisible && (
        <ArtworkDetailContainer
          isVisible={isVisible}
          ref={containerRef}
          hasFetchedRef={hasFetchedRef}
          urlKey={urlKey}
          artworkUrlKey={artworkUrlKey}
        />
      )}
    </div>
  );
};

export default ArtworkDetailContainerWrapper;

