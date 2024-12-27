import { CategoryProps } from "./categoryProps";

interface Props extends Pick<CategoryProps, "shape" | "showTitle"> {
  length: number;
  className?: string;
}

const FeaturedCategorySkeleton = ({
  length,
  className = "grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 min-[1400px]:grid-cols-5 3xl:grid-cols-6",
  shape = "square",
  showTitle = true,
}: Props) => {
  const skeletonItems = Array.from(
    { length },
    (_, i) => `category-skeleton-${i}`
  );

  return (
    <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <h2 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12 bg-gray-300 animate-pulse h-8 rounded-md mx-auto w-1/2">
          <span className="sr-only">Loading...</span>
        </h2>
        <div className={className}>
          {skeletonItems.map((id, index) => (
            <div key={id} className="relative cursor-pointer aspect-square">
              {/* Circle Skeleton */}
              <div
                key={index}
                className={`flex justify-center h-full
                    ${index < 1 ? "block" : "hidden"}
                    ${index < 2 ? "md:block" : "md:hidden"}
                    ${index < 3 ? "lg:block" : "lg:hidden"}
                    ${index < 4 ? "xl:block" : "xl:hidden"}
                    ${index < 5 ? "min-[1400px]:block" : "xl:hidden"}
                    ${index < 6 ? "3xl:block" : "3xl:hidden"}
                  `}
              >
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
