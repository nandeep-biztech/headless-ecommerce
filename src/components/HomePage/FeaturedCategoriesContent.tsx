"use client";

import { useEffect } from "react";
import categoryProps from "./categoryProps";
import { useBannerAndCategory } from "@/hooks/useBannerAndCategory";
import FeaturedCategorySlider from "./FeaturedCategorySlider";
import FeaturedCategorySkeleton from "./FeaturedCategorySkeleton";

interface Props {
  localization: {
    categories: string;
  };
}

const FeaturedCategoriesContent = ({ localization: { categories } }: Props) => {
  const { categoryList, loadingFeaturedCategories, fetchCategory } =
    useBannerAndCategory();

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  if (loadingFeaturedCategories)
    return <FeaturedCategorySkeleton length={6} {...categoryProps} />; // Loading is handled by the container

  return (
    <>
      {categoryList.length > 0 && (
        <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
          <div className="container container-small">
            <h2 className="text-[24px] lg:text-[32px] xl:text-[36px] 2xl:text-[40px] leading-snug 2xl:leading-[58px] font-semibold mb-4 xl:mb-8 text-center ">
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

export default FeaturedCategoriesContent;
