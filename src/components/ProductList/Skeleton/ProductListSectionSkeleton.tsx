import { View } from "@/types/productList.types";

type ProductListSkeletonProps = {
  readonly view?: View;
};

export default function ProductListSectionSkeleton({
  view = "grid",
}: ProductListSkeletonProps) {
  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between mb-7">
        <div className="flex items-center md:w-1/2">
          <div className="bg-gray-300 animate-pulse h-9 rounded-md w-5/6"></div>
        </div>
        <div className="md:w-1/2 flex lg:justify-end">
          <div className="bg-gray-300 animate-pulse h-9 rounded-md w-52"></div>
        </div>
      </div>
      {view === "list" ? (
        <>
          <div className="border-b pb-7 mb-7">
            <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
              <div className="w-full lg:w-80 rounded-lg">
                <div className="h-[215px]">
                  <div className="bg-gray-300 animate-pulse rounded-lg w-full h-[215px]"></div>
                </div>
              </div>
              <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-11/12"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse rounded-full mt-4 w-44 h-[50px]"></div>
              </div>
            </div>
          </div>
          <div className="border-b pb-7 mb-7">
            <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
              <div className="w-full lg:w-80 rounded-lg">
                <div className="h-[215px]">
                  <div className="bg-gray-300 animate-pulse rounded-lg w-full h-[215px]"></div>
                </div>
              </div>
              <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-11/12"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse rounded-full mt-4 w-44 h-[50px]"></div>
              </div>
            </div>
          </div>
          <div className="border-b pb-7 mb-7">
            <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
              <div className="w-full lg:w-80 rounded-lg">
                <div className="h-[215px]">
                  <div className="bg-gray-300 animate-pulse rounded-lg w-full h-[215px]"></div>
                </div>
              </div>
              <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-11/12"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse rounded-full mt-4 w-44 h-[50px]"></div>
              </div>
            </div>
          </div>
          <div className="border-b pb-7 mb-7">
            <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
              <div className="w-full lg:w-80 rounded-lg">
                <div className="h-[215px]">
                  <div className="bg-gray-300 animate-pulse rounded-lg w-full h-[215px]"></div>
                </div>
              </div>
              <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                <div className="bg-gray-300 animate-pulse h-5 rounded-md mb-3 w-2/6"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-11/12"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md mb-1 w-full"></div>
                <div className="bg-gray-300 animate-pulse rounded-full mt-4 w-44 h-[50px]"></div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-center">
              <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
            </div>
            <div className="mt-2 text-center">
              <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
              <div className="bg-gray-300 animate-pulse h-5 rounded-md w-28 mt-2 mx-auto"></div>
            </div>
          </div>
        </div>
      )}
      <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
        <div className="flex justify-center gap-x-2">
          <div className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"></div>
          <div className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"></div>
          <div className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"></div>
          <div className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"></div>
          <div className="bg-gray-300 animate-pulse w-10 h-10 rounded-md"></div>
        </div>
      </div>
    </div>
  );
}
