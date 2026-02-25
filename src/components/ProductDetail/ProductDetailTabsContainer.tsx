"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import ProductDetailTabsSkeleton from "./ProductDetailTabsSkeleton";
import { ProductAPI } from "headless-api-wrapper-types";

interface Props {
  productDetails: ProductAPI.ProductDetailsResult;
  selectedTab: string;
  handleTabChange: (tab: string) => void;
}

// Lazy load the actual tabs content
const LazyProductDetailTabsContent = dynamic(
  () => import("./ProductDetailTabsContent")
);

// Use intersection observer to load when in viewport
const ProductDetailTabsContainer = (props: Props) => {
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
        <LazyProductDetailTabsContent {...props} />
      ) : (
        <ProductDetailTabsSkeleton />
      )}
    </div>
  );
};

export default ProductDetailTabsContainer;

