import Image from "next/image";
import Link from "next/link";
import React from "react";

const StaticAMBanner = () => {
  return (
    <div
      className="flex flex-col justify-center bg-cover banner-content bg-no-repeat relative !h-auto"
      style={{
        background:
          "radial-gradient(ellipse at top center, rgba(173, 216, 230, 0.6) 0%, transparent 50%), radial-gradient(ellipse at right center, rgba(255, 182, 193, 0.3) 0%, transparent 60%), radial-gradient(ellipse at bottom left, rgba(255, 250, 205, 0.8) 0%, transparent 50%), linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 250, 205, 0.3) 30%, rgba(173, 216, 230, 0.2) 50%, rgba(255, 182, 193, 0.2) 100%)",
      }}
    >
      <div className="container mx-auto">
        <div className="flex flex-col-reverse lg:flex-row lg:gap-14 xl:gap-20 items-center">
          <div className="banner-left lg:py-[70px] py-[40px] text-left lg:max-w-[49%] lg:flex-1 max-w-[100%]">
            <span
              className="banner_tag uppercase text-xs text-white md:text-sm font-bold inline-block  px-3 md:px-4 py-1 tracking-widest  leading-tight mb-0 rounded-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(to right, #FEB37A 20%, #FF8161 100%)",
              }}
            >
              special offer
            </span>
            <h1 className="text-2xl xl:text-4xl 2xl:text-6xl 2xl:leading-snug 4xl:text-[64px] 4xl:leading-tight font-bold mb-4">
              Discover Unique Art from Independent Creators.
            </h1>
            <p className="text-base lg:text-lg xl:text-[22px] leading-snug mb-5 lg:mb-8 font-light text-[#3D3D3D] max-w-xl">
              Up to 40% off everything, including new iPhone 17 cases. Discover
              & support new independent art now.
            </p>
            <div className="flex gap-5">
              <Link
                className="btn-common btn-secondary transition-all duration-300 ease-in w-fit block leading-8 lg:leading-loose lg:inline-block"
                title="Shop Now"
                href="/"
              >
                {" "}
                <span className="">Shop Now</span>{" "}
              </Link>
              <Link
                className="btn-common btn-primary transition-all duration-300 ease-in w-fit block leading-8 lg:leading-loose lg:inline-block"
                title="View Collection"
                href="/"
              >
                {" "}
                <span className="">View Collection</span>{" "}
              </Link>
            </div>
          </div>
          <div className="banner-right pt-[30px] lg:pt-[0px] lg:max-w-[51%] lg:flex-1 max-w-[100%]">
            <Image
              src=""
              alt="Banner Image"
              width="580"
              height="540"
              className=" m-auto w-full h-[180px] md:h-[300px] lg:h-[560px] object-scale-down"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticAMBanner;
