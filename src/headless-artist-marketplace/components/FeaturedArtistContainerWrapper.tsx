"use client";

import { useState, useEffect, useRef } from "react";
import { FeaturedArtistSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import dynamic from "next/dynamic";

const FeaturedArtistContainer = dynamic(
  () => import("./FeaturedArtistContainer")
);

// Use intersection observer to load when in viewport
const FeaturedArtistContainerWrapper = () => {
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

  return (
    <div ref={ref}>
      {isVisible ? (
        <FeaturedArtistContainer isVisible={isVisible} ref={ref} />
      ) : (
        <FeaturedArtistSectionSkeleton />
      )}
    </div>
  );
};

export default FeaturedArtistContainerWrapper;
