import { generateUUID } from "@/utils/helpers";

// Helper component for repeated skeleton items
const SkeletonGroup = ({ lines = 3, showCircles = false }) => (
  <div>
    <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3" />
    {showCircles ? (
      <div className="grid grid-cols-6 gap-x-2">
        {Array.from({ length: 5 }, () => generateUUID()).map((id) => (
          <div
            key={id}
            className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"
          />
        ))}
      </div>
    ) : (
      Array.from({ length: lines }, () => generateUUID()).map((id, i) => (
        <div
          key={id}
          className={`bg-gray-300 animate-pulse h-4 rounded-md ${
            i % 2 ? "w-5/6" : "w-full"
          } mb-1`}
        />
      ))
    )}
  </div>
);

const ProductListFilterPanelSkeleton = () => {
  return (
    <div className="hidden md:block w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto">
      <SkeletonGroup lines={4} />
      <SkeletonGroup lines={3} />
      <SkeletonGroup lines={6} />
      <SkeletonGroup showCircles />
      <SkeletonGroup lines={6} />
    </div>
  );
};

export default ProductListFilterPanelSkeleton;
