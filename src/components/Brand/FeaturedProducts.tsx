"use client";

import { useEffect, useState } from "react";
import { ProductCard, ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI } from "headless-api-wrapper-types";
import FeaturedProductsSkeleton from "./FeaturedProductsSkeleton";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

interface FeaturedProductsProps {
  brandUrlKey: string;
  title?: string;
  productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
  getBrandFeaturedProducts: (
    payload: ArtistMarketplaceAPI.GetBrandFeaturedProductsRequest
  ) => Promise<ArtistMarketplaceAPI.GetBrandFeaturedProductsResponse>;
}

const FeaturedProducts = ({
  brandUrlKey,
  title = "Featured Collections Patterns",
  productCardConfig,
  getBrandFeaturedProducts,
}: FeaturedProductsProps) => {
  const [featuredProducts, setFeaturedProducts] = useState<
    ProductAPI.Product[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setIsLoading(true);
        const response = await getBrandFeaturedProducts({
          urlKey: brandUrlKey,
        });
        setFeaturedProducts(response.data?.featuredProducts || []);
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
        setFeaturedProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (brandUrlKey) {
      fetchFeaturedProducts();
    }
  }, [brandUrlKey]);

  if (isLoading) {
    return <FeaturedProductsSkeleton />;
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <h2 className="text-xl 2xl:text-2xl 4xl:text-3xl 4xl:leading-[58px] font-semibold mb-4 xl:mb-8">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {featuredProducts.map((product) => (
          <div key={product.id}>
            <ProductCard
              {...productCardConfig(product)}
              product={product}
              cardTheme={"artistMarketplace"}
              isArtistMarketPlaceEnabled={true}
              showArtistName={true}
              showRatings={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
