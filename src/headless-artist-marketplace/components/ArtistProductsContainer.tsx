import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductAPI } from "headless-api-wrapper-types";
import React, { useEffect, useState, useMemo } from "react";
import { useProductCard } from "@/hooks/useProductCard";
import { ProductCardProps } from "headless-ui-components/Product";
import Image from "next/image";
import Link from "next/link";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { ArtistProductsSection } from "headless-artist-marketplace/ProductDetail";

interface ArtistProductsContainerProps {
  artistDetails: ProductAPI.ArtistDetails;
  brandUrlKey: string;
  ref: React.RefObject<HTMLDivElement | null>;
  isLoading?: boolean;
}

const ArtistProductsContainer = ({
  artistDetails,
  brandUrlKey,
  ref,
  isLoading = false,
}: ArtistProductsContainerProps) => {
  const [artistProducts, setArtistProducts] = useState<ProductAPI.Product[]>(
    []
  );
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

    const fetchBrandProducts = async () => {
      try {
        const brandProductsResponse: ArtistMarketplaceAPI.GetBrandProductListResponse =
          await fetchClient.endpoint(API_ROUTES.GET_BRAND_PRODUCTS).get({
            brandUrlKey: brandUrlKey,
            pageNumber: 1,
            pageSize: 20,
          });
        setArtistProducts(brandProductsResponse.data?.products || []);
        setIsDataLoaded(true);
      } catch (error) {
        console.error("Failed to fetch brand products:", error);
        setArtistProducts([]);
        setIsDataLoaded(true);
      }
    };
    fetchBrandProducts();
  }, [ref, isLoading]);

  // Return null if data is loaded and products are empty
  if (isDataLoaded && (!artistProducts || artistProducts.length === 0)) {
    return null;
  }

  return (
    <div ref={ref} className="relative min-h-[400px]">
      <ArtistProductsSection
        artistDetails={artistDetails}
        artistProducts={artistProducts}
        getDefaultConfig={productCardConfig}
        isLoading={isLoading || !isDataLoaded}
      />
    </div>
  );
};

export default ArtistProductsContainer;