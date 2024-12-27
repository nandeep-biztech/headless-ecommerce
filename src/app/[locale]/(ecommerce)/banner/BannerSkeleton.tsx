const BannerSkeleton = () => {
  return (
    <>
      <section>
        <div className="banner-container h-[calc(100dvh-156px)] md:h-[610px] bg-lightbg animate-pulse"></div>
      </section>
      <section className="border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container">
          <div className="flex flex-wrap py-4 gap-y-5">
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="bg-gray-300 animate-pulse rounded-xl w-10 h-10"></div>
                <div className="bg-gray-300 animate-pulse w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="bg-gray-300 animate-pulse rounded-xl w-10 h-10"></div>
                <div className="bg-gray-300 animate-pulse w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="bg-gray-300 animate-pulse rounded-xl w-10 h-10"></div>
                <div className="bg-gray-300 animate-pulse w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="bg-gray-300 animate-pulse rounded-xl w-10 h-10"></div>
                <div className="bg-gray-300 animate-pulse w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
            <div className="w-full md:w-1/2 2xl:w-1/5 flex items-center 2xl:justify-center 2xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="bg-gray-300 animate-pulse rounded-xl w-10 h-10"></div>
                <div className="bg-gray-300 animate-pulse w-36 h-4 rounded-md ms-4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BannerSkeleton;
