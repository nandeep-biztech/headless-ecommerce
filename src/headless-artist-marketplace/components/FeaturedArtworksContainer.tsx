"use client";

import { useState, useEffect, useRef } from "react";
import {
  FeaturedArtworksSection,
  FeaturedArtworksSectionSkeleton,
} from "headless-artist-marketplace/HomePage";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getFeaturedArtworks } from "@/headless-artist-marketplace/actions/artwork";
import { useSetting } from "@/contexts/SettingContext";
import { useRouter } from "nextjs-toploader/app";

// Use intersection observer to load when in viewport
const FeaturedArtworksContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [featuredArtworks, setFeaturedArtworks] =
    useState<ArtistMarketplaceAPI.GetFeaturedArtworksResult | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const hasFetchedRef = useRef(false);
  const { artistMarketPlaceSettings } = useSetting();
  const viewAllArtworksUrl = artistMarketPlaceSettings?.allArtworksUrl;
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix;
  const router = useRouter();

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

      getFeaturedArtworks()
        .then((response) => {
          setFeaturedArtworks(response.data || null);
          setIsDataLoaded(true);
        })
        .catch((err) => {
          console.error("Failed to fetch featured artworks:", err);
          setFeaturedArtworks(null);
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
        <FeaturedArtworksSectionSkeleton />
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
        <FeaturedArtworksSection
          featuredArtworks={
            featuredArtworks ||
            ({} as ArtistMarketplaceAPI.GetFeaturedArtworksResult)
          }
          viewAllArtworksUrl={viewAllArtworksUrl}
          brandPrefix={brandPrefix || ""}
          onCardClick={(artwork: ArtistMarketplaceAPI.Artwork) => {
            router.push(
              `/${brandPrefix}/${artwork.brandPageUrlKey}/artwork/${artwork.artworkUrlKey}`
            );
          }}
        />
      </div>
      {!isDataLoaded && (
        <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
          <FeaturedArtworksSectionSkeleton />
        </div>
      )}
    </div>
  );
};

export default FeaturedArtworksContainer;
