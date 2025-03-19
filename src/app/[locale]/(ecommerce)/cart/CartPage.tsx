"use client";

import React from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { ChevronDownIcon } from "@radix-ui/react-icons";

const Cart = () => {
  return (
    <div>
      <section className="">
        <div className="container container-small">
          <h1 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            Shopping Cart
          </h1>
          <div className="flex flex-wrap">
            <div className="flex-1">
              <table className="table-auto w-full">
                <thead className="max-[1023px]:hidden">
                  <tr>
                    <th className="w-3/5 border-b-[3px] py-2 leading-7">
                      <h2 className="uppercase font-bold text-left">item</h2>
                    </th>
                    <th className="border-b-[3px] py-2 leading-7">
                      <h2 className="uppercase font-bold text-left">Price</h2>
                    </th>
                    <th className="border-b-[3px] py-2 leading-7">
                      <h2 className="uppercase font-bold text-left">
                        quantity
                      </h2>
                    </th>
                    <th className="border-b-[3px] py-2 leading-7">
                      <h2 className="uppercase font-bold text-left">
                        subtotal
                      </h2>
                    </th>
                  </tr>
                </thead>
                <tbody className="max-[1023px]:flex max-[1023px]:flex-wrap ">
                  <tr className="w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0">
                    <td className="lg:w-3/5 lg:py-7 lg:border-b">
                      <div className="flex flex-wrap lg:items-start">
                        <div className="w-full lg:w-[120px] p-3 md:mr-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                          <div className="h-44 lg:h-24">
                            <Image
                              className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                              src="/images/product-6.png"
                              title="Rectangle Flags"
                              alt="Rectangle Flags"
                              width="100"
                              height="100"
                            />
                          </div>
                        </div>
                        <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                          <div>
                            <a
                              href="/home"
                              className="title line-clamp-1 text-lg xl:text-xl mb-1 w-fit"
                              title="Rectangle"
                            >
                              Rectangle Flags 2
                            </a>
                            <div className="flex flex-wrap gap-1 mb-1.5">
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                Black
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                M
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                220GSM
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                Gray
                              </p>
                            </div>
                            <div className="flex flex-wrap mb-1.5 *:border-r *:mr-1 *:pe-1 gap-y-1">
                              <p className="text-sm leading-4 last:border-r-0">
                                <span className="font-semibold me-0.5">
                                  Gift Pack:
                                </span>
                                Yes
                              </p>
                              <p className="text-sm leading-4 last:border-r-0">
                                <span className="font-semibold me-0.5">
                                  Printing:
                                </span>
                                DTG
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-x-5 absolute bottom-6 lg:relative lg:bottom-auto">
                            <button
                              title="Edit"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-solid fa-pencil text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Edit
                              </span>
                            </button>
                            <button
                              title="Delete"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-solid fa-trash-can text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Delete
                              </span>
                            </button>
                            <button
                              title="Move to Wishist"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-regular fa-heart text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Move to Wishlist
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <p className="text-lightgray lg:text-lg font-medium">
                        <span className="text-lightgray lg:hidden">Price:</span>
                        $20.33
                      </p>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <div className="my-1.5 lg:my-0">
                        <div className="inline-flex relative ms-5 me-5">
                          <button
                            title="Minus Quantity"
                            className="absolute -left-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                          >
                            <i className="fa-solid fa-minus text-primary"></i>
                          </button>
                          <input
                            type="text"
                            placeholder="1"
                            className="text-center text-slate-900 w-20 h-10 bg-transparent border-y border-black outline-none px-6 rounded-none"
                          />
                          <button
                            title="Plus Quantity"
                            className="absolute -right-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                          >
                            <i className="fa-solid fa-plus text-primary"></i>
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <p className="text-lg font-medium">
                        <span className="lg:hidden">Sub Total:</span> $20.33
                      </p>
                    </td>
                  </tr>
                  <tr className="w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0">
                    <td className="lg:w-3/5 lg:py-7 lg:border-b">
                      <div className="flex flex-wrap lg:items-start">
                        <div className="w-full lg:w-[120px] p-3 md:mr-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                          <div className="h-44 lg:h-24">
                            <Image
                              className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                              src="/images/product-6.png"
                              title="Rectangle Flags"
                              alt="Rectangle Flags"
                              width="100"
                              height="100"
                            />
                          </div>
                        </div>
                        <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                          <div>
                            <a
                              href="/home"
                              className="title line-clamp-1 text-lg xl:text-xl mb-1 w-fit"
                              title="Rectangle"
                            >
                              Rectangle Flags Rectangle Flags Rectangle
                              FlagsRectangle Flags Rectangle Flags
                            </a>
                            <div className="flex flex-wrap gap-1 mb-1.5">
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                Black&White&Red&Blue
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                M
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                220GSM
                              </p>
                              <p className="text-sm border rounded-md bg-lightbg leading-6 px-2">
                                GrayGrayGrayGray
                              </p>
                            </div>
                            <div className="flex flex-wrap mb-1.5 *:border-r *:mr-1 *:pe-1 gap-y-1">
                              <p className="text-sm leading-4 last:border-r-0">
                                <span className="font-semibold me-0.5">
                                  Gift Pack:
                                </span>
                                Yes
                              </p>
                              <p className="text-sm leading-4 last:border-r-0">
                                <span className="font-semibold me-0.5">
                                  Printing:
                                </span>
                                DTG
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-x-5 absolute bottom-6 lg:relative lg:bottom-auto">
                            <button
                              title="Edit"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-solid fa-pencil text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Edit
                              </span>
                            </button>
                            <button
                              title="Delete"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-solid fa-trash-can text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Delete
                              </span>
                            </button>
                            <button
                              title="Move to Wishist"
                              className="*:text-primary flex items-center gap-x-1.5 group"
                            >
                              <i className="fa-regular fa-heart text-sm mt-px"></i>
                              <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                                Move to Wishlist
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <p className="text-lightgray lg:text-lg font-medium">
                        <span className="text-lightgray lg:hidden">Price:</span>
                        $9284.30
                      </p>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <div className="my-1.5 lg:my-0">
                        <div className="inline-flex relative ms-5 me-5">
                          <button
                            title="Minus Quantity"
                            className="absolute -left-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                          >
                            <i className="fa-solid fa-minus text-primary"></i>
                          </button>
                          <input
                            type="text"
                            placeholder="1"
                            className="text-center text-slate-900 w-20 h-10 bg-transparent border-y border-black outline-none px-6 rounded-none"
                          />
                          <button
                            title="Plus Quantity"
                            className="absolute -right-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                          >
                            <i className="fa-solid fa-plus text-primary"></i>
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="lg:py-7 lg:border-b">
                      <p className="text-lg font-medium">
                        <span className="lg:hidden">Sub Total:</span> $20.33
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
              {/* Cart Action Button */}
              <div className="flex flex-wrap justify-between mt-5 max-[767px]:gap-y-2">
                <div className="max-[767px]:w-full">
                  <button
                    title="Continue Shopping"
                    className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <i className="fa fa-chevron-left mr-2 text-sm"></i>
                    <span>continue shopping</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2">
                  <button
                    title="Clear Shopping Cart"
                    className="w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <span>clear shopping cart</span>
                  </button>
                  <button
                    title="Update Shopping Cart"
                    className="w-full md:w-auto !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                  >
                    <i className="fa fa-refresh mr-2 text-sm"></i>
                    <span>update shopping cart</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
              <div className="bg-lightbg p-5 rounded-lg">
                <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                  Summary
                </h2>
                <Accordion.Root
                  className="w-full"
                  type="single"
                  defaultValue="item-1"
                  collapsible
                >
                  <Accordion.Item
                    value="item-1"
                    className="border-b pb-5 mb-5 overflow-hidden"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger
                        title="Estimate Shipping and Tax"
                        className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
                      >
                        <h3>Estimate Shipping and Tax</h3>
                        <ChevronDownIcon
                          className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                          aria-hidden
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      <p className="text-lightgray mb-4 pt-4">
                        Enter your destination to get a shipping estimate.
                      </p>
                      <div className="mb-4">
                        <DropdownMenu.Root modal={false}>
                          <label
                            className="md:text-lg mb-1.5 block font-bold"
                            htmlFor="Country"
                          >
                            Country
                          </label>
                          <DropdownMenu.Trigger className="select-dropdown w-full h-[50px] bg-white">
                            <div className="flex justify-between items-center">
                              <p className="text-lightgray">United States</p>
                              <i className="fa-solid fa-chevron-down text-sm"></i>
                            </div>
                          </DropdownMenu.Trigger>

                          <DropdownMenu.Content
                            className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                            align="center"
                            sideOffset={2}
                            style={{
                              minWidth: "var(--radix-popper-anchor-width)",
                            }}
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
                      <div className="mb-4">
                        <DropdownMenu.Root modal={false}>
                          <label
                            className="md:text-lg mb-1.5 block font-bold"
                            htmlFor="Country"
                          >
                            Country
                          </label>
                          <DropdownMenu.Trigger className="select-dropdown w-full h-[50px] bg-white">
                            <div className="flex justify-between items-center">
                              <p className="text-lightgray">United States</p>
                              <i className="fa-solid fa-chevron-down text-sm"></i>
                            </div>
                          </DropdownMenu.Trigger>

                          <DropdownMenu.Content
                            className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                            align="center"
                            sideOffset={2}
                            style={{
                              minWidth: "var(--radix-popper-anchor-width)",
                            }}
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
                      <div className="mb-4">
                        <DropdownMenu.Root modal={false}>
                          <label
                            className="md:text-lg mb-1.5 block font-bold"
                            htmlFor="Country"
                          >
                            Country
                          </label>
                          <DropdownMenu.Trigger className="select-dropdown w-full h-[50px] bg-white">
                            <div className="flex justify-between items-center">
                              <p className="text-lightgray">United States</p>
                              <i className="fa-solid fa-chevron-down text-sm"></i>
                            </div>
                          </DropdownMenu.Trigger>

                          <DropdownMenu.Content
                            className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                            align="center"
                            sideOffset={2}
                            style={{
                              minWidth: "var(--radix-popper-anchor-width)",
                            }}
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
                      <div className="mb-4">
                        <DropdownMenu.Root modal={false}>
                          <label
                            className="md:text-lg mb-1.5 block font-bold"
                            htmlFor="Country"
                          >
                            Country
                          </label>
                          <DropdownMenu.Trigger className="select-dropdown w-full h-[50px] bg-white">
                            <div className="flex justify-between items-center">
                              <p className="text-lightgray">United States</p>
                              <i className="fa-solid fa-chevron-down text-sm"></i>
                            </div>
                          </DropdownMenu.Trigger>

                          <DropdownMenu.Content
                            className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                            align="center"
                            sideOffset={2}
                            style={{
                              minWidth: "var(--radix-popper-anchor-width)",
                            }}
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
                      <div className="mb-4">
                        <label
                          className="md:text-lg mb-1.5 block font-bold"
                          htmlFor="shipping"
                        >
                          Free Shipping
                        </label>
                        <RadioGroup.Root className="flex flex-col gap-2">
                          <RadioGroup.Item
                            value="option1"
                            className="inline-flex items-center cursor-pointer"
                          >
                            <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                              <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                            </div>
                            <span className="md:text-lg ml-2">Free $0.00</span>
                          </RadioGroup.Item>
                        </RadioGroup.Root>
                      </div>
                      <div className="mb-4">
                        <label
                          className="md:text-lg mb-1.5 block font-bold"
                          htmlFor="rate"
                        >
                          Flat Rate
                        </label>
                        <RadioGroup.Root className="flex flex-col gap-2">
                          <RadioGroup.Item
                            value="option1"
                            className="inline-flex items-center cursor-pointer"
                          >
                            <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                              <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                            </div>
                            <span className="md:text-lg ml-2">
                               Fixed $5.00
                            </span>
                          </RadioGroup.Item>
                        </RadioGroup.Root>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="item-2" className="border-b pb-5 mb-5">
                    <Accordion.Header>
                      <Accordion.Trigger
                        title="Apply Discount Code"
                        className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
                      >
                        <h3>Apply Discount Code</h3>
                        <ChevronDownIcon
                          className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                          aria-hidden
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      <p className="text-lightgray mb-4 pt-4">
                        Apply Discount content comes here
                      </p>
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="discount"
                        >
                          Enter Discount Code
                        </label>
                        <input
                          type="text"
                          name="Code"
                          placeholder="Enter Discount Code"
                          className="w-full h-[50px] rounded-full bg-white border focus:border-primary outline-none px-4 py-2"
                        />
                        <button
                          title="Apply Discount"
                          className="w-full md:w-auto mt-4 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
                        >
                          <span>Apply Discount</span>
                        </button>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                </Accordion.Root>

                <div className="bg-white rounded-md my-8 md:my-12">
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">Subtotal</p>
                    <p className="w-28 text-right">$67.50</p>
                  </div>
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <h4 className="flex-1 border-r">
                      Shipping (Flat Rate - Fixed)
                    </h4>
                    <h4 className="w-28 text-right">$5.00</h4>
                  </div>
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">Tax</p>
                    <p className="w-28 text-right">$3.50</p>
                  </div>
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">Discount</p>
                    <p className="w-28 text-right">$0.00</p>
                  </div>
                  <div className="flex *:font-bold text-lg *:lg:text-xl *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">Order Total</p>
                    <p className="w-28 text-right">$75.50</p>
                  </div>
                </div>
                <div className="w-full">
                  <button
                    title="Proceed To checkout"
                    className="btn-common btn-primary w-full uppercase"
                  >
                    <span>Proceed To checkout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
