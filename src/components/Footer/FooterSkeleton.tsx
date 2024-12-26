import React from "react";

const FooterSkeleton = () => {
  return (
    <footer className="bg-slate-800 mt-[40px] xl:mt-[54px] 2xl:mt-[70px] animate-pulse">
      <div className="py-14 2xl:py-[70px]">
        <div className="container">
          <div className="flex flex-wrap justify-between lg:gap-y-3">
            <div className="flex flex-wrap w-full md:-order-1 4xl:w-[calc(100%-720px)] 4xl:order-none">
              <div className="flex flex-wrap flex-1 *:w-full *:md:w-1/2 *:lg:w-1/4">
                <div className="mb-8 4xl:mb-0">
                  <div className="h-5 bg-gray-500 rounded w-1/3 mb-5"></div>
                  {[...Array(5)].map((_, index) => (
                    <div
                      key={index}
                      className="h-4 bg-gray-500 rounded w-3/4 mb-3"
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 4xl:w-[400px] relative">
              <div className="h-5 bg-gray-500 rounded w-1/2 mb-5"></div>
              <div className="h-4 bg-gray-500 rounded w-3/4 mb-3"></div>
              <div className="h-10 bg-gray-500 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-700 py-6 2xl:py-9">
        <div className="container">
          <div className="flex flex-wrap items-center">
            <div className="w-1/2 lg:w-1/3">
              <div className="flex gap-x-2">
                {[...Array(3)].map((_, index) => (
                  <div
                    key={index}
                    className="w-7 h-7 bg-gray-500 rounded-full"
                  ></div>
                ))}
              </div>
            </div>
            <div className="w-1/2 flex justify-end lg:w-1/3 lg:justify-center">
              <div className="h-8 bg-gray-500 rounded w-1/3"></div>
            </div>
            <div className="w-full mt-4 lg:w-1/3 lg:mt-0">
              <div className="h-4 bg-gray-500 rounded w-2/3 mx-auto lg:mx-0"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSkeleton;
