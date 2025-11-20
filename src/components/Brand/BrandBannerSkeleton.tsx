import React from "react";

const BrandBannerSkeleton = () => {
  return (
    <div className="w-full relative">
      <div className="w-full h-[200px] lg:h-[300px] bg-gray-300 skeleton"></div>
      <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-gray-300 skeleton"></div>
      </div>
    </div>
  );
};

export default BrandBannerSkeleton;
