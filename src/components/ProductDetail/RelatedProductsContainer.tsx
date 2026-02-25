"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import ProductBlockSkeleton from "@/components/ProductBlock/ProductBlockSkeleton";

interface Props {
  sku: string;
}

// Lazy load the actual related products content
const LazyRelatedProductsContent = dynamic(
  () => import("./RelatedProductsContent")
);

// Use intersection observer to load when in viewport
const RelatedProductsContainer = ({ sku }: Props) => {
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
        <LazyRelatedProductsContent sku={sku} />
      ) : (
        <ProductBlockSkeleton length={6} />
      )}
    </div>
  );
};

export default RelatedProductsContainer;

