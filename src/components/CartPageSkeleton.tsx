const CartPageSkeleton = () => {
  return (
    <section>
      <div className="container container-small">
        <div className="flex flex-wrap">
          <div className="flex-1">
            <table className="table-auto w-full">
              <thead className="max-[1023px]:hidden">
                <tr>
                  <th className="w-3/5 border-b-2 py-2 leading-7">
                    <div className="skeleton rounded-lg w-24 h-7"></div>
                  </th>
                  <th className="border-b-2 py-2 leading-7">
                    <div className="skeleton rounded-lg w-20 h-7"></div>
                  </th>
                  <th className="border-b-2 py-2 leading-7">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </th>
                  <th className="border-b-2 py-2 leading-7">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </th>
                </tr>
              </thead>
              <tbody className="max-[1023px]:flex max-[1023px]:flex-wrap ">
                <tr className="w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0">
                  <td className="lg:w-3/5 lg:py-7 lg:border-b">
                    <div className="flex flex-wrap">
                      <div className="w-full lg:w-[120px]">
                        <div className="skeleton h-44 lg:h-24 rounded-lg md:mr-3"></div>
                      </div>
                      <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                        <div>
                          <div className="skeleton rounded-lg w-2/3 h-7"></div>
                          <div className="flex flex-wrap gap-1 my-2">
                            <div className="skeleton rounded-lg w-14 h-6"></div>
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                            <div className="skeleton rounded-lg w-14 h-6"></div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-20 h-7"></div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </td>
                </tr>
                <tr className="w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0">
                  <td className="lg:w-3/5 lg:py-7 lg:border-b">
                    <div className="flex flex-wrap">
                      <div className="w-full lg:w-[120px]">
                        <div className="skeleton h-44 lg:h-24 rounded-lg md:mr-3"></div>
                      </div>
                      <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                        <div>
                          <div className="skeleton rounded-lg w-2/3 h-7"></div>
                          <div className="flex flex-wrap gap-1 my-2">
                            <div className="skeleton rounded-lg w-14 h-6"></div>
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                            <div className="skeleton rounded-lg w-14 h-6"></div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                            <div className="skeleton rounded-lg w-20 h-6"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-20 h-7"></div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </td>
                  <td className="lg:py-7 lg:border-b">
                    <div className="skeleton rounded-lg w-28 h-7"></div>
                  </td>
                </tr>
              </tbody>
            </table>
            {/* Cart Action Button */}
            <div className="flex flex-wrap justify-between mt-5 max-[767px]:gap-y-2">
              <div className="max-[767px]:w-full">
                <div className="skeleton rounded-2xl w-56 h-12"></div>
              </div>
              <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2">
                <div className="skeleton rounded-2xl w-56 h-12"></div>
                <div className="skeleton rounded-2xl w-56 h-12"></div>
              </div>
            </div>
          </div>
          <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
            <div className="bg-lightbg p-5 rounded-lg">
              <div className="border-b mb-5 pb-5">
                <div className="skeleton rounded-lg w-40 h-12"></div>
              </div>
              <div className="border-b mb-4 pb-4">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
              <div className="border-b mb-4 pb-4">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
              <div className="border-b mb-4 pb-4">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
              <div className="border-b mb-4 pb-4">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
              <div className="">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPageSkeleton;
