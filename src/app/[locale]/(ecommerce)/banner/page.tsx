"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import { BannerSlideData } from "./data";

const BannerSliderPage: React.FC = () => {
  return (
    <section className="banner-slider">
      <div className="banner-container">
        <Swiper
          className="swiper banner-slider"
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={2800}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          modules={[Pagination, Autoplay, EffectFade]}
          pagination={{ clickable: true }}
        >
          {BannerSlideData.map((bannerslide) => (
            <SwiperSlide key={bannerslide.id}>
              <div className="flex flex-col justify-center bg-cover h-[calc(100dvh-156px)]  md:h-[610px] bg-no-repeat relative">
                <div className="container mx-auto">
                  <div className="text-left max-w-[750px]">
                    <p className=" bg-white text-primary uppercase text-[12px] md:text-sm font-medium inline-block  px-2 md:px-1 py-0.5 md:py-1 tracking-widest mb-1">
                      Special Offer
                    </p>
                    <h1 className="text-3xl xl:text-4xl 2xl:text-6xl 2xl:leading-snug 4xl:text-[72px] 4xl:leading-tight font-semibold mb-3">
                      {bannerslide.title}
                    </h1>
                    <p className="text-lg xl:text-2xl leading-snug mb-16">
                      {bannerslide.description}
                    </p>
                    <a
                      title="Shop Now"
                      className="btn-common btn-primary transition-all duration-300 ease-in leading-loose inline-block"
                      href="#"
                    >
                      <span>{bannerslide.buttonText}</span>
                      <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2 lg:ms-3"></i>
                    </a>
                  </div>
                </div>
                <Image
                  className="absolute top-0 bottom-0 right-0 left-0 h-full w-full object-cover -z-10"
                  alt="Product Offer"
                  title="Product Offer"
                  width={1920}
                  height={610}
                  src={bannerslide.image}
                  priority
                  fetchPriority="high"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BannerSliderPage;
