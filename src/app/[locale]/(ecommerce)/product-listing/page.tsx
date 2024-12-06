"use client";

import React, { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon, CheckIcon } from "@radix-ui/react-icons";
import * as Checkbox from "@radix-ui/react-checkbox";
import ProductListingBreadcrumb from "@/components/ProductListing/ProductListingBreadcrumb";

const listing = () => {
  const [priceRange, setPriceRange] = useState([0, 45]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleValueChange = (value: number[]) => {
    setPriceRange(value);
  };

  const handleOpenFilter = () => {
    setIsFilterOpen(true); // Open the filter
  };

  const handleCloseFilter = () => {
    setIsFilterOpen(false); // Close the filter
  };

  const [isGridView, setIsGridView] = useState(true);
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
  ];
  return (
    <div>
      <ProductListingBreadcrumb />
      <section className="product-list pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <div className="mb-6 xl:mb-10 flex gap-x-3 max-[767px]:border max-[767px]:border-slate-900 max-[767px]:rounded-full max-[767px]:p-3 max-[767px]:justify-center">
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
              Products Page Name
            </h1>
          </div>
          <div className="flex flex-wrap">
            <div
              className={`w-[300px] xl:w-[380px] 2xl:w-[415px] *:border-b *:mb-7 xl:*:mr-10 2xl:*:mr-20 *:pb-5 md:mr-8 max-[767px]:*:px-5 max-[767px]:overflow-x-auto max-[767px]:fixed max-[767px]:transform max-[767px]:top-0 max-[767px]:left-0 max-[767px]:bottom-0 max-[767px]:bg-white max-[767px]:z-[999] max-[767px]:transition-all max-[767px]:duration-300 max-[767px]:ease-in ${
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
              <div>
                <h3 className="hidden md:block md:text-lg lg:text-2xl font-medium mb-3">
                  Now Shopping by
                </h3>
                <div className="flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-2 px-2 py-1 bg-lightbg border rounded-md">
                    <p className="text-sm">
                      <span className="font-semibold">Price:</span> $20 — $940
                    </p>
                    <button title="Remove" className="leading-5 mt-1">
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                  <div className="inline-flex items-center gap-2 px-2 py-1 bg-lightbg border rounded-md">
                    <p className="text-sm">
                      <span className="font-semibold">Price:</span> $20 — $940
                    </p>
                    <button title="Remove" className="leading-5 mt-1">
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                  <div className="inline-flex items-center gap-2 px-2 py-1 bg-lightbg border rounded-md">
                    <p className="text-sm">
                      <span className="font-semibold">Discount:</span> 50% and
                      above
                    </p>
                    <button title="Remove" className="leading-5 mt-1">
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                </div>
                <button
                  title="Clear All"
                  className="text-primary font-bold uppercase mt-5 md:mt-7 underline underline-offset-4 hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Clear All
                </button>
              </div>
              <div>
                <h3 className="md:text-xl font-medium mb-4">
                  Trending Categories
                </h3>
                <Accordion.Root
                  className="w-full"
                  type="single"
                  defaultValue="item-1"
                  collapsible
                >
                  <Accordion.Item value="item-1" className="overflow-hidden">
                    <Accordion.Header className="flex items-center mb-3">
                      <div className="flex items-center">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Visiting Cards"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                      </div>
                      <Accordion.Trigger className="group flex items-center justify-between w-full md:text-lg ms-1.5">
                        Visiting Cards (40)
                        <ChevronDownIcon
                          className="w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                          aria-hidden
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="ps-3 overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      {/* Nested Accordion */}
                      <Accordion.Root
                        className="w-full"
                        type="single"
                        defaultValue="nested-item-1"
                        collapsible
                      >
                        <Accordion.Item
                          value="nested-item-1"
                          className="overflow-hidden"
                        >
                          <Accordion.Header className="flex items-center mb-3">
                            <div className="flex items-center">
                              <Checkbox.Root
                                className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                                defaultChecked
                                id="c1"
                                title="Visiting Cards"
                              >
                                <Checkbox.Indicator>
                                  <CheckIcon />
                                </Checkbox.Indicator>
                              </Checkbox.Root>
                            </div>
                            <Accordion.Trigger className="group flex items-center justify-between w-full md:text-lg ms-1.5">
                              Standard Visiting Cards (10)
                              <ChevronDownIcon
                                className="w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                                aria-hidden
                              />
                            </Accordion.Trigger>
                          </Accordion.Header>
                          <Accordion.Content className="ps-3 overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                            <Accordion.Root
                              className="w-full"
                              type="single"
                              defaultValue="nested-item-1"
                              collapsible
                            >
                              <Accordion.Item
                                value="nested-item-1"
                                className="overflow-hidden"
                              >
                                <Accordion.Header className="flex items-center mb-3">
                                  <div className="flex items-center">
                                    <Checkbox.Root
                                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                                      defaultChecked
                                      id="c1"
                                      title="Visiting Cards"
                                    >
                                      <Checkbox.Indicator>
                                        <CheckIcon />
                                      </Checkbox.Indicator>
                                    </Checkbox.Root>
                                  </div>
                                  <Accordion.Trigger className="group flex items-center justify-between w-full md:text-lg ms-1.5">
                                    Standard Visiting Cards 1.1 (10)
                                    <ChevronDownIcon
                                      className="w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                                      aria-hidden
                                    />
                                  </Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="ps-3 overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                                  <div className="flex items-center mb-3">
                                    <Checkbox.Root
                                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                                      defaultChecked
                                      id="c1"
                                      title="Show Password"
                                    >
                                      <Checkbox.Indicator>
                                        <CheckIcon />
                                      </Checkbox.Indicator>
                                    </Checkbox.Root>
                                    <label
                                      className="pl-2 leading-none cursor-pointer lg:text-lg"
                                      htmlFor="c1"
                                    >
                                      Card
                                    </label>
                                  </div>
                                  <div className="flex items-center mb-3">
                                    <Checkbox.Root
                                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                                      defaultChecked
                                      id="c1"
                                      title="Show Password"
                                    >
                                      <Checkbox.Indicator>
                                        <CheckIcon />
                                      </Checkbox.Indicator>
                                    </Checkbox.Root>
                                    <label
                                      className="pl-2 leading-none cursor-pointer lg:text-lg"
                                      htmlFor="c1"
                                    >
                                      Card 2
                                    </label>
                                  </div>
                                </Accordion.Content>
                              </Accordion.Item>
                            </Accordion.Root>
                          </Accordion.Content>
                        </Accordion.Item>
                      </Accordion.Root>
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="item-2" className="overflow-hidden">
                    <Accordion.Header className="flex items-center mb-3">
                      <div className="flex items-center">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Visiting Cards"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                      </div>
                      <Accordion.Trigger className="group flex items-center justify-between w-full md:text-lg ms-1.5">
                        Clothing & Bags (30)
                        <ChevronDownIcon
                          className="w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                          aria-hidden
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="ps-3 overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          Polo T-shirts (10)
                        </label>
                      </div>
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          T-shirts (10)
                        </label>
                      </div>
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          Dress Shirts (10)
                        </label>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="item-3" className="overflow-hidden">
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          Polo T-shirts (10)
                        </label>
                      </div>
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          T-shirts (10)
                        </label>
                      </div>
                      <div className="flex items-center mb-3">
                        <Checkbox.Root
                          className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                          defaultChecked
                          id="c1"
                          title="Show Password"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                          className="pl-2 leading-none cursor-pointer lg:text-lg"
                          htmlFor="c1"
                        >
                          Dress Shirts (10)
                        </label>
                      </div>
                    </Accordion.Content>
                    <Accordion.Header>
                      <Accordion.Trigger className="w-full text-left ps-4 md:text-lg ms-1.5 text-primary font-bold underline underline-offset-2 uppercase">
                        + 20 More
                      </Accordion.Trigger>
                    </Accordion.Header>
                  </Accordion.Item>
                </Accordion.Root>
              </div>
              <div>
                <h3 className="md:text-xl font-medium mb-4">Price:</h3>
                <Slider.Root
                  className="relative flex items-center w-full h-0.5 bg-slate-300 rounded"
                  value={priceRange}
                  onValueChange={handleValueChange}
                  min={0}
                  max={100}
                  step={1}
                  aria-label="Price Range"
                >
                  <Slider.Track className="relative w-full h-0.5 bg-slate-300 rounded">
                    <Slider.Range className="absolute h-full bg-primary rounded" />
                  </Slider.Track>

                  <Slider.Thumb
                    className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light"
                    aria-label="Minimum price"
                  />
                  <Slider.Thumb
                    className="block w-4 h-4 bg-white border-2 border-primary rounded-full shadow-md focus:outline-none focus:ring focus:ring-primary-light"
                    aria-label="Maximum price"
                  />
                </Slider.Root>
                <div className="flex gap-x-1  *:!text-lightgray *:md:text-lg mt-6">
                  <span>${priceRange[0]}</span>
                  <span>-</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
              <div>
                <h3 className="md:text-xl font-medium mb-4">Color</h3>
                <div className="flex gap-x-1.5">
                  <label aria-label="Red" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-red-800 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Yellow" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-yellow-400 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Lime" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-lime-300 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Indigo" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <span className="rounded-full w-9 h-9 min-w-9 bg-indigo-700 block"></span>
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                  <label aria-label="Orange" className="inline-block relative">
                    <input type="radio" name="colors" className="hidden peer" />
                    <div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
                      <Image
                        className="object-cover rounded-full w-9 h-9 min-w-9"
                        src="/images/user.jpg"
                        title="Jack Jennas"
                        alt="Jack Jennas"
                        width="36"
                        height="36"
                      />
                    </div>
                    <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
                  </label>
                </div>
              </div>
              <div>
                <h3 className="md:text-xl font-medium mb-4">Discount:</h3>
                <RadioGroup.Root
                  className="flex flex-col gap-2"
                  defaultValue="option1"
                >
                  <RadioGroup.Item
                    value="option1"
                    title="50% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">50% and above</span>
                  </RadioGroup.Item>

                  <RadioGroup.Item
                    value="option2"
                    title="60% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">60% and above</span>
                  </RadioGroup.Item>

                  <RadioGroup.Item
                    value="option3"
                    title="70% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">70% and above</span>
                  </RadioGroup.Item>
                  <RadioGroup.Item
                    value="option4"
                    title="80% and above"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">80% and above</span>
                  </RadioGroup.Item>
                </RadioGroup.Root>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between mb-7">
                <div className="flex items-center md:w-1/2">
                  <div className="flex items-center gap-x-2">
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
                  <p className="text-lightgray leading-6 border-l ps-3 ms-3 hidden lg:block">
                    Showing 1–9 of 23 results
                  </p>
                </div>
                <div className="md:w-1/2 flex lg:justify-end">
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
                        <div className="absolute top-3 right-3 xl:right-0 xl:opacity-0 transition-all duration-300 ease-in xl:group-hover:right-3 xl:group-hover:opacity-100 group/wishlist">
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

                      <div className="absolute top-3 right-3 transition-all duration-300 ease-in group/wishlist">
                        <button
                          title="Add to wishlist"
                          className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                        >
                          <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                        </button>
                      </div>
                    </div>
                    <div className="mt-5 lg:mt-0 lg:ps-7 w-full lg:flex-1">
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
                        Our online printing services are intended to help you
                        find high quality customised products you need -
                        visiting cards, personalized clothing, gifting products,
                        and much more. Our online printing services are intended
                        to help you find high quality customised products you
                        need - visiting cards, personalized clothing, gifting
                        products, and much more.
                      </p>
                      <button
                        title="Shop Now"
                        className="btn-common btn-primary text-nowrap mt-7"
                      >
                        <span>Shop Now</span>
                        <i className="fa-solid fa-plus ms-2 text-sm"></i>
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
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-5 md:pb-8 xl:pb-[50px]">
            Frequently Asked Questions
          </h2>
          <Accordion.Root
            className="w-full"
            type="single"
            defaultValue="item-1"
            collapsible
          >
            <Accordion.Item
              value="item-1"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item
              value="item-2"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item
              value="item-3"
              className="overflow-hidden border-b first:border-t"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex items-center text-left justify-between w-full font-medium md:text-lg py-2.5 ">
                  Can banner stands be used outdoors?
                  <ChevronDownIcon
                    className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                <div className="pb-3">
                  Curabitur nisi. Phasellus blandit leo ut odio. Donec posuere
                  vulputate arcu. Donec mi odio, faucibus at, scelerisque quis,
                  convallis in,
                </div>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </div>
      <section className="">
        <div className="container">
          <div className="mb-4 xl:mb-8 flex items-center justify-between">
            <h5 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium  text-center">
              Blogs
            </h5>
            <button
              title="Proceed To Checkout"
              className="btn btn-primary uppercase bg-transparent !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            >
              <span>View All Blogs</span>
              <i className="fa fa-chevron-right ml-4 text-[12px]"></i>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div className="">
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
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
                </p>
                <button
                  title="READ More"
                  className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Read More
                </button>
              </a>
            </div>
            <div className="">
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
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
                </p>
                <button
                  title="READ More"
                  className="text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  Read More
                </button>
              </a>
            </div>
            <div className="">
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
                  10 Creative Ways to Use Custom Inflatables for Impactful
                  Marketing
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
        </div>
      </section>
    </div>
  );
};

export default listing;
