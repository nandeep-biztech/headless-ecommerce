"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useSEODetails } from "@/hooks/useSEODetails";
import { ArtworkProductSectionSkeleton } from "headless-artist-marketplace/Skeleton";

const ArtworkProductsContainer = dynamic(
  () => import("./ArtworkProductsContainer"),
  {
    ssr: false,
    loading: () => <ArtworkProductSectionSkeleton />,
  }
);

interface ArtworkProductsContainerWrapperProps {
  artworkUrlKey?: string;
  artistUrlKey?: string;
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

const ArtworkProductsContainerWrapper = ({
  artworkUrlKey = "",
  artistUrlKey = "",
}: ArtworkProductsContainerWrapperProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { observerRef, isIntersecting } = useIntersectionObserver();

  // Initialize SEO with loading state
  useSEODetails();

  return (
    <div ref={observerRef} className="min-h-[400px] relative">
      {isIntersecting ? (
        <ArtworkProductsContainer
          ref={containerRef}
          artworkUrlKey={artworkUrlKey}
          artistUrlKey={artistUrlKey}
          isLoading={!isIntersecting}
        />
      ) : (
        <ArtworkProductSectionSkeleton />
      )}
    </div>
  );
};

export default ArtworkProductsContainerWrapper;
