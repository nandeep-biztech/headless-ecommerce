"use client";

import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useContext, useEffect, useState } from "react";
import { ProductAPI } from "headless-api-wrapper-types";
import { fetchRecentlyViewProducts } from "@/actions/productDetails";
import { getRecentlyViewProductData } from "@/utils/recentlyProducts";
import { useSetting } from "@/contexts/SettingContext";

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
      setIsRecentlyViewProductsLoading(true);
      const retrieveProductData = getRecentlyViewProductData(
        sku,
        recentlyProductsSettings.maxProducts
      );
      const response = await fetchRecentlyViewProducts({
        productData: retrieveProductData,
      });
      setRecentlyViewProducts(response || []);
      setIsRecentlyViewProductsLoading(false);
    };

    fetchData();
  }, [sku, recentlyProductsSettings.maxProducts]);

  if (isRecentlyViewProductsLoading)
    return <ProductSliderSkeleton length={6} />;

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
};

export default RecentlyViewProducts;
