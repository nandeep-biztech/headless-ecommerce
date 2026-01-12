"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useSEODetails } from "@/hooks/useSEODetails";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import { useLocalization } from "@/contexts/LocalizationContext";

const AllArtworksContainer = dynamic(() => import("./AllArtworksContainer"), {
  ssr: false,
  loading: () => <ArtworkPlaceholderSkeleton />,
});

const ArtworkPlaceholderSkeleton = ({
  isBrandPage = false,
}: {
  isBrandPage?: boolean;
}) => (
  <div className="relative min-h-[400px]">
    {!isBrandPage && (
      <ProductListBreadcrumbsSkeleton
        length={2}
        className="border-t border-b bg-lightbg"
      />
    )}
    <div
      className={
        isBrandPage
          ? "container container-small"
          : "container container-small mx-auto px-4 py-8 md:py-12"
      }
    >
      <div className="animate-pulse">
        {/* Section title skeleton */}
        {!isBrandPage && (
          <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="bg-gray-200 rounded-lg aspect-square"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

interface AllArtworksContainerWrapperProps {
  urlKey?: string;
}

const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setIsIntersecting(true);
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
        ...options,
      }
    );

    const currentRef = observerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [hasTriggered, options]);

  return { observerRef, isIntersecting, hasTriggered };
};

const AllArtworksContainerWrapper = ({
  urlKey = "",
}: AllArtworksContainerWrapperProps) => {
  const { localization } = useLocalization();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasFetchedRef = useRef(false);
  const { observerRef, isIntersecting } = useIntersectionObserver();

  // Initialize SEO with loading state
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.general.allArtworks,
    metaDescription: localization.general.allArtworks,
    metaKeywords: localization.general.allArtworks,
  });

  return (
    <div ref={observerRef} className="min-h-[400px] relative">
      {isIntersecting ? (
        <AllArtworksContainer
          isVisible={isIntersecting}
          ref={containerRef}
          hasFetchedRef={hasFetchedRef}
          urlKey={urlKey}
        />
      ) : (
        <ArtworkPlaceholderSkeleton />
      )}
    </div>
  );
};

export default AllArtworksContainerWrapper;
