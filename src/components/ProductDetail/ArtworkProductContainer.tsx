"use client";

import { useState, useEffect } from "react";
// import {
//   ArtistArtworkSection,
//   ArtworkProductContainerSkeleton,
// } from "headless-artist-marketplace/ProductDetail";
import ArtistArtworkSection from "./ArtistArtworkSection";
import { ProductAPI } from "headless-api-wrapper-types";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import productDetailArtworksMockData from "./productDetailArtworksMockData.json";
import { useRouter } from "nextjs-toploader/app";
import { useSetting } from "@/contexts/SettingContext";

interface ArtworkProductContainerProps {
  artworkDetails?: ProductAPI.ArtworkDetails;
}

// Use intersection observer to load when in viewport
const ArtworkProductContainer = ({
  artworkDetails,
}: ArtworkProductContainerProps) => {
  // const [isVisible, setIsVisible] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  // const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [artworkProducts, setArtworkProducts] =
    useState<ArtistMarketplaceAPI.Artwork[]>([]);
  const router = useRouter();
  const { artistMarketPlaceSettings } = useSetting();
  const brandPrefix = artistMarketPlaceSettings?.brandPrefix || "";
  // const [error, setError] = useState<Error | null>(null);
  // const ref = useRef<HTMLDivElement>(null);
  // const hasFetchedRef = useRef(false);

  // Intersection observer to detect when component is in viewport
  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting && !hasFetchedRef.current) {
  //         setIsVisible(true);
  //         observer.disconnect();
  //       }
  //     },
  //     { threshold: 0.1, rootMargin: "50px" } // Start loading 50px before visible
  //   );

  //   if (ref.current) observer.observe(ref.current);
  //   return () => observer.disconnect();
  // }, []);

  useEffect(() => {
    setArtworkProducts(productDetailArtworksMockData.data.artworks);
  }, []);

  // Fetch data when component becomes visible
  // useEffect(() => {
  //   if (isVisible && !hasFetchedRef.current) {
  //     hasFetchedRef.current = true;
  //     setIsLoading(true);
  //     setError(null);

  //     getFeaturedProductArtworks()
  //       .then((response) => {
  //         setArtworkProducts(response.data?.products || []);
  //         setIsDataLoaded(true);
  //       })
  //       .catch((err) => {
  //         console.error("Failed to fetch artist artwork products:", err);
  //         setError(err as Error);
  //         setArtworkProducts([]);
  //       })
  //       .finally(() => {
  //         setIsLoading(false);
  //       });
  //   }
  // }, [isVisible]);

  // Show skeleton while not visible or loading
  // if (!isVisible || isLoading) {
  //   return (
  //     <div ref={ref} className="container container-small relative min-h-[400px]">
  //       <ArtworkProductContainerSkeleton />
  //     </div>
  //   );
  // }

  // Show error state
  // if (error) {
  //   return (
  //     <div
  //       ref={ref}
  //       className="relative min-h-[400px] flex items-center justify-center"
  //     >
  //       <p className="text-gray-500">
  //         Failed to load artist artwork products. Please try again later.
  //       </p>
  //     </div>
  //   );
  // }

  // Show content with smooth transition
  return (
    <div className="container container-small relative min-h-[400px]">
      <div
        className="transition-opacity duration-700 ease-in-out opacity-100"
      >
        <ArtistArtworkSection
          artworkDetails={artworkDetails}
          artworkProducts={artworkProducts}
          showDescription={true}
          onCardClick={(artwork: ArtistMarketplaceAPI.Artwork) => {
            router.push(
              `/${brandPrefix}/${artwork.brandPageUrlKey}/artwork/${artwork.artworkUrlKey}`
            );
          }}
        />
      </div>
      {/* {!isDataLoaded && (
        <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
          <ArtworkProductContainerSkeleton />
        </div>
      )} */}
    </div>
  );
};

export default ArtworkProductContainer;
