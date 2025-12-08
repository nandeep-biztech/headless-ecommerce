"use client";

import { FeaturedArtworksSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";

const FeaturedArtworksContainer = dynamic(
  () => import("./FeaturedArtworksContainer"),
  {
    ssr: false,
  }
);

// Use intersection observer to load when in viewport
const FeaturedArtworksContainerWrapper = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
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

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Show skeleton while not visible or loading
  if (!isVisible) {
    return (
      <div ref={ref} className="relative min-h-[400px]">
        <FeaturedArtworksSectionSkeleton />
      </div>
    );
  }

  // Show content with smooth transition
  return (
    isVisible && (
      <FeaturedArtworksContainer
        isVisible={isVisible}
        ref={ref}
        hasFetchedRef={hasFetchedRef}
      />
    )
  );
};

export default FeaturedArtworksContainerWrapper;
