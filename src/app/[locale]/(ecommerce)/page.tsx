import { getLocaleDictionary } from "@/utils/dictionaries";
import { Suspense } from "react";
import FeaturedCategories from "./categories/FeaturedCategories";

import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import Banner from "./banner/Banner";
import StaticBlock from "./blocks/StaticBlock";
import FeaturedCategorySkeleton from "./categories/FeaturedCategorySkeleton";
import categoryProps from "./categories/categoryProps";
import NewArrivalProducts from "./new-arrival-products/NewArrivalProducts";
import PopularProducts from "./popular-products/PopularProducts";
import BrandedProducts from "./products/BrandedProducts";
import BrandedSkeleton from "./products/BrandedSkeleton";
import TrendingProducts from "./trending-products/TrendingProducts";
import BannerSkeleton from "./banner/BannerSkeleton";
import Blog from "@/components/Blog";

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
      <StaticBlock blockType="promotionalBlock" />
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
      <StaticBlock blockType="propositionBlock" />
      <Blog
        localization={{
          blogs: lDic.general.blogs,
          categories: lDic.general.categories,
          readMore: lDic.general.readMore,
          viewAllBlogs: lDic.general.viewAllBlogs,
        }}
      />
    </>
  );
};

export default HomePage;
