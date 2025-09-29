import React from "react";

const RecentlyOrderItemsSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={`!pb-10 border-b border-gray-200 last:border-b-0 ${className}`}
    >
      {/* Header skeleton */}
      <div className="flex items-center justify-between w-full md:text-xl font-medium mb-4 text-gray-800">
        <div className="flex items-center gap-2">
          <div className="skeleton h-6 w-48 rounded-md"></div>
        </div>
      </div>

      {/* Items list skeleton */}
      <div className="w-full">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="overflow-hidden mb-3 last:mb-0">
            <div className="flex items-center">
              {/* Checkbox skeleton */}
              <div className="skeleton w-5 h-5 rounded"></div>
              {/* Item name skeleton */}
              <div className="flex-1 ms-1.5 md:text-lg">
                <div className="skeleton h-5 rounded-md w-3/4"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer buttons skeleton */}
      <div className="mt-4 pt-3 flex items-center justify-between">
        {/* Add to Cart button skeleton */}
        <div className="skeleton w-32 h-10 rounded-3xl"></div>
        {/* View All link skeleton */}
        <div className="skeleton w-20 h-5 rounded-md"></div>
      </div>
    </div>
  );
};

export default RecentlyOrderItemsSkeleton;
