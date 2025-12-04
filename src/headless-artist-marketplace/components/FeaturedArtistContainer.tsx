"use client";

import { useState, useEffect, useRef } from "react";
import {
  FeaturedArtistSection,
  FeaturedArtistSectionSkeleton,
} from "headless-artist-marketplace/HomePage";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getFeaturedArtists } from "@/headless-artist-marketplace/actions/artist";

// Use intersection observer to load when in viewport
const FeaturedArtistContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [artists, setArtists] = useState<ArtistMarketplaceAPI.Artist[]>([]);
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

  // Fetch data when component becomes visible
  useEffect(() => {
    if (isVisible && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      setIsLoading(true);

      getFeaturedArtists()
        .then((response) => {
          const fetchedArtists = response.data?.artists ?? [];
          setArtists(fetchedArtists);
          setIsDataLoaded(true);
        })
        .catch((err) => {
          console.error("Failed to fetch featured artists:", err);
          setArtists([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isVisible]);

  // Show skeleton while not visible or loading
  if (!isVisible || isLoading) {
    return (
      <div ref={ref} className="relative min-h-[400px]">
        <FeaturedArtistSectionSkeleton />
      </div>
    );
  }

  // Show content with smooth transition
  return (
    <div ref={ref} className="relative min-h-[400px]">
      <div
        className={`transition-opacity duration-700 ease-in-out ${
          isDataLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <FeaturedArtistSection artists={artists} />
      </div>
      {!isDataLoaded && (
        <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
          <FeaturedArtistSectionSkeleton />
        </div>
      )}
    </div>
  );
};

export default FeaturedArtistContainer;
