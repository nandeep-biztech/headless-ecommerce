"use client";

import { FeaturedArtworksSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";

const FeaturedArtworksContainer = dynamic(
  () => import("./FeaturedArtworksContainer")
);

// Use intersection observer to load when in viewport
const FeaturedArtworksContainerWrapper = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Intersection observer to detect when component is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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
    <div ref={ref}>
      {isVisible ? (
        <FeaturedArtworksContainer isVisible={isVisible} ref={ref} />
      ) : (
        <FeaturedArtworksSectionSkeleton />
      )}
    </div>
  );
};

export default FeaturedArtworksContainerWrapper;
