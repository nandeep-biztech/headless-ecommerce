"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import FeaturedCategorySkeleton from "./FeaturedCategorySkeleton";
import categoryProps from "./categoryProps";

interface Props {
  localization: {
    categories: string;
  };
}

// Lazy load the actual featured categories content
const LazyFeaturedCategoriesContent = dynamic(
  () => import("./FeaturedCategoriesContent")
);

// Use intersection observer to load when in viewport
const FeaturedCategoriesContainer = ({ localization }: Props) => {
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
        <LazyFeaturedCategoriesContent localization={localization} />
      ) : (
        <FeaturedCategorySkeleton length={6} {...categoryProps} />
      )}
    </div>
  );
};

export default FeaturedCategoriesContainer;
