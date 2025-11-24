import FeaturedProductsSkeleton from "./FeaturedProductsSkeleton";

const BrandTabsSkeleton = () => {
  return (
    <div className="container container-small mt-8 lg:mt-12">
      <div className="w-full">
        {/* Tab List Skeleton */}
        <div className="flex justify-center border-b border-gray-200 mb-6">
          <div className="px-4 lg:px-6 py-3">
            <div className="bg-gray-300 skeleton h-5 rounded-md w-32"></div>
          </div>
          <div className="px-4 lg:px-6 py-3">
            <div className="bg-gray-300 skeleton h-5 rounded-md w-32"></div>
          </div>
        </div>

        {/* Tab Content Skeleton */}
        <div className="mt-6">
          <div className="space-y-6">
            {/* Featured Products Skeleton */}
            <FeaturedProductsSkeleton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandTabsSkeleton;
