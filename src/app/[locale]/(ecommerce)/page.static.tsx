import { Metadata } from "next";
import BannerSkeleton from "@/components/HomePage/BannerSkeleton";

export const metadata: Metadata = {
  title: "Home - Static",
  description: "Static version of the home page (no dynamic data)",
};

const StaticHomePage = () => {
  return (
    <>
      {/* Static banner placeholder (no server calls) */}
      <BannerSkeleton />

      {/* Static feature section copied from the original home page */}
      <section className="feature-section border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px] mix-blend-normal">
        <div className="container">
          <div className="flex flex-wrap py-4 gap-y-5">
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="w-8 h-10 bg-gray-200 rounded-sm"></div>
                <p className="ms-4">Best prices & offers</p>
              </div>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="w-8 h-10 bg-gray-200 rounded-sm"></div>
                <p className="ms-4">Secure payment</p>
              </div>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="w-8 h-10 bg-gray-200 rounded-sm"></div>
                <p className="ms-4">24/7 Support</p>
              </div>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="w-8 h-10 bg-gray-200 rounded-sm"></div>
                <p className="ms-4">Easy returns</p>
              </div>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <div className="flex items-center">
                <div className="w-8 h-10 bg-gray-200 rounded-sm"></div>
                <p className="ms-4">Money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Placeholder for additional static sections */}
      <section className="container py-12">
        <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="p-4 border rounded-md">
              <div className="w-full h-40 bg-gray-100 mb-3" />
              <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 w-1/2"></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default StaticHomePage;
