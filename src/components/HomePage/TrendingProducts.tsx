"use client";
import ProductSlider from "@/components/ProductSlider";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { ProductType, useProductTypes } from "@/hooks/useProductTypes";
import { useContext, useEffect } from "react";

interface Props {
  productType: ProductType;
}

const TrendingProducts = ({ productType }: Props) => {
  const { localization } = useContext(LocalizationContext);
  const { products, loading, fetchProductByType } = useProductTypes();

  useEffect(() => {
    fetchProductByType(productType);
  }, [productType, fetchProductByType]);

  if (loading) return <ProductSliderSkeleton length={6} />;

  if (!products?.length) return null;

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {localization.products.trendingProducts}
        </h2>
        <div className="product-slider relative">
          <ProductSlider products={products} title={"Trending Products"} />
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
