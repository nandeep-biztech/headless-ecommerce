type ProductListSkeletonProps = {
  readonly isListView?: boolean;
};

const SKELETON_ITEMS = ["top", "second", "third", "fourth", "fifth", "sixth"];

export default function ProductListSkeleton({
  isListView = false,
}: ProductListSkeletonProps) {
  if (isListView) {
    return (
      <div className="*:border-b *:pb-7 *:mb-7">
        {SKELETON_ITEMS.map((key) => (
          <div
            key={`skeleton-${key}`}
            className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0"
          >
            <div className="w-full lg:w-80">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-[215px]" />
            </div>
            <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6" />
              <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full" />
              <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-11/12" />
              <div className="bg-gray-300 animate-pulse rounded-full mt-4 w-44 h-[50px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
      {SKELETON_ITEMS.map((key) => (
        <div key={key}>
          <div className="flex justify-center">
            <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64" />
          </div>
          <div className="mt-2 text-center">
            <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6" />
            <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto" />
          </div>
        </div>
      ))}
    </div>
  );
}
