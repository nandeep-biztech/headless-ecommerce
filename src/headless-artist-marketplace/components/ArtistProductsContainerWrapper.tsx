"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useSEODetails } from "@/hooks/useSEODetails";
import { ArtworkProductSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import { ProductAPI } from "headless-api-wrapper-types";

const ArtistProductsContainer = dynamic(
  () => import("./ArtistProductsContainer"),
  {
    ssr: false,
    loading: () => <ArtworkProductSectionSkeleton />,
  }
);

interface ArtistProductsContainerWrapperProps {
  artistDetails: ProductAPI.ArtistDetails;
  brandUrlKey: string;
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

const ArtistProductsContainerWrapper = ({
  artistDetails,
  brandUrlKey,
}: ArtistProductsContainerWrapperProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { observerRef, isIntersecting } = useIntersectionObserver();

  // Initialize SEO with loading state
  useSEODetails();

  return (
    <div ref={observerRef} className="min-h-[400px] relative">
      {isIntersecting ? (
        <ArtistProductsContainer
          ref={containerRef}
          artistDetails={artistDetails}
          brandUrlKey={brandUrlKey}
          isLoading={!isIntersecting}
        />
      ) : (
        <ArtworkProductSectionSkeleton />
      )}
    </div>
  );
};

export default ArtistProductsContainerWrapper;
