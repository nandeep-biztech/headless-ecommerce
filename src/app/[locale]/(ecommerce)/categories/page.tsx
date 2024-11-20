"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { categoriesData } from "@/app/[locale]/(ecommerce)/categories/data";
import Image from "next/image";
import { getLocaleDictionary } from "@/utils/dictionaries";

const CategoryListing = async () => {
  // const lDic = await getLocaleDictionary();
  return (
    <div>
      {/* {lDic.products.categoryList} */}
      <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h3 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
            Categories
          </h3>
          <div className="product-slider relative">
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
                  <div className="relative cursor-pointer aspect-square">
                    <div className="flex justify-center h-full">
                      <Image
                        className="object-cover rounded-full text-center h-full w-full"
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
                      <span className="block truncate me-1 transition-all duration-300 ease-in group-hover:text-primary">
                        {category.title}
                      </span>{" "}
                      <sup className="transition-all duration-300 ease-in group-hover:text-primary">
                        {category.count}
                      </sup>
                    </a>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryListing;
