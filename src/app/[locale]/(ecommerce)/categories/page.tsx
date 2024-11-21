"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { categoriesData } from "@/app/[locale]/(ecommerce)/categories/data";
import Image from "next/image";

const CategoryListing = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for 3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
            Categories
          </h2>
          <div className="product-slider relative">
            {isLoading ? (
              // Skeleton loader while loading
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="relative cursor-pointer aspect-square"
                  >
                    <div className="flex justify-center h-full">
                      <div className="bg-gray-300 animate-pulse rounded-full w-full h-full"></div>
                    </div>
                    <div className="mt-2 text-center">
                      <div className="bg-gray-300 animate-pulse w-24 h-6 mx-auto rounded-md"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Actual content after loading
              <Swiper
                navigation={true}
                modules={[Navigation]}
                className="mySwiper static"
                spaceBetween={30}
                slidesPerView={2}
                loop={true}
                speed={1800}
                breakpoints={{
                  1024: { slidesPerView: 4 },
                  1200: { slidesPerView: 5 },
                  1600: { slidesPerView: 6 },
                }}
              >
                {categoriesData.map((category) => (
                  <SwiperSlide key={category.id}>
                    <div className="relative cursor-pointer aspect-square group/title">
                      <div className="flex justify-center h-full group">
                        <Image
                          className="object-contain text-center h-full w-full transition duration-500 ease-in group-hover:opacity-70"
                          width="200"
                          height="200"
                          src={category.imageUrl}
                          alt={category.title}
                          title={category.title}
                        />
                      </div>
                      <a
                        title={category.title}
                        href="/listing"
                        className="lg:text-lg 4xl:text-xl lg:leading-8 font-medium mt-2 text-center flex items-center justify-center group"
                      >
                        <span className="block truncate me-1 transition-all duration-300 ease-in group-hover:text-primary group-hover/title:text-primary">
                          {category.title}
                        </span>{" "}
                        <sup className="transition-all duration-300 ease-in group-hover:text-primary group-hover/title:text-primary">
                          {category.count}
                        </sup>
                      </a>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryListing;
