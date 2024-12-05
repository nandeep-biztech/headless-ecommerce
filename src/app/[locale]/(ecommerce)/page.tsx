import { getLocaleDictionary } from "@/utils/dictionaries";
import Image from "next/image";
import { Suspense } from "react";
import BannerSlider from "./banner/page";
import FeaturedCategories from "./categories/FeaturedCategories";
import FeaturedCategorySkeleton from "./categories/FeaturedCategorySkeleton";
import categoryProps from "./categories/categoryProps";
import PromotionalBlocks from "./promotional-blocks/page";
import BrandedProduct from "./brandedproduct/page";
import BrandedProducts from "./products/BrandedProducts";
import PopularProducts from "./popular-products/PopularProducts";
import ProductSliderSkeleton from "@/components/ProductSliderSkeleton";
import PropositionBlock from "./proposition-block/page";
import NewArrivalProducts from "./new-arrival-products/NewArrivalProducts";
import TrendingProducts from "./trending-products/TrendingProducts";

const HomePage = async () => {
  const lDic = await getLocaleDictionary();
  return (
    <>
      <BannerSlider />
      {/* Features section Start */}
      <section className="feature-section border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container">
          <div className="flex flex-wrap py-4 gap-y-5">
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <Image
                src="/images/feature-1.png"
                width="32"
                height="41"
                title="Best prices & offers"
                alt="Best prices & offers"
              />
              <p className="ms-4">Best prices & offers</p>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <Image
                src="/images/feature-2.png"
                width="32"
                height="41"
                title="Secure payment"
                alt="Secure payment"
              />
              <p className="ms-4">Secure payment</p>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <Image
                src="/images/feature-3.png"
                width="32"
                height="41"
                title="24/7 Support"
                alt="24/7 Support"
              />
              <p className="ms-4">24/7 Support</p>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <Image
                src="/images/feature-4.png"
                width="32"
                height="41"
                title="Easy returns"
                alt="Easy returns"
              />
              <p className="ms-4">Easy returns</p>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <Image
                src="/images/feature-5.png"
                width="32"
                height="41"
                title="Money-back quarantee"
                alt="Money-back quarantee"
              />
              <p className="ms-4">Money-back quarantee</p>
            </div>
          </div>
        </div>
      </section>
      {/* Features section Start */}
      <Suspense
        fallback={<FeaturedCategorySkeleton length={5} {...categoryProps} />}
      >
        <FeaturedCategories
          localization={{
            categories: lDic.general.categories,
          }}
        />
      </Suspense>
      <PromotionalBlocks />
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
          }}
        />
      </Suspense>
      <BrandedProduct />
      <Suspense
        fallback={<FeaturedCategorySkeleton length={5} {...categoryProps} />}
      >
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
          }}
        />
      </Suspense>
      <PropositionBlock />
    </>
  );
};

export default HomePage;
