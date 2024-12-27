"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import Image from "next/image";
import { productImages } from "@/app/[locale]/(ecommerce)/product-detail/data";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Tabs from "@radix-ui/react-tabs";
import { Swiper as SwiperType } from "swiper/types";

const Detail = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  return (
    <div>
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="flex flex-wrap">
            <div className="w-full xl:w-[640px] 2xl:w-[760px]">
              <div className="product-detail-slider flex flex-col-reverse md:flex-row w-full">
                {/* Main Gallery */}
                <Swiper
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[FreeMode, Navigation, Thumbs, EffectFade]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  className="mySwiper2 w-full md:w-[calc(100%-100px)] h-full md:h-[650px] md:ms-3"
                >
                  {productImages.map((image) => (
                    <SwiperSlide key={image}>
                      <div className="cursor-pointer p-2 rounded-lg bg-graybg h-96 md:h-[650px]">
                        <Image
                          src={image}
                          alt={`Product Image ${
                            productImages.indexOf(image) + 1
                          }`}
                          title={`Product Image ${
                            productImages.indexOf(image) + 1
                          }`}
                          className="object-contain w-full h-full"
                          width="540"
                          height="540"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Thumbnail Navigation */}
                <Swiper
                  onSwiper={(swiper) => setThumbsSwiper(swiper)}
                  spaceBetween={10}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper w-full md:w-[100px] md:h-[650px] -order-1"
                  breakpoints={{
                    768: {
                      slidesPerView: 6,
                      direction: "vertical",
                    },
                  }}
                >
                  {productImages.map((image) => (
                    <SwiperSlide key={image}>
                      <div className="cursor-pointer p-2 rounded-lg bg-graybg h-[100px] mt-4 md:mt-0">
                        <Image
                          src={image}
                          alt={`Thumbnail Image ${
                            productImages.indexOf(image) + 1
                          }`}
                          title={`Thumbnail Image ${
                            productImages.indexOf(image) + 1
                          }`}
                          width="88"
                          height="88"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className="flex-1 mt-10 xl:mt-0 xl:ps-16">
              <h1 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-3">
                Plain T-shirt
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-y-2 md:gap-y-0">
                <div className="max-[767px]:w-full">
                  <p className="bg-green-600 text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-[100px]">
                    In Stock
                  </p>
                </div>
                <div>
                  <p className="text-lightgray md:text-lg">
                    SKU: <span>tshirt-small1104-73228318</span>
                  </p>
                </div>
              </div>
              <p className="mt-4 mb-4 md:mb-7 flex items-center">
                <span className="text-base lg:text-lg xl:text-xl text-lightgray me-2 line-through">
                  $24.50
                </span>
                <span className="text-xl lg:text-2xl 2xl:text-3xl font-bold">
                  $22.50
                </span>
              </p>
              <p className="text-lightgray mb-4 md:mb-7 md:text-lg line-clamp-3">
                Amet minim mollit non deserunt ullamco est sit aliqua amet sint.
                Velit officia consequat duis enim velit mollit. Exercitation
                veniam consequat sunt nostrud amet…
              </p>
              <ul className="*:mb-2 mb-4 md:mb-7">
                <li className="md:text-lg">
                  Buy 10 for <span className="font-semibold">$95.00</span> each
                  and <span className="font-medium">save 4%</span>
                </li>
                <li className="md:text-lg">
                  Buy 10 for <span className="font-semibold">$95.00</span> each
                  and <span className="font-medium">save 4%</span>
                </li>
                <li className="md:text-lg">
                  Buy 10 for <span className="font-semibold">$95.00</span> each
                  and <span className="font-medium">save 4%</span>
                </li>
              </ul>
              <div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
                <h4 className="md:text-lg">Color:</h4>
                <div className="flex gap-x-1.5">
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-red-800 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-yellow-400 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-lime-300 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-indigo-700 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 border-orange-600 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                </div>
              </div>
              <div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
                <h4 className="md:text-lg">Size:</h4>
                <div className="flex gap-x-1.5">
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-md w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white">
                      <span>S</span>
                    </div>
                  </label>
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-md w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white">
                      <span>M</span>
                    </div>
                  </label>
                </div>
              </div>
              <div className="mb-5">
                <DropdownMenu.Root modal={false}>
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="Materials"
                  >
                    Materials
                  </label>
                  <DropdownMenu.Trigger
                    title="Select option"
                    className="select-dropdown w-full"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-lightgray">Please Select</p>
                      <i className="fa-solid fa-chevron-down text-sm"></i>
                    </div>
                  </DropdownMenu.Trigger>

                  <DropdownMenu.Content
                    className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                    align="center"
                    sideOffset={2}
                    style={{ minWidth: "var(--radix-popper-anchor-width)" }}
                  >
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Profile selected")}
                    >
                      Material Item 1
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Settings selected")}
                    >
                      Material Item 2
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Logout selected")}
                    >
                      Material Item 3
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
              </div>
              <div className="bg-lightbg border-t px-4 py-7">
                <div className="flex justify-between mb-7">
                  <div className="flex relative ms-[25px]">
                    <button
                      title="Minus Quantity"
                      className="absolute -left-[22px] lg:-left-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-minus text-primary"></i>
                    </button>
                    <input
                      type="text"
                      className="text-center text-slate-900 w-24 h-11 lg:h-[50px] bg-transparent border-y border-black outline-none px-8"
                    />
                    <button
                      title="Plus Quantity"
                      className="absolute  -right-[22px] lg:-right-[25px] w-11 lg:w-[50px] h-11 lg:h-[50px] border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-plus text-primary"></i>
                    </button>
                  </div>
                  <div>
                    <button
                      title="Add To Cart"
                      className="btn-common btn-primary transition-all duration-300 ease-in uppercase"
                    >
                      <i className="fa-solid fa-cart-shopping me-1 text-sm"></i>{" "}
                      <span>Add To Cart</span>
                    </button>
                  </div>
                </div>
                <div className="flex gap-x-10">
                  <button
                    title="Add To Cart"
                    className="text-lightgray hover:text-primary group transition-all duration-300 ease-in"
                  >
                    <i className="fa-regular fa-heart me-1 text-base text-lightgray group-hover:text-primary transition-all duration-300 ease-in"></i>{" "}
                    Add To Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <Tabs.Root className="w-full" defaultValue="tab3">
            <Tabs.List className="flex border-b mb-5 overflow-x-auto">
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black !ml-0 py-2 mx-5 md:mx-12"
                value="tab1"
                title="Description"
              >
                <h2>Description</h2>
              </Tabs.Trigger>
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                value="tab2"
                title="Additional information"
              >
                <h2>Additional information</h2>
              </Tabs.Trigger>
              <Tabs.Trigger
                className="uppercase text-nowrap font-bold border-b-2 transition-all duration-300 ease-in border-transparent data-[state=active]:border-black py-2 mx-5 md:mx-12 text-center"
                value="tab3"
                title="Reviews"
              >
                <h2>Reviews (5)</h2>
              </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content className="" value="tab1">
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates laudantium maiores magnam id autem
                inventore unde dicta reprehenderit fuga? Illum assumenda iure
                sit a et, autem voluptate iste corporis quis animi odit tempore
                nemo vitae eum excepturi eius voluptatum laborum. Eveniet
                debitis tenetur sed commodi, corporis error ipsa minus at ex
                ipsum labore repellat facilis iusto hic itaque?
              </p>
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates.
              </p>
              <p className="text-lightgray mb-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                eaque, magnam odit molestiae velit rem tenetur dolorum ipsam
                nostrum quasi possimus cumque debitis ducimus, quas soluta
                similique delectus! Hic consequatur, voluptatibus quod a
                necessitatibus quasi! Laborum distinctio molestias dolorum
                quaerat ipsum rem neque enim obcaecati est, repellat animi
                corrupti sed voluptates laudantium maiores magnam id autem
                inventore unde dicta reprehenderit fuga? Illum assumenda iure
                sit a et, autem voluptate iste corporis quis animi odit tempore
                nemo vitae eum excepturi eius voluptatum laborum. Eveniet
                debitis tenetur sed commodi, corporis error ipsa minus at ex
                ipsum labore repellat facilis iusto hic itaque?
              </p>
            </Tabs.Content>
            <Tabs.Content className="" value="tab2">
              <p>Content for Tab 2</p>
            </Tabs.Content>
            <Tabs.Content className="" value="tab3">
              <p className="text-xl 2xl:text-2xl font-semibold mb-6">
                Customer Reviews
              </p>
              <ul>
                <li className="border-b pb-5 mb-5">
                  <p className="md:text-lg font-semibold mb-4">
                    Good Quality Product
                  </p>
                  <div className="flex flex-wrap">
                    <div className="w-full lg:w-[440px]">
                      <div className="flex items-center justify-between mb-1.5 last:mb-0 lg:max-w-60">
                        <p className="md:text-lg text-lightgray">Quality</p>
                        <div className="flex gap-x-1">
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-1.5 last:mb-0 lg:max-w-60">
                        <p className="md:text-lg text-lightgray">Price</p>
                        <div className="flex gap-x-1">
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                          <i className="fa fa-star text-yellow-400 text-sm"></i>
                        </div>
                      </div>
                    </div>
                    <div className="w-full lg:flex-1 lg:ps-7 mt-5 lg:mt-0">
                      <p className="md:text-lg text-lightgray mb-4">
                        Good quality product
                      </p>
                      <div className="flex flex-wrap justify-between items-center">
                        <p className="text-lightgray md:text-lg max-[767px]:w-full gap-y-1 lg:gap-y-0">
                          Reviewed by{" "}
                          <span className="text-slate-900 font-semibold">
                            Felix
                          </span>
                        </p>
                        <p className="text-lightgray md:text-lg max-[767px]:w-full">
                          Posted on{" "}
                          <span className="text-slate-900 font-semibold">
                            7/24/23
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
              <div>
                <p className="text-xl 2xl:text-2xl font-semibold mb-6">
                  You&apos;re reviewing:
                  <span className="font-normal">tshirt-small</span>
                </p>
                <p className="md:text-lg font-semibold mb-4">Your Rating</p>
                <div className="w-full md:max-w-60">
                  <div className="flex items-center justify-between mb-1.5 last:mb-0 ">
                    <p className="md:text-lg text-lightgray">
                      Quality <sup className="text-error">*</sup>
                    </p>
                    <div className="flex gap-x-1">
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-1.5 last:mb-0">
                    <p className="md:text-lg text-lightgray">Price</p>
                    <div className="flex gap-x-1">
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                      <i className="fa fa-star text-yellow-400 text-sm"></i>
                    </div>
                  </div>
                </div>
                <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7 mt-10 lg:mt-14">
                  <div className="col-span-1 md:col-span-1">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="First Name"
                    >
                      First Name <sup className="text-error">*</sup>
                    </label>
                    <input
                      type="text"
                      name="First Name"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-1">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="Summary"
                    >
                      Summary
                    </label>
                    <input
                      type="text"
                      name="Summary"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="md:text-lg mb-1.5 block" htmlFor="Review">
                      Review <sup className="text-error">*</sup>
                    </label>
                    <textarea
                      name="Review"
                      className="w-full h-24 md:h-28 rounded-2xl border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div>
                    <button
                      title="Proceed To Checkout"
                      className="btn btn-primary uppercase w-auto transition-all duration-300 ease-in"
                    >
                      <span>Submit Review</span>
                      <i className="fa-solid fa-chevron-right ms-3 text-sm"></i>
                    </button>
                  </div>
                </form>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </div>
  );
};

export default Detail;
