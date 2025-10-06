"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import BrandedSkeleton from "./BrandedSkeleton";

interface Props {
  localization: {
    brandedProductsTitle: string;
  };
}

// Lazy load the actual branded products content
const LazyBrandedProductsContent = dynamic(
  () => import("./BrandedProductsContent")
);

// Use intersection observer to load when in viewport
const BrandedProductsContainer = ({ localization }: Props) => {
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
        <LazyBrandedProductsContent localization={localization} />
      ) : (
        <BrandedSkeleton />
      )}
    </div>
  );
};

export default BrandedProductsContainer;
