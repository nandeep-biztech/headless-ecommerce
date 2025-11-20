import React from "react";

const BrandProfileHeaderSkeleton = () => {
  return (
    <div className="text-center px-4">
      <div className="container container-small relative">
        <div className="flex justify-end mt-5 mb-1">
          <div className="bg-gray-300 skeleton rounded-md w-20 h-9"></div>
        </div>
        <div className="bg-gray-300 skeleton h-8 rounded-md w-48 mx-auto mb-2"></div>
        <div className="flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
          <div className="bg-gray-300 skeleton h-4 rounded-md w-32"></div>
          <div className="w-1 h-1 bg-gray-300 skeleton rounded-full"></div>
          <div className="bg-gray-300 skeleton h-4 rounded-md w-24"></div>
        </div>
      </div>
    </div>
  );
};

export default BrandProfileHeaderSkeleton;
