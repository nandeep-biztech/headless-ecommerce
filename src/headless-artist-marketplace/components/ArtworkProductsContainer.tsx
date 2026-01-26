import { getArtworkDetail } from "@/headless-artist-marketplace/actions/artwork";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductAPI } from "headless-api-wrapper-types";
import React, { useEffect, useState, useMemo } from "react";
import { useProductCard } from "@/hooks/useProductCard";
import { ProductCardProps } from "headless-ui-components/Product";
import Image from "next/image";
import Link from "next/link";
import { ArtworkProductSection } from "headless-artist-marketplace/ProductDetail";

interface ArtworkProductsContainerProps {
  artworkUrlKey: string;
  artistUrlKey: string;
  ref: React.RefObject<HTMLDivElement | null>;
  isLoading?: boolean;
}

const ArtworkProductsContainer = ({
  artworkUrlKey,
  artistUrlKey,
  ref,
  isLoading = false,
}: ArtworkProductsContainerProps) => {
  const [artworkProducts, setArtworkProducts] = useState<
    ArtistMarketplaceAPI.ArtworkDetail[]
  >([]);
  const [artworkDetails, setArtworkDetails] =
    useState<ArtistMarketplaceAPI.ArtworkDetail | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const { getDefaultConfig } = useProductCard("product-slider");

  const productCardConfig = useMemo(
    () =>
      (product: ProductAPI.Product): ProductCardProps => ({
        ImageComponent: Image,
        LinkComponent: Link,
        ...getDefaultConfig(product),
      }),
    [getDefaultConfig]
  );

  useEffect(() => {
    if (isLoading) return;

    if (!artistUrlKey || !artworkUrlKey) {
      setIsDataLoaded(true);
      return;
    }

    const fetchArtworkProducts = async () => {
      // Show skeleton while fetching new data
      setIsDataLoaded(false);
      try {
        const response = await getArtworkDetail({
          urlKey: artistUrlKey,
          artworkUrlKey: artworkUrlKey,
          popUp: false,
          page: 1,
          limit: 20,
        });
        setArtworkDetails(response.data?.artworkDetail?.[0] || null);
        setArtworkProducts(response.data?.products || []);
      } catch (error) {
        console.error("Failed to fetch artwork products:", error);
        setArtworkDetails(null);
        setArtworkProducts([]);
      } finally {
        setIsDataLoaded(true);
      }
    };
    fetchArtworkProducts();
  }, [isLoading, artistUrlKey, artworkUrlKey]);

  // Return null if data is loaded and products are empty
  if (isDataLoaded && (!artworkProducts || artworkProducts.length === 0)) {
    return null;
  }

  return (
    <div ref={ref} className="relative min-h-[400px]">
      <ArtworkProductSection
        artworkDetails={artworkDetails}
        artworkProducts={artworkProducts}
        getDefaultConfig={productCardConfig}
        isLoading={isLoading || !isDataLoaded}
      />
    </div>
  );
};

export default ArtworkProductsContainer;