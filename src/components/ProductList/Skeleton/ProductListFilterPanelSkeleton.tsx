import { generateUUID } from "@/utils/helpers";

// Helper component for repeated skeleton items
const SkeletonGroup = ({ lines = 3, showCircles = false }) => (
  <div>
    <div className="bg-gray-300 skeleton h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3" />
    {showCircles ? (
      <div className="grid grid-cols-6 gap-x-2">
        {Array.from({ length: 5 }, () => generateUUID()).map((id) => (
          <div
            key={id}
            className="bg-gray-300 skeleton h-9 w-9 rounded-full"
          />
        ))}
      </div>
    ) : (
      Array.from({ length: lines }, () => generateUUID()).map((id, i) => (
        <div
          key={id}
          className={`bg-gray-300 skeleton h-4 rounded-md ${i % 2 ? "w-5/6" : "w-full"
            } mb-1`}
        />
      ))
    )}
  </div>
);

const ProductListFilterPanelSkeleton = () => {
  return (
    <div className="w-full lg:w-[220px] xl:w-[330px] *:border-b *:mb-7 *:pb-5 lg:mr-10 max-[991px]:mr-0 max-[991px]:*:px-5 max-[991px]:overflow-x-auto max-[991px]:fixed max-[991px]:transform max-[991px]:right-0 max-[991px]:left-0 max-[991px]:bottom-0 max-[991px]:bg-white max-[991px]:z-[999] max-[991px]:transition-all max-[991px]:duration-1000 max-[991px]:h-[calc(100vh-130px)] max-[991px]:ease-in-out hidden lg:block">
      <SkeletonGroup lines={4} />
      <SkeletonGroup lines={3} />
      <SkeletonGroup lines={6} />
      <SkeletonGroup showCircles />
      <SkeletonGroup lines={6} />
    </div>
  );
};

export default ProductListFilterPanelSkeleton;
