import { getLocaleDictionary } from "@/utils/dictionaries";
import dynamic from "next/dynamic";

import BlogSkeleton from "@/components/BlogSkeleton";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import PromotionalBlockSkeleton from "./blocks/PromotionalBlockSkeleton";
import PropositionBlockSkeleton from "./blocks/PropositionBlockSkeleton";
import FeaturedCategorySkeleton from "./categories/FeaturedCategorySkeleton";
import categoryProps from "./categories/categoryProps";
import BrandedSkeleton from "./products/BrandedSkeleton";
import BannerSkeleton from "./banner/BannerSkeleton";
import { Suspense } from "react";

import PropositionBlock from "./blocks/StaticBlock";
import PromotionalBlock from "./blocks/StaticBlock";
import type { Metadata } from "next";

const FeaturedCategories = dynamic(
  () => import("./categories/FeaturedCategories"),
  {
    ssr: false,
    loading: () => <FeaturedCategorySkeleton length={6} {...categoryProps} />,
  }
);
const Banner = dynamic(() => import("./banner/Banner"), {
  loading: () => <BannerSkeleton />,
});

const PopularProducts = dynamic(
  () => import("./popular-products/PopularProducts"),
  { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
);
const TrendingProducts = dynamic(
  () => import("./trending-products/TrendingProducts"),
  { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
);
const BrandedProducts = dynamic(() => import("./products/BrandedProducts"), {
  ssr: false,
  loading: () => <BrandedSkeleton />,
});
const NewArrivalProducts = dynamic(
  () => import("./new-arrival-products/NewArrivalProducts"),
  { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
);
const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <BlogSkeleton />,
});

export const metadata: Metadata = {
  title: "Home",
  description: "Home",
};

const HomePage = async () => {
  const lDic = await getLocaleDictionary();
  return (
    <>
      <Banner />
      <FeaturedCategories
        localization={{
          categories: lDic.general.categories,
        }}
      />
      <Suspense fallback={<PromotionalBlockSkeleton />}>
        <PromotionalBlock blockType="promotionalBlock" />
      </Suspense>
      <PopularProducts productType="popular" />
      <TrendingProducts productType="trending" />
      <BrandedProducts
        localization={{
          brandedProductsTitle: lDic.general.brandedProducts,
        }}
      />
      <NewArrivalProducts productType="newArrivals" />
      <Suspense fallback={<PropositionBlockSkeleton />}>
        <PropositionBlock blockType="propositionBlock" />
      </Suspense>
      <Blog />
    </>
  );
};

export default HomePage;
