"use client";

import { FeaturedProductSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";

const FeaturedProductsContainer = dynamic(
  () => import("./FeaturedProductsContainer")
);

// Use intersection observer to load when in viewport
const FeaturedProductContainerWrapper = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible ? (
        <FeaturedProductsContainer isVisible={isVisible} ref={ref} />
      ) : (
        <FeaturedProductSectionSkeleton />
      )}
    </div>
  );
};

export default FeaturedProductContainerWrapper;
