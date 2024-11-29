"use client";

import swiperConfig from "@/config/swiperConfig";
import { SwiperContentSlider } from "headless-ui-components";

interface ProductSliderSkeletonProps {
  length?: number;
  title: string;
  showTitle?: boolean;
  showPrice?: boolean;
  showRating?: boolean;
}

interface SkeletonSlideProps {
  showTitle: boolean;
  showRating: boolean;
  showPrice: boolean;
}

// Moved out: SkeletonSlide Component
const SkeletonSlide = ({
  showTitle,
  showRating,
  showPrice,
}: SkeletonSlideProps) => (
  <div className="flex flex-col items-center">
    {/* Placeholder Image */}
    <div className="flex justify-center">
      <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
    </div>
    {/* Placeholder Text Content */}
    <div className="mt-2 text-center">
      {showTitle && (
        <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
      )}
      {showRating && (
        <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6 mt-2"></div>
      )}
      {showPrice && (
        <div className="bg-gray-300 animate-pulse h-5 rounded-md w-32 mt-2 mx-auto"></div>
      )}
    </div>
  </div>
);

const ProductSliderSkeleton = ({
  length = 6,
  title,
  showTitle = true,
  showPrice = true,
  showRating = true,
}: ProductSliderSkeletonProps) => {
  const skeletonItems = Array.from({ length });

  const slides = skeletonItems.map((_, index) => ({
    id: index,
    Component: SkeletonSlide,
    props: { showTitle, showRating, showPrice },
  }));

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        {/* Section Heading */}
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {title}
        </h2>
        <div className="product-slider relative">
          {/* Swiper Content Slider */}
          <SwiperContentSlider
            slides={slides}
            config={swiperConfig}
            className="mySwiper static"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductSliderSkeleton;
