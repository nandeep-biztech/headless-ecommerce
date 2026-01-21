import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import React from "react";

const ProductDetailsSkeleton = () => {
  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <ProductListBreadcrumbsSkeleton className="border-t border-b bg-lightbg" />
      <div className="container container-small mx-auto px-4 py-7 md:py-10 !pb-0 mb-0">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-[50%] xl:w-[640px] 2xl:w-[760px]">
            <div className="flex flex-col-reverse md:flex-row w-full">
              <div className="flex flex-row md:flex-col gap-2.5 md:pe-3 mt-4 md:mt-0">
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px]"></div>
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block"></div>
                <div className="skeleton rounded-lg w-20 md:w-[100px] h-20 md:h-[100px] hidden md:block"></div>
              </div>
              <div className="skeleton rounded-lg w-full h-96 md:h-[650px]"></div>
            </div>
          </div>
          <div className="w-full lg:w-[50%] xl:w-[calc(100%-640px)] 2xl:w-[calc(100%-760px)] mt-10 lg:mt-0 lg:ps-4 3xl:ps-16">
            <div className="mb-4">
              <div className="skeleton rounded-lg h-12 w-3/4"></div>
            </div>
            <div className="flex flex-wrap items-center justify-between mb-10">
              <div className="flex items-center md:w-1/2">
                <div className="skeleton rounded-lg h-9 w-32"></div>
              </div>
              <div className="md:w-1/2 flex lg:justify-end">
                <div className="skeleton rounded-lg h-9 w-52"></div>
              </div>
            </div>
            <div className="mb-4 md:mb-10">
              <div className="skeleton rounded-lg h-4 w-full mb-1"></div>
              <div className="skeleton rounded-lg h-4 w-5/6 mb-1"></div>
              <div className="skeleton rounded-lg h-4 w-full mb-1"></div>
            </div>
            <div className="mb-4 md:mb-10">
              <div className="skeleton rounded-lg h-4 w-1/2 mb-1"></div>
              <div className="skeleton rounded-lg h-4 w-1/2 mb-1"></div>
              <div className="skeleton rounded-lg h-4 w-1/2 mb-1"></div>
            </div>
            <div className="mb-4 md:mb-10">
              <div className="flex gap-x-3">
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
                <div className="skeleton rounded-lg h-9 w-9"></div>
              </div>
            </div>
            <div className="mb-4 md:mb-10">
              <div className="flex gap-x-3">
                <div className="skeleton rounded-sm h-9 w-9"></div>
                <div className="skeleton rounded-sm h-9 w-9"></div>
                <div className="skeleton rounded-sm h-9 w-9"></div>
                <div className="skeleton rounded-sm h-9 w-9"></div>
              </div>
            </div>
            <div className="mb-10">
              <div className="skeleton rounded-lg h-5 w-24 mb-2"></div>
              <div className="skeleton rounded-lg h-10 w-full"></div>
            </div>
            <div className="mb-10">
              <div className="skeleton rounded-lg h-5 w-24 mb-2"></div>
              <div className="skeleton rounded-lg h-10 w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
