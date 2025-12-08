"use client";

import { useState, useEffect } from "react";
import { FeaturedArtistSection } from "headless-artist-marketplace/HomePage";
import { FeaturedArtistSectionSkeleton } from "headless-artist-marketplace/Skeleton";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getFeaturedArtists } from "@/headless-artist-marketplace/actions/artist";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
}

// Use intersection observer to load when in viewport
const FeaturedArtistContainer = ({ isVisible, ref, hasFetchedRef }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [artists, setArtists] = useState<ArtistMarketplaceAPI.Artist[]>([]);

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
