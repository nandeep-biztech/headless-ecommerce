"use client";

import { useContext, useEffect, useState } from "react";
import ProductSlider from "@/components/ProductSlider";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { ProductAPI } from "headless-api-wrapper-types";
import { getRecentlyViewProductData } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import ProductBlockSkeleton from "@/components/ProductBlock/ProductBlockSkeleton";

interface Props {
  sku: string;
}

const RecentlyViewProductsContent = ({ sku }: Props) => {
  const { localization } = useContext(LocalizationContext);
  const { recentlyProductsSettings } = useSetting();

  const [recentlyViewProducts, setRecentlyViewProducts] = useState<
    ProductAPI.Product[]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const retrieveProductData = getRecentlyViewProductData(
          sku,
          recentlyProductsSettings.maxProducts
        );

        // Check if we have valid data to send
        if (!retrieveProductData || retrieveProductData.length === 0) {
          setRecentlyViewProducts([]);
          return;
        }

        const apiResponse: ProductAPI.Product[] | null = await fetchClient
          .endpoint(API_ROUTES.GET_PRODUCT_RECENTLY_VIEWED)
          .post({
            productData: retrieveProductData,
          });

        if (!apiResponse) {
          setRecentlyViewProducts([]);
          return;
        }

        setRecentlyViewProducts(apiResponse);
      } catch (error) {
        console.error("RecentlyViewProducts: Error in fetchData:", error);
        setError("Failed to load recently viewed products.");
        setRecentlyViewProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [sku, recentlyProductsSettings.maxProducts]);

  // Loading state
  if (loading) {
    return <ProductBlockSkeleton length={6} />;
  }

  // Error state or no products
  if (error || !recentlyViewProducts.length) {
    return null;
  }

  // Success state - render products
  return (
    <section className="product-slider-wrapper pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
      <div className="container">
        <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] leading-snug 2xl:leading-[58px] font-semibold mb-4 xl:mb-8 text-center">
          {localization.products.recentlyViewProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={recentlyViewProducts}
            title={localization.products.recentlyViewProducts}
          />
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewProductsContent;

