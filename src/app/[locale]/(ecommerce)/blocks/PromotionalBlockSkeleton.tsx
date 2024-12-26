const PromotionalBlockSkeleton = () => {
  return (
    <section className="product-offers-section pb-[40px] xl:pb-[54px] 2xl:pb-[70px] animate-pulse">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-y-6 md:-mx-4 md:gap-y-0">
          <div className="w-full md:w-1/2 md:px-4">
            <div className="relative md:h-[450px] rounded-lg overflow-hidden bg-gray-300">
              <div className="absolute inset-0 flex flex-col justify-center items-start p-6"></div>
            </div>
          </div>
          <div className="w-full md:w-1/2 md:px-4">
            <div className="relative md:h-[450px] rounded-lg overflow-hidden bg-gray-300">
              <div className="absolute inset-0 flex flex-col justify-center items-start p-6"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalBlockSkeleton;
