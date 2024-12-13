import { CategoryProps } from "./categoryProps";

interface Props extends Pick<CategoryProps, "shape" | "showTitle"> {
  length: number;
  className?: string;
}

const FeaturedCategorySkeleton = ({
  length,
  className = "grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-5",
  shape = "square",
  showTitle = true,
}: Props) => {
  const skeletonItems = Array.from({ length }, (_, i) => `category-skeleton-${i}`);
  
  return (
    <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <div className={className}>
          {skeletonItems.map((id) => (
            <div key={id} className="relative cursor-pointer aspect-square">
              {/* Circle Skeleton */}
              <div className="flex justify-center h-full">
                <div
                  className={`bg-gray-300 animate-pulse ${
                    shape === "round"
                      ? "rounded-full overflow-hidden"
                      : "aspect-square"
                  }} w-full h-full`}
                ></div>
              </div>
              {/* Text Skeleton */}
              {showTitle && (
                <div className="mt-2 text-center">
                  <div className="bg-gray-300 animate-pulse w-24 h-6 mx-auto rounded-md"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategorySkeleton;
