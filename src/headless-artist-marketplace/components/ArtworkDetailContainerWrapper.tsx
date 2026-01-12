"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";

const ArtworkDetailContainer = dynamic(
  () => import("./ArtworkDetailContainer")
);

interface ArtworkDetailContainerWrapperProps {
  urlKey: string;
  artworkUrlKey: string;
}

// Use intersection observer to load when in viewport
const ArtworkDetailContainerWrapper = ({
  urlKey,
  artworkUrlKey,
}: ArtworkDetailContainerWrapperProps) => {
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

  // Show content with smooth transition
  return (
    <div ref={ref} className={!isVisible ? "min-h-[400px]" : ""}>
      {isVisible ? (
        <ArtworkDetailContainer
          isVisible={isVisible}
          ref={ref}
          urlKey={urlKey}
          artworkUrlKey={artworkUrlKey}
        />
      ) : (
        <div ref={ref} className="relative min-h-[400px]">
          <ProductListBreadcrumbsSkeleton
            length={3}
            className="border-t border-b bg-lightbg"
          />
          <div className="container container-small mx-auto px-4 py-8 md:py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="w-full lg:w-2/5 bg-gray-200 rounded-lg h-[500px]"></div>
                <div className="w-full lg:w-3/5">
                  <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
                  <div className="h-20 bg-gray-200 rounded mb-6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtworkDetailContainerWrapper;

