interface ProductSliderSkeletonProps {
  length?: number;
  showTitle?: boolean;
  showPrice?: boolean;
}

interface SkeletonSlideProps {
  showTitle: boolean;
  showPrice: boolean;
}

const SkeletonSlide = ({ showTitle, showPrice }: SkeletonSlideProps) => (
  <>
    {/* Placeholder Image */}
    <div className="flex justify-center">
      <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
    </div>
    {/* Placeholder Text Content */}
    <div className="mt-2 text-center">
      {showTitle && (
        <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
      )}
      {showPrice && (
        <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
      )}
    </div>
  </>
);

const ProductSliderSkeleton = ({
  length = 6,
  showTitle = true,
  showPrice = true,
}: ProductSliderSkeletonProps) => {
  const skeletonItems = Array.from({ length });

  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        {/* Section Heading */}
        <h2 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12 bg-gray-300 animate-pulse h-8 rounded-md mx-auto w-1/2">
          <span className="sr-only">Loading...</span>
        </h2>
        <div className="product-slider relative">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-[1400px]:grid-cols-5 3xl:grid-cols-6">
              {skeletonItems.map((_, index) => (
                <div
                  key={index}
                  className={`
                    ${index < 1 ? "block" : "hidden"}
                    ${index < 2 ? "md:block" : "md:hidden"}
                    ${index < 3 ? "lg:block" : "lg:hidden"}
                    ${index < 4 ? "xl:block" : "xl:hidden"}
                    ${index < 5 ? "min-[1400px]:block" : "xl:hidden"}
                    ${index < 6 ? "3xl:block" : "3xl:hidden"}
                  `}
                >
                  <SkeletonSlide showTitle={showTitle} showPrice={showPrice} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSliderSkeleton;
