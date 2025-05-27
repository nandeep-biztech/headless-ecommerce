"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const StaticPromotionalBlocks = () => {
  return (
    <section className="product-offers-section pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-y-6 md:-mx-4 md:gap-y-0">
          <div className="w-full md:w-1/2 md:px-4">
            <div
              title="Promotional Merchandise"
              className="flex justify-center flex-col relative md:h-[450px] rounded-lg overflow-hidden group"
            >
              <div className="flex md:justify-end rounded py-14 px-7 max-[767px]:[border-image:fill_1_linear-gradient(#00000030,_#00000030)]">
                <div className="max-w-64 3xl:max-w-[350px]">
                  <h3 className="text-2xl xl:text-3xl font-bold text-white mb-2 md:!leading-[44px]">
                    Promotional Merchandise
                  </h3>
                  <p className="text-white">
                    Lorem ipsum dolor sit amet, consectetur
                  </p>
                  <h4 className="text-error font-semibold text-3xl xl:text-4xl 2xl:text-6xl 2xl:leading-snug 4xl:text-[72px] 4xl:leading-tight mt-5 mb-1">
                    25%
                  </h4>
                  <p className="text-white mb-1">ALMOST EVERYTHING</p>
                  <Link
                    href="/home"
                    title="Shop Now"
                    className="btn-white leading-loose inline-block"
                  >
                    <span className="">Shop Now</span>
                    <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2 lg:ms-3"></i>
                  </Link>
                </div>
              </div>
              <Image
                className="absolute top-0 bottom-0 h-full object-cover rounded-lg -z-10 transition-all duration-1000 ease-in-out group-hover:scale-[1.15]"
                alt="Product Offer"
                title="Product Offer"
                width="865"
                height="450"
                src="/images/product-offers-section-1.jpg"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 md:px-4">
            <div
              title="Corporate Branded Stationary"
              className="flex justify-center flex-col relative md:h-[450px] rounded-lg overflow-hidden group"
            >
              <div className="flex justify-start rounded py-14 px-7 max-[767px]:[border-image:fill_1_linear-gradient(#00000030,_#00000030)]">
                <div className="max-w-64 3xl:max-w-[350px]">
                  <p className="mb-1 uppercase">Ends Tonight</p>
                  <h4 className="text-error font-semibold text-3xl xl:text-4xl 2xl:text-6xl 2xl:leading-snug 4xl:text-[72px] 4xl:leading-tight mt-1 mb-1">
                    50%
                  </h4>
                  <h3 className="mb-9 text-2xl xl:text-3xl font-bold md:!leading-[44px]">
                    Corporate Branded Stationary
                  </h3>
                  <Link
                    href="/home"
                    title="Shop Now"
                    className="btn-white leading-loose inline-block"
                  >
                    <span className="">Shop Now</span>
                    <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2 lg:ms-3"></i>
                  </Link>
                </div>
              </div>
              <Image
                className="absolute top-0 bottom-0 h-full object-cover rounded-lg -z-10 transition-all duration-1000 ease-in-out group-hover:scale-[1.15]"
                alt="Product Offer"
                title="Product Offer"
                width="865"
                height="450"
                src="/images/product-offers-section-2.jpg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticPromotionalBlocks;
