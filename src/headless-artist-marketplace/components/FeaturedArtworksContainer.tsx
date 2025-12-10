"use client";

import { useState, useEffect } from "react";
import { FeaturedArtworksSection } from "headless-artist-marketplace/HomePage";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { getFeaturedArtworks } from "@/headless-artist-marketplace/actions/artwork";
import { useSetting } from "@/contexts/SettingContext";
import { useRouter } from "nextjs-toploader/app";
import { FeaturedArtworksSectionSkeleton } from "headless-artist-marketplace/Skeleton";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
}

// Use intersection observer to load when in viewport
const FeaturedArtworksContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [featuredArtworks, setFeaturedArtworks] =
    useState<ArtistMarketplaceAPI.GetFeaturedArtworksResult | null>(null);

  const { artistMarketPlaceSettings } = useSetting();
  const viewAllArtworksUrl = artistMarketPlaceSettings?.allArtworksUrl;
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix;
  const router = useRouter();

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
  if (isLoading) {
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
