import Image from "next/image";
import React from "react";

const StaticBannerAfterBlockSection = () => {
  return (
    <section className="feature-section border-b mb-[40px] xl:mb-[54px] 2xl:mb-[70px] mix-blend-normal">
      <div className="container">
        <div className="flex flex-wrap py-4 gap-y-4  justify-center">
          <div className=" w-1/2 lg:w-1/5 gap-2 flex flex-col md:flex-row justify-center md:justify-left items-center xl:justify-center xl:border-r last:border-r-0">
            <Image
              title="Best prices & offers"
              src=""
              alt="Best prices & offers"
              width="32"
              height="41"
            />
            <p className="text-sm md:text-base text-center md:text-left md:ms-4">
              Best prices & offers
            </p>
          </div>
          <div className="w-1/2 lg:w-1/5 gap-2 flex flex-col md:flex-row justify-center md:justify-left items-center xl:justify-center xl:border-r last:border-r-0">
            <Image
              title="Secure payment"
              src=""
              alt="Secure payment"
              width="32"
              height="41"
            />
            <p className="text-sm md:text-base text-center md:text-left md:ms-4">
              Secure payment
            </p>
          </div>
          <div className="w-1/2 lg:w-1/5 gap-2 flex flex-col md:flex-row justify-center md:justify-left items-center xl:justify-center xl:border-r last:border-r-0">
            <Image
              title="24/7 Support"
              src=""
              alt="24/7 Support"
              width="32"
              height="41"
            />
            <p className="text-sm md:text-base text-center md:text-left md:ms-4">
              24/7 Support
            </p>
          </div>
          <div className="w-1/2 lg:w-1/5 gap-2 flex flex-col md:flex-row justify-center md:justify-left items-center xl:justify-center xl:border-r last:border-r-0">
            <Image
              title="Easy returns"
              src=""
              alt="Easy returns"
              width="32"
              height="41"
            />
            <p className="text-sm md:text-base text-center md:text-left md:ms-4">
              Easy returns
            </p>
          </div>
          <div className="w-1/2 lg:w-1/5 gap-2 flex flex-col md:flex-row justify-center md:justify-left items-center xl:justify-center xl:border-r last:border-r-0">
            <Image
              title="Money-back quarantee"
              src=""
              alt="Money-back quarantee"
              width="32"
              height="41"
            />
            <p className="text-sm md:text-base text-center md:text-left md:ms-4">
              Money-back quarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticBannerAfterBlockSection;
