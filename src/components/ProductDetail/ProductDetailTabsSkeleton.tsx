"use client";

import * as Tabs from "@radix-ui/react-tabs";

const ProductDetailTabsSkeleton = () => {
  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small" id="productDetailTabSection">
        <Tabs.Root className="w-full" defaultValue="tab1">
          <Tabs.List className="flex border-b mb-5 overflow-x-auto">
            {/* Tab triggers skeleton */}
            {[1, 2, 3].map((index) => (
              <Tabs.Trigger
                key={index}
                className="uppercase text-nowrap font-bold md:border-b-2 transition-all duration-300 ease-in md:border-transparent md:data-[state=active]:border-black max-[767px]:*:data-[state=active]:text-primary !ml-0 py-2 mx-5 md:mx-12"
                value={`tab${index}`}
                disabled
              >
                <div className="bg-gray-300 skeleton h-6 w-24 rounded-md"></div>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* Tab content skeleton */}
          <Tabs.Content value="tab1">
            <div className="space-y-4">
              {/* Description content skeleton */}
              <div className="bg-gray-300 skeleton h-4 w-full rounded-md"></div>
              <div className="bg-gray-300 skeleton h-4 w-3/4 rounded-md"></div>
              <div className="bg-gray-300 skeleton h-4 w-5/6 rounded-md"></div>
              <div className="bg-gray-300 skeleton h-4 w-2/3 rounded-md"></div>
              <div className="bg-gray-300 skeleton h-4 w-4/5 rounded-md"></div>
              <div className="bg-gray-300 skeleton h-4 w-3/5 rounded-md"></div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
};

export default ProductDetailTabsSkeleton;
