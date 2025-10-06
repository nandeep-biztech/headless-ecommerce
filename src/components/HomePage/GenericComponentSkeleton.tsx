import React from "react";

const GenericComponentSkeleton = () => {
  return (
    <div className="py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="container container-small">
        <div className="skeleton mx-auto w-1/2 h-8 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-32 rounded-lg mb-4"></div>
        <div className="skeleton w-4/5 h-6 rounded-lg mb-2"></div>
        <div className="skeleton w-full h-6 rounded-lg mb-2"></div>
        <div className="skeleton w-3/4 h-6 rounded-lg mb-4"></div>
        <div className="skeleton w-full h-24 rounded-lg"></div>
      </div>
    </div>
  );
};

export default GenericComponentSkeleton;
