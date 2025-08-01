"use client";

import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useContext, useState, useEffect, memo } from "react";
import { ProductAPI } from "headless-api-wrapper-types";
import { getRecentlyViewProductData } from "@/utils/recentlyProducts";
import { useProductContext } from "@/contexts/ProductContext";
import { useSetting } from "@/contexts/SettingContext";
import { fetchRecentlyViewProducts } from "@/actions/productDetails";

const RecentlyViewProducts = memo(() => {
  const { localization } = useContext(LocalizationContext);
  const { productDetails } = useProductContext();
  const { recentlyProductsSettings } = useSetting();
  const [recentlyViewProducts, setRecentlyViewProducts] = useState<
    ProductAPI.Product[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastFetchedSku, setLastFetchedSku] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const fetchRecentlyViewProductsData = async () => {
      // Only fetch if we have a productSku and it's different from last fetch
      if (!productDetails?.sku) {
        setIsLoading(false);
        setRecentlyViewProducts([]);
        setLastFetchedSku(undefined);
        return;
      }

      // Prevent duplicate API calls for the same SKU
      if (lastFetchedSku === productDetails?.sku) {
        return;
      }

      try {
        setIsLoading(true);

        // Get recently viewed product data for the API call
        const retrieveProductData = getRecentlyViewProductData(
          productDetails?.sku,
          recentlyProductsSettings.maxProducts
        );

        const response = await fetchRecentlyViewProducts({
          productData: retrieveProductData,
        });
        setRecentlyViewProducts(response || []);
        setLastFetchedSku(productDetails?.sku);
      } catch (error) {
        console.error("Error fetching recently viewed products:", error);
        setRecentlyViewProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecentlyViewProductsData();
  }, [
    productDetails?.sku,
    recentlyProductsSettings.maxProducts,
    lastFetchedSku,
  ]);

  if (isLoading) return <ProductSliderSkeleton length={6} />;

  if (!recentlyViewProducts.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.products.recentlyViewProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider products={recentlyViewProducts} />
        </div>
      </div>
    </section>
  );
});

RecentlyViewProducts.displayName = "RecentlyViewProducts";

export default RecentlyViewProducts;
