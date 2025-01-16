import React from "react";

const FrequentlyAskedQuestionsSkeleton = () => {
  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <div className="bg-gray-300 animate-pulse h-10 md:h-14 rounded-md w-full md:w-96 mb-5 md:mb-8 xl:mb-[50px]"></div>
        <div className="*:border-b *:py-4">
          <div className="border-t">
            <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6"></div>
            <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
          </div>
          <div>
            <div className="bg-gray-300 animate-pulse h-5 rounded-md w-2/6"></div>
          </div>
          <div>
            <div className="bg-gray-300 animate-pulse h-5 rounded-md w-2/6"></div>
          </div>
          <div>
            <div className="bg-gray-300 animate-pulse h-5 rounded-md w-2/6"></div>
          </div>
          <div>
            <div className="bg-gray-300 animate-pulse h-5 rounded-md w-2/6"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrequentlyAskedQuestionsSkeleton;
