import { getLocaleDictionary } from "@/utils/dictionaries";
import { Suspense } from "react";
import dynamic from "next/dynamic";

import categoryProps from "./categories/categoryProps";
// Dynamically import components
const FeaturedCategories = dynamic(() => import("./categories/FeaturedCategories"), { ssr: false });
const ProductSliderSkeleton = dynamic(() => import("@/components/ProductSliderSkeleton"), { ssr: false });
const Banner = dynamic(() => import("./banner/Banner"), { ssr: false });
const StaticBlock = dynamic(() => import("./blocks/StaticBlock"), { ssr: false });
const FeaturedCategorySkeleton = dynamic(() => import("./categories/FeaturedCategorySkeleton"), { ssr: false });
const NewArrivalProducts = dynamic(() => import("./new-arrival-products/NewArrivalProducts"), { ssr: false });
const PopularProducts = dynamic(() => import("./popular-products/PopularProducts"), { ssr: false });
const BrandedProducts = dynamic(() => import("./products/BrandedProducts"), { ssr: false });
const BrandedSkeleton = dynamic(() => import("./products/BrandedSkeleton"), { ssr: false });
const TrendingProducts = dynamic(() => import("./trending-products/TrendingProducts"), { ssr: false });
const BannerSkeleton = dynamic(() => import("./banner/BannerSkeleton"), { ssr: false });
const Blog = dynamic(() => import("@/components/Blog"), { ssr: false });
const PromotionalBlockSkeleton = dynamic(() => import("./blocks/PromotionalBlockSkeleton"), { ssr: false });
const PropositionBlockSkeleton = dynamic(() => import("./blocks/PropositionBlockSkeleton"), { ssr: false });
const BlogSkeleton = dynamic(() => import("@/components/BlogSkeleton"), { ssr: false });

const HomePage = async ({
  params: { locale },
}: {
  params: { locale: string };
}) => {
  const lDic = await getLocaleDictionary();
  return (
    <>
      <Suspense fallback={<BannerSkeleton />}>
        <Banner />
      </Suspense>
      <Suspense
        fallback={<FeaturedCategorySkeleton length={5} {...categoryProps} />}
      >
        <FeaturedCategories
          localization={{
            categories: lDic.general.categories,
          }}
          locale={locale}
        />
      </Suspense>
      <Suspense fallback={<PromotionalBlockSkeleton />}>
        <StaticBlock blockType="promotionalBlock" />
      </Suspense>

      {/* Popular Products Section */}
      <Suspense
        fallback={
          <ProductSliderSkeleton
            length={6}
            title={lDic.products.popularProducts}
          />
        }
      >
        <PopularProducts
          localization={{
            popularProducts: lDic.products.popularProducts,
            shopNow: lDic.products.shopNow,
            addToWishlist: lDic.products.addToWishlist,
            isNew: lDic.products.isNew,
            isOnSale: lDic.products.isOnSale,
          }}
        />
      </Suspense>
      {/* Trending Products Section */}
      <Suspense
        fallback={
          <ProductSliderSkeleton
            length={6}
            title={lDic.products.trendingProducts}
          />
        }
      >
        <TrendingProducts
          localization={{
            trendingProducts: lDic.products.trendingProducts,
            shopNow: lDic.products.shopNow,
            addToWishlist: lDic.products.addToWishlist,
            isNew: lDic.products.isNew,
            isOnSale: lDic.products.isOnSale,
          }}
        />
      </Suspense>
      <Suspense fallback={<BrandedSkeleton />}>
        <BrandedProducts
          localization={{
            brandedProducts: lDic.general.brandedProducts,
          }}
        />
      </Suspense>
      {/* New Arrival Products Section */}
      <Suspense
        fallback={
          <ProductSliderSkeleton
            length={6}
            title={lDic.products.newArrivalProducts}
          />
        }
      >
        <NewArrivalProducts
          localization={{
            newArrivalProducts: lDic.products.newArrivalProducts,
            shopNow: lDic.products.shopNow,
            addToWishlist: lDic.products.addToWishlist,
            isNew: lDic.products.isNew,
            isOnSale: lDic.products.isOnSale,
          }}
        />
      </Suspense>
      <Suspense fallback={<PropositionBlockSkeleton />}>
        <StaticBlock blockType="propositionBlock" />
      </Suspense>
      <Suspense fallback={<BlogSkeleton />}>
        <Blog
          localization={{
            blogs: lDic.general.blogs,
            categories: lDic.general.categories,
            readMore: lDic.general.readMore,
            viewAllBlogs: lDic.general.viewAllBlogs,
          }}
        />
      </Suspense>
    </>
  );
};

export default HomePage;
