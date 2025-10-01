"use client";

import { useEffect } from "react";
import FeaturedCategorySkeleton from "./FeaturedCategorySkeleton";
import categoryProps from "./categoryProps";
import { useBannerAndCategory } from "@/hooks/useBannerAndCategory";
import dynamic from "next/dynamic";

const FeaturedCategorySlider = dynamic(
  () => import("./FeaturedCategorySlider")
);

interface Props {
  localization: {
    categories: string;
  };
}

const FeaturedCategories = ({ localization: { categories } }: Props) => {
  const { categoryList, loadingFeaturedCategories, fetchCategory } =
    useBannerAndCategory();

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  if (loadingFeaturedCategories)
    return <FeaturedCategorySkeleton length={6} {...categoryProps} />;

  return (
    <>
      {categoryList.length > 0 && (
        <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
          <div className="container container-small">
            <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
              {categories}
            </h2>
            <div className="product-slider relative">
              <FeaturedCategorySlider categories={categoryList} />
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default FeaturedCategories;
