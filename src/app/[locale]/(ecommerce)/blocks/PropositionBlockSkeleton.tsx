import React from "react";

const PropositionBlockSkeleton = () => {
  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <div className="skeleton relative h-8 lg:h-10 2xl:h-14 rounded mb-4 xl:mb-8 mx-auto w-3/4 lg:w-1/2"></div>
        <div className="flex flex-wrap items-center gap-y-6 lg:gap-y-0 lg:-mx-12">
          <div className="w-full lg:px-12 lg:min-w-[600px] lg:w-[600px]">
            <div className="skeleton relative w-full h-96 rounded"></div>
          </div>

          <div className="w-full lg:px-12 lg:w-[calc(100%-600px)]">
            <div className="skeleton relative h-5 rounded mb-3 w-5/6"></div>
            <div className="skeleton relative h-5 rounded w-4/6"></div>

            <ul className="mt-10 space-y-6">
              <li className="flex items-center gap-x-7">
                <div className="skeleton relative w-10 h-10 rounded min-w-7"></div>
                <div className="space-y-2 flex-1">
                  <div className="skeleton relative h-4 w-52 rounded"></div>
                  <div className="skeleton relative h-4 w-11/12 rounded"></div>
                </div>
              </li>
              <li className="flex items-center gap-x-7">
                <div className="skeleton relative w-10 h-10 rounded min-w-7"></div>
                <div className="space-y-2 flex-1">
                  <div className="skeleton relative h-4 w-52 rounded"></div>
                  <div className="skeleton relative h-4 w-11/12 rounded"></div>
                  <div className="skeleton relative h-4 w-11/12 rounded"></div>
                </div>
              </li>
              <li className="flex items-center gap-x-7">
                <div className="skeleton relative w-10 h-10 rounded min-w-7"></div>
                <div className="space-y-2 flex-1">
                  <div className="skeleton relative h-4 w-52 rounded"></div>
                  <div className="skeleton relative h-4 w-11/12 rounded"></div>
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
