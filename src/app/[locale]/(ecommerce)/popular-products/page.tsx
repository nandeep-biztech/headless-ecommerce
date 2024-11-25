"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { productData } from "./data";
import { Navigation } from "swiper/modules";
import Image from "next/image";

type ProductSliderProps = {
  title: string;
};

const ProductSlider: React.FC<ProductSliderProps> = ({ title }) => {
  return (
    <section className="product-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {title}
        </h2>
        <div className="product-slider relative">
          <Swiper
            navigation={true}
            modules={[Navigation]}
            className="mySwiper static"
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            speed={1800}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 4,
              },
              1400: {
                slidesPerView: 5,
              },
              1800: {
                slidesPerView: 6,
              },
            }}
          >
            {productData.map((product) => (
              <SwiperSlide key={product.id}>
                <div>
                  <div className="mb-4 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition duration-100 ease-in hover:bg-zinc-200">
                    <div className="h-[215px]">
                      <Image
                        className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                        src={product.image}
                        title={product.title}
                        alt={product.title}
                        width="200"
                        height="200"
                      />
                    </div>
                    <button
                      title="Shop Now"
                      className="btn-common btn-primary !absolute bottom-4 xl:bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in xl:opacity-0 xl:group-hover:bottom-4 xl:group-hover:opacity-100"
                    >
                      <span>Shop Now</span>{" "}
                      <i className="fa-solid fa-plus ms-1 text-sm"></i>
                    </button>
                    <div className="absolute top-3 right-3 xl:right-0 xl:opacity-0 transition-all duration-300 ease-in xl:group-hover:right-3 xl:group-hover:opacity-100 group/wishlist">
                      <button
                        title="Add to wishlist"
                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                      >
                        <i className="fa-regular fa-heart text-sm md:text-base transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                      </button>
                    </div>
                    <p
                      className={`${
                        product.badgeText
                          ? "bg-green-600 absolute top-3 left-3 rounded-full text-white text-[12px] font-semibold leading-5 px-2.5 py-0.5"
                          : "hidden"
                      }`}
                    >
                      {product.badgeText}
                    </p>
                  </div>
                  <div className="product-details text-center">
                    <a
                      href="/detail"
                      className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                      title={product.title}
                    >
                      {product.title}
                    </a>
                    <p className="price">
                      <span className="text-base text-lightgray me-2 line-through">
                        {product.originalPrice}
                      </span>
                      <span className="4xl:text-lg font-bold">
                        {product.discountedPrice}
                      </span>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
