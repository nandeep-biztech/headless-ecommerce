import React from "react";

const ArtworkProductContainerSkeleton = () => {
  return (
    <section className="py-[40px] xl:py-[54px] 2xl:py-[70px]">
      <div className="container">
        {/* Artist Header Skeleton */}
        <div className="mb-8 xl:mb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
            {/* Artist Logo Skeleton */}
            <div className="flex-shrink-0">
              <div className="skeleton w-[120px] h-[120px] rounded-full">
                <span className="sr-only">Loading artist logo...</span>
              </div>
            </div>
            {/* Artist Name Skeleton */}
            <div className="flex-1">
              <div className="skeleton h-10 lg:h-12 2xl:h-14 rounded-md w-64 mb-4">
                <span className="sr-only">Loading artist name...</span>
              </div>
            </div>
          </div>
          {/* Artist Description Skeleton */}
          <div className="max-w-4xl">
            <div className="skeleton h-5 rounded-md w-full mb-3">
              <span className="sr-only">Loading description...</span>
            </div>
            <div className="skeleton h-5 rounded-md w-full mb-3">
              <span className="sr-only">Loading description...</span>
            </div>
            <div className="skeleton h-5 rounded-md w-3/4">
              <span className="sr-only">Loading description...</span>
            </div>
          </div>
        </div>

        {/* Also Available On Section Skeleton */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <div className="skeleton h-8 lg:h-10 2xl:h-12 rounded-md w-48">
              <span className="sr-only">Loading section title...</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                {/* Product Image Skeleton */}
                <div className="mb-4 p-6 relative rounded-lg bg-graybg">
                  <div className="h-[215px]">
                    <span className="sr-only">Loading product image...</span>
                  </div>
                </div>
                {/* Product Details Skeleton */}
                <div className="product-details text-center">
                  <div className="skeleton h-5 lg:h-6 4xl:h-7 rounded-md w-3/4 mx-auto mb-2">
                    <span className="sr-only">Loading product title...</span>
                  </div>
                  <div className="skeleton h-4 rounded-md w-24 mx-auto">
                    <span className="sr-only">Loading price...</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtworkProductContainerSkeleton;

