"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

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

  // Show content with smooth transition
  return (
    <div ref={ref} className="relative min-h-[400px]">
      <div
        className={`transition-opacity duration-700 ease-in-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {isVisible && <FeaturedProductsContainer />}
      </div>
    </div>
  );
};

export default FeaturedProductContainerWrapper;
