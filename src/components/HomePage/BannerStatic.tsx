import BannerSliderHome from "@/app/home/BannerSliderHome";
import Image from "next/image";
import BannerSkeleton from "./BannerSkeleton";
import { Suspense } from "react";

const BannerStatic = async () => {
  return (
    <>
      <section className="banner-slider">
        <div className="banner-container min-h-[450px] md:min-h-[700px]">
          <Suspense fallback={<BannerSkeleton />}>
            <BannerSliderHome />
          </Suspense>
        </div>
      </section>
      <section className="feature-section border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px] mix-blend-normal">
        <div className="container">
          {" "}
          <div className="flex flex-wrap py-4 gap-y-5">
            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <Image
                title="Best prices & offers"
                src="https://dev-apparel.printxpand.net/media/wysiwyg/headless/feature-1.png"
                alt="Best prices & offers"
                width="32"
                height="41"
              />{" "}
              <p className="ms-4">Best prices & offers</p>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <Image
                title="Secure payment"
                src="https://dev-apparel.printxpand.net/media/wysiwyg/headless/feature-2.png"
                alt="Secure payment"
                width="32"
                height="41"
              />
              <p className="ms-4">Secure payment</p>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <Image
                title="24/7 Support"
                src="https://dev-apparel.printxpand.net/media/wysiwyg/headless/feature-3.png"
                alt="24/7 Support"
                width="32"
                height="41"
              />
               <p className="ms-4">24/7 Support</p>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <Image
                title="Easy returns"
                src="https://dev-apparel.printxpand.net/media/wysiwyg/headless/feature-4.png"
                alt="Easy returns"
                width="32"
                height="41"
              />

              <p className="ms-4">Easy returns</p>
            </div>

            <div className="w-full md:w-1/2 xl:w-1/5 flex items-center xl:justify-center xl:border-r last:border-r-0">
              <Image
                title="Money-back quarantee"
                src="https://dev-apparel.printxpand.net/media/wysiwyg/headless/feature-5.png"
                alt="Money-back quarantee"
                width="32"
                height="41"
              />
              <p className="ms-4">Money-back quarantee</p> 
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BannerStatic;

