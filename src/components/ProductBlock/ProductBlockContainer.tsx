"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { ProductType } from "@/hooks/useProductTypes";
import ProductBlockSkeleton from "./ProductBlockSkeleton";

interface Props {
  productType: ProductType;
  blockTitle: string;
  headerPositionClassName?: string;
}

// Lazy load the actual product block content
const LazyProductBlockContent = dynamic(() => import("./ProductBlockContent"));

// Use intersection observer to load when in viewport
const ProductBlockContainer = ({
  productType,
  blockTitle,
  headerPositionClassName = "text-center",
}: Props) => {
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
        <LazyProductBlockContent
          productType={productType}
          blockTitle={blockTitle}
          headerPositionClassName={headerPositionClassName}
        />
      ) : (
        <ProductBlockSkeleton length={6} />
      )}
    </div>
  );
};

export default ProductBlockContainer;
