"use client";

import { FeaturedProductSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";

const FeaturedProductsContainer = dynamic(
  () =>
    import(
      "@/headless-artist-marketplace/components/FeaturedProductsContainer"
    ),
  {
    ssr: false,
  }
);

// Use intersection observer to load when in viewport
const FeaturedProductContainerWrapper = () => {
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
        <FeaturedProductSectionSkeleton />
      </div>
    );
  }

  // Show content with smooth transition
  return (
    isVisible && (
      <FeaturedProductsContainer
        isVisible={isVisible}
        ref={ref}
        hasFetchedRef={hasFetchedRef}
      />
    )
  );
};

export default FeaturedProductContainerWrapper;
