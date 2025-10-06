import React from "react";

interface Props {
  blockType: string;
}

const StaticBlockSkeleton = ({ blockType }: Props) => {
  return (
    <div className="py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="container container-small">
        {/* Title skeleton */}
        <div className="skeleton mx-auto w-1/3 h-8 rounded-lg mb-6"></div>

        {/* Content skeleton based on block type */}
        {blockType === "promotionalBlock" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="skeleton h-64 rounded-lg"></div>
            <div className="skeleton h-64 rounded-lg"></div>
          </div>
        )}

        {blockType === "proposition" && (
          <div className="flex flex-wrap items-center gap-y-6 lg:gap-y-0 lg:-mx-12">
            <div className="w-full lg:px-12 lg:min-w-[600px] lg:w-[600px]">
              <div className="skeleton h-96 rounded-lg"></div>
            </div>
            <div className="w-full lg:px-12 lg:w-[calc(100%-600px)]">
              <div className="skeleton w-full h-6 rounded-lg mb-4"></div>
              <div className="skeleton w-4/5 h-6 rounded-lg mb-4"></div>
              <div className="skeleton w-full h-6 rounded-lg mb-4"></div>
              <div className="skeleton w-3/4 h-6 rounded-lg mb-8"></div>
              <div className="space-y-4">
                <div className="flex items-center gap-x-7">
                  <div className="skeleton w-10 h-10 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="skeleton w-3/4 h-5 rounded-lg mb-2"></div>
                    <div className="skeleton w-full h-4 rounded-lg"></div>
                  </div>
                </div>
                <div className="flex items-center gap-x-7">
                  <div className="skeleton w-10 h-10 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="skeleton w-3/4 h-5 rounded-lg mb-2"></div>
                    <div className="skeleton w-full h-4 rounded-lg"></div>
                  </div>
                </div>
                <div className="flex items-center gap-x-7">
                  <div className="skeleton w-10 h-10 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="skeleton w-3/4 h-5 rounded-lg mb-2"></div>
                    <div className="skeleton w-full h-4 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Default skeleton for other block types */}
        {!["promotionalBlock", "proposition"].includes(blockType) && (
          <div className="space-y-4">
            <div className="skeleton w-full h-32 rounded-lg"></div>
            <div className="skeleton w-4/5 h-6 rounded-lg"></div>
            <div className="skeleton w-full h-6 rounded-lg"></div>
            <div className="skeleton w-3/4 h-6 rounded-lg"></div>
            <div className="skeleton w-full h-24 rounded-lg"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaticBlockSkeleton;
