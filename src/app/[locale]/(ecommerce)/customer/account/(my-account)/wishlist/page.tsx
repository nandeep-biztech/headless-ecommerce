"use client";
import Image from "next/image";
import React, { useState } from "react";

const MyAccountWishlist = () => {
  const [isGridView, setIsGridView] = useState(true);
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex justify-between flex-wrap max-[767px]:relative">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
          My Wishlist
        </h3>
        <div className="flex items-center justify-end">
          <div className="flex flex-wrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0">
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
            >
              <i className="fa-solid fa-share-nodes me-2"></i>
              <span>share wishlist</span>
            </button>
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
            >
              <i className="fa-solid fa-plus me-2"></i>
              <span>add all to cart</span>
            </button>
          </div>
          <div className="flex items-center gap-x-2 ms-3 ps-3 md:border-l max-[767px]:absolute max-[767px]:top-0 max-[767px]:right-0">
            <button title="Grid View" onClick={() => setIsGridView(true)}>
              <div className="flex gap-x-[2.5px] overflow-hidden w-5">
                <i
                  className={`fa-solid fa-grip-vertical text-lg ${
                    isGridView ? "text-slate-900" : "text-lightgray"
                  }`}
                ></i>
                <i
                  className={`fa-solid fa-grip-vertical text-lg ${
                    isGridView ? "text-slate-900" : "text-lightgray"
                  }`}
                ></i>
              </div>
            </button>
            <button title="List View" onClick={() => setIsGridView(false)}>
              <i
                className={`fa-solid fa-list-ul text-lg ${
                  !isGridView ? "text-slate-900" : "text-lightgray"
                }`}
              ></i>
            </button>
          </div>
        </div>
      </div>
      {isGridView ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <div>
            <div className="mb-4 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
              <div className="h-[215px]">
                <Image
                  className="object-contain text-center w-full h-full transition-all duration-500 ease-in group-hover:scale-110"
                  src="/images/product-1.png"
                  title="Rectangle Flags"
                  alt="Rectangle Flags"
                  width="200"
                  height="200"
                />
              </div>
              <button
                title="Shop Now"
                className="btn-common btn-primary !absolute bottom-4 xl:bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in xl:opacity-0 xl:group-hover:bottom-4 xl:group-hover:opacity-100"
              >
                <span>Shop Now</span>
                <i className="fa-solid fa-plus ms-2 text-sm"></i>
              </button>
              <div className="absolute top-3 right-3 xl:right-0 xl:opacity-0 transition-all duration-300 ease-in xl:group-hover:right-3 xl:group-hover:opacity-100">
                <button
                  title="Add to wishlist"
                  className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                >
                  <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                </button>
              </div>
            </div>
            <div className="product-details text-center">
              <h2>
                <a
                  href="/home"
                  className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                  title="Rectangle"
                >
                  Rectangle Flags
                </a>
              </h2>
              <p className="price leading-8">
                <span className="text-base text-lightgray me-2 line-through">
                  $55.55
                </span>
                <span className="4xl:text-lg font-bold">$45.90</span>
              </p>
            </div>
          </div>
          <div>
            <div className="mb-4 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
              <div className="h-[215px]">
                <Image
                  className="object-contain text-center w-full h-full transition-all duration-500 ease-in group-hover:scale-110"
                  src="/images/product-2.png"
                  title="Rectangle Flags"
                  alt="Rectangle Flags"
                  width="200"
                  height="200"
                />
              </div>
              <button
                title="Shop Now"
                className="btn-common btn-primary !absolute bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in opacity-0 group-hover:bottom-4 group-hover:opacity-100"
              >
                <span>Shop Now</span>
                <i className="fa-solid fa-plus ms-2 text-sm"></i>
              </button>
              <div className="absolute top-3 right-0 opacity-0 transition-all duration-300 ease-in group-hover:right-3 group-hover:opacity-100 group/wishlist">
                <button
                  title="Add to wishlist"
                  className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                >
                  <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                </button>
              </div>
            </div>
            <div className="product-details text-center">
              <h2>
                <a
                  href="/home"
                  className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                  title="Rectangle"
                >
                  Rectangle Flags
                </a>
              </h2>
              <p className="price leading-8">
                <span className="text-base text-lightgray me-2 line-through">
                  $55.55
                </span>
                <span className="4xl:text-lg font-bold">$45.90</span>
              </p>
            </div>
          </div>
          <div>
            <div className="mb-4 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
              <div className="h-[215px]">
                <Image
                  className="object-contain text-center w-full h-full transition-all duration-500 ease-in group-hover:scale-110"
                  src="/images/product-3.png"
                  title="Rectangle Flags"
                  alt="Rectangle Flags"
                  width="200"
                  height="200"
                />
              </div>
              <button
                title="Shop Now"
                className="btn-common btn-primary !absolute bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in opacity-0 group-hover:bottom-4 group-hover:opacity-100"
              >
                <span>Shop Now</span>
                <i className="fa-solid fa-plus ms-2 text-sm"></i>
              </button>
              <div className="absolute top-3 right-0 opacity-0 transition-all duration-300 ease-in group-hover:right-3 group-hover:opacity-100 group/wishlist">
                <button
                  title="Add to wishlist"
                  className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                >
                  <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                </button>
              </div>
            </div>
            <div className="product-details text-center">
              <h2>
                <a
                  href="/home"
                  className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                  title="Rectangle"
                >
                  Rectangle Flags
                </a>
              </h2>
              <p className="price leading-8">
                <span className="text-base text-lightgray me-2 line-through">
                  $55.55
                </span>
                <span className="4xl:text-lg font-bold">$45.90</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="*:border-b *:pb-7 *:mb-7">
          <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
            <div className="w-full xl:w-80 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
              <div className="h-[215px]">
                <Image
                  className="object-contain text-center w-full h-full transition-all duration-500 ease-in group-hover:scale-110"
                  src="/images/product-2.png"
                  title="Rectangle Flags"
                  alt="Rectangle Flags"
                  width="200"
                  height="200"
                />
              </div>

              <div className="absolute top-3 right-3 transition-all duration-300 ease-in group/wishlist">
                <button
                  title="Add to wishlist"
                  className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                >
                  <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                </button>
              </div>
            </div>
            <div className="mt-5 xl:mt-0 xl:ps-7 w-full xl:flex-1">
              <h2>
                <a
                  href="/home"
                  className="title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                  title="Rectangle"
                >
                  Rectangle Flags
                </a>
              </h2>
              <p className="price leading-8 mb-4">
                <span className="text-base text-lightgray me-2 line-through">
                  $55.55
                </span>
                <span className="4xl:text-lg font-bold">$45.90</span>
              </p>
              <p className="text-lightgray line-clamp-3">
                Our online printing services are intended to help you find high
                quality customised products you need - visiting cards,
                personalized clothing, gifting products, and much more. Our
                online printing services are intended to help you find high
                quality customised products you need - visiting cards,
                personalized clothing, gifting products, and much more.
              </p>
              <button
                title="Shop Now"
                className="btn-common btn-primary text-nowrap mt-7 transition-all duration-300 ease-in"
              >
                <span>Shop Now</span>
                <i className="fa-solid fa-plus ms-2 text-sm"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAccountWishlist;
