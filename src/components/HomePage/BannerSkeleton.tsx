const BannerSkeleton = () => {
  return (
    <>
      <section className="relative">
        <div className="h-[calc(100dvh-124px)] lg:h-[calc(100dvh-154px)] w-full skeleton">
          <div className="hidden mb-16"></div>
        </div>
      </section>
      <section className="feature-section border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container">
          <div className="flex flex-wrap py-4 gap-y-5">
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="skeleton rounded-lg w-10 h-8"></div>
                <div className="skeleton w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="skeleton rounded-lg w-10 h-8"></div>
                <div className="skeleton w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="skeleton rounded-lg w-10 h-8"></div>
                <div className="skeleton w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="skeleton rounded-lg w-10 h-8"></div>
                <div className="skeleton w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="skeleton rounded-lg w-10 h-8"></div>
                <div className="skeleton w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BannerSkeleton;
