"use client";

import { useState, useEffect, useCallback } from "react";
import { FeaturedProductSection } from "headless-artist-marketplace/HomePage";
import { getArtistFeaturedProducts } from "@/headless-artist-marketplace/actions/artist";
import { useProductCard } from "@/hooks/useProductCard";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCardProps } from "headless-ui-components/Product";
import { useAppConfig } from "headless-ui-components/contexts";
import { FeaturedProductSectionSkeleton } from "headless-artist-marketplace/Skeleton";

interface Props {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
  hasFetchedRef: React.RefObject<boolean>;
}

// Use intersection observer to load when in viewport
const FeaturedProductsContainer = ({
  isVisible,
  ref,
  hasFetchedRef,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [featuredProducts, setFeaturedProducts] =
    useState<ProductAPI.Product[] | null>(null);
  const [viewMoreUrl, setViewMoreUrl] = useState<string | null>(null);
  const { ImageComponent, LinkComponent } = useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
      showRatings: false,
    }),
    [ImageComponent, LinkComponent, getDefaultConfig]
  );

  // Fetch data when component becomes visible
  useEffect(() => {
    if (isVisible && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      setIsLoading(true);

      getArtistFeaturedProducts()
        .then((response) => {
          setFeaturedProducts(response.data?.products || null);
          setViewMoreUrl(response.data?.viewMoreUrl || null);
          setIsDataLoaded(true);
        })
        .catch((err) => {
          console.error("Failed to fetch featured products:", err);
          setFeaturedProducts(null);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isVisible, hasFetchedRef]);

  // Show skeleton while not visible or loading
  if (isLoading) {
    return (
      <section className="overflow-hidden branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container">
          <div ref={ref} className="relative min-h-[400px]">
            <FeaturedProductSectionSkeleton />
          </div>
        </div>
      </section>
    );
  }

  // Don't render anything if there are no featured products
  if (isDataLoaded && (!featuredProducts || featuredProducts.length === 0)) {
    return null;
  }

  // Show content with smooth transition
  return (
    <section className="overflow-hidden branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="container">
        <div ref={ref} className="relative min-h-[400px]">
          <div
            className={`transition-opacity duration-700 ease-in-out ${
              isDataLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <FeaturedProductSection
              title="Featured Products"
              productCardConfig={productCardConfig}
              products={featuredProducts || undefined}
              viewMoreUrl={viewMoreUrl}
            />
          </div>
          {!isDataLoaded && (
            <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
              <FeaturedProductSectionSkeleton />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsContainer;
