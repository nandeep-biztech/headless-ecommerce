import React from "react";

const FeaturedProductsSkeleton = () => {
  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="bg-gray-300 skeleton h-8 rounded-md w-64 mb-4 xl:mb-8"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="flex justify-center">
              <div className="bg-gray-300 skeleton rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 skeleton h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 skeleton h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProductsSkeleton;
