"use client";

import ProductSlider from "@/components/ProductSlider";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useContext, useEffect, useState } from "react";
import { ProductAPI } from "headless-api-wrapper-types";
import { getRecentlyViewProductData } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { ProductBlockSkeleton } from "@/components/ProductBlock";
interface RecentlyViewProductsProps {
  sku: string;
}

const RecentlyViewProducts = ({ sku }: RecentlyViewProductsProps) => {
  const { localization } = useContext(LocalizationContext);
  const { recentlyProductsSettings } = useSetting();

  const [recentlyViewProducts, setRecentlyViewProducts] = useState<
    ProductAPI.Product[]
  >([]);
  const [isRecentlyViewProductsLoading, setIsRecentlyViewProductsLoading] =
    useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsRecentlyViewProductsLoading(true);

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
        setRecentlyViewProducts([]);
      } finally {
        setIsRecentlyViewProductsLoading(false);
      }
    };

    fetchData();
  }, [sku, recentlyProductsSettings.maxProducts]);

  if (isRecentlyViewProductsLoading) return <ProductBlockSkeleton length={6} />;

  // Don't render if there are no products to show
  if (!recentlyViewProducts.length) {
    return null;
  }

  return (
    <section className="product-slider-wrapper pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
      <div className="container container-small">
        <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] leading-snug 2xl:leading-[58px] font-semibold mb-4 xl:mb-8 text-center ">
          {localization.products.recentlyViewProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider
            products={recentlyViewProducts}
            title={"Recently Viewed Products"}
            isSmallContainer={true}
          />
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewProducts;
