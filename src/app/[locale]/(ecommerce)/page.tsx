// import { getLocaleDictionary } from "@/utils/dictionaries";
// import dynamic from "next/dynamic";

import StaticPromotionalBlocks from "./blocks/StaticPromotionalBlocks";

// import BlogSkeleton from "@/components/BlogSkeleton";
// import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
// import Banner from "./banner/Banner";
// import PromotionalBlockSkeleton from "./blocks/PromotionalBlockSkeleton";
// import PropositionBlockSkeleton from "./blocks/PropositionBlockSkeleton";
// import FeaturedCategorySkeleton from "./categories/FeaturedCategorySkeleton";
// import categoryProps from "./categories/categoryProps";
// import BrandedSkeleton from "./products/BrandedSkeleton";

// const FeaturedCategories = dynamic(
//   () => import("./categories/FeaturedCategories"),
//   {
//     ssr: false,
//     loading: () => <FeaturedCategorySkeleton length={6} {...categoryProps} />,
//   }
// );
// const PromotionalBlock = dynamic(() => import("./blocks/StaticBlock"), {
//   ssr: false,
//   loading: () => <PromotionalBlockSkeleton />,
// });
// const PopularProducts = dynamic(
//   () => import("./popular-products/PopularProducts"),
//   { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
// );
// const TrendingProducts = dynamic(
//   () => import("./trending-products/TrendingProducts"),
//   { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
// );
// const BrandedProducts = dynamic(() => import("./products/BrandedProducts"), {
//   ssr: false,
//   loading: () => <BrandedSkeleton />,
// });
// const NewArrivalProducts = dynamic(
//   () => import("./new-arrival-products/NewArrivalProducts"),
//   { ssr: false, loading: () => <ProductSliderSkeleton length={6} /> }
// );
// const PropositionBlock = dynamic(() => import("./blocks/StaticBlock"), {
//   ssr: false,
//   loading: () => <PropositionBlockSkeleton />,
// });
// const Blog = dynamic(() => import("@/components/Blog"), {
//   ssr: false,
//   loading: () => <BlogSkeleton />,
// });

const HomePage = async () => {
  // const lDic = await getLocaleDictionary();
  return (
    <>
      <StaticPromotionalBlocks />
      {/* <Banner />
      <FeaturedCategories
        localization={{
          categories: lDic.general.categories,
        }}
      />
      <PromotionalBlock blockType="promotionalBlock" />
      <PopularProducts
        localization={{
          popularProducts: lDic.products.popularProducts,
          shopNow: lDic.products.shopNow,
          addToWishlist: lDic.products.addToWishlist,
          isNew: lDic.products.isNew,
          isOnSale: lDic.products.isOnSale,
        }}
      />
      <TrendingProducts
        localization={{
          trendingProducts: lDic.products.trendingProducts,
          shopNow: lDic.products.shopNow,
          addToWishlist: lDic.products.addToWishlist,
          isNew: lDic.products.isNew,
          isOnSale: lDic.products.isOnSale,
        }}
      />
      <BrandedProducts
        localization={{
          brandedProducts: lDic.general.brandedProducts,
        }}
      />
      <NewArrivalProducts
        localization={{
          newArrivalProducts: lDic.products.newArrivalProducts,
          shopNow: lDic.products.shopNow,
          addToWishlist: lDic.products.addToWishlist,
          isNew: lDic.products.isNew,
          isOnSale: lDic.products.isOnSale,
        }}
      />
      <PropositionBlock blockType="propositionBlock" />
      <Blog
        localization={{
          blogs: lDic.general.blogs,
          categories: lDic.general.categories,
          readMore: lDic.general.readMore,
          viewAllBlogs: lDic.general.viewAllBlogs,
        }}
      /> */}
    </>
  );
};

export default HomePage;
