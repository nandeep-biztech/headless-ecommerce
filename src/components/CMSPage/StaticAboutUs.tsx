"use client";

import React from "react";
import Image from "next/image";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";

const StaticAboutUs = () => {
  return (
    <div>
      <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h1 className="text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
            About Our Store
          </h1>
          <p className="text-center text-lightgray md:text-lg mb-4 md:mb-7">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum
            congue dictum volutpat. Pellentesque habitant morbi tristique
            senectus et netus et malesuada fames ac turpis egestas. Etiam nisl
            nisi, feugiat non sollicitudin vitae, pulvinar eget turpis. Quisque
            placerat tellus sagittis metus euismod facilisis. Aliquam at ante
            orci. Vestibulum ante ipsum primis in faucibus orci luctus et
            ultrices posuere cubilia Curae
          </p>
          <Image
            className="rounded-lg mb-4 md:mb-7"
            src="/images/about-us.jpg"
            title="About Our Store"
            alt="About Our Store"
            width="1400"
            height="350"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7 *:border *:rounded-lg *:p-8 *:text-center *:flex *:flex-col *:justify-center hover:*:border-primary *:transition-all *:duration-300 *:ease-in">
            <div>
              <h3 className="text-primary text-xl lg:text-3xl font-medium mb-3">
                50M
              </h3>
              <p className="lg:text-xl lg:leading-8 mb-2 font-medium">
                Goods for Purchase
              </p>
              <p className="text-lightgray text-sm lg:text-lg lg:leading-7">
                Tacite sociosqu litora torquent per conubia class aptent.
              </p>
            </div>
            <div>
              <h3 className="text-primary text-xl lg:text-3xl font-medium mb-3">
                5.5K
              </h3>
              <p className="lg:text-xl lg:leading-8 mb-2 font-medium">
                Contented Client
              </p>
              <p className="text-lightgray text-sm lg:text-lg lg:leading-7">
                Tacite sociosqu litora torquent per conubia class aptent.
              </p>
            </div>
            <div>
              <h3 className="text-primary text-xl lg:text-3xl font-medium mb-3">
                14K
              </h3>
              <p className="lg:text-xl lg:leading-8 mb-2 font-medium">
                Associated Brand
              </p>
              <p className="text-lightgray text-sm lg:text-lg lg:leading-7">
                Tacite sociosqu litora torquent per conubia class aptent.
              </p>
            </div>
            <div>
              <h3 className="text-primary text-xl lg:text-3xl font-medium mb-3">
                128M
              </h3>
              <p className="lg:text-xl lg:leading-8 mb-2 font-medium">
                Expanding Purchasers
              </p>
              <p className="text-lightgray text-sm lg:text-lg lg:leading-7">
                Tacite sociosqu litora torquent per conubia class aptent.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="">
        <div className="container container-small">
          <div className="flex flex-wrap">
            <div className="flex-1  pb-8 xl:pe-7">
              <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
                Our Values
              </h2>
              <p className="text-lightgray md:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Vestibulum congue dictum volutpat. Pellentesque habitant morbi
                tristique senectus et netus et malesuada fames ac turpis
                egestas. Etiam nisl nisi, feugiat non sollicitudin vitae,
                pulvinar eget turpis. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Vestibulum congue dictum volutpat. Pellentesque
                habitant morbi tristique senectus et netus et malesuada fames ac
                turpis egestas. Etiam nisl nisi, feugiat non sollicitudin vitae,
                pulvinar eget turpis.{" "}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 border-t mt-5 pt-4">
                <div className="flex">
                  <div className="w-10">
                    <Image
                      src="/images/feature-1.png"
                      width="40"
                      height="50"
                      title="Best prices & offers"
                      alt="Best prices & offers"
                    />
                  </div>
                  <div className="flex-1 ps-5">
                    <p className="font-medium text-lg md:text-xl mb-2">
                      Best prices & offers
                    </p>
                    <p className="md:text-lg text-lightgray">
                      Tacite sociosqu litora torquent per conubia class aptent.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="w-10">
                    <Image
                      src="/images/feature-1.png"
                      width="40"
                      height="50"
                      title="Best prices & offers"
                      alt="Best prices & offers"
                    />
                  </div>
                  <div className="flex-1 ps-5">
                    <p className="font-medium text-lg md:text-xl mb-2">
                      Vision
                    </p>
                    <p className="md:text-lg text-lightgray">
                      Tacite sociosqu litora torquent per conubia class aptent.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden xl:w-[500px] 2xl:w-[570px] xl:block">
              <div className="xl:h-[500px] 2xl:h-[570px]">
                <Image
                  className="border-8 border-white h-full object-cover"
                  src="/images/our-values.jpg"
                  title="Our Values"
                  alt="Our Values"
                  width="570"
                  height="570"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-900">
        <div className="container container-small">
          <div className="py-16 xl:py-20 2xl:py-24 xl:-mt-[70px]">
            <h2 className="text-white text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
              Our Happy Clients
            </h2>
            <Swiper
              className="swiper"
              slidesPerView={1}
              spaceBetween={30}
              loop={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              speed={2800}
              modules={[Pagination]}
              pagination={{ clickable: true }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
              }}
            >
              <SwiperSlide>
                <div className="border border-gray-400/25 p-7 rounded-lg">
                  <div className="mb-4 md:mb-7 flex justify-between">
                    <h4 className="text-white text-xl lg:text-3xl font-medium">
                      Great Shopping Experience
                    </h4>
                    <Image
                      className=""
                      src="/images/icons/quote.svg"
                      title="About Our Store"
                      alt="About Our Store"
                      width="69"
                      height="39"
                    />
                  </div>
                  <p className="text-white opacity-60 lg:text-xl mb-3 md:mb-5">
                    The best thing about shopping is that one can return the
                    purchase if something does not work the way it should. The
                    best thing about shopping is that one can return the
                    purchase if something does not work the way it should.
                  </p>
                  <p className="text-primary font-medium md:text-lg">
                    - Kristinn Watson
                  </p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="border border-gray-400/25 p-7 rounded-lg">
                  <div className="mb-4 md:mb-7 flex justify-between">
                    <h4 className="text-white text-xl lg:text-3xl font-medium">
                      Great Shopping Experience
                    </h4>
                    <Image
                      className=""
                      src="/images/icons/quote.svg"
                      title="About Our Store"
                      alt="About Our Store"
                      width="69"
                      height="39"
                    />
                  </div>
                  <p className="text-white opacity-60 lg:text-xl mb-3 md:mb-5">
                    The best thing about shopping is that one can return the
                    purchase if something does not work the way it should. The
                    best thing about shopping is that one can return the
                    purchase if something does not work the way it should.
                  </p>
                  <p className="text-primary font-medium md:text-lg">
                    - Kristinn Watson
                  </p>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
      <section className="bg-lightbg py-[40px] xl:py-[54px] 2xl:py-[70px] mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <div className="container container-small">
          <h2 className="text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-9">
            Company Partners
          </h2>
          <Swiper
            className="swiper"
            slidesPerView={2}
            spaceBetween={30}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={2800}
            modules={[Autoplay]}
            breakpoints={{
              768: {
                slidesPerView: 4,
              },
              1024: {
                slidesPerView: 5,
              },
              1200: {
                slidesPerView: 6,
              },
              1400: {
                slidesPerView: 7,
              },
            }}
          >
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className=""
                src="/images/company-1.png"
                title="Company"
                alt="Company"
                width="74"
                height="80"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      <section>
        <div className="container container-small">
          <h2 className="text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            <div className="">
              <div className="h-[360px] relative group">
                <Image
                  className="h-full object-cover rounded-lg"
                  src="/images/team-1.jpg"
                  title="Kristinn Watson"
                  alt="Kristinn Watson"
                  width="328"
                  height="360"
                />
                <div className="flex gap-x-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                  <Link
                    href="/home"
                    className="w-11 h-11 bg-slate-900 rounded-full flex justify-center items-center hover:bg-blue-600 lg:opacity-0 translate-y-3 group-hover:translate-y-0 group-hover:opacity-100 delay-[0ms]"
                  >
                    <i className="fa-brands fa-facebook-f text-white text-lg"></i>
                  </Link>
                  <Link
                    href="/home"
                    className="w-11 h-11 bg-slate-900 rounded-full flex justify-center items-center hover:bg-sky-500 lg:opacity-0 translate-y-3 group-hover:translate-y-0 group-hover:opacity-100 delay-[50ms]"
                  >
                    <i className="fa-brands fa-twitter text-white text-lg"></i>
                  </Link>
                  <Link
                    href="/home"
                    className="w-11 h-11 bg-slate-900 rounded-full flex justify-center items-center hover:bg-sky-600 lg:opacity-0 translate-y-3 group-hover:translate-y-0 group-hover:opacity-100 delay-[100ms]"
                  >
                    <i className="fa-brands fa-linkedin-in text-white text-lg"></i>
                  </Link>
                </div>
              </div>

              <p className="md:text-lg font-medium text-center mt-3">
                Kristinn Watson
              </p>
              <p className="text-lightgray font-light text-center">
                CEO/Founder
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StaticAboutUs;
