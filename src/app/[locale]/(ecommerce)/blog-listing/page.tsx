"use client";

import React, { useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import Link from "next/link";

const BlogListing = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isGridView, setIsGridView] = useState(true);

  const handleOpenFilter = () => {
    setIsFilterOpen(true);
  };

  const handleCloseFilter = () => {
    setIsFilterOpen(false);
  };
  return (
    <div>
      <section>
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 justify-center">
            <button className="md:hidden" onClick={handleOpenFilter}>
              <Image
                src="/images/icons/filter.svg"
                title="filter"
                alt="filter"
                width="18"
                height="12"
              />
            </button>
            <h1 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium">
              Blog Name
            </h1>
          </div>
          <div className="flex flex-wrap">
            <div
              className={`w-[330px] *:border-b *:mb-5 *:pb-8 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
                isFilterOpen
                  ? "max-[767px]:translate-x-0"
                  : "max-[767px]:-translate-x-full"
              }`}
            >
              <div className="flex justify-between items-center md:hidden !py-3">
                <p className="text-lg font-semibold">Filter</p>
                <button onClick={handleCloseFilter}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              <div className="">
                <div className="search-box-wrapper relative w-full mb-8">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Search for Product..."
                    className="w-full h-11 md:h-12 rounded-full border border-black focus:border-primary outline-none pe-4 pl-11 py-2"
                  />
                  <i className="fas fa-search absolute top-3.5 md:top-4 left-5 text-primary"></i>
                </div>
                <div>
                  <h2 className="text-lg md:text-xl md:leading-8 font-medium">
                    Categories
                  </h2>
                  <div className="*:md:text-lg *:md:leading-7 *:block *:w-fit *:mt-4">
                    <Link href="/home">Visiting Cards (40)</Link>
                    <Link href="/home">Visiting Cards (40)</Link>
                    <Link href="/home">Visiting Cards (40)</Link>
                    <Link href="/home">Visiting Cards (40)</Link>
                    <Link href="/home">Visiting Cards (40)</Link>
                  </div>
                </div>
              </div>
              <div className="">
                <h2 className="text-lg md:text-xl md:leading-8 font-medium">
                  Recent Posts
                </h2>
                <div className="*:mt-4">
                  <div className="flex">
                    <div className="h-[75px] w-[75px] overflow-hidden rounded-lg">
                      <Image
                        className="object-cover rounded-xl text-center w-full h-full"
                        src="/images/blog-1.jpg"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        width="60"
                        height="60"
                      />
                    </div>
                    <div className="flex-1 ps-2.5">
                      <a
                        className="md:text-lg font-medium mb-1 line-clamp-2"
                        href="/home"
                        title="Why is the topic of new mobility retail"
                      >
                        Why is the topic of new mobility retail the topic of new
                        mobility retail
                      </a>
                      <p className="text-lightgray text-sm leading-5">
                        20 Jan, 2018
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="h-[75px] w-[75px] overflow-hidden rounded-lg">
                      <Image
                        className="object-cover rounded-xl text-center w-full h-full"
                        src="/images/blog-1.jpg"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        width="60"
                        height="60"
                      />
                    </div>
                    <div className="flex-1 ps-2.5">
                      <a
                        className="md:text-lg font-medium mb-1 line-clamp-2"
                        href="/home"
                        title="Why is the topic of new mobility retail"
                      >
                        Why is the topic of new mobility retail the topic of new
                        mobility retail
                      </a>
                      <p className="text-lightgray text-sm leading-5">
                        20 Jan, 2018
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="h-[75px] w-[75px] overflow-hidden rounded-lg">
                      <Image
                        className="object-cover rounded-xl text-center w-full h-full"
                        src="/images/blog-1.jpg"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        width="60"
                        height="60"
                      />
                    </div>
                    <div className="flex-1 ps-2.5">
                      <a
                        className="md:text-lg font-medium mb-1 line-clamp-2"
                        href="/home"
                        title="Why is the topic of new mobility retail"
                      >
                        Why is the topic of new mobility retail the topic of new
                        mobility retail
                      </a>
                      <p className="text-lightgray text-sm leading-5">
                        20 Jan, 2018
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="h-[75px] w-[75px] overflow-hidden rounded-lg">
                      <Image
                        className="object-cover rounded-xl text-center w-full h-full"
                        src="/images/blog-1.jpg"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                        width="60"
                        height="60"
                      />
                    </div>
                    <div className="flex-1 ps-2.5">
                      <a
                        className="md:text-lg font-medium mb-1 line-clamp-2"
                        href="/home"
                        title="Why is the topic of new mobility retail"
                      >
                        Why is the topic of new mobility retail the topic of new
                        mobility retail
                      </a>
                      <p className="text-lightgray text-sm leading-5">
                        20 Jan, 2018
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                <div>
                  <h2 className="text-lg md:text-xl md:leading-8 font-medium">
                    Archive
                  </h2>
                  <div className="*:md:text-lg *:md:leading-7 *:block *:w-fit *:mt-4">
                    <Link href="/home">April 2024</Link>
                    <Link href="/home">May 2024</Link>
                    <Link href="/home">June 2024</Link>
                    <Link href="/home">July 2024</Link>
                    <Link href="/home">August 2024</Link>
                  </div>
                </div>
              </div>
              <div className="">
                <div>
                  <h2 className="text-lg md:text-xl md:leading-8 font-medium mb-4">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2.5 *:text-sm *:leading-6 *:block *:w-fit *:border *:text-lightgray *:rounded-md *:px-2.5 *:py-0.5">
                    <p>letterhead</p>
                    <p>Menu</p>
                    <p>Business Card</p>
                    <p>Banner</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap justify-between mb-7">
                <div className="flex items-center w-full lg:w-1/2">
                  <div className="flex items-center gap-x-3">
                    <button
                      title="Grid View"
                      onClick={() => setIsGridView(true)}
                    >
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
                    <button
                      title="List View"
                      onClick={() => setIsGridView(false)}
                    >
                      <i
                        className={`fa-solid fa-list-ul text-lg ${
                          !isGridView ? "text-slate-900" : "text-lightgray"
                        }`}
                      ></i>
                    </button>
                  </div>
                  <p className="text-lightgray leading-6 border-l ps-3 ms-3">
                    Showing 1–9 of 23 results
                  </p>
                </div>
                <div className="w-full lg:w-1/2 mt-2 lg:mt-0 flex lg:justify-end">
                  <DropdownMenu.Root modal={false}>
                    <DropdownMenu.Trigger
                      className="select-dropdown w-52 min-h-9"
                      title="Select value"
                    >
                      <div className="flex justify-between items-center">
                        <p className="text-lightgray text-sm">
                          Default Sorting
                        </p>
                        <i className="text-lightgray fa-solid fa-chevron-down text-[12px]"></i>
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
                        Latest
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="select-dropdown-item"
                        onSelect={() => alert("Settings selected")}
                      >
                        Price: Low to High
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="select-dropdown-item"
                        onSelect={() => alert("Logout selected")}
                      >
                        Price: High to Low
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Root>
                </div>
              </div>
              {isGridView ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <a
                        href="/home"
                        className="block group"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                      >
                        <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                          <Image
                            className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                            src="/images/blog-1.jpg"
                            title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            width="416"
                            height="330"
                          />
                        </div>
                        <p className="text-lightgray text-sm leading-6">
                          Categories: Printing / 20 Jan, 2018
                        </p>
                        <p
                          title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                          className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                        >
                          10 Creative Ways to Use Custom Inflatables for
                          Impactful Marketing
                        </p>
                        <button
                          title="READ More"
                          className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                        >
                          Read More
                        </button>
                      </a>
                    </div>
                    <div>
                      <a
                        href="/home"
                        className="block group"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                      >
                        <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                          <Image
                            className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                            src="/images/blog-3.jpg"
                            title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            width="416"
                            height="330"
                          />
                        </div>
                        <p className="text-lightgray text-sm leading-6">
                          Categories: Printing / 20 Jan, 2018
                        </p>
                        <p
                          title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                          className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                        >
                          10 Creative Ways to Use Custom Inflatables for
                          Impactful Marketing
                        </p>
                        <button
                          title="READ More"
                          className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                        >
                          Read More
                        </button>
                      </a>
                    </div>
                    <div>
                      <a
                        href="/home"
                        className="block group"
                        title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                      >
                        <div className="h-[300px] 3xl:h-[330px]  group overflow-hidden rounded-2xl mb-3">
                          <Image
                            className="object-cover rounded-xl text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                            src="/images/blog-2.jpg"
                            title="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            alt="10 Creative Ways to Use Custom Inflatables for Impactful Marketing"
                            width="416"
                            height="330"
                          />
                        </div>
                        <p className="text-lightgray text-sm leading-6">
                          Categories: Printing / 20 Jan, 2018
                        </p>
                        <p
                          title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                          className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                        >
                          10 Creative Ways to Use Custom Inflatables for
                          Impactful Marketing
                        </p>
                        <button
                          title="READ More"
                          className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                        >
                          Read More
                        </button>
                      </a>
                    </div>
                  </div>
                  <div className="pt-[40px] xl:pt-[54px] 2xl:pt-[70px]">
                    <ul className="flex justify-center gap-x-2">
                      <li>
                        <button
                          title="Prev"
                          className="w-10 h-10 flex justify-center items-center border rounded-md group hover:border-slate-900 transition-all duration-300 ease-in"
                        >
                          <i className="fa-solid fa-chevron-left text-lightgray text-sm transition-all duration-300 ease-in group-hover:text-slate-800"></i>
                        </button>
                      </li>
                      <li>
                        <button
                          title="1"
                          className="w-10 h-10 flex justify-center items-center border rounded-md text-lightgray group hover:border-slate-900 hover:text-slate-900 transition-all duration-300 ease-in"
                        >
                          1
                        </button>
                      </li>
                      <li>
                        <button
                          title="2"
                          className="w-10 h-10 flex justify-center items-center border rounded-md bg-slate-900 text-white"
                        >
                          2
                        </button>
                      </li>
                      <li>
                        <button
                          title="3"
                          className="w-10 h-10 flex justify-center items-center border rounded-md text-lightgray group hover:border-slate-900 hover:text-slate-900 transition-all duration-300 ease-in"
                        >
                          3
                        </button>
                      </li>
                      <li>
                        <button
                          title="Next"
                          className="w-10 h-10 flex justify-center items-center border rounded-md group hover:border-slate-900 transition-all duration-300 ease-in"
                        >
                          <i className="fa-solid fa-chevron-right text-lightgray text-sm"></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
              ) : (
                <div className="*:border-b *:pb-7 *:mb-7">
                  <div className="flex flex-wrap items-center last:border-b-0 last:pb-0 last:mb-0">
                    <div className="w-full lg:w-80 p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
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
                    </div>
                    <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
                      <p className="text-lightgray text-sm leading-6">
                        Categories: Printing / 20 Jan, 2018
                      </p>
                      <p
                        title="10 Creative Ways to Use Custom Inflatables for Impactful
                Marketing"
                        className="line-clamp-2	lg:text-lg lg:leading-7 font-medium mb-2 mt-1 text-slate-900 decoration-transparent hover:underline hover:decoration-slate-900 transition duration-300 ease-in"
                      >
                        10 Creative Ways to Use Custom Inflatables for Impactful
                        Marketing
                      </p>
                      <button
                        title="READ More"
                        className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {isFilterOpen && (
            <div
              className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
                isFilterOpen ? "opacity-60" : "opacity-0"
              }`}
            ></div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogListing;
