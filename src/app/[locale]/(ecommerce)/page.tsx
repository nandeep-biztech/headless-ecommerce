import { getLocaleDictionary } from "@/utils/dictionaries";
import dynamic from "next/dynamic";
import BlogSkeleton from "@/components/BlogSkeleton";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import FeaturedCategorySkeleton from "@/components/HomePage/FeaturedCategorySkeleton";
import categoryProps from "@/components/HomePage/categoryProps";
import BrandedSkeleton from "@/components/HomePage/BrandedSkeleton";
import BannerSkeleton from "@/components/HomePage/BannerSkeleton";
import type { Metadata } from "next";

const FeaturedCategories = dynamic(
  () => import("@/components/HomePage/FeaturedCategories"),
  {
    loading: () => <FeaturedCategorySkeleton length={6} {...categoryProps} />,
  }
);
const Banner = dynamic(() => import("@/components/HomePage/Banner"), {
  loading: () => <BannerSkeleton />,
});

const PopularProducts = dynamic(
  () => import("@/components/HomePage/PopularProducts"),
  { loading: () => <ProductSliderSkeleton length={6} /> }
);
const TrendingProducts = dynamic(
  () => import("@/components/HomePage/TrendingProducts"),
  { loading: () => <ProductSliderSkeleton length={6} /> }
);
const BrandedProducts = dynamic(
  () => import("@/components/HomePage/BrandedProducts"),
  {
    loading: () => <BrandedSkeleton />,
  }
);
const NewArrivalProducts = dynamic(
  () => import("@/components/HomePage/NewArrivalProducts"),
  { loading: () => <ProductSliderSkeleton length={6} /> }
);
const Blog = dynamic(() => import("@/components/Blog"), {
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
      <PopularProducts productType="popular" />
      <TrendingProducts productType="trending" />
      <BrandedProducts
        localization={{
          brandedProductsTitle: lDic.general.brandedProducts,
        }}
      />
      <NewArrivalProducts productType="newArrivals" />
      <Blog />
    </>
  );
};

export default HomePage;
