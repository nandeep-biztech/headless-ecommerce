import React from "react";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";
import ArtworkProductGridSkeleton from "./ArtworkProductGridSkeleton";

interface ArtworkDetailSkeletonProps {
  ref?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

const ArtworkDetailSkeleton = ({
  ref,
  className = "",
}: ArtworkDetailSkeletonProps) => {
  return (
    <div ref={ref} className={`relative min-h-[400px] ${className}`}>
      <ProductListBreadcrumbsSkeleton
        length={3}
        className="border-t border-b bg-lightbg"
      />
      <div className="container container-small mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse">
          <div className="flex flex-col lg:flex-row align-center gap-8 lg:gap-12">
            <div className="w-full lg:w-[48%] bg-gray-200 rounded-lg h-[350px] md:h-[600px]"></div>
            <div className="w-full lg:w-[52%] ps-0 lg:ps-4 xl:ps-14 self-center">
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
              <div className="h-20 bg-gray-200 rounded mb-6"></div>
            </div>
          </div>
        </div>
        <div className="h-10 bg-gray-200 rounded w-1/3 mt-14 mb-5"></div>
        <ArtworkProductGridSkeleton count={4} />
      </div>
    </div>
  );
};

export default ArtworkDetailSkeleton;
