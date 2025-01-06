type ProductListSkeletonProps = {
  readonly view?: "grid" | "list";
};

export default function ProductListSkeleton({
  view = "grid",
}: ProductListSkeletonProps) {
  return (
    <>
      {/* Breadcrumb skeleton */}
      <div className="border-t border-b bg-lightbg mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container">
          <nav className="breadcrumb" aria-label="Loading breadcrumb">
            <ol className="flex items-center py-2">
              {/* Home link skeleton */}
              <li className="flex items-center">
                <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
                <span className="mx-1.5 text-lightgray text-sm">/</span>
              </li>
              {/* Additional breadcrumb items */}
              {["category1", "category2"].map((item) => (
                <li key={item} className="flex items-center">
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                  {item === "category1" && (
                    <span className="mx-1.5 text-lightgray text-sm">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
      <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 max-[767px]:justify-center">
            <div className="bg-gray-300 animate-pulse h-10 md:h-14 rounded-md w-full md:w-96 mt-2"></div>
          </div>
          <div className="flex flex-wrap">
            <div className="hidden md:block w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto">
              <div>
                <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
              </div>
              <div>
                <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
              </div>
              <div>
                <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-1/2 mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
              </div>
              <div>
                <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3"></div>
                <div className="grid grid-cols-6 gap-x-2">
                  <div className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"></div>
                  <div className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"></div>
                  <div className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"></div>
                  <div className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"></div>
                  <div className="bg-gray-300 animate-pulse h-9 w-9 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="bg-gray-300 animate-pulse h-6 md:h-7 lg:h-8 rounded-md w-1/2 mb-3"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-full mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-1/2 mb-1"></div>
                <div className="bg-gray-300 animate-pulse h-4 rounded-md w-5/6 mb-1"></div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between mb-7">
                <div className="flex items-center md:w-1/2">
                  <div className="bg-gray-300 animate-pulse h-9 rounded-md w-5/6"></div>
                </div>
                <div className="md:w-1/2 flex lg:justify-end">
                  <div className="bg-gray-300 animate-pulse h-9 rounded-md w-52"></div>
                </div>
              </div>
              {view === "grid" ? (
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
              ) : (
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
          </div>
        </div>
      </section>
    </>
  );
}
