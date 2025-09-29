import React from "react";

const RecentlyWishlistItemsSkeleton = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div
      className={`pb-6 border-b border-gray-200 last:border-b-0 ${className}`}
    >
      {/* Header skeleton */}
      <div className="flex items-center justify-between w-full md:text-xl font-medium mb-4 text-gray-800">
        <div className="flex items-center gap-2">
          <div className="skeleton h-6 w-48 rounded-md"></div>
        </div>
      </div>

      {/* Items list skeleton */}
      <div className="w-full space-y-6">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex">
            {/* Product image skeleton */}
            <div className="skeleton h-[75px] w-[75px] overflow-hidden rounded-md p-2"></div>

            {/* Product details skeleton */}
            <div className="flex-1 ps-3 relative">
              {/* Product name skeleton */}
              <div className="skeleton h-5 rounded-md w-3/4 mb-2"></div>

              {/* Price skeleton */}
              <div className="skeleton h-4 rounded-md w-1/4 mb-2"></div>

              {/* Add to Cart button skeleton */}
              <div className="skeleton w-32 h-8 rounded-3xl"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer link skeleton */}
      <div className="mt-10 flex items-center justify-start">
        <div className="skeleton w-32 h-5 rounded-md"></div>
      </div>
    </div>
  );
};

export default RecentlyWishlistItemsSkeleton;
