"use client";

import { BRANDED_PRODUCT_BG_IMAGE } from "@/constants";
import BrandedProductSlider from "./BrandedProductSlider";
import BannerSlider from "@/components/BannerSlider";
import { useProductTypes } from "@/hooks/useProductTypes";
import { useEffect } from "react";
import BrandedSkeleton from "./BrandedSkeleton";

interface Props {
  localization: {
    brandedProductsTitle: string;
  };
}

const BrandedProducts = ({ localization: { brandedProductsTitle } }: Props) => {
  const { brandedProducts, loading, fetchProductByType } = useProductTypes();

  useEffect(() => {
    fetchProductByType("branded");
  }, [fetchProductByType]);

  const productList = brandedProducts?.data?.brandedProducts ?? [];
  const backgroundImage = brandedProducts?.data?.backgroundImage ?? "";
  const bannerDetails = brandedProducts?.data?.bannerDetails ?? [];

  if (loading) return <BrandedSkeleton />;
  if (productList.length === 0 && bannerDetails.length === 0) return null;

  return (
    <section
      className="branded-product py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px] bg-cover bg-no-repeat"
      style={{
        backgroundImage: backgroundImage
          ? `url(${backgroundImage})`
          : `url(${BRANDED_PRODUCT_BG_IMAGE})`,
        backgroundColor: backgroundImage ? undefined : "#f0f0f0",
      }}
    >
      <div className="container container-small">
        <div className="flex flex-wrap justify-between gap-y-10 md:gap-y-0">
          {bannerDetails.length > 0 && (
            <div
              className={`w-full ${
                productList.length > 0
                  ? "md:w-[calc(50%-15px)] lg:w-[445px]"
                  : ""
              } rounded-lg`}
            >
              <div className="relative h-full">
                <BannerSlider
                  bannerDetails={bannerDetails}
                  type={"brandedBanner"}
                />
              </div>
            </div>
          )}
          {productList.length > 0 && (
            <div
              className={`w-full ${
                bannerDetails.length > 0
                  ? "md:w-[calc(50%-15px)] lg:w-[calc(100%-445px)] lg:ps-10 xl:ps-16 2xl:ps-24"
                  : ""
              }`}
            >
              <h4 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12">
                {brandedProductsTitle}
              </h4>
              <div className="product-slider relative">
                <BrandedProductSlider products={productList} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrandedProducts;
