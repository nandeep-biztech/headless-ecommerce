"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

const BrandedProduct = () => {
  const brandedProductData = [
    {
      id: 1,
      title: "Nike Mens Court Vision Lo Sneakers",
      price: "$ 80.00",
      originalPrice: "$ 100.00",
      imageUrl: "/images/branded-product-1.png",
      alt: "Nike Mens Court Vision Lo Sneakers",
    },
    {
      id: 2,
      title: "Another Product",
      price: "$ 90.00",
      originalPrice: "$ 110.00",
      imageUrl: "/images/product-6.png",
      alt: "Another Product",
    },
    {
      id: 3,
      title: "Another Product third",
      price: "$ 90.00",
      originalPrice: "$ 110.00",
      imageUrl: "/images/product-5.png",
      alt: "Another Product",
    },
    // Add more products as needed
  ];

  return (
    <section
      className="branded-product py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px] bg-cover bg-no-repeat"
      style={{ backgroundImage: "url(/images/branded-product-bg.png)" }}
    >
      <div className="container container-small">
        <div className="flex flex-wrap justify-between gap-y-10 md:gap-y-0">
          <div className="w-full md:w-[calc(50%-15px)] lg:w-[445px] rounded-lg">
            <div className="relative h-full">
              <Swiper
                pagination={{ clickable: true }}
                modules={[Pagination]}
                slidesPerView={1}
                speed={1800}
                loop={true}
                className="rounded-lg static h-full"
              >
                <SwiperSlide>
                  <div className="flex flex-col justify-between h-full bg-[linear-gradient(180deg,_#FCD138_0%,_#FFDE69_100%)]">
                    <div className="p-8 pb-2 max-w-[370px]">
                      <h3 className="text-2xl xl:text-3xl font-bold xl:leading-[44px] mb-2">
                        Corporate{" "}
                        <span className="block">Branded Stationary</span>
                      </h3>
                      <p className="mb-9 md:leading-7">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      </p>
                    </div>
                    <div className="h-[215px] md:h-[300px]">
                      <Image
                        className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                        src="/images/branded-product-left.png"
                        title="Corporate Branded Stationary"
                        alt="Corporate Branded Stationary"
                        width="445"
                        height="320"
                      />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="flex flex-col justify-between h-full bg-[linear-gradient(180deg,_#384bfc_0%,_#a9b1ff_100%)]">
                    <div className="p-8 pb-2 max-w-[370px]">
                      <h3 className="text-2xl xl:text-3xl font-bold xl:leading-[44px] mb-2">
                        Corporate{" "}
                        <span className="block">Branded Stationary</span>
                      </h3>
                      <p className="mb-9 md:leading-7">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                      </p>
                    </div>
                    <div className="h-[215px] md:h-[300px]">
                      <Image
                        className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                        src="/images/branded-product-left.png"
                        title="Corporate Branded Stationary"
                        alt="Corporate Branded Stationary"
                        width="445"
                        height="320"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
          <div className="w-full md:w-[calc(50%-15px)] lg:w-[calc(100%-445px)] lg:ps-10 xl:ps-16 2xl:ps-24">
            <h4 className="text-center text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 2xl:mb-12">
              Branded Products
            </h4>
            <div className="product-slider relative">
              <Swiper
                navigation={true}
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                speed={1800}
                loop={true}
                className="rounded-lg static"
                breakpoints={{
                  1280: {
                    slidesPerView: 2,
                  },
                }}
              >
                {brandedProductData.map((product) => (
                  <SwiperSlide key={product.id}>
                    <div className="">
                      <div className="py-6 md:py-10 px-8 relative rounded-t-lg bg-white cursor-pointer group">
                        <div className="h-[250px] md:h-[332px]">
                          <Image
                            className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                            src={product.imageUrl}
                            title={product.title}
                            alt={product.alt}
                            width="332"
                            height="332"
                          />
                        </div>
                      </div>
                      <div className="product-details text-center bg-white rounded-b-lg border-t py-2 px-4">
                        <Link
                          href="/home"
                          className="block title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate"
                          title={product.title}
                        >
                          {product.title}
                        </Link>
                        <p className="price">
                          <span className="text-base text-lightgray me-2 line-through">
                            {product.originalPrice}
                          </span>
                          <span className="text-lg font-medium">
                            {product.price}
                          </span>
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandedProduct;
