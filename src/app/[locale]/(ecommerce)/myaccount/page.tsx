"use client";
import React, { useState } from "react";
import Head from "next/head";
import * as Tabs from "@radix-ui/react-tabs";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import * as Menubar from "@radix-ui/react-menubar";
import * as Dialog from "@radix-ui/react-dialog";

const Account = () => {
  const [isGridView, setIsGridView] = useState(true);
  return (
    <div>
      <Head>
        <title>Account Information | VP Headless</title>
      </Head>
      <section className="">
        <div className="container container-small">
          <Tabs.Root
            className="w-full flex flex-wrap lg:items-start"
            defaultValue="tab1"
            orientation="vertical"
          >
            <Tabs.List className="flex lg:flex-col overflow-x-auto w-full lg:w-80 bg-lightbg rounded-lg overflow-hidde *:border-b *:text-left *:text-nowrap *:xl:leading-8 *:p-3 lg:*:p-5 *:md:text-lg *:xl:text-xl *:font-medium *:transition-all *:duration-300 *:ease-in *:bg-transparent">
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary lg:rounded-t-lg last:border-b-0"
                value="tab1"
                title="Dashboard"
              >
                Dashboard
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab2"
                title="Account Information"
              >
                Account Information
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab3"
                title="Address Book"
              >
                Address Book
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab4"
                title="My Orders"
              >
                My Orders
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab5"
                title="My Wishlist"
              >
                My Wishlist
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab6"
                title="My Orders"
              >
                Reviews
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab7"
                title="Subscription"
              >
                Subscription
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab8"
                title="My Returns"
              >
                My Returns
              </Tabs.Trigger>
              <Tabs.Trigger
                className="data-[state=active]:bg-primary/[.08] data-[state=active]:text-primary last:border-b-0"
                value="tab9"
                title="Signout"
              >
                Signout
              </Tabs.Trigger>
            </Tabs.List>
            <div className="flex-1 mt-5 lg:mt-0 lg:ps-7">
              <Tabs.Content className="" value="tab1">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      Dashboard
                    </h3>
                    <div className="border rounded-lg p-5 mb-7 md:mb-10 xl:mb-12">
                      <div className="flex flex-wrap items-center">
                        <div className="h-[74px] md:h-[100px]">
                          <Image
                            className="object-cover w-full h-full rounded-full"
                            src="/images/user.jpg"
                            title="Jack Jennas"
                            alt="Jack Jennas"
                            width="100"
                            height="100"
                          />
                        </div>
                        <div className="w-full mt-3 md:mt-0 md:flex-1 md:ps-3">
                          <div className="flex justify-between">
                            <p className="text-lg xl:text-xl font-medium">
                              Jack Jennas
                            </p>
                            <Menubar.Root className="flex">
                              <Menubar.Menu>
                                <Menubar.Trigger className="">
                                  <p className="w-8 h-8 flex items-center justify-center bg-transparent rounded-md hover:bg-lightgray/20 transition-all ease-in duration-300">
                                    <i className="fa-solid fa-ellipsis-vertical text-lightgray"></i>
                                  </p>
                                </Menubar.Trigger>
                                <Menubar.Portal>
                                  <Menubar.Content
                                    className="menubar"
                                    align="end"
                                    side="bottom"
                                  >
                                    <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                                      Edit
                                    </Menubar.Item>
                                    <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                                      Delete
                                    </Menubar.Item>
                                    <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                                      Save
                                    </Menubar.Item>
                                  </Menubar.Content>
                                </Menubar.Portal>
                              </Menubar.Menu>
                            </Menubar.Root>
                          </div>
                          <a
                            href="mailto:jack.jennas@examplemail.com"
                            title="jack.jennas@examplemail.com"
                            className="md:text-lg text-lightgray block w-fit my-1"
                          >
                            jack.jennas@examplemail.com
                          </a>
                          <p className="md:text-lg text-lightgray">
                            Company Administrator
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap">
                      <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
                        Addresses
                      </h3>

                      <Dialog.Root>
                        <Dialog.Trigger className="text-sm md:text-base text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
                          ADD ADDRESS
                        </Dialog.Trigger>

                        <Dialog.Portal>
                          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
                          <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
                            <div className="flex justify-between items-center border-b px-5 py-4">
                              <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
                                Add New Address
                              </Dialog.Title>
                              <Dialog.Close asChild>
                                <button
                                  aria-label="Close"
                                  className="lightgray focus:outline-none"
                                >
                                  <i className="text-lightgray fa-solid fa-xmark"></i>
                                </button>
                              </Dialog.Close>
                            </div>
                            <div>
                              <div className="px-5 py-4 max-h-[calc(100dvh-210px)] scrollbar overflow-y-auto">
                                <div className="grid  grid-cols-1 md:grid-cols-2 gap-7">
                                  <div>
                                    <label
                                      className="md:text-lg mb-1.5 block"
                                      htmlFor="First Name"
                                    >
                                      First Name
                                    </label>
                                    <input
                                      type="text"
                                      name="First Name"
                                      className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="px-5 py-4 border-t">
                                <div className="flex justify-end gap-x-2">
                                  <button
                                    title="Close"
                                    className="btn btn-primary uppercase bg-transparent !px-5 min-h-9 lg:min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                                  >
                                    <span>CLOSE</span>
                                  </button>
                                  <button
                                    title="Save"
                                    className="btn-common btn-primary transition-all duration-300 ease-in"
                                  >
                                    <span>SAVE</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </Dialog.Content>
                        </Dialog.Portal>
                      </Dialog.Root>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
                      <div className=" p-5 border rounded-lg mb-4">
                        <div className="flex justify-between items-center mb-2.5">
                          <p className="lg:text-lg 2xl:text-xl font-medium">
                            Jack Jennas
                          </p>
                          <div className="flex gap-x-1">
                            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                              Billing
                            </p>
                          </div>
                        </div>
                        <p className="text-lightgray xl:text-lg mb-1.5">
                          Address: 8424 James Lane South San Francisco, CA 94080
                        </p>
                        <p className="flex mb-1.5 gap-x-0.5">
                          <span className="text-lightgray xl:text-lg">
                            Phone:
                          </span>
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
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Edit
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0"
                          >
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Delete
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
                          >
                            <span className="underline underline-offset-2 font-bold">
                              SET AS DEFAULT
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab2">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      Account Information
                    </h3>
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                      <div className="md:col-span-2 flex items-center border-b pb-5">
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
                          Show Password
                        </label>
                      </div>
                      <div className="">
                        <div>
                          <button
                            title="Sign In"
                            className="btn btn-primary w-full md:w-56 uppercase"
                          >
                            <span>Sign In</span>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab3">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap">
                      <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
                        Addresses
                      </h3>

                      <Dialog.Root>
                        <Dialog.Trigger className="text-sm md:text-base text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
                          ADD ADDRESS
                        </Dialog.Trigger>

                        <Dialog.Portal>
                          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
                          <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
                            <div className="flex justify-between items-center border-b px-5 py-4">
                              <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
                                Add New Address
                              </Dialog.Title>
                              <Dialog.Close asChild>
                                <button
                                  title="Close"
                                  aria-label="Close"
                                  className=" focus:outline-none"
                                >
                                  <i className="text-lightgray fa-solid fa-xmark"></i>
                                </button>
                              </Dialog.Close>
                            </div>
                            <div>
                              <div className="px-5 py-4 max-h-[calc(100dvh-210px)] scrollbar overflow-y-auto">
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
                                  <div>
                                    <label
                                      className="md:text-lg mb-1.5 block"
                                      htmlFor="First Name"
                                    >
                                      First Name
                                    </label>
                                    <input
                                      type="text"
                                      name="First Name"
                                      className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="px-5 py-4 border-t">
                                <div className="flex justify-end gap-x-2">
                                  <button
                                    title="Proceed To Checkout"
                                    className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                                  >
                                    <span>CLOSE</span>
                                  </button>
                                  <button
                                    title="Proceed To Checkout"
                                    className="btn-common btn-primary transition-all duration-300 ease-in"
                                  >
                                    <span>SAVE</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </Dialog.Content>
                        </Dialog.Portal>
                      </Dialog.Root>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <div className="p-5 border rounded-lg">
                        <div className="flex justify-between items-center mb-2.5">
                          <p className="lg:text-lg 2xl:text-xl font-medium">
                            Jack Jennas
                          </p>
                          <div className="flex gap-x-1">
                            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                              Billing
                            </p>
                          </div>
                        </div>
                        <p className="text-lightgray xl:text-lg mb-1.5">
                          Address: 8424 James Lane South San Francisco, CA 94080
                        </p>
                        <p className="flex mb-1.5 gap-x-0.5">
                          <span className="text-lightgray xl:text-lg">
                            Phone:
                          </span>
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
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Edit
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0"
                          >
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Delete
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
                          >
                            <span className="underline underline-offset-2 font-bold">
                              SET AS DEFAULT
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="p-5 border rounded-lg">
                        <div className="flex justify-between items-center mb-2.5">
                          <p className="lg:text-lg 2xl:text-xl font-medium">
                            Jack Jennas
                          </p>
                          <div className="flex gap-x-1">
                            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                              Billing
                            </p>
                          </div>
                        </div>
                        <p className="text-lightgray xl:text-lg mb-1.5">
                          Address: 8424 James Lane South San Francisco, CA 94080
                        </p>
                        <p className="flex mb-1.5 gap-x-0.5">
                          <span className="text-lightgray xl:text-lg">
                            Phone:
                          </span>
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
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Edit
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0"
                          >
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Delete
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
                          >
                            <span className="underline underline-offset-2 font-bold">
                              SET AS DEFAULT
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="p-5 border rounded-lg">
                        <div className="flex justify-between items-center mb-2.5">
                          <p className="lg:text-lg 2xl:text-xl font-medium">
                            Jack Jennas
                          </p>
                          <div className="flex gap-x-1">
                            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                              Billing
                            </p>
                          </div>
                        </div>
                        <p className="text-lightgray xl:text-lg mb-1.5">
                          Address: 8424 James Lane South San Francisco, CA 94080
                        </p>
                        <p className="flex mb-1.5 gap-x-0.5">
                          <span className="text-lightgray xl:text-lg">
                            Phone:
                          </span>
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
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Edit
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0"
                          >
                            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                              Delete
                            </span>
                          </button>
                          <button
                            title="Delete"
                            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
                          >
                            <span className="underline underline-offset-2 font-bold">
                              SET AS DEFAULT
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab4">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      My Order Content
                    </h3>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab5">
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
                            <span className="4xl:text-lg font-bold">
                              $45.90
                            </span>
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
                            <span className="4xl:text-lg font-bold">
                              $45.90
                            </span>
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
                            <span className="4xl:text-lg font-bold">
                              $45.90
                            </span>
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
                            <span className="4xl:text-lg font-bold">
                              $45.90
                            </span>
                          </p>
                          <p className="text-lightgray line-clamp-3">
                            Our online printing services are intended to help
                            you find high quality customised products you need -
                            visiting cards, personalized clothing, gifting
                            products, and much more. Our online printing
                            services are intended to help you find high quality
                            customised products you need - visiting cards,
                            personalized clothing, gifting products, and much
                            more.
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
              </Tabs.Content>
              <Tabs.Content className="" value="tab6">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      Reviews Content
                    </h3>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab7">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      Subscription Content
                    </h3>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab8">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      My Returns Content
                    </h3>
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content className="" value="tab9">
                <div className="border rounded-lg p-4 lg:p-7">
                  <div>
                    <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
                      Signout Content
                    </h3>
                  </div>
                </div>
              </Tabs.Content>
            </div>
          </Tabs.Root>
        </div>
      </section>
    </div>
  );
};

export default Account;
