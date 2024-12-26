import React from "react";

const PropositionBlockSkeleton = () => {
  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px] animate-pulse">
      <div className="container container-small">
        <div className="bg-gray-300 h-8 lg:h-10 2xl:h-14 rounded mb-4 xl:mb-8 mx-auto w-3/4 lg:w-1/2"></div>

        <div className="flex flex-wrap items-center gap-y-6 lg:gap-y-0 lg:-mx-12">
          <div className="w-full lg:px-12 lg:min-w-[600px] lg:w-[600px]">
            <div className="bg-gray-300 w-full h-[528px] rounded"></div>
          </div>

          <div className="w-full lg:px-12 lg:w-[calc(100%-600px)]">
            <div className="bg-gray-300 h-5 rounded mb-3 w-5/6"></div>
            <div className="bg-gray-300 h-5 rounded w-4/6"></div>

            <ul className="mt-10 space-y-6">
              <li className="flex items-center gap-x-7">
                <div className="bg-gray-300 w-[28px] h-[35px] rounded"></div>
                <div className="space-y-2 flex-1">
                  <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
                  <div className="bg-gray-300 h-3 w-2/3 rounded"></div>
                </div>
              </li>
              <li className="flex items-center gap-x-7">
                <div className="bg-gray-300 w-[28px] h-[35px] rounded"></div>
                <div className="space-y-2 flex-1">
                  <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
                  <div className="bg-gray-300 h-3 w-2/3 rounded"></div>
                </div>
              </li>
              <li className="flex items-center gap-x-7">
                <div className="bg-gray-300 w-[28px] h-[35px] rounded"></div>
                <div className="space-y-2 flex-1">
                  <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
                  <div className="bg-gray-300 h-3 w-2/3 rounded"></div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropositionBlockSkeleton;
