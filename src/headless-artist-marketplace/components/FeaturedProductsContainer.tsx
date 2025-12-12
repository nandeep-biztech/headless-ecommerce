"use client";

import { useCallback } from "react";
import { FeaturedProductSection } from "headless-artist-marketplace/HomePage";
import { getArtistFeaturedProducts } from "@/headless-artist-marketplace/actions/artist";
import { useProductCard } from "@/hooks/useProductCard";
import { ProductAPI } from "headless-api-wrapper-types";
import { ProductCardProps } from "headless-ui-components/Product";
import { useAppConfig } from "headless-ui-components/contexts";

// Use intersection observer to load when in viewport
const FeaturedProductsContainer = () => {
  const { ImageComponent, LinkComponent } = useAppConfig();
  const { getDefaultConfig } = useProductCard("product-list");

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
      showRatings: false
    }),
    [getDefaultConfig]
  );

  // Show content with smooth transition
  return (
    <section className="overflow-hidden branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="container">
        <FeaturedProductSection
          title="Featured Products"
          productCardConfig={productCardConfig}
          getArtistFeaturedProducts={getArtistFeaturedProducts}
        />
      </div>
    </section>
  );
};

export default FeaturedProductsContainer;
