import React from "react";

const BrandedSkeleton = () => {
  return (
    <section className="branded-product py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px] bg-cover bg-no-repeat">
      <div className="container container-small">
        <div className="flex flex-wrap justify-between gap-y-10 md:gap-y-0">
          <div className="w-full md:w-[calc(50%-15px)] lg:w-[445px] rounded-lg">
            <div className="relative h-full bg-gray-300 animate-pulse rounded-lg"></div>
          </div>
          <div className="w-full md:w-[calc(50%-15px)] lg:w-[calc(100%-445px)] lg:ps-10 xl:ps-16 2xl:ps-24">
            <h4
              className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12 bg-gray-300 animate-pulse h-8 rounded-md mx-auto w-1/2"
              aria-label="Loading branded products title"
            >
              <span className="sr-only">Loading...</span>
            </h4>
            <div className="product-slider relative">
              <div className="bg-gray-300 animate-pulse h-64 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandedSkeleton;
