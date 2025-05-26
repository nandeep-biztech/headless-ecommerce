"use client";

import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useContext } from "react";
import { ProductAPI } from "headless-api-wrapper-types";

interface RecentlyViewProductsProps {
  recentlyViewProducts: ProductAPI.Product[];
  isRecentlyViewProductsLoading: boolean;
}

const RecentlyViewProducts = ({
  recentlyViewProducts,
  isRecentlyViewProductsLoading,
}: RecentlyViewProductsProps) => {
  const { localization } = useContext(LocalizationContext);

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
