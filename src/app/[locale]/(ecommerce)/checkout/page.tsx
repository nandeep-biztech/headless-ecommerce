"use client";
import React from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, ChevronDownIcon } from "@radix-ui/react-icons";

const Checkout = () => {
  return (
    <>
      <section className="">
        <div className="container container-small">
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-10 text-center">
            Checkout
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div className="border rounded-lg p-3 lg:p-5 h-fit">
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                Shipping Address
              </h3>
              <form>
                <div className="mb-4">
                  <label className="md:text-lg mb-1.5 block" htmlFor="Email">
                    Email Address
                  </label>
                  <div className="flex gap-x-2.5 items-center">
                    <input
                      type="email"
                      name="Email"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                    <div className="group relative">
                      <i className="fa-regular fa-circle-question text-lightgray"></i>
                      <div className="hidden group-hover:block">
                        <div className="group absolute z-50 rounded-sm text-center text-sm bottom-8 -right-2 max-w-56 w-max">
                          <div className="rounded-sm bg-black py-1 px-2">
                            <p className="text-white text-left">
                              This is a tooltip. This is a tooltip.
                            </p>
                          </div>
                          <div className="absolute -bottom-1.5 right-2 h-0 w-fit border-l-8 border-r-8 border-t-8 border-transparent border-t-black"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mb-8">
                  <label className="md:text-lg mb-1.5 block" htmlFor="Password">
                    Password
                  </label>
                  <input
                    type="password"
                    name="Password"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="border-b pb-8 mb-4">
                  <button
                    title="Proceed To Checkout"
                    className="btn btn-primary w-52 uppercase transition-all duration-300 ease-in"
                  >
                    <span>Login</span>
                  </button>
                </div>
                <a
                  href="/home"
                  title="Forgot Your Password?"
                  className="text-primary font-bold underline underline-offset-2 uppercase mb-4 block hover:decoration-transparent transition-all duration-300 ease-in"
                >
                  continue as guest
                </a>
              </form>
              {/* Address Block */}
              <div className="border-b mb-4 pb-4">
                <div className="bg-lightbg p-5 border rounded-lg mb-4">
                  <div className="flex justify-between items-center mb-2.5">
                    <p className="lg:text-lg 2xl:text-xl font-medium">
                      Jack Jennas
                    </p>
                    <div className="flex gap-x-1">
                      <p className="text-lightgray font-semibold border bg-lightgray/[0.08] border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-lg">
                        Billing
                      </p>
                    </div>
                  </div>
                  <p className="text-lightgray xl:text-lg mb-1.5">
                    Address: 8424 James Lane South San Francisco, CA 94080
                  </p>
                  <p className="flex mb-1.5 gap-x-0.5">
                    <span className="text-lightgray xl:text-lg">Phone:</span>
                    <a
                      href="tel:+ 380(0564)53-29-68"
                      title="+ 380(0564)53-29-68"
                      className="text-lightgray xl:text-lg"
                    >
                      + 380(0564)53-29-68
                    </a>
                  </p>
                  <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
                    <button
                      title="Edit"
                      className="*:text-primary flex items-center group uppercase last:border-r-0"
                    >
                      <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                        Edit
                      </span>
                    </button>
                    <button
                      title="Delete"
                      className="*:text-primary flex items-center group uppercase last:border-r-0"
                    >
                      <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                        Delete
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex items-start">
                  <Checkbox.Root
                    className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                    defaultChecked
                    id="c1"
                    title="My billing and shipping address are the same"
                  >
                    <Checkbox.Indicator>
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <label
                    className="pl-2 !leading-6 cursor-pointer lg:text-lg text-lightgray"
                    htmlFor="c1"
                  >
                    My billing and shipping address are the same
                  </label>
                </div>
              </div>
              <form>
                <div className="mb-4">
                  <label className="md:text-lg mb-1.5 block" htmlFor="Email">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                  <p className="text-lightgray my-2">
                    You can create an account after checkout.
                  </p>
                  <div className="flex items-center">
                    <Checkbox.Root
                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                      defaultChecked
                      id="c1"
                      title="Create New Account"
                    >
                      <Checkbox.Indicator>
                        <CheckIcon />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                    <label
                      className="pl-2 leading-none cursor-pointer lg:text-lg"
                      htmlFor="c1"
                    >
                      Create New Account
                    </label>
                  </div>
                </div>
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="First Name"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    name="First Name"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="Last Name"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="Last Name"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="Street Address"
                  >
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="Street Address"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="Phone Number"
                  >
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="Phone Number"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
              </form>
            </div>
            <div className="*:mb-8">
              <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
                <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                  Shipping Method
                </h3>
                <form>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="Shipping Delivery Date"
                    >
                      Shipping Delivery Date
                    </label>
                    <input
                      type="date"
                      name="Shipping Delivery Date"
                      className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="Shipping Delivery Comment"
                    >
                      Shipping Delivery Comment
                    </label>
                    <textarea
                      name="Shipping Delivery Comment"
                      className="w-full h-28 rounded-lg border focus:border-primary outline-none px-4 py-2 resize-none"
                    />
                  </div>
                  <div className="border rounded-lg">
                    <table
                      aria-hidden="true"
                      className="border-collapse border w-full table-auto rounded-lg overflow-hidden"
                    >
                      <tbody>
                        <tr>
                          <td className="p-2.5 border rounded-tl-lg">
                            <RadioGroup.Root className="flex flex-col gap-2">
                              <RadioGroup.Item
                                value="option1"
                                className="inline-flex items-center cursor-pointer"
                              >
                                <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                                  <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                                </div>
                              </RadioGroup.Item>
                            </RadioGroup.Root>
                          </td>
                          <td className="p-2.5 border lg:text-lg">$0.00</td>
                          <td className="p-2.5 border lg:text-lg">Free</td>
                          <td className="p-2.5 border rounded-tr-lg lg:text-lg">
                            Free Shipping
                          </td>
                        </tr>
                        <tr>
                          <td className="p-2.5 border rounded-tl-lg">
                            <RadioGroup.Root className="flex flex-col gap-2">
                              <RadioGroup.Item
                                value="option1"
                                className="inline-flex items-center cursor-pointer"
                              >
                                <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                                  <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                                </div>
                              </RadioGroup.Item>
                            </RadioGroup.Root>
                          </td>
                          <td className="p-2.5 border lg:text-lg">$0.00</td>
                          <td className="p-2.5 border lg:text-lg">Free</td>
                          <td className="p-2.5 border rounded-tr-lg lg:text-lg">
                            Free Shipping
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </form>
              </div>
              <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
                <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                  Payment Method
                </h3>
                <form>
                  <div className="mb-4 border-b pb-4">
                    <RadioGroup.Root className="flex flex-col gap-2">
                      <RadioGroup.Item
                        value="option1"
                        className="inline-flex items-center cursor-pointer"
                      >
                        <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                          <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                        </div>
                        <span className="md:text-lg ml-2">
                          Check / Money order
                        </span>
                      </RadioGroup.Item>
                    </RadioGroup.Root>
                    <div className="flex items-start mt-4">
                      <Checkbox.Root
                        className="flex size-5 min-w-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                        defaultChecked
                        id="c1"
                        title="My billing and shipping address are the same"
                      >
                        <Checkbox.Indicator>
                          <CheckIcon />
                        </Checkbox.Indicator>
                      </Checkbox.Root>
                      <label
                        className="pl-2 !leading-6 cursor-pointer lg:text-lg text-lightgray"
                        htmlFor="c1"
                      >
                        My billing and shipping address are the same
                      </label>
                    </div>
                  </div>
                  <div className="mb-4 border-b pb-4">
                    <RadioGroup.Root className="flex flex-col gap-2">
                      <RadioGroup.Item
                        value="option1"
                        className="inline-flex items-center cursor-pointer"
                      >
                        <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                          <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                        </div>
                        <span className="md:text-lg ml-2">
                          Cash On Delivery
                        </span>
                      </RadioGroup.Item>
                    </RadioGroup.Root>
                  </div>
                  <div className="mb-4 border-b pb-4">
                    <RadioGroup.Root className="flex flex-col gap-2">
                      <RadioGroup.Item
                        value="option1"
                        className="inline-flex items-center cursor-pointer"
                      >
                        <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                          <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                        </div>
                        <span className="md:text-lg ml-2">
                          Bank Transfer Payment
                        </span>
                      </RadioGroup.Item>
                    </RadioGroup.Root>
                  </div>
                  <div className=""></div>
                </form>
              </div>
            </div>
            <div className="md:col-start-2 md:col-end-3 md:row-start-1 xl:col-start-3">
              <div className="bg-lightbg p-5 rounded-lg">
                <h3 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
                  Summary
                </h3>
                <Accordion.Root
                  className="w-full"
                  type="single"
                  defaultValue="item-1"
                  collapsible
                >
                  <Accordion.Item value="item-1" className="border-b pb-5 mb-5">
                    <Accordion.Header>
                      <Accordion.Trigger
                        title="2 Items in Cart"
                        className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
                      >
                        <span>2 Items in Cart</span>
                        <ChevronDownIcon
                          className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                          aria-hidden
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                      <div className="pt-8 *:mb-6">
                        <div className="flex items-center last:mb-0">
                          <div className="w-[120px] p-3 relative rounded-lg bg-graybg border cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                            <div className="h-24">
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
                          <div className="ps-3 w-[calc(100%-120px)]">
                            <div className="flex flex-wrap items-center justify-between md:mb-1">
                              <a
                                href="/home"
                                className="title lg:text-lg truncate block"
                                title="Rectangle"
                              >
                                Rectangle Flags 2
                              </a>
                              <p className="max-[767px]:w-full font-bold">
                                $72.50
                              </p>
                            </div>
                            <p>
                              <span className="text-base text-lightgray font-medium">
                                $22.50
                              </span>
                            </p>
                            <div className="flex items-center justify-between mt-4">
                              <div className="inline-flex relative ms-4">
                                <button
                                  title="Minus Quantity"
                                  className="absolute -left-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                                >
                                  <i className="fa-solid fa-minus text-primary"></i>
                                </button>
                                <input
                                  type="text"
                                  className="text-center text-slate-900 w-20 h-9 bg-transparent border-y border-black outline-none px-6"
                                />
                                <button
                                  title="Plus Quantity"
                                  className="absolute -right-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                                >
                                  <i className="fa-solid fa-plus text-primary"></i>
                                </button>
                              </div>
                              <div>
                                <button
                                  title="Delete Item"
                                  className="bg-transparent rounded-md w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
                                >
                                  <i className="fa-regular fa-trash-can text-lightgray"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                </Accordion.Root>
                <div className="bg-white rounded-md mt-5">
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">Subtotal</p>
                    <p className="w-28 text-right">$67.50</p>
                  </div>
                  <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
                    <p className="flex-1 border-r">
                      Shipping (Flat Rate - Fixed)
                    </p>
                    <p className="w-28 text-right">$5.00</p>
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
              </div>
              <div className="my-8">
                <label
                  className="md:text-lg mb-1.5 block"
                  htmlFor="Order Comment"
                >
                  Order Comment
                </label>
                <textarea
                  name="Order Comment"
                  className="w-full h-28 rounded-lg border focus:border-primary outline-none px-4 py-2 resize-none"
                />
              </div>
              <div className="w-full">
                <button
                  title="Proceed To checkout"
                  className="btn-common btn-primary w-full uppercase transition-all duration-300 ease-in"
                >
                  <span>Place Order</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="overflow-hidden">
        <div className="grid grid-cols-2 gap-[30px] md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 3xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className={`
                  ${index < 2 ? "block" : "hidden"}
                  ${index < 3 ? "md:block" : "md:hidden"}
                  ${index < 4 ? "lg:block" : "lg:hidden"}
                  ${index < 5 ? "xl:block" : "xl:hidden"}
                  ${index < 6 ? "3xl:block" : "3xl:hidden"}
                `}
            >
              <div className="flex justify-center">
                <div className="bg-gray-300 animate-pulse rounded-lg w-full h-64"></div>
              </div>
              <div className="mt-2 text-center">
                <div className="bg-gray-300 animate-pulse h-5 rounded-md mx-6"></div>
                <div className="bg-gray-300 animate-pulse h-5 rounded-md w-32 mt-2 mx-auto"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Checkout;
